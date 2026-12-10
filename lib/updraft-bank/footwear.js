export default {
 id: 'footwear',
 title: 'Name a type of footwear',
 icon: '👟',
 note: 'Shoes, boots, sandals, heels or traditional styles.',
 common: `Shoes|Sneakers|Boots|Sandals|Slippers|Flip-flops|Heels|High heels|Loafers|Flats|Crocs|Clogs|Running shoes|
  Trainers|Canvas shoes|School shoes|Sports shoes|Socks|Jutti|Kolhapuri|Chappals|Wedges|Stilettos|Ankle boots|
  Work boots|Hiking boots|Rain boots|Wellingtons|Football boots|Cleats|Ballet flats|Moccasins|Oxfords|Brogues`,
 uncommon: `Platform shoes|Pump|Court shoes|Mary Janes|Slingbacks|Mules|Espadrilles|Slides|Sliders|Floaters|Gladiator sandals|
  Combat boots|Chelsea boots|Cowboy boots|Knee-high boots|Thigh-high boots|Riding boots|Snow boots|Ski boots|
  Ugg boots|Rubber boots|Gumboots|Steel-toe boots|Basketball shoes|Tennis shoes|Walking shoes|Trail shoes|
  Cross-trainers|Skate shoes|Bowling shoes|Golf shoes|Cycling shoes|Climbing shoes|Spikes|Track shoes|
  High-tops|Low-tops|Slip-ons|Boat shoes|Deck shoes|Driving shoes|Monk straps|Derby shoes|Penny loafers|
  Tassel loafers|Kitten heels|Block heels|Cone heels|Wedge heels|Peep toes|Open-toe shoes|Jelly shoes|
  Mojari|Nagrai|Peshawari chappal|Khadau|Paduka|House slippers|Bedroom slippers|Water shoes|Aqua shoes`,
 rare: `Desert boots|Chukka boots|Jodhpur boots|Wellington boots|Engineer boots|Rigger boots|Logger boots|Motorbike boots|
  Waders|Galoshes|Overshoes|Snowshoes|Crampons|Ice skates|Roller skates|Inline skates|Rollerblades|Heelys|
  Pointe shoes|Ballet slippers|Tap shoes|Jazz shoes|Dance shoes|Boxing boots|Wrestling shoes|Weightlifting shoes|
  Cricket spikes|Rugby boots|Astroturf boots|Barefoot shoes|Minimalist shoes|Toe shoes|Vibram FiveFingers|
  Orthopaedic shoes|Sabot|Wooden shoes|Geta|Zori|Waraji|Okobo|Tabi|Jika-tabi|Huaraches|Alpargatas|
  Babouche|Khussa|Tilla jutti|Chappal|Bata|Paragon|Saddle shoes|Spectator shoes|Wingtips|
  Brogue boots|T-strap shoes|D'Orsay pumps|Chunky sneakers|Dad shoes|Plimsolls|Keds|Converse|Vans|Jordans`,
 deep: `Blucher|Balmoral|Wholecut|Cap-toe|Plain-toe|Split-toe|Apron-toe|Double monk|Single monk|Belgian loafers|
  Venetian loafers|Bit loafers|Gucci loafers|Horsebit loafers|Espadrille wedges|Flatforms|Creepers|Brothel creepers|
  Duck boots|Bean boots|Muck boots|Mukluks|Kamik|Valenki|Opanci|Opanak|Pampooties|Turnshoes|Poulaines|Crakows|
  Chopines|Pattens|Cothurnus|Caligae|Calceus|Birkenstocks|Tevas|Chacos|Crocs clogs|Bucks|White bucks|
  Dirty bucks|Saddle oxfords|Ghillies|Ghillie brogues|Opera pumps|Court pumps|Evening slippers|Albert slippers|
  Velvet slippers|Moccasin slippers|Scuffs|Booties|Baby booties|Pre-walkers|Sock shoes|Knit sneakers|Moon boots|
  Space boots|Diving boots|Fin|Swim fins|Flippers|Spurs|Boot spurs|Overshoe|Spats|Gaiters|Leggings`,
 aliases: {
  'Shoe': 'Shoes', 'Sneaker': 'Sneakers', 'Boot': 'Boots', 'Sandal': 'Sandals', 'Slipper': 'Slippers',
  'Heel': 'Heels', 'Loafer': 'Loafers', 'Flat': 'Flats', 'Trainer': 'Trainers', 'Clog': 'Clogs',
  'Flip flop': 'Flip-flops', 'Hawai chappal': 'Flip-flops', 'Hawaii chappal': 'Flip-flops', 'Rubber slippers': 'Flip-flops',
  'Wellies': 'Wellingtons', 'Wellington': 'Wellingtons', 'Rainboot': 'Rain boots', 'Gum boot': 'Gumboots',
  'Soccer cleats': 'Cleats', 'Football shoes': 'Football boots', 'Soccer shoes': 'Football boots',
  'Runner': 'Running shoes', 'Joggers': 'Running shoes', 'Gym shoes': 'Trainers', 'Athletic shoes': 'Sports shoes',
  'Ballerinas': 'Ballet flats', 'Bellies': 'Ballet flats', 'Ballet shoes': 'Ballet flats', 'Dolly shoes': 'Ballet flats',
  'Stiletto': 'Stilettos', 'Stiletto heels': 'Stilettos', 'Wedge': 'Wedges', 'Platform heels': 'Platform shoes',
  'Platforms': 'Platform shoes', 'Pumps': 'Pump', 'Mary Jane': 'Mary Janes', 'Slingback': 'Slingbacks',
  'Mule': 'Mules', 'Espadrille': 'Espadrilles', 'Slide': 'Slides', 'Pool slides': 'Slides', 'Floater': 'Floaters',
  'Gladiators': 'Gladiator sandals', 'Strappy sandals': 'Gladiator sandals',
  'Uggs': 'Ugg boots', 'Sheepskin boots': 'Ugg boots', 'Doc Martens': 'Combat boots', 'Army boots': 'Combat boots',
  'Western boots': 'Cowboy boots', 'Workboot': 'Work boots', 'Safety boots': 'Steel-toe boots', 'Safety shoes': 'Steel-toe boots',
  'Kolhapuri chappal': 'Kolhapuri', 'Kolhapuri chappals': 'Kolhapuri', 'Kolhapuris': 'Kolhapuri',
  'Juti': 'Jutti', 'Juttis': 'Jutti', 'Mojri': 'Mojari', 'Punjabi jutti': 'Jutti',
  'Oxford shoes': 'Oxfords', 'Brogue': 'Brogues', 'Wingtip': 'Wingtips', 'Derby': 'Derby shoes', 'Derbies': 'Derby shoes',
  'Monk strap': 'Monk straps', 'Topsiders': 'Boat shoes', 'Deckies': 'Deck shoes',
  'High tops': 'High-tops', 'Hi-tops': 'High-tops', 'Low tops': 'Low-tops', 'Slip ons': 'Slip-ons',
  'Peep-toe heels': 'Peep toes', 'Peep toe': 'Peep toes', 'Kitten heel': 'Kitten heels', 'Block heel': 'Block heels',
  'Birks': 'Birkenstocks', 'Birkenstock': 'Birkenstocks', 'Air Jordans': 'Jordans', 'Chucks': 'Converse',
  'Wooden clogs': 'Sabot', 'Sabots': 'Sabot', 'Japanese sandals': 'Geta', 'Split-toe shoes': 'Tabi',
  'Roller skate': 'Roller skates', 'Rollerblade': 'Rollerblades', 'Ice skate': 'Ice skates',
  'Five fingers': 'Vibram FiveFingers', 'FiveFingers': 'Vibram FiveFingers', 'Toe shoe': 'Toe shoes',
  'Orthopedic shoes': 'Orthopaedic shoes', 'Dance slippers': 'Ballet slippers', 'Pointe': 'Pointe shoes',
  'Air Force 1': 'Sneakers', 'Chappals': 'Chappals', 'Sandalwood clogs': 'Khadau', 'Wooden sandals': 'Khadau'
 }
};
