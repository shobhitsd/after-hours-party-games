import {mkdir,readFile,writeFile,rename} from 'node:fs/promises';
import path from 'node:path';
import {randomUUID} from 'node:crypto';
import {emptyPlayer,fail} from './hidden-engine.js';
const localQueues=new Map();
async function replaceFile(temp,file){
 // Windows antivirus/indexers can hold a just-written file briefly. Keep the old
 // complete file until atomic replacement succeeds; never delete it as a fallback.
 for(let attempt=0;;attempt++){
  try{await rename(temp,file);return;}catch(e){if(!['EPERM','EBUSY','EACCES'].includes(e.code)||attempt>=8)throw e;await new Promise(resolve=>setTimeout(resolve,25*(attempt+1)));}
 }
}

// Hosted persistence uses Supabase Postgres when healthy, and automatically fails over to
// Upstash Redis (atomic Hash + Lua CAS) when Supabase is unconfigured or unavailable.
// The local file adapter is for single-process local play only, never serverless.
const REDIS_READ_SCRIPT="if redis.call('EXISTS',KEYS[1])==0 then redis.call('HSET',KEYS[1],'rev','0','state',ARGV[1],'claim',''); return {'0',ARGV[1]} end; return redis.call('HMGET',KEYS[1],'rev','state')";
const REDIS_CAS_SCRIPT="local rev=redis.call('HGET',KEYS[1],'rev'); local claim=redis.call('HGET',KEYS[1],'claim'); if not rev or tonumber(rev)~=tonumber(ARGV[1]) then return 0 end; if claim and claim~='' then return 0 end; redis.call('HSET',KEYS[1],'rev',tostring(tonumber(ARGV[1])+1),'state',ARGV[2]); return 1";
const REDIS_CLAIM_SCRIPT="if redis.call('EXISTS',KEYS[1])==0 or redis.call('EXISTS',KEYS[2])==0 then return 0 end; local gRev=redis.call('HGET',KEYS[1],'rev'); local gClaim=redis.call('HGET',KEYS[1],'claim'); local aRev=redis.call('HGET',KEYS[2],'rev'); if not gRev or not aRev or tonumber(gRev)~=tonumber(ARGV[1]) or tonumber(aRev)~=tonumber(ARGV[2]) then return 0 end; if gClaim and gClaim~='' then return 0 end; redis.call('HSET',KEYS[2],'rev',tostring(tonumber(ARGV[2])+1),'state',ARGV[3]); redis.call('HSET',KEYS[1],'rev',tostring(tonumber(ARGV[1])+1),'state',ARGV[4],'claim',ARGV[5]); return 1";

