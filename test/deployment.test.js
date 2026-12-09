import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import {readFile,readdir} from 'node:fs/promises';
import {execFileSync,execFile} from 'node:child_process';
import {promisify} from 'node:util';
import {resolvePublicOrigin} from '../lib/origin.js';
const execFileAsync=promisify(execFile);

test('Optional origin configuration cannot crash startup',()=>{
 assert.equal(resolvePublicOrigin({PUBLIC_ORIGIN:'after-hours-party-games.vercel.app'}),'https://after-hours-party-games.vercel.app');
 assert.equal(resolvePublicOrigin({PUBLIC_ORIGIN:'https://',VERCEL_URL:'preview.vercel.app'}),'https://preview.vercel.app');
 assert.equal(resolvePublicOrigin({PUBLIC_ORIGIN:'https://',VERCEL_URL:'https://'}),null);
 assert.equal(resolvePublicOrigin({PUBLIC_ORIGIN:'javascript:alert(1)'}),null);
});

test('Packaged Vercel function boots, preserves rewritten routes and refuses volatile multiplayer',async()=>{
 execFileSync(process.execPath,['scripts/build-vercel.mjs']);
 const config=JSON.parse(await readFile('.vercel/output/config.json','utf8'));
 assert.equal(config.routes.find(r=>r.src==='/').dest,'/index.html');
 assert.equal((await readFile('.vercel/output/static/index.html','utf8')).includes('/app.js'),true);
 assert.equal(config.routes.find(r=>r.src==='/updraft/?').dest,'/hidden-depths.html');
 assert.equal(config.routes.find(r=>r.headers?.Location==='/updraft').status,308);
 assert.deepEqual(config.crons,[{path:'/api/plans',schedule:'0 9 * * *'}]);
 assert.match(await readFile('.vercel/output/static/hidden-depths.html','utf8'),/updraft.js/);
 const publicFiles=await readdir('.vercel/output/static',{recursive:true});assert(!publicFiles.some(n=>/hidden-(content|engine|service|store)/.test(n)));
 const fn='.vercel/output/functions/api/index.func';
 const files=await readdir(fn,{recursive:true});assert.equal(files.some(n=>n.includes('.env')||n.includes('node_modules')),false);
 const settings=JSON.parse(await readFile(fn+'/.vc-config.json','utf8'));assert.equal(settings.handler,'api/index.js');assert.equal(settings.shouldAddHelpers,false);
 const {default:handler}=await import('../.vercel/output/functions/api/index.func/api/index.js');
 const server=http.createServer(handler);await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));const base='http://127.0.0.1:'+server.address().port;
 try{
  for(const route of ['health','games','options','capabilities','plans']){const r=await fetch(base+'/api/index?__route='+route,{headers:{'x-matched-path':'/api/index'}});assert.equal(r.status,200,route);assert.match(r.headers.get('content-type'),/json/);const body=await r.json();if(route==='games')assert.equal(Object.keys(body).length,6);if(route==='plans')assert.equal(Array.isArray(body)&&body.length>=3,true);}
  const create=await fetch(base+'/api/index?__route=create',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:'Host',game:'packed'})});assert.equal(create.status,503);assert.match((await create.json()).error,/Upstash/);
  const solo=await fetch(base+'/api/index?__route=hidden/start',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({requestId:'deployment-test-start'})});assert.equal(solo.status,503);assert.match((await solo.json()).error,/database/);
 }finally{server.closeAllConnections();await new Promise(resolve=>server.close(resolve));}
});

test('Packaged Vercel function runs full Updraft flight on Upstash Redis even when Supabase is dead',async()=>{
 const kv=new Map();
 const evalRedis=body=>{
  const [cmd,...args]=JSON.parse(body);
  if(cmd==='EVAL'){
   const [script,numKeys,...rest]=args,n=Number(numKeys),keys=rest.slice(0,n),argv=rest.slice(n);
   if(script.includes('INCR')){const v=(kv.get(keys[0])||0)+1;kv.set(keys[0],v);return v;}
   if(script.includes('HMGET')){if(!kv.has(keys[0]))kv.set(keys[0],{rev:'0',state:argv[0],claim:''});const e=kv.get(keys[0]);return [e.rev,e.state];}
   const e=kv.get(keys[0]);if(!e||Number(e.rev)!==Number(argv[0])||e.claim)return 0;kv.set(keys[0],{...e,rev:String(Number(e.rev)+1),state:argv[1]});return 1;
  }
  return null;
 };
 const redisServer=http.createServer((req,res)=>{let raw='';req.on('data',c=>raw+=c);req.on('end',()=>{res.writeHead(200,{'Content-Type':'application/json'});res.end(JSON.stringify({result:evalRedis(raw)}));});});
 await new Promise(resolve=>redisServer.listen(0,'127.0.0.1',resolve));
 const redisUrl='http://127.0.0.1:'+redisServer.address().port;
 const script=`
  import http from 'node:http';
  import handler from './.vercel/output/functions/api/index.func/api/index.js';
  const server = http.createServer(handler);
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  const base = 'http://127.0.0.1:' + server.address().port;
  try {
   const s0 = await fetch(base + '/api/index?__route=hidden/state', { method:'POST', headers:{'Content-Type':'application/json'}, body:'{}' });
   if (s0.status !== 200) throw new Error('state status ' + s0.status + ' ' + await s0.text());
   const cookie = s0.headers.get('set-cookie').split(';')[0];
   const s1 = await fetch(base + '/api/index?__route=hidden/start', { method:'POST', headers:{'Content-Type':'application/json', cookie}, body:JSON.stringify({requestId:'vercel-redis-start-1'}) });
   if (s1.status !== 200) throw new Error('start status ' + s1.status + ' ' + await s1.text());
   const start = await s1.json();
   const s2 = await fetch(base + '/api/index?__route=hidden/move', { method:'POST', headers:{'Content-Type':'application/json', cookie}, body:JSON.stringify({runId:start.run.id, revision:0, requestId:'vercel-redis-move-1', action:'skip-answer'}) });
   if (s2.status !== 200) throw new Error('move status ' + s2.status + ' ' + await s2.text());
   const moved = await s2.json();
   if (moved.run.phase !== 'decision' || moved.run.revision !== 1) throw new Error('unexpected state');
  } finally {
   server.closeAllConnections();
   await new Promise(r => server.close(r));
  }
 `;
 try{
  await execFileAsync(process.execPath,['--input-type=module','-e',script],{
   env:{...process.env,VERCEL:'1',SUPABASE_URL:'http://127.0.0.1:1',SUPABASE_PUBLISHABLE_KEY:'sb_pub',SUPABASE_SECRET_KEY:'sb_sec',UPSTASH_REDIS_REST_URL:redisUrl,UPSTASH_REDIS_REST_TOKEN:'tok'}
  });
 }finally{redisServer.closeAllConnections();await new Promise(resolve=>redisServer.close(resolve));}
});
