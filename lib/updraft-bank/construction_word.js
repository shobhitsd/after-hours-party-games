export default {
 id: 'construction_word',
 title: 'Name a construction tool or material',
 icon: '🏗️',
 note: 'Bricks, cement, beams, tools, machinery or site gear.',
 common: `Brick|Cement|Concrete|Sand|Gravel|Wood|Timber|Steel|Iron|Glass|Tile|Paint|Plaster|Hammer|Nail|Screw|
  Screwdriver|Drill|Saw|Wrench|Spanner|Pliers|Ladder|Shovel|Spade|Wheelbarrow|Tape measure|Level|Spirit level|
  Chisel|Crowbar|Axe|Sandpaper|Pipe|Wire|Cable|Bolt|Nut|Washer|Ruler|Hard hat|Helmet|Gloves|Boots|Crane|Bulldozer|
  Excavator|Scaffold|Scaffolding`,
 uncommon: `Mortar|Grout|Putty|Primer|Varnish|Waterproofing|Bitumen|Asphalt|Tar|Plywood|MDF|Particle board|
  Drywall|Gypsum|Plasterboard|Stone|Marble|Granite|Slate|Limestone|Sandstone|Rebar|Steel rod|Girder|I-beam|
  Joist|Rafter|Truss|Pillar|Column|Beam|Slab|Foundation|Footing|Roofing|Shingle|Corrugated sheet|Asbestos|
  PVC pipe|Copper pipe|Conduit|Switchboard|Circuit breaker|Insulation|Fibreglass|Foam|Sealant|Silicone|
  Caulk|Caulking gun|Adhesive|Tile cutter|Trowel|Float|Plumb bob|Pickaxe|Sledgehammer|Mallet|Jackhammer|
  Angle grinder|Circular saw|Jigsaw|Chainsaw|Welding machine|Soldering iron|Concrete mixer|Cement mixer|
  Dumper|Tipper|Forklift|JCB|Backhoe|Loader|Road roller|Compactor|Safety vest|Goggles|Safety glasses|Earplugs|
  Harness|Dust mask`,
 rare: `RMC|Ready-mix concrete|AAC block|Fly ash brick|Cinder block|Hollow block|Paver block|Cobblestone|
  Terrazzo|Kota stone|Kadappa|Cladding|Veneer|Laminate|Formica|Aluminium|Galvanised iron|TMT bar|
  Structural steel|Channel|Angle iron|Mesh|Wire mesh|Chicken wire|Barbed wire|Geotextile|Vapour barrier|
  Damp proof course|DPC|Flashing|Gutter|Downspout|Soffit|Fascia|Stud|Wall stud|Lintel|Arch|Cornice|Skirting|
  Baseboard|Moulding|Architrave|Threshold|Hinge|Latch|Deadbolt|Anchor bolt|Expansion bolt|Wall plug|Rawlplug|
  Rivet|Rivet gun|Staple gun|Nail gun|Impact driver|Rotary hammer|Core drill|Laser level|Theodolite|
  Total station|Dumpy level|Surveyor's tape|Chalk line|String line|Mason's line|Pointing trowel|Notched trowel|
  Bull float|Power trowel|Hawk|Hod|Vibrator|Concrete vibrator|Poker vibrator|Plate compactor|Tamper|Rammer|
  Tower crane|Crawler crane|Boom lift|Scissor lift|Cherry picker|Skip|Hoist|Winch|Pulley`,
 deep: `Formwork|Shuttering|Centering|Falsework|Props|Acrow prop|Shore|Shoring|Underpinning|Piling|Pile driver|
  Caisson|Coffer dam|Sheet pile|Retaining wall|Gabion|Shotcrete|Gunite|Prestressed concrete|Post-tensioning|
  Tendon|Aggregate|Coarse aggregate|Fine aggregate|Crushed stone|Ballast|Poplin|Pozzolana|Slag cement|
  Portland cement|OPC|PPC|White cement|Quicklime|Slaked lime|Surkhi|Chuna|Mud mortar|Adobe|Rammed earth|
  Wattle and daub|Bamboocrete|Ferrocement|Curtain wall|Glazing|Double glazing|Tempered glass|Toughened glass|
  Laminated glass|Low-E glass|Polycarbonate|Acrylic sheet|GRP|FRP|Bituminous membrane|EPDM|App membrane|
  Torch-on membrane|Sump pump|Dewatering pump|Wellpoint|Slurry wall|Diaphragm wall|Box culvert|Hume pipe|
  Manhole cover|Inspection chamber|Grease trap|Septic tank|Soak pit|French drain|Weep hole|Expansion joint|
  Control joint|Curing compound|Plasticiser|Admixture|Retarder|Accelerator|Air-entraining agent|Screed|
  Topping|Self-levelling compound|Epoxy flooring|Microtopping|Stucco|Pebble dash|Roughcast|Rendering|
  Skim coat|Spackle|Joint compound|Drywall tape|Corner bead|Furring channel|T-grid|Drop ceiling|Baffle`,
 aliases: {
  'Bricks': 'Brick', 'Nails': 'Nail', 'Screws': 'Screw', 'Bolts': 'Bolt', 'Nuts': 'Nut', 'Tiles': 'Tile',
  'Plaster of Paris': 'Plaster', 'POP': 'Plaster', 'Lumber': 'Timber', 'Ply': 'Plywood', 'Sheetrock': 'Drywall',
  'Gypsum board': 'Plasterboard', 'Breeze block': 'Cinder block', 'Concrete block': 'Hollow block',
  'Reinforcing bar': 'Rebar', 'Steel bar': 'Rebar', 'Iron rod': 'Steel rod', 'Sariya': 'Rebar',
  'TMT steel': 'TMT bar', 'Steel beam': 'I-beam', 'H-beam': 'I-beam', 'RSJ': 'I-beam',
  'Safety helmet': 'Hard hat', 'Hi-vis vest': 'Safety vest', 'Reflective vest': 'Safety vest',
  'High-visibility vest': 'Safety vest', 'Steel-toe boots': 'Boots', 'Work boots': 'Boots',
  'Bubble level': 'Spirit level', 'Plumb line': 'Plumb bob', 'Sahul': 'Plumb bob', 'Karni': 'Trowel',
  'Belcha': 'Shovel', 'Fawda': 'Spade', 'Phawda': 'Spade', 'Gainti': 'Pickaxe', 'Sabbal': 'Crowbar',
  'Pry bar': 'Crowbar', 'Hathoda': 'Hammer', 'Pechkas': 'Screwdriver', 'Pana': 'Spanner',
  'Adjustable spanner': 'Spanner', 'Plas': 'Pliers', 'Regmal': 'Sandpaper', 'Tape': 'Tape measure',
  'Measuring tape': 'Tape measure', 'Inch tape': 'Tape measure', 'Digger': 'Excavator', 'Backhoe loader': 'JCB',
  'Dump truck': 'Dumper', 'Tipper truck': 'Tipper', 'Mixer': 'Concrete mixer', 'Tar': 'Tar',
  'Coal tar': 'Bitumen', 'Asphalt concrete': 'Asphalt', 'Rori': 'Gravel', 'Gitti': 'Gravel', 'Bajri': 'Gravel',
  'Reti': 'Sand', 'Balu': 'Sand', 'Saria': 'Rebar', 'Chuna': 'Chuna', 'Lime': 'Quicklime',
  'Caulk': 'Caulk', 'Silicon': 'Silicone', 'Mastic': 'Sealant', 'Wall putty': 'Putty',
  'Fiberglass': 'Fibreglass', 'Glass wool': 'Insulation', 'Rock wool': 'Insulation',
  'Anchor': 'Anchor bolt', 'Screw anchor': 'Wall plug', 'Hose': 'Pipe', 'Water pipe': 'PVC pipe',
  'Scaffolds': 'Scaffolding', 'Stage': 'Scaffolding', 'Balli': 'Props', 'Bamboo pole': 'Props',
  'Breaker': 'Jackhammer', 'Pneumatic drill': 'Jackhammer', 'Grinder': 'Angle grinder',
  'Hand saw': 'Saw', 'Power drill': 'Drill', 'Cordless drill': 'Drill', 'Wheel barrow': 'Wheelbarrow'
 }
};
