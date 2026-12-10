export default {
 id: 'camping_item',
 title: 'Name something for camping or hiking',
 icon: '⛺',
 note: 'Tents, gear, trail tools, cooking or safety kit.',
 common: `Tent|Sleeping bag|Backpack|Torch|Flashlight|Campfire|Compass|Map|Water bottle|First aid kit|Matches|Lighter|
  Lantern|Hiking boots|Sunscreen|Bug spray|Rope|Knife|Swiss army knife|Jacket|Raincoat|Sweater|Socks|Hat|Cap|
  Sunglasses|Food|Snacks|Trail mix|Marshmallows|Pillow|Blanket|Mat|Towel|Whistle|Binoculars|Trekking pole|Power bank`,
 uncommon: `Camping stove|Gas cylinder|Fuel canister|Sleeping pad|Air mattress|Tent pegs|Stakes|Mallet|Hammer|Tarpaulin|
  Hammock|Cooler|Thermos|Mess kit|Pan|Kettle|Mug|Plate|Spork|Water filter|Purification tablets|Headlamp|Carabiner|
  Paracord|Duct tape|Multi-tool|Axe|Hatchet|Saw|Folding saw|Shovel|Trowel|Firestarter|Flint|Kindling|Firewood|
  Charcoal|Mosquito net|Insect repellent|Thermal wear|Fleece|Windbreaker|Poncho|Gaiters|Gloves|Beanie|Dry bag|
  Compression sack|Daypack|Hydration bladder|CamelBak|GPS|Walkie-talkie|Solar charger|Toilet paper|Wet wipes|
  Hand sanitiser|Soap|Trash bag|Bear spray|Trekking shoes|Crampons|Ice axe|Bungee cord|Folding chair|Camp table`,
 rare: `Bivy sack|Groundsheet|Rainfly|Guy line|Guy rope|Tensioner|Ridge pole|Footprint|Sleeping bag liner|Quilt|
  Self-inflating pad|Foam pad|Isobutane canister|Alcohol stove|Wood stove|Esbit stove|Dutch oven|Skillet|
  Percolator|French press|Water bladder|Gravity filter|UV purifier|Straw filter|LifeStraw|Electrolytes|Energy gel|
  Energy bar|Freeze-dried meal|MRE|Beef jerky|Peanut butter|Oatmeal|Instant noodles|Maggi|Chai|Coffee|Hot chocolate|
  Bear canister|Dry sack|Pack cover|Rain cover|Waist pack|Fanny pack|Microspikes|Snowshoes|Helmet|Harness|
  Belay device|Chalk bag|Tick remover|Tweezers|Blister plaster|Moleskin|Bandage|Antiseptic|Painkiller|ORS|
  Snakebite kit|Emergency blanket|Space blanket|Signal mirror|Flare|Bear bell|Pepper spray|Camp shower|
  Biodegradable soap|Laundry line|Clothesline|Spade|Entrenching tool|Machete|Kukri|Whetstone|Magnesium rod`,
 deep: `Tarp shelter|A-frame tent|Geodesic tent|Dome tent|Tunnel tent|Bell tent|Tipi|Yurt|Ultralight tarp|Bug bivy|
  Underquilt|Topquilt|Tree straps|Whoopie slings|Toggle|Prusik knot|Bowline|Clove hitch|Taut-line hitch|
  Figure-eight knot|Topographic map|Contour map|Altimeter|Inclinometer|Pedometer|Pace counter|Ranger beads|
  Satellite messenger|PLB|EPIRB|Garmin inReach|Avalanche beacon|Probe|Snow shovel|Z-fold pad|Closed-cell pad|
  R-value|Titanium pot|Cozy|Pot lifter|Windscreen|Piezo igniter|Ferro rod|Char cloth|Tinderbox|Fatwood|Vaseline cotton|
  Cat hole trowel|Deuce of spades|Pee rag|Kula cloth|Pstyle|Shewee|Dromedary bag|Platypus|Sawyer Squeeze|Katadyn|
  Iodine tablets|Chlorine dioxide|Permethrin|DEET|Picaridin|Citronella|Head net|Gaiter straps|Liner socks|
  Merino wool|Base layer|Mid layer|Hardshell|Softshell|Down jacket|Puffy|Balaclava|Neck gaiter|Buff|Bandana|
  Klean Kanteen|Nalgene|Sigg|Swag|Bilby|Billycan|Kelly Kettle|Trangia|Jetboil|WhisperLite`,
 aliases: {
  'Rucksack': 'Backpack', 'Hiking bag': 'Backpack', 'Trekking bag': 'Backpack', 'Pack': 'Backpack',
  'Headtorch': 'Headlamp', 'Head torch': 'Headlamp', 'Head light': 'Headlamp', 'Walking stick': 'Trekking pole',
  'Hiking pole': 'Trekking pole', 'Walking pole': 'Trekking pole', 'Trekking poles': 'Trekking pole',
  'Pegs': 'Tent pegs', 'Tent stakes': 'Stakes', 'Tarp': 'Tarpaulin', 'Tirpal': 'Tarpaulin',
  'Pocket knife': 'Swiss army knife', 'Penknife': 'Knife', 'Multitool': 'Multi-tool', 'Leatherman': 'Multi-tool',
  'Camp stove': 'Camping stove', 'Portable stove': 'Camping stove', 'Gas stove': 'Camping stove',
  'Roll mat': 'Sleeping pad', 'Yoga mat': 'Sleeping pad', 'Camping mat': 'Sleeping pad', 'Ground pad': 'Sleeping pad',
  'Ground sheet': 'Groundsheet', 'Flysheet': 'Rainfly', 'Ground tarp': 'Footprint', 'Tent footprint': 'Footprint',
  'Fire starter': 'Firestarter', 'Ferrocerium rod': 'Ferro rod', 'Fire steel': 'Ferro rod', 'Flint and steel': 'Flint',
  'Mosquito spray': 'Bug spray', 'Repellent': 'Insect repellent', 'Odomos': 'Insect repellent', 'Mosquito repellent': 'Insect repellent',
  'Water purifier': 'Water filter', 'Water bottle': 'Water bottle', 'Flask': 'Thermos', 'Insulated bottle': 'Thermos',
  'Hand sanitizer': 'Hand sanitiser', 'Sanitiser': 'Hand sanitiser', 'Sanitizer': 'Hand sanitiser',
  'Garbage bag': 'Trash bag', 'Bin bag': 'Trash bag', 'Rubbish bag': 'Trash bag', 'Ziploc': 'Dry bag',
  'Thermal': 'Thermal wear', 'Thermals': 'Thermal wear', 'Rain jacket': 'Raincoat', 'Rain poncho': 'Poncho',
  'Woolly hat': 'Beanie', 'Monkey cap': 'Balaclava', 'First-aid kit': 'First aid kit', 'Medkit': 'First aid kit',
  'Walkie talkie': 'Walkie-talkie', 'Two-way radio': 'Walkie-talkie', 'Radio': 'Walkie-talkie',
  'Foil blanket': 'Emergency blanket', 'Mylar blanket': 'Space blanket', 'Thermal blanket': 'Emergency blanket',
  'Topo map': 'Topographic map', 'Bivvy': 'Bivy sack', 'Bivouac sack': 'Bivy sack', 'Bivy': 'Bivy sack',
  'Hydration pack': 'Hydration bladder', 'Water pouch': 'Hydration bladder', 'Boot': 'Hiking boots', 'Trek boots': 'Hiking boots',
  'Camp chair': 'Folding chair', 'Portable chair': 'Folding chair', 'Camping chair': 'Folding chair',
  'Campfire wood': 'Firewood', 'Logs': 'Firewood', 'Wood': 'Firewood', 'Matchbox': 'Matches',
  'Sunblock': 'Sunscreen', 'Sun cream': 'Sunscreen', 'Coolbox': 'Cooler', 'Ice box': 'Cooler',
  'Canteen': 'Water bottle', 'Noodles': 'Instant noodles', 'Jerky': 'Beef jerky', 'Ration pack': 'MRE',
  'Powerbank': 'Power bank', 'Portable charger': 'Power bank', 'Battery pack': 'Power bank',
  'Personal locator beacon': 'PLB', 'Bandaid': 'Bandage', 'Bandaids': 'Bandage', 'Plaster': 'Blister plaster',
  'Rope ladder': 'Paracord', 'Cord': 'Paracord', 'Guy lines': 'Guy line'
 }
};
