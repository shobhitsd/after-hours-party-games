export default {
 id: 'beach_item',
 title: 'Name something found at a beach',
 icon: '🏖️',
 note: 'Sand, waves, shells, beach gear, snacks or sea life.',
 common: `Sand|Water|Waves|Ocean|Sea|Seashell|Shell|Sunscreen|Towel|Umbrella|Sunglasses|Swimsuit|Flip-flops|Bucket|Spade|
  Beach ball|Surfboard|Crab|Starfish|Seagull|Palm tree|Coconut|Rocks|Pebbles|Sun|Sunburn|Bikini|Swimming trunks|
  Lifeguard|Sandcastle|Ice cream|Boat|Fish|Coral|Driftwood|Sunhat|Sun lounger|Shack`,
 uncommon: `Jellyfish|Seaweed|Kelp|Tide|High tide|Low tide|Shoreline|Coast|Dune|Sand dune|Pier|Boardwalk|Jetty|Lighthouse|
  Volleyball|Volleyball net|Frisbee|Paddleboard|Kayak|Jet ski|Snorkel|Fins|Goggles|Life jacket|Lifebuoy|Cooler|
  Picnic basket|Beach chair|Deck chair|Hammock|Beach mat|Sarong|Rash guard|Wetsuit|Boogie board|Bodyboard|Sand dollar|
  Conch|Clam|Mussel|Oyster|Hermit crab|Sea urchin|Sea turtle|Pelican|Sandpiper|Coconut water|Lemonade|Bhel puri|
  Corn on the cob|Kulfi|Footprints|Tan|Sunshade|Cabana|Beach hut|Parasol|Whistle|Binoculars|Rescue boat|
  Flamingo float|Pool noodle|Water bottle|Anchor|Rope|Buoy|Flag|Warning flag|Shark`,
 rare: `Sea glass|Anemone|Barnacle|Limpet|Whelk|Periwinkle|Cockle|Scallop|Razor clam|Horseshoe crab|Ghost crab|Sand flea|
  Sandhopper|Plankton|Cuttlefish bone|Sponge|Sea cucumber|Sandbar|Shoal|Lagoon|Cove|Inlet|Estuary|Tide pool|Rock pool|
  Rip current|Undertow|Breaker|Swell|Surf|Foam|Sea spray|Breakwater|Groin|Seawall|Promenade|Esplanade|Windbreak|
  Beach tent|Pop-up tent|Dry bag|Waterproof pouch|Skimboard|Windsurfer|Kitesurfing kite|Catamaran|Outrigger|Dinghy|
  Inflatable raft|Air mattress|Armbands|Swim ring|Diving mask|Earplugs|Nose clip|After-sun lotion|Lip balm|Aloe vera|
  Kaftan|Kites|Metal detector|Sieve|Shovel|Trowel|Ice box|Thermos|Portable speaker|Camel|Horse|Pony|Shaved ice|Gola|
  Chuski|Bhutta|Pani puri|Banana boat|Parasail|Speedboat`,
 deep: `Spindrift|Wrack|Bladderwrack|Neap tide|Spring tide|Littoral zone|Foreshore|Backshore|Swash|Backwash|Longshore drift|
  Tombolo|Spit|Barrier island|Berm|Cusps|Ripple marks|Fulgarite|Pumice|Ambergris|Nautilus|Cowrie|Abalone|Geoduck|
  Sand eel|Lugworm|Mole crab|Fiddler crab|Bluebottle|Portuguese man o' war|Stingray|Manta ray|Sea otter|Harbour seal|
  Cormorant|Tern|Oystercatcher|Turnstone|Plover|Curlew|Albatross|Gannet|Mangrove|Sea oats|Beach grass|Marram grass|
  Salt marsh|Mudflat|Bathing machine|Beachcomber|Flotsam|Jetsam|Message in a bottle|Tide table|Knot|Rigging|
  Mooring post|Cleat|Chock|Outrigger canoe|Dhow|Catboat|Panga|Torpedo buoy|Rescue tube|Spineboard|First aid kit|
  Zinc oxide|Nivea|Coconut oil|Tamarind|Raw mango|Nimbu pani|Nariyal pani|Chaas|Footwash|Shower|Changing room|Lockers|
  Beach towel|Turkish towel|Microfibre towel`,
 aliases: {
  'Beach umbrella': 'Umbrella',
  'Sun umbrella': 'Umbrella',
  'Shades': 'Sunglasses',
  'Sunnies': 'Sunglasses',
  'Bathing suit': 'Swimsuit',
  'Swimming costume': 'Swimsuit',
  'Swimwear': 'Swimsuit',
  'Swim trunks': 'Swimming trunks',
  'Trunks': 'Swimming trunks',
  'Chappals': 'Flip-flops',
  'Sliders': 'Flip-flops',
  'Sandals': 'Flip-flops',
  'Pail': 'Bucket',
  'Shovel and pail': 'Spade',
  'Beach shovel': 'Spade',
  'Sunblock': 'Sunscreen',
  'Sun cream': 'Sunscreen',
  'SPF': 'Sunscreen',
  'Sun lotion': 'Sunscreen',
  'Suntan lotion': 'Sunscreen',
  'Sun hat': 'Sunhat',
  'Straw hat': 'Sunhat',
  'Lounger': 'Sun lounger',
  'Beach lounger': 'Sun lounger',
  'Sunbed': 'Sun lounger',
  'Chaise longue': 'Sun lounger',
  'Beach shack': 'Shack',
  'Sea shell': 'Seashell',
  'Shells': 'Seashell',
  'Ocean waves': 'Waves',
  'Surfing board': 'Surfboard',
  'SUP': 'Paddleboard',
  'Stand-up paddleboard': 'Paddleboard',
  'Flippers': 'Fins',
  'Swim fins': 'Fins',
  'Snorkelling mask': 'Diving mask',
  'Snorkel mask': 'Diving mask',
  'Life vest': 'Life jacket',
  'Life preserver': 'Lifebuoy',
  'Life ring': 'Lifebuoy',
  'Ring buoy': 'Lifebuoy',
  'Chilly bin': 'Cooler',
  'Esky': 'Cooler',
  'Coolbox': 'Cooler',
  'Beach volleyball': 'Volleyball',
  'Conch shell': 'Conch',
  'Shankh': 'Conch',
  'Sea crab': 'Crab',
  'Kite': 'Kites',
  'Floaties': 'Armbands',
  'Water wings': 'Armbands',
  'Swim tube': 'Swim ring',
  'Inner tube': 'Swim ring',
  'Groyne': 'Groin',
  'Tidal pool': 'Tide pool',
  'Riptide': 'Rip current',
  'Sea foam': 'Foam',
  'Coconut drink': 'Coconut water',
  'Tender coconut': 'Coconut water',
  'Roasted corn': 'Bhutta',
  'Ice gola': 'Gola',
  'Barf ka gola': 'Gola',
  'Kala khatta': 'Gola',
  'Suntan': 'Tan',
  'Beach cabanas': 'Cabana',
  'Gazebo': 'Cabana',
  'Waverunner': 'Jet ski',
  'Sea-Doo': 'Jet ski',
  'Personal watercraft': 'Jet ski',
  'Skim board': 'Skimboard',
  'Boogie': 'Boogie board',
  'Kiteboard': 'Kitesurfing kite',
  'Man o war': 'Portuguese man o\' war',
  'Pebble': 'Pebbles',
  'Rock': 'Rocks',
  'Wave': 'Waves',
  'Footprint': 'Footprints',
  'Beach bag': 'Dry bag',
  'Turkish beach towel': 'Turkish towel',
  'Aloe': 'Aloe vera',
  'Aftersun': 'After-sun lotion',
  'Sea algae': 'Seaweed',
  'Sea star': 'Starfish',
  'Gull': 'Seagull',
  'Coconut tree': 'Palm tree',
  'Palm': 'Palm tree',
  'Harbor seal': 'Harbour seal',
  'Tide chart': 'Tide table'
 }
};
