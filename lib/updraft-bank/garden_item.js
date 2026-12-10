export default {
 id: 'garden_item',
 title: 'Name something in a garden',
 icon: '🌻',
 note: 'From flowers, grass and trees to hose, shovel and wheelbarrow.',
 common: `Flower|Tree|Grass|Lawn|Soil|Plant|Rose|Pot|Flowerpot|Watering can|Hose|
  Shovel|Spade|Rake|Lawnmower|Bench|Fence|Gate|Bush|Shrub|Hedge|Weed|Butterfly|
  Bee|Bird|Worm|Soil bag|Fertilizer|Seed|Wheelbarrow|Trowel|Gloves`,
 uncommon: `Tulip|Sunflower|Daisy|Lily|Marigold|Jasmine|Hibiscus|Lavender|Orchid|Daffodil|
  Cactus|Succulent|Fern|Ivy|Moss|Bamboo|Palm tree|Fruit tree|Mango tree|Lemon tree|
  Tomato plant|Herb garden|Basil|Mint|Rosemary|Pruning shears|Secateurs|Hedge trimmer|
  Loppers|Pitchfork|Garden fork|Hoe|Sprinkler|Garden hose|Hose reel|Nozzle|
  Planter|Hanging basket|Window box|Trellis|Pergola|Gazebo|Arbor|Patio|Deck|
  Garden chair|Swing|Hammock|Birdbath|Bird feeder|Birdhouse|Garden gnome|Statue|
  Fountain|Pond|Koi pond|Stepping stone|Gravel|Mulch|Compost|Compost bin|
  Greenhouse|Shed|Tool shed|Potting bench|Flowerbed|Raised bed|Wheelie bin`,
 rare: `Chrysanthemum|Dahlia|Peony|Hydrangea|Azalea|Rhododendron|Camellia|Bougainvillea|
  Frangipani|Plumeria|Petunia|Geranium|Begonia|Zinnia|Cosmos|Snapdragon|Pansy|
  Viola|Poppy|Iris|Gladiolus|Carnation|Aster|Delphinium|Foxglove|Lupine|
  Wisteria|Clematis|Honeysuckle|Morning glory|Sweet pea|Climbing rose|Bonsai|
  Topiary|Boxwood|Privet|Oleander|Crape myrtle|Magnolia|Cherry blossom|
  Japanese maple|Weeping willow|Olive tree|Fig tree|Pomegranate tree|Guava tree|
  Curry leaf plant|Tulsi|Holy basil|Aloe vera|Snake plant|Money plant|Fiddle leaf fig|
  Monstera|Peace lily|Spider plant|Pothos|Potting soil|Peat moss|Coco coir|
  Perlite|Vermiculite|Worm castings|Manure|Bone meal|Blood meal|Neem oil|
  Pesticide|Herbicide|Weed killer|Slug pellets|Insect hotel|Bug hotel|Ladybug|
  Dragonfly|Hummingbird|Squirrel|Hedgehog|Frog|Toad|Snail|Slug|Ant|Caterpillar|
  Grub|Dandelion|Clover|Thistle|Nettle|Crabgrass|Bindweed|Edging|Landscape fabric|
  Weed barrier|Drip irrigation|Soaker hose|Rain barrel|Water butt|Sundial|Wind chime|
  Solar light|Path light|String lights|Fire pit|Barbecue|Grill`,
 deep: `Dibber|Dibbler|Transplanter|Cultivator|Weeder|Dandelion puller|Broadfork|
  Mattock|Pickaxe|Post hole digger|Edger|Half-moon edger|Lawn aerator|Dethatcher|
  Scarifier|Lawn roller|Spreader|Broadcast spreader|Drop spreader|Scythe|Sickle|
  Billhook|Bonsai shears|Grafting knife|Pruning saw|Pole pruner|String trimmer|
  Weed whacker|Leaf blower|Garden vacuum|Shredder|Wood chipper|Pressure washer|
  Wheelbarrow tire|Kneeling pad|Garden kneeler|Tool belt|Gardening apron|
  Sun hat|Straw hat|Rain boots|Wellies|Clogs|Plant label|Plant marker|
  Plant stake|Bamboo cane|Tomato cage|Cloche|Cold frame|Seed tray|Propagator|
  Jiffy pot|Peat pot|Terracotta pot|Ceramic pot|Galvanized tub|Whiskey barrel planter|
  Espalier|Pollinator garden|Rockery|Rock garden|Zen garden|Water garden|
  Bog garden|Cottage garden|Kitchen garden|Knot garden|Parterre|Sunken garden|
  Ha-ha|Picket fence|Wrought iron fence|Lattice|Chain link fence|Stone wall|
  Retaining wall|Flagstone|Cobblestone|Paver|Bark chips|Wood chips|Pea gravel|
  Decomposed granite|Topsoil|Loam|Clay soil|Sandy soil|Humus|Leaf mold|
  Compost tumbler|Bokashi bin|Vermicomposter|Rain gauge|Soil thermometer|
  Moisture meter|pH meter|Hydroponic tower|Misting nozzle|Gutter guard|
  Mosquito coil|Citronella candle|Tiki torch|Bird netting|Fleece cover|
  Frost cloth|Shade cloth|Burlap wrap|Tree guard|Mole trap|Gopher wire|
  Scarecrow|Pinwheel|Weathervane|Gargoyle|Armillary sphere|Reflecting ball|
  Gazing ball|Japanese lantern|Toro lantern|Koi|Water lily|Lotus|Cattail|
  Bulrush|Reed|Sedge|Ornamental grass|Pampas grass|Fountain grass|Blue fescue`,
 aliases: {
  'Flowers': 'Flower', 'Trees': 'Tree', 'Plants': 'Plant', 'Flower pot': 'Flowerpot',
  'Pots': 'Pot', 'Clay pot': 'Terracotta pot', 'Gardening gloves': 'Gloves',
  'Garden gloves': 'Gloves', 'Watering hose': 'Hose', 'Water hose': 'Hose',
  'Lawn mower': 'Lawnmower', 'Mower': 'Lawnmower', 'Grass cutter': 'Lawnmower',
  'Garden bench': 'Bench', 'Park bench': 'Bench', 'Pruning scissors': 'Secateurs',
  'Shears': 'Pruning shears', 'Clippers': 'Pruning shears', 'Garden shears': 'Secateurs',
  'Digging fork': 'Garden fork', 'Hand trowel': 'Trowel', 'Hand shovel': 'Trowel',
  'Weeds': 'Weed', 'Seeds': 'Seed', 'Dirt': 'Soil', 'Earth': 'Soil', 'Mud': 'Soil',
  'Compost heap': 'Compost', 'Composter': 'Compost bin', 'Garden shed': 'Shed',
  'Glasshouse': 'Greenhouse', 'Gnome': 'Garden gnome', 'Lawn gnome': 'Garden gnome',
  'Water fountain': 'Fountain', 'Fish pond': 'Pond', 'Watering can spout': 'Watering can',
  'Plant pot': 'Flowerpot', 'Hanging planter': 'Hanging basket', 'Grass lawn': 'Lawn',
  'Shrubs': 'Shrub', 'Bushes': 'Bush', 'Hedges': 'Hedge', 'Stepping stones': 'Stepping stone',
  'Pathway': 'Stepping stone', 'Patio furniture': 'Garden chair', 'Lawn chair': 'Garden chair',
  'Sunflowers': 'Sunflower', 'Roses': 'Rose', 'Tulips': 'Tulip', 'Daisies': 'Daisy',
  'Marigolds': 'Marigold', 'Bees': 'Bee', 'Butterflies': 'Butterfly', 'Birds': 'Bird',
  'Earthworm': 'Worm', 'Earthworms': 'Worm', 'Snails': 'Snail', 'Ladybird': 'Ladybug',
  'Wind chimes': 'Wind chime', 'Solar lights': 'Solar light', 'Fairy lights': 'String lights',
  'BBQ': 'Barbecue', 'Wheel barrow': 'Wheelbarrow', 'Leaf rake': 'Rake',
  'Weed eater': 'Weed whacker', 'Strimmer': 'String trimmer', 'Tree stump': 'Tree',
  'Tulsi plant': 'Tulsi', 'Curry leaves': 'Curry leaf plant', 'Kadi patta': 'Curry leaf plant',
  'Genda': 'Marigold', 'Moghra': 'Jasmine', 'Mogra': 'Jasmine', 'Hibiscus flower': 'Hibiscus',
  'Bougainvillea plant': 'Bougainvillea', 'Bird bath': 'Birdbath', 'Birdhouse': 'Birdhouse'
 }
};
