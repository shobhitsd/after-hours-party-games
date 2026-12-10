export default {
 id: 'pet_care',
 title: 'Name something used for a pet',
 icon: '🐾',
 note: 'From leash, collar and kibble to litter box, crate and nail clippers.',
 common: `Leash|Collar|Food bowl|Water bowl|Pet food|Dog food|Cat food|Kibble|Treats|
  Toy|Chew toy|Bed|Dog bed|Cat bed|Crate|Carrier|Litter box|Cat litter|Brush|
  Shampoo|Nail clippers|Name tag|Harness|Scoop|Poop bags|Aquarium|Fish tank|
  Bird cage|Scratching post|Ball`,
 uncommon: `Cat tree|Litter scoop|Pet wipes|Toothbrush|Toothpaste|Flea collar|Flea shampoo|
  Tick remover|Dewormer|Heartworm pill|Pet insurance|Microchip|Vaccination|
  Training pads|Puppy pads|Pee pads|Playpen|Baby gate|Pet gate|Pet door|Doggy door|
  Flap|Water fountain|Automatic feeder|Slow feeder|Lick mat|Kong|Squeaky toy|
  Rope toy|Frisbee|Tennis ball|Laser pointer|Feather wand|Catnip|Fish food|
  Water conditioner|Filter|Heater|Air pump|Gravel|Birdseed|Cuttlebone|Perch|
  Hamster wheel|Water bottle|Bedding|Wood shavings|Hay|Pellet food|Grooming glove|
  Deshedding brush|Furminator|Comb|Ear cleaner|Eye wipes|Sweater|Raincoat`,
 rare: `Muzzle|Head halter|Gentle leader|Slip lead|Retractable leash|Long line|
  Martingale collar|Breakaway collar|Bell collar|GPS tracker|AirTag collar|
  Elevated bowl|Travel bowl|Collapsible bowl|Gravity feeder|Smart feeder|
  Microchip feeder|Treat dispenser|Puzzle toy|Snuffle mat|Flirt pole|Tug toy|
  Plush toy|Tunnel|Cat tunnel|Window perch|Cat hammock|Heated bed|Cooling mat|
  Crate pad|Kennel|Airline carrier|Backpack carrier|Pet stroller|Car seat cover|
  Dog seatbelt|Booster seat|Ramp|Pet stairs|Paw balm|Paw washer|Mud buster|
  Dog boots|Booties|Life jacket|Cooling vest|ThunderShirt|Calming collar|
  Pheromone diffuser|Bitter apple spray|Stain remover|Odor eliminator|Enzyme cleaner|
  Lint roller|Slicker brush|Pin brush|Undercoat rake|Dematting tool|Grooming scissors|
  Dremel|Nail grinder|Styptic powder|Blow dryer|Bathing tether|Hair catcher|
  Terrarium|Heat lamp|UVB bulb|Basking rock|Hide box|Substrate|Thermometer|
  Hygrometer|Siphon|Algae scraper|Fish net|Gravel vacuum|Test kit|Ammonia tester`,
 deep: `Clicker|Treat pouch|Training whistle|Dog whistle|Ultrasonic whistle|E-collar|
  Shock collar|Vibration collar|Bark collar|Cone of shame|Elizabethan collar|
  Recovery suit|Surgery onesie|Belly band|Dog diaper|Doggie diaper|Sanitary pants|
  Whelping box|Heat pad|Bottle feeder|Nursing bottle|Milk replacer|KMR|
  Probiotic powder|Joint supplement|Glucosamine|Salmon oil|Fish oil|Pumpkin puree|
  Bully stick|Yak chew|Himalayan dog chew|Rawhide|Antler|Deer antler|Pig ear|
  Cow hoof|Dental chew|Greenies|Freeze-dried liver|Pill pocket|Pill crusher|
  Syringe|Oral syringe|Dosing syringe|Glucose meter|Insulin pen|Nebulizer|
  Inhaler spacer|Wheelchair|Dog wheelchair|Slings|Lift harness|Reflective vest|
  LED collar|Light-up leash|ID capsule|License tag|Rabies tag|Tattoo ink|
  Hoof pick|Curry comb|Dandy brush|Mane comb|Fly mask|Fly spray|Saddle pad|
  Salt lick|Mineral block|Millet spray|Cuttlefish bone|Foraging toy|Bird bath|
  Nesting box|Brooder|Incubator|Egg candler|Cricket keeper|Calcium dust|
  Vitamin D3 dust|Mist bottle|Fogger|Water dish|Reptile carpet|Coconut fiber|
  Sphagnum moss|Driftwood|Cork bark|Tongs|Feeding tweezers|Terrarium lock|
  Cage liner|Newspaper liner|Corner litter pan|Hay rack|Salt wheel|Exercise ball|
  Hamster ball|Chew stick|Applewood stick|Lava ledge|Dust bath|Chinchilla sand|
  Sand bath|Litter mat|Self-cleaning litter box|Litter Genie|Diaper pail|
  Pooper scooper|Waste station|Compostable bags|Dog house|Kennel cover`,
 aliases: {
  'Dog leash': 'Leash', 'Lead': 'Leash', 'Dog lead': 'Leash', 'Dog collar': 'Collar',
  'Cat collar': 'Collar', 'Bowl': 'Food bowl', 'Dog bowl': 'Food bowl', 'Cat bowl': 'Food bowl',
  'Drinking bowl': 'Water bowl', 'Dog treats': 'Treats', 'Cat treats': 'Treats',
  'Biscuits': 'Treats', 'Dog biscuits': 'Treats', 'Dry food': 'Kibble', 'Wet food': 'Pet food',
  'Canned food': 'Pet food', 'Pet toys': 'Toy', 'Dog toy': 'Toy', 'Cat toy': 'Toy',
  'Dog crate': 'Crate', 'Travel crate': 'Crate', 'Pet carrier': 'Carrier',
  'Cat carrier': 'Carrier', 'Dog carrier': 'Carrier', 'Litter tray': 'Litter box',
  'Litter pan': 'Litter box', 'Kitty litter': 'Cat litter', 'Litter': 'Cat litter',
  'Dog brush': 'Brush', 'Cat brush': 'Brush', 'Pet brush': 'Brush', 'Dog shampoo': 'Shampoo',
  'Pet shampoo': 'Shampoo', 'Nail trimmer': 'Nail clippers', 'Claw clippers': 'Nail clippers',
  'ID tag': 'Name tag', 'Collar tag': 'Name tag', 'Dog tag': 'Name tag',
  'Dog harness': 'Harness', 'Cat harness': 'Harness', 'Waste bags': 'Poop bags',
  'Doggy bags': 'Poop bags', 'Doggie bags': 'Poop bags', 'Poop scoop': 'Pooper scooper',
  'Fishbowl': 'Fish tank', 'Fish bowl': 'Fish tank', 'Birdcage': 'Bird cage',
  'Scratch post': 'Scratching post', 'Scratcher': 'Scratching post', 'Cat scratcher': 'Scratching post',
  'Cat condo': 'Cat tree', 'Cat tower': 'Cat tree', 'Pee pad': 'Pee pads',
  'Puppy pad': 'Puppy pads', 'Dog sweater': 'Sweater', 'Dog coat': 'Raincoat',
  'Dog jacket': 'Raincoat', 'Cone': 'Elizabethan collar', 'E collar': 'E-collar',
  'Pet bed': 'Bed', 'Flea medicine': 'Flea collar', 'Tick medicine': 'Tick remover',
  'Chew bone': 'Chew toy', 'Bone': 'Chew toy', 'Squeaker toy': 'Squeaky toy',
  'Laser toy': 'Laser pointer', 'Wand toy': 'Feather wand', 'Catnip toy': 'Catnip',
  'Aquarium filter': 'Filter', 'Fish tank filter': 'Filter', 'Aquarium heater': 'Heater',
  'Bird food': 'Birdseed', 'Hamster cage': 'Playpen', 'Guinea pig hay': 'Hay',
  'Rabbit hay': 'Hay', 'Pet hair roller': 'Lint roller', 'Dog toothpaste': 'Toothpaste',
  'Dog toothbrush': 'Toothbrush', 'Pet fountain': 'Water fountain', 'Cat fountain': 'Water fountain',
  'Microchipping': 'Microchip', 'Chip': 'Microchip', 'Dog house': 'Doghouse'
 }
};
