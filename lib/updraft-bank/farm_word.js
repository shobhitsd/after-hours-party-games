export default {
 id: 'farm_word',
 title: 'Name something on a farm',
 icon: '🚜',
 note: 'Animals, crops, tools, buildings or farm life.',
 common: `Cow|Pig|Chicken|Hen|Rooster|Sheep|Goat|Horse|Duck|Dog|Cat|Tractor|Barn|Field|Crop|Wheat|Corn|Rice|Milk|
  Egg|Hay|Straw|Mud|Fence|Farmer|Plough|Shovel|Spade|Rake|Hoe|Bucket|Water|Pond|Well|Tree|Apple|Potato|
  Tomato|Onion|Sheepdog|Goat milk|Bull|Ox|Buffalo|Donkey|Mule`,
 uncommon: `Silo|Stable|Coop|Chicken coop|Pigsty|Pen|Pasture|Meadow|Orchard|Greenhouse|Windmill|Scarecrow|Wheelbarrow|
  Pitchfork|Sickle|Scythe|Combine harvester|Harvester|Trailer|Wagon|Cart|Bullock cart|Trough|Water trough|Feed|
  Fodder|Haystack|Hay bale|Bale|Manure|Fertiliser|Compost|Soil|Dirt|Seed|Seeds|Sprout|Harvest|Irrigation|
  Sprinkler|Tubewell|Canal|Pump|Ditch|Hedge|Gate|Barbed wire|Paddock|Corral|Shed|Tool shed|Farmhouse|Dairy|
  Butter|Cheese|Honey|Beehive|Beekeeper|Goose|Turkey|Rabbit|Lamb|Calf|Piglet|Chick|Foal|Kid|Duckling|Colt|
  Wool|Leather|Feather|Cotton|Sugarcane|Soybean|Barley|Oats|Millet|Bajra|Jowar|Mustard`,
 rare: `Poultry|Livestock|Cattle|Herd|Flock|Swine|Boar|Sow|Ewe|Ram|Mare|Stallion|Gelding|Filly|Heifer|Steer|
  Dairy cow|Milking machine|Churn|Milk can|Egg carton|Incubator|Brooder|Roost|Perch|Nest box|Grain|Sorghum|
  Rye|Flax|Hemp|Clover|Alfalfa|Silage|Bran|Chaff|Husk|Threshing floor|Thresher|Winnowing fan|Seeder|Seed drill|
  Cultivator|Tiller|Rotavator|Harrow|Baler|Sprayer|Mower|Shears|Sheep shears|Branding iron|Halter|Bridle|Saddle|
  Stirrup|Horseshoe|Yoke|Reins|Harness|Cartwheel|Spoke|Axle|Wooden fence|Electric fence|Post|Stake|
  Solar pump|Windpump|Borewell|Cistern|Rainwater tank|Granary|Storehouse|Root cellar|Smokehouse|Cold storage|
  Mandi|Produce|Vegetable patch|Kitchen garden|Raised bed|Trellis|Vineyard|Tea garden|Coffee plantation|Paddy|
  Paddy field|Terrace|Furrow|Row|Ridge`,
 deep: `Apiary|Hutch|Warren|Dovecote|Loft|Cote|Byre|Cowshed|Shippon|Manger|Stall|Box stall|Loose box|Tack room|
  Feed room|Milking parlour|Bulk tank|Milk churn|Cream separator|Pasteuriser|Calf hutch|Farrowing crate|
  Shearing shed|Wool press|Dip|Sheep dip|Footbath|Currying comb|Dandy brush|Hoof pick|Farrier|Veterinarian|
  Agronomist|Sharecropper|Tenant farmer|Rancher|Herdsman|Shepherd|Swineherd|Cowherd|Goatherd|Dairymaid|
  Farmhand|Ploughman|Reaper|Gleaner|Threshing machine|Swather|Windrower|Tedder|Forage harvester|
  Chisel plough|Mouldboard plough|Disc harrow|Subsoiler|Cultipacker|Broadcast spreader|Manure spreader|
  Slurry tanker|Crop duster|Center pivot|Drip irrigation|Check dam|Bund|Kharif|Rabi|Zaid|Fallow|Cover crop|
  Green manure|Crop rotation|Intercropping|Monoculture|Polyculture|Hydroponics|Aquaponics|Permaculture|
  Vermicompost|Humus|Loam|Topsoil|Subsoil|Kuchcha road|Machan|Kothar|Bhoosa|Khad|Cow dung|Dung cake|
  Upla|Kanda|Sarson|Ganna|Dhan|Gehu`,
 aliases: {
  'Plow': 'Plough', 'Hal': 'Plough', 'Chisel plow': 'Chisel plough', 'Moldboard plow': 'Mouldboard plough',
  'Mouldboard plow': 'Mouldboard plough', 'Cock': 'Rooster', 'Cockerel': 'Rooster', 'Fowl': 'Chicken',
  'Chicks': 'Chick', 'Eggs': 'Egg', 'Cows': 'Cow', 'Pigs': 'Pig', 'Hens': 'Hen', 'Goats': 'Goat',
  'Horses': 'Horse', 'Ducks': 'Duck', 'Sheepdog': 'Sheepdog', 'Collie': 'Sheepdog', 'Farm dog': 'Dog',
  'Barn cat': 'Cat', 'House': 'Farmhouse', 'Farm house': 'Farmhouse', 'Henhouse': 'Chicken coop',
  'Hen house': 'Chicken coop', 'Pig pen': 'Pigsty', 'Hog pen': 'Pigsty', 'Sty': 'Pigsty',
  'Haybale': 'Hay bale', 'Bale of hay': 'Hay bale', 'Straw bale': 'Bale', 'Hay stack': 'Haystack',
  'Combine': 'Combine harvester', 'Fertilizer': 'Fertiliser', 'Dung': 'Manure', 'Gobar': 'Cow dung',
  'Dung cakes': 'Dung cake', 'Tube well': 'Tubewell', 'Bore well': 'Borewell', 'Hand pump': 'Pump',
  'Rice paddy': 'Paddy field', 'Rice field': 'Paddy field', 'Cornfield': 'Corn', 'Maize': 'Corn',
  'Wheat field': 'Wheat', 'Sugar cane': 'Sugarcane', 'Soya': 'Soybean', 'Soya bean': 'Soybean',
  'Bee hive': 'Beehive', 'Apiaries': 'Apiary', 'Rabbit hutch': 'Hutch', 'Milking parlor': 'Milking parlour',
  'Scare crow': 'Scarecrow', 'Wheel barrow': 'Wheelbarrow', 'Pitch fork': 'Pitchfork',
  'Hansiya': 'Sickle', 'Daranti': 'Sickle', 'Fawda': 'Spade', 'Phawda': 'Spade', 'Belcha': 'Shovel',
  'Khurpi': 'Hoe', 'Bailgaadi': 'Bullock cart', 'Ox cart': 'Bullock cart', 'Oxcart': 'Bullock cart',
  'Tractor trailer': 'Trailer', 'Waggon': 'Wagon', 'Paddock': 'Paddock', 'Field fence': 'Fence',
  'Vet': 'Veterinarian', 'Watering trough': 'Water trough', 'Feeding trough': 'Trough',
  'Milk pail': 'Bucket', 'Pail': 'Bucket', 'Milk jug': 'Milk can', 'Bhusa': 'Bhoosa',
  'Grain silo': 'Silo', 'Crop duster plane': 'Crop duster', 'Rototiller': 'Rotavator',
  'Water mill': 'Windmill', 'Water pump': 'Pump', 'Veggie patch': 'Vegetable patch', 'Garden': 'Kitchen garden'
 }
};
