export default {
 id: 'hat_headwear',
 title: 'Name a hat or headwear',
 icon: '👒',
 note: 'Caps, hats, helmets, crowns, scarves or traditional wear.',
 common: `Hat|Cap|Baseball cap|Beanie|Helmet|Crown|Tiara|Turban|Beret|Cowboy hat|Sun hat|Straw hat|Sombrero|
  Top hat|Chef's hat|Santa hat|Party hat|Headband|Bandana|Hood|Veil|Hijab|Shower cap|Swimming cap|Hard hat|
  Bowler hat|Fedora|Bucket hat|Visor|Earmuffs|Wig|Hairband`,
 uncommon: `Monkey cap|Balaclava|Flat cap|Snapback|Trucker hat|Panama hat|Boater|Fez|Kippah|Skullcap|Headscarf|
  Bonnet|Graduation cap|Mortarboard|Witch hat|Wizard hat|Pirate hat|Sailor hat|Police cap|Nurse's cap|
  Bike helmet|Motorcycle helmet|Cricket helmet|Batting helmet|Space helmet|Astronaut helmet|Racing helmet|
  Military beret|Ushanka|Trapper hat|Bobble hat|Pom-pom hat|Sun visor|Cloche|Pillbox hat|Fascinator|
  Keffiyeh|Gandhi cap|Himachali cap|Nehru cap|Pagdi|Safa|Pheta|Dastar|Maang tikka|Gajra|Flower crown|
  Halo|Diadem|Laurel wreath|Hairnet|Sleeping cap|Nightcap|Niqab|Burqa|Dupatta|Pallu`,
 rare: `Trilby|Pork pie hat|Homburg|Deerstalker|Newsboy cap|Baker boy cap|Gatsby cap|Kepi|Shako|Bearskin|Busby|
  Pith helmet|Safari hat|Boonie hat|Tricorn|Bicorne|Chullo|Tam o' shanter|Glengarry|Balmoral|Caubeen|
  Coonskin cap|Daniel Boone hat|Conical hat|Rice hat|Coolie hat|Akubra|Stetson|Ten-gallon hat|Gambler hat|
  Jester hat|Dunce cap|Foil hat|Tinfoil hat|Propeller beanie|Propeller hat|Beer hat|Drinking hat|
  Mining helmet|Welding helmet|Football helmet|Hockey helmet|Fencing mask|Gas mask|Dive helmet|Diving helmet|
  Mitre|Biretta|Zucchetto|Camauro|Taqiyah|Kufi|Topi|Dhaka topi|Sindhi topi|Karakul|Jinnah cap|Kalpak|
  Papakha|Bashlyk|Tarboosh|Shayla|Khimar|Chador|Al-amira|Wimple|Coif|Snood|Durag|Wave cap`,
 deep: `Capirote|Cocked hat|Montera|Tyrolean hat|Alpine hat|Bavarian hat|Cossack hat|Astrakhan|Puggaree|
  Salakot|Kasa|Jingasa|Kabuto|Pickelhaube|Morion|Sallet|Bascinet|Barbute|Great helm|Kettle hat|Burgonet|
  Armet|Close helm|Spangenhelm|Phrygian cap|Liberty cap|Pileus|Petasos|Galea|Cassis|Nemesis|Nemes|Pschent|
  Khepresh|Atef|Hedjet|Deshret|Shenty|Tupilak|Kokolik|Chupalla|Vueltiao|Breton|Cartwheel hat|Picture hat|
  Gainsborough hat|Mushroom hat|Slouch hat|Campaign hat|Mountie hat|Forage cap|Garrison cap|Side cap|Overseas cap|
  Peaked cap|Combination cap|Mariner's cap|Greek fisherman's cap|Skipper cap|Breton cap|Fiddler cap|
  Toque|Toque blanche|Calotte|Capotain|Pilgrim hat|Cavalier hat|Musketeer hat|Beefeater hat|Tudor bonnet|
  Flat mortarboard|Mob cap|Poke bonnet|Sunbonnet|Calash|Gibus|Opera hat|Chapeau bras|Coronet|Circlet|
  Mantilla|Babushka|Kerchief|Patka|Fifty|Rumal|Keski|Dumalla|Kullu topi|Bushahr topi|Rampur cap`,
 aliases: {
  'Baseball hat': 'Baseball cap', 'Ball cap': 'Baseball cap', 'Dad hat': 'Baseball cap', 'Cricket cap': 'Cap',
  'Woolly hat': 'Beanie', 'Woollen cap': 'Beanie', 'Knit cap': 'Beanie', 'Knit hat': 'Beanie', 'Toboggan': 'Beanie',
  'Safety helmet': 'Hard hat', 'Construction helmet': 'Hard hat', 'Crash helmet': 'Motorcycle helmet',
  'Bicycle helmet': 'Bike helmet', 'Cycle helmet': 'Bike helmet', 'Swim cap': 'Swimming cap', 'Bathing cap': 'Swimming cap',
  'Chefs hat': "Chef's hat", 'Chef hat': "Chef's hat", 'Cook hat': "Chef's hat", 'Toque': 'Toque',
  'Cowgirl hat': 'Cowboy hat', 'Western hat': 'Cowboy hat', 'Bowler': 'Bowler hat', 'Derby hat': 'Bowler hat',
  'Derby': 'Bowler hat', 'Topper': 'Top hat', 'Silk hat': 'Top hat', 'Stovepipe hat': 'Top hat',
  'Grad cap': 'Mortarboard', 'Academic cap': 'Mortarboard', 'Trencher': 'Mortarboard',
  'Yarmulke': 'Kippah', 'Kippa': 'Kippah', 'Shemagh': 'Keffiyeh', 'Kufiya': 'Keffiyeh', 'Ghutra': 'Keffiyeh',
  'Pagri': 'Pagdi', 'Turban': 'Turban', 'Safa': 'Safa', 'Dastar': 'Dastar', 'Kullu cap': 'Himachali cap',
  'Himachali topi': 'Himachali cap', 'Kullu topi': 'Kullu topi', 'Nepali topi': 'Dhaka topi',
  'Tricorne': 'Tricorn', 'Bicorne hat': 'Bicorne', 'Three-cornered hat': 'Tricorn',
  'Russian hat': 'Ushanka', 'Earflap hat': 'Trapper hat', 'Aviator hat': 'Trapper hat', 'Fudd hat': 'Trapper hat',
  'Beanie with pom pom': 'Bobble hat', 'Flatcap': 'Flat cap', 'Driver cap': 'Flat cap',
  'Ivy cap': 'Flat cap', 'Cabbie cap': 'Newsboy cap', 'Paperboy cap': 'Newsboy cap', 'Eight-panel cap': 'Newsboy cap',
  'Porkpie': 'Pork pie hat', 'Porkpie hat': 'Pork pie hat', 'Sherlock hat': 'Deerstalker',
  'Vietnamese hat': 'Conical hat', 'Asian rice hat': 'Conical hat', 'Non la': 'Conical hat',
  'Sunhat': 'Sun hat', 'Beach hat': 'Sun hat', 'Floppy hat': 'Sun hat', 'Garden hat': 'Sun hat',
  'Raccoon hat': 'Coonskin cap', 'Davy Crockett hat': 'Coonskin cap', 'Tin foil hat': 'Tinfoil hat',
  'Ghoonghat': 'Veil', 'Bridal veil': 'Veil', 'Burka': 'Burqa', 'Burkha': 'Burqa', 'Hijab scarf': 'Hijab',
  'Head scarf': 'Headscarf', 'Hair band': 'Hairband', 'Ear muffs': 'Earmuffs', 'Ski mask': 'Balaclava',
  'Tam': "Tam o' shanter", 'Tammy': "Tam o' shanter", 'Tudor hat': 'Tudor bonnet', 'Bishops mitre': 'Mitre',
  'Miter': 'Mitre', 'Pope hat': 'Mitre', 'Cardinal hat': 'Biretta', 'Skull cap': 'Skullcap',
  'Nurses cap': "Nurse's cap", 'Cone hat': 'Party hat', 'Birthday hat': 'Party hat', 'Birthday cap': 'Party hat',
  'Maid cap': 'Mob cap', 'Amish bonnet': 'Bonnet', 'Do-rag': 'Durag', 'Doo-rag': 'Durag',
  'Gandhi topi': 'Gandhi cap', 'Nehru topi': 'Nehru cap', 'Astronaut': 'Space helmet', 'Sun-visor': 'Sun visor'
 }
};
