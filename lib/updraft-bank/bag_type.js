export default {
 id: 'bag_type',
 title: 'Name a type of bag',
 icon: '👜',
 note: 'Handbags, luggage, backpacks, sacks or pouches.',
 common: `Handbag|Backpack|School bag|Suitcase|Luggage|Tote bag|Purse|Wallet|Duffel bag|Plastic bag|Paper bag|
  Shopping bag|Grocery bag|Sling bag|Laptop bag|Gym bag|Briefcase|Clutch|Pouch|Satchel|Messenger bag|
  Garbage bag|Trash bag|Laundry bag|Ziploc bag|Lunch bag|Camera bag|Travel bag|Potli|Jhola`,
 uncommon: `Crossbody bag|Shoulder bag|Fanny pack|Waist bag|Belt bag|Rucksack|Knapsack|Haversack|Daypack|
  Carry-on|Cabin bag|Trolley bag|Garment bag|Suit bag|Holdall|Bookbag|Tote|Beach bag|Diaper bag|
  Nappy bag|Makeup bag|Cosmetic bag|Toiletry bag|Dopp kit|Pencil case|Coin purse|Wristlet|Drawstring bag|
  Cooler bag|Insulated bag|Ice bag|Bean bag|Sandbag|Sleeping bag|Body bag|Mailbag|Saddlebag|Golf bag|
  Bowling bag|Tennis bag|Kit bag|Tool bag|Doctor's bag|Gladstone bag|Carpet bag|Gunny bag|Jute bag|Cloth bag|
  Reusable bag|Gift bag|Goodie bag|Paper sack|Sack|Tea bag|Punching bag|Airbag`,
 rare: `Baguette bag|Hobo bag|Bucket bag|Barrel bag|Bowling purse|Box bag|Frame bag|Envelope clutch|
  Minaudiere|Wrist bag|Baton bag|Camera backpack|Dry bag|Waterproof bag|Compression sack|Stuff sack|Bivy bag|
  Hydration pack|CamelBak|Fanny pouch|Chest bag|Holster bag|Cross-body|Mini backpack|Convertible bag|
  Weekender bag|Overnight bag|Hatbox|Vanity case|Train case|Attaché case|Portfolio|Folio|Dispatch bag|
  Courier bag|Pannier|Tank bag|Tail bag|Handlebar bag|Bike bag|Ski bag|Boot bag|Board bag|Surfboard bag|
  Guitar case|Violin case|Weapon bag|Rifle bag|Range bag|Tactical backpack|Bug-out bag|Go bag|Emergency bag|
  First aid bag|Feedbag|Nosebag|Wineskin|Bota bag|Hot water bag|Ice pack|Colostomy bag|Catheter bag|IV bag|
  Blood bag|Vacuum bag|Dust bag|Filter bag|Piping bag|Pastry bag|Muslin bag|Mesh bag|String bag|Net bag`,
 deep: `Birkin|Kelly bag|Speedy|Neverfull|Tote-pack|Doctor bag|Reticule|Chatelaine|Sporran|Pouch bag|
  Kangaroo pouch|Sling pack|Rigger's bag|Sailbag|Sea bag|Barrell bag|Bellows bag|Accordion bag|
  Canteen bag|Circle bag|Half-moon bag|Crescent bag|Trapeze bag|Boxy bag|East-west bag|North-south bag|
  Shopper|Market bag|Bilum|Kete|Mochila|Furoshiki|Kinchaku|Kaban|Randoseru|Sachel|Rucksac|Bota|Valise|
  Portmanteau|Gladstone|Steamer trunk|Trunk|Footlocker|Chest|Coffer|Box|Caddy|Tackle box|
  Gunny sack|Burlap sack|Hessian sack|Thaila|Batua|Gathri|Potli bag|Bori|Katta|
  Duffle coat bag|Chaff bag|Flour sack|Grain sack|Mail pouch|Diplomatic pouch|Money bag|Swag bag|Loot bag|
  Ditty bag|Reticule purse|Miser's purse|Change purse|Kiss-lock purse|Snap purse|Airsickness bag|Sick bag|
  Vomit bag|Barf bag|Doggie bag|Doggy bag|Takeout bag|Tiffin bag|Lunchbox|Chiller bag|Biohazard bag|Specimen bag`,
 aliases: {
  'Ruck sack': 'Rucksack', 'Back pack': 'Backpack', 'Hand bag': 'Handbag', 'Pocketbook': 'Handbag',
  'Lady bag': 'Handbag', 'Duffle bag': 'Duffel bag', 'Hold all': 'Holdall', 'Duffle': 'Duffel bag',
  'Waist pouch': 'Fanny pack', 'Bum bag': 'Fanny pack', 'Bumbag': 'Fanny pack', 'Sling': 'Sling bag', 'Cross body bag': 'Crossbody bag',
  'Trolley': 'Trolley bag', 'Rolling suitcase': 'Trolley bag', 'Carry on': 'Carry-on', 'Cabin luggage': 'Cabin bag',
  'Check-in bag': 'Suitcase', 'Check in bag': 'Suitcase', 'Brief case': 'Briefcase', 'Attache': 'Attaché case',
  'Attache case': 'Attaché case', 'Polythene bag': 'Plastic bag', 'Poly bag': 'Plastic bag', 'Carry bag': 'Shopping bag',
  'Carrier bag': 'Shopping bag', 'Bin bag': 'Garbage bag', 'Rubbish bag': 'Garbage bag', 'Trashcan liner': 'Garbage bag',
  'Ziplock': 'Ziploc bag', 'Zip lock bag': 'Ziploc bag', 'Zipper bag': 'Ziploc bag', 'Sandwich bag': 'Ziploc bag',
  'Book bag': 'Bookbag', 'Diaper': 'Diaper bag', 'Nappy': 'Nappy bag', 'Baby bag': 'Diaper bag',
  'Make-up bag': 'Makeup bag', 'Vanity bag': 'Makeup bag', 'Wash bag': 'Toiletry bag', 'Shaving kit': 'Dopp kit',
  'Pencil pouch': 'Pencil case', 'Punch bag': 'Punching bag', 'Heavy bag': 'Punching bag', 'Speed bag': 'Punching bag',
  'Air bag': 'Airbag', 'Teabag': 'Tea bag', 'Sackcloth': 'Gunny sack', 'Burlap bag': 'Burlap sack',
  'Bora': 'Bori', 'Thaili': 'Thaila', 'Batwa': 'Batua', 'Potli purse': 'Potli',
  'Lunch box': 'Lunchbox', 'Tiffin carrier': 'Tiffin bag', 'Cool bag': 'Cooler bag', 'Thermal bag': 'Insulated bag',
  'Beanbag': 'Bean bag', 'Sand bag': 'Sandbag', 'Sleeping sack': 'Sleeping bag', 'Hot water bottle': 'Hot water bag',
  'Pastry cone': 'Piping bag', 'Icing bag': 'Piping bag', 'Sickbag': 'Sick bag', 'Airsick bag': 'Airsickness bag',
  'Giftwrap bag': 'Gift bag', 'Lootbag': 'Loot bag', 'Party bag': 'Goodie bag', 'Favour bag': 'Goodie bag',
  'Money pouch': 'Money bag', 'Coin bag': 'Coin purse', 'Change bag': 'Change purse', 'Saddle bag': 'Saddlebag',
  'Mail bag': 'Mailbag', 'Kit-bag': 'Kit bag', 'School backpack': 'School bag', 'College bag': 'Backpack',
  'Office bag': 'Laptop bag', 'Computer bag': 'Laptop bag', 'Note book bag': 'Laptop bag',
  'Tote-bag': 'Tote bag', 'Canvas tote': 'Tote bag', 'Drawstring pouch': 'Drawstring bag', 'Gym sack': 'Drawstring bag',
  'Overnighter': 'Overnight bag', 'Weekender': 'Weekender bag', 'Golf club bag': 'Golf bag'
 }
};