export function createHiddenStore({database,env=process.env,file=path.resolve('.local/hidden-depths.json'),fetchImpl=fetch,now=Date.now}={}){
 const local=!env.VERCEL&&!['supabase','redis'].includes(env.HIDDEN_DEPTHS_STORE);
 const redisUrl=env.UPSTASH_REDIS_REST_URL,redisToken=env.UPSTASH_REDIS_REST_TOKEN,redisConfigured=Boolean(redisUrl&&redisToken);
 const preferRedis=env.HIDDEN_DEPTHS_STORE==='redis';
 const cache=new Map(),sources=new Map();
 let supabaseDownUntil=0;
 function remember(key,row,source){cache.delete(key);cache.set(key,{row:structuredClone(row),until:now()+30000});if(cache.size>128)cache.delete(cache.keys().next().value);if(source){sources.delete(key);sources.set(key,source);if(sources.size>256)sources.delete(sources.keys().next().value);}return row;}
 async function disk(operation){
  const work=(localQueues.get(file)||Promise.resolve()).catch(()=>{}).then(async()=>{let all={};try{all=JSON.parse(await readFile(file,'utf8'));}catch(e){if(e.code!=='ENOENT')throw e;}
   const before=JSON.stringify(all),result=operation(all),after=JSON.stringify(all);
   if(before!==after){await mkdir(path.dirname(file),{recursive:true});const temp=file+'.'+randomUUID()+'.tmp';await writeFile(temp,after,{mode:0o600});await replaceFile(temp,file);}return structuredClone(result);});
  localQueues.set(file,work);try{return await work;}finally{if(localQueues.get(file)===work)localQueues.delete(file);}
 }
 async function redisCommand(args){
  if(!redisConfigured)throw fail('Updraft needs its database connection. Your existing games are still available.',503);
  try{const r=await fetchImpl(redisUrl,{method:'POST',headers:{Authorization:`Bearer ${redisToken}`,'Content-Type':'application/json'},body:JSON.stringify(args),signal:AbortSignal.timeout(6000)});if(!r.ok)throw new Error();const data=await r.json();if(data.error)throw new Error();return data.result;}
  catch{throw fail('Updraft needs its database connection. Your existing games are still available.',503);}
 }
 const rKey=key=>'afterhours:{updraft}:player:'+key;
 async function redisRead(key){
  const res=await redisCommand(['EVAL',REDIS_READ_SCRIPT,1,rKey(key),JSON.stringify(emptyPlayer())]);
  return {revision:Number(res?.[0]??0),state:res?.[1]?JSON.parse(res[1]):emptyPlayer()};
 }
 async function redisCas(key,revision,state){return await redisCommand(['EVAL',REDIS_CAS_SCRIPT,1,rKey(key),String(revision),JSON.stringify(state)])===1;}
 async function redisClaim(guest,account,guestRevision,accountRevision,state){return await redisCommand(['EVAL',REDIS_CLAIM_SCRIPT,2,rKey(guest),rKey(account),String(guestRevision),String(accountRevision),JSON.stringify(state),JSON.stringify({...emptyPlayer(),claim:account}),account])===1;}
 const useSupabase=()=>!preferRedis&&Boolean(database?.configured())&&now()>=supabaseDownUntil;
 async function rpc(name,body){if(!database?.configured())fail('Updraft needs its database connection. Your existing games are still available.',503);return database.request('rpc/hd_'+name,{method:'POST',body,...(redisConfigured?{timeoutMs:4000}:{})});}
 return {
  local,
  async read(key,{preferCache=false}={}){
   const hit=cache.get(key);if(!local&&preferCache&&hit?.until>now())return structuredClone(hit.row);
   if(local)return remember(key,await disk(all=>all[key]??={revision:0,state:emptyPlayer()}),'local');
   if(useSupabase()){
    try{return remember(key,await rpc('read',{p_key:key}),'supabase');}
    catch(e){if(!redisConfigured||(e.status&&e.status<500))throw e;supabaseDownUntil=now()+60000;}
   }
   if(redisConfigured)return remember(key,await redisRead(key),'redis');
   throw fail('Updraft needs its database connection. Your existing games are still available.',503);
  },
  async cas(key,revision,state){
   let ok=false,source='local';
   if(local)ok=await disk(all=>{if(all[key]?.revision!==revision)return false;all[key]={revision:revision+1,state};return true;});
   else if(sources.get(key)!=='redis'&&useSupabase()){
    try{ok=await rpc('cas',{p_key:key,p_revision:revision,p_state:state});source='supabase';}
    catch(e){if(!redisConfigured||(e.status&&e.status<500))throw e;supabaseDownUntil=now()+60000;ok=false;}
   }else if(redisConfigured){
    ok=await redisCas(key,revision,state);source='redis';
   }else{
    throw fail('Updraft needs its database connection. Your existing games are still available.',503);
   }
   if(ok){if((cache.get(key)?.row.revision??-1)<=revision)remember(key,{revision:revision+1,state},source);}else cache.delete(key);
   return ok;
  },
  async claim(guest,account,guestRevision,accountRevision,state){
   let ok=false;
   if(local)ok=await disk(all=>{if(all[guest]?.revision!==guestRevision||all[account]?.revision!==accountRevision||all[guest].state.claim)return false;all[guest]={revision:guestRevision+1,state:{...emptyPlayer(),claim:account}};all[account]={revision:accountRevision+1,state};return true;});
   else if(sources.get(guest)!=='redis'&&sources.get(account)!=='redis'&&useSupabase()){
    try{ok=await rpc('claim',{p_guest:guest,p_account:account,p_guest_revision:guestRevision,p_account_revision:accountRevision,p_state:state});}
    catch(e){if(!redisConfigured||(e.status&&e.status<500))throw e;supabaseDownUntil=now()+60000;ok=false;}
   }else if(redisConfigured){
    ok=await redisClaim(guest,account,guestRevision,accountRevision,state);
   }else{
    throw fail('Updraft needs its database connection. Your existing games are still available.',503);
   }
   cache.delete(guest);cache.delete(account);return ok;
  }
 };
}
