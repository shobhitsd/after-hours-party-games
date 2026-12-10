export default {
 id: 'pirate_sea',
 title: 'Name a pirate or sailing word',
 icon: '🏴‍☠️',
 note: 'Ships, crew, treasure, rigging or ocean terms.',
 common: `Ship|Pirate|Captain|Sail|Anchor|Treasure|Treasure chest|Map|Treasure map|Compass|Parrot|Eye patch|Hook|
  Peg leg|Sword|Cutlass|Cannon|Crew|Deck|Mast|Flag|Jolly Roger|Skull and crossbones|Gold|Coins|Doubloon|Jewels|
  Island|Ocean|Sea|Waves|Storm|Rope|Spyglass|Telescope|Rum|Barrel|Boat|Helm|Wheel|Plank|Walk the plank|Mutiny|
  Ahoy|Aye|Matey|Shipwreck|Harbour`,
 uncommon: `Galleon|Frigate|Schooner|Sloop|Brig|Brigantine|Caravel|Dhow|Dinghy|Rowboat|Lifeboat|Crow's nest|Bow|Stern|
  Port|Starboard|Hull|Keel|Rudder|Oar|Paddle|Rigging|Sailor|First mate|Quartermaster|Bosun|Cabin boy|Buccaneer|
  Corsair|Privateer|Swashbuckler|Marooned|Booty|Plunder|Loot|Pillage|Raid|Ransom|Cannonball|Gunpowder|Flintlock|
  Pistol|Musket|Dagger|Boarding|Grappling hook|Harpoon|Net|Fishing rod|Lighthouse|Buoy|Reef|Coral reef|Atoll|
  Lagoon|Cove|Bay|Strait|Horizon|Tide|Current|Wind|Breeze|Gale|Squall|Knot|Nautical mile|Logbook|Chart|Astrolabe|
  Sextant|Chronometer|Lantern|Hammock|Galley|Cabin|Hold|Cargo|Bowsprit|Yardarm`,
 rare: `Gaff|Spinnaker|Jib|Mainsail|Foresail|Mizzen|Topsail|Tacking|Gybing|Jibing|Capsize|Aground|Adrift|Afloat|
  Ahoy there|Avast|Shiver me timbers|Blimey|Yo ho ho|Landlubber|Scallywag|Sea dog|Scurvy|Hardtack|Grog|Cask|
  Pieces of eight|Spanish Main|Tortuga|Port Royal|Blackbeard|Captain Kidd|Bartholomew Roberts|Anne Bonny|
  Mary Read|Calico Jack|Henry Morgan|Francis Drake|Long John Silver|Davy Jones|Davy Jones's locker|Kraken|Mermaid|
  Siren|Sea serpent|Ghost ship|Flying Dutchman|Letter of marque|Parley|Pirate code|Black spot|Broadside|Chain shot|
  Grapeshot|Swivel gun|Powder monkey|Lookout|Navigator|Helmsman|Shipwright|Carpenter|Surgeon|Gunner|Belay|
  Batten down the hatches|All hands on deck|Man overboard|Abandon ship|Castaway|Message in a bottle|Siren song|
  Whirlpool|Maelstrom|Dead calm|Doldrums|Trade winds|Roaring Forties|Sargasso Sea|Bermuda Triangle`,
 deep: `Barque|Barkentine|Cutter|Ketch|Yawl|Catamaran|Trimaran|Caravela|Carrack|Man-of-war|East Indiaman|Clipper|
  Junk|Sampan|Trireme|Longship|Lateen sail|Square rig|Fore-and-aft rig|Ratlines|Shrouds|Stays|Forestay|
  Backstay|Halyard|Sheet|Boom|Clew|Tack|Luff|Leech|Leeward|Windward|Beating|Reaching|Running|Heaving to|
  Reefing|Furling|Luffing|Broaching|Pooping|Pitchpoling|Scuppers|Gunwale|Bulwark|Poop deck|Quarterdeck|
  Fo'c'sle|Midships|Bilge|Orlop|Lazaretto|Capstan|Windlass|Hawsehole|Anchor chain|Bollard|Cleat|Bitt|Belaying pin|
  Deadeye|Block and tackle|Pulley|Marlinespike|Fid|Oakum|Pitch|Tar|Caulking|Careening|Keelhauling|Flogging|
  Cat o' nine tails|Press gang|Shanghaied|Rutter|Portolan chart|Dead reckoning|Sounding lead|Fathom|League|
  Bell|Ship's bell|Eight bells|Dog watch|Middle watch|Grog tub|Bumboat|Pinnace|Longboat|Yacht|Skiff|Dory|
  Canoe|Piragua|Xebec|Felucca|Tartane|Polacca|Fluyt`,
 aliases: {
  'Eyepatch': 'Eye patch', 'Wooden leg': 'Peg leg', 'Pirate ship': 'Ship', 'Pirate flag': 'Jolly Roger',
  'Skull and bones': 'Skull and crossbones', 'Chest': 'Treasure chest', 'Harbor': 'Harbour',
  'Ship wheel': 'Wheel', "Ship's wheel": 'Wheel', 'Steering wheel': 'Helm', 'Crow nest': "Crow's nest",
  'Crows nest': "Crow's nest", 'Boatswain': 'Bosun', 'First-mate': 'First mate', 'Saber': 'Cutlass', 'Sabre': 'Cutlass',
  'Flintlock pistol': 'Flintlock', 'Grapple': 'Grappling hook', 'Sea chart': 'Chart', 'Nautical chart': 'Chart',
  'Spy glass': 'Spyglass', 'Gold coin': 'Coins', 'Gold coins': 'Coins', 'Doubloons': 'Doubloon',
  'Ship wreck': 'Shipwreck', 'Davy Jones locker': "Davy Jones's locker", 'Batten down': 'Batten down the hatches',
  'Forecastle': "Fo'c'sle", 'Man o war': 'Man-of-war',
  'Pieces of 8': 'Pieces of eight', 'Eight': 'Pieces of eight', 'Quarter deck': 'Quarterdeck',
  'Gunnel': 'Gunwale', 'Marline spike': 'Marlinespike', 'Cat o nine tails': "Cat o' nine tails",
  'Hard tack': 'Hardtack', 'Sea biscuit': 'Hardtack', 'Log book': 'Logbook', 'Sea monster': 'Kraken',
  'Corsairs': 'Corsair', 'Pirates': 'Pirate', 'Sails': 'Sail', 'Cannons': 'Cannon', 'Oars': 'Oar',
  'Knots': 'Knot', 'Fathoms': 'Fathom', 'Leagues': 'League', 'Buccaneers': 'Buccaneer',
  'Keelhaul': 'Keelhauling', 'Plundered': 'Plunder', 'Maroon': 'Marooned', 'Aye aye': 'Aye',
  'Ahoy matey': 'Ahoy'
 }
};
