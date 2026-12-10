export default {
 id: 'park_playground',
 title: 'Name something in a park or playground',
 icon: '🛝',
 note: 'Swings, slides, trees, benches, sports or nature.',
 common: `Swing|Slide|Seesaw|Bench|Tree|Grass|Lawn|Flower|Fountain|Path|Walkway|Dog|Bird|Pigeon|Squirrel|Duck|Pond|
  Trash can|Dustbin|Lamp post|Fence|Gate|Picnic table|Climbing frame|Monkey bars|Sandbox|Sandpit|Ball|Football|
  Frisbee|Kite|Bicycle|Cycle|Jogger|Runner|Stroller|Pram|Children|Parents|Statue|Gazebo|Shade|Bushes|Hedge`,
 uncommon: `Merry-go-round|Roundabout|Jungle gym|Spring rider|Zip line|Trampoline|Swinging bridge|Rope ladder|Cargo net|
  Balance beam|Hopscotch|Basketball court|Tennis court|Cricket pitch|Badminton court|Football field|Goalpost|Hoop|
  Skatepark|Skateboard|Roller skates|Scooter|Tricycle|Dog park|Drinking fountain|Water cooler|Restroom|Public toilet|
  Signpost|Notice board|Map|Flowerbed|Rose garden|Botanical garden|Shrub|Oak tree|Banyan tree|Neem tree|Palm tree|
  Bamboo|Moss|Mushroom|Butterfly|Bee|Ant|Ladybug|Worm|Sparrow|Crow|Parrot|Peacock|Swan|Goose|Turtle|Frog|Fish|
  Picnic blanket|Cooler|Ice cream cart|Balloon seller|Cotton candy|Popcorn|Bhelpuri|Chaat|Yoga mat|Exercise equipment|
  Pull-up bar|Parallel bars|Rocking horse|Tire swing|Playhouse|Tunnel|Bridge`,
 rare: `Teeter-totter|Glider|Spinner|Bucket swing|Toddler swing|Baby swing|Tube slide|Spiral slide|Double slide|
  Splash pad|Water play|Sprinkler|Wading pool|Bandstand|Pavilion|Amphitheatre|Pergola|Trellis|Arbour|Archway|
  Memorial|Plaque|Sundial|Birdbath|Birdhouse|Bird feeder|Nest|Acorn|Pinecone|Fallen leaves|Puddle|Mud|Gravel|
  Mulch|Wood chips|Rubber mat|Artificial turf|Astroturf|Cobblestone|Stepping stones|Bollard|Railing|Handrail|
  Bike rack|Bicycle stand|First aid station|Security booth|Guardhouse|CCTV|Information kiosk|Ticket booth|
  Boat rental|Paddle boat|Rowboat|Pedalo|Mini train|Sandcastle|Bucket|Spade|Toy truck|
  Skipping rope|Jump rope|Chalk|Hula hoop|Badminton shuttle|Racket|Tennis ball|Cricket bat|Bat|Wicket|Stumps|
  Kite string|Manjha|Pinwheel|Bubble wand|Bubbles|Dog leash|Poop bag|Waste bag|Tennis net|Volleyball net`,
 deep: `Adventure playground|Sensory garden|Trim trail|Fitness trail|Outdoor gym|Calisthenics park|Chin-up bar|Sit-up bench|
  Elliptical|Cross trainer|Monkey ring|Overhead ladder|Fireman's pole|Climbing wall|Bouldering wall|Wobbly bridge|
  Suspension bridge|Chain bridge|Log roll|Stepping pods|Balance log|Wobbly board|Swinging tyre|Hammock swing|
  Nest swing|Basket swing|Accessible swing|Inclusive playground|Sensory panel|Musical panel|Chimes|Xylophone|
  Speaking tube|Periscope|Steering wheel|Ship's wheel|Play boat|Castle tower|Fort|Treehouse|Woodland trail|
  Bridle path|Cycle track|Jogging track|Running track|Walking track|Softfall|Pour-in-place rubber|Pea gravel|
  Bark mulch|Turf|Dandelion|Clover|Daisy|Buttercup|Marigold|Bougainvillea|Hibiscus|Gulmohar|Amaltas|Ashoka tree|
  Jacaranda|Weeping willow|Sycamore|Birch|Maple|Pine|Duckling|Cygnet|Dragonfly|Damselfly|Grasshopper|Cricket|
  Cicada|Snail|Slug|Cottage|Park keeper|Ranger|Gardener|Sweeper|Lawn mower|Leaf blower|Wheelbarrow|Hose|
  Watering can|Dog bowl|Water trough|Leash hook|Memorial bench|Plinth|Bust|Obelisk|Clock tower|Kiosk`,
 aliases: {
  'Seesaws': 'Seesaw', 'Teeter totter': 'Teeter-totter', 'Slidey': 'Slide', 'Slides': 'Slide', 'Swings': 'Swing',
  'Swing set': 'Swing', 'Monkey bar': 'Monkey bars', 'Sand box': 'Sandbox', 'Sand pit': 'Sandpit',
  'Rubbish bin': 'Dustbin', 'Garbage can': 'Trash can', 'Trash bin': 'Trash can', 'Bin': 'Dustbin',
  'Streetlight': 'Lamp post', 'Lamppost': 'Lamp post', 'Light pole': 'Lamp post', 'Street lamp': 'Lamp post',
  'Park bench': 'Bench', 'Benches': 'Bench', 'Water fountain': 'Drinking fountain', 'Drinking water': 'Drinking fountain',
  'Washroom': 'Restroom', 'Toilet': 'Public toilet', 'Toilets': 'Public toilet', 'Loo': 'Public toilet',
  'Merry go round': 'Merry-go-round', 'Carousel': 'Merry-go-round', 'Round about': 'Roundabout',
  'Jungle-gym': 'Jungle gym', 'Climbing structure': 'Climbing frame', 'Play structure': 'Climbing frame',
  'Zip-line': 'Zip line', 'Zipline': 'Zip line', 'Flying fox': 'Zip line', 'Rope swing': 'Tire swing', 'Tyre swing': 'Tire swing',
  'Bike': 'Bicycle', 'Bicycles': 'Bicycle', 'Pushchair': 'Stroller', 'Buggy': 'Stroller', 'Baby carriage': 'Pram',
  'Footpath': 'Path', 'Trail': 'Path', 'Sidewalk': 'Walkway', 'Pavement': 'Walkway',
  'Soccer ball': 'Football', 'Soccer field': 'Football field', 'Basket ball court': 'Basketball court',
  'Hoop': 'Hoop', 'Basketball hoop': 'Hoop', 'Backboard': 'Hoop',
  'Skate park': 'Skatepark', 'Rollerblades': 'Roller skates', 'Kick scooter': 'Scooter', 'Trike': 'Tricycle',
  'Ice-cream cart': 'Ice cream cart', 'Ice cream vendor': 'Ice cream cart', 'Candy floss': 'Cotton candy',
  'Budhiya ke baal': 'Cotton candy', 'Bhel puri': 'Bhelpuri', 'Pani puri': 'Chaat',
  'Shuttlecock': 'Badminton shuttle', 'Birdie': 'Badminton shuttle', 'Racquet': 'Racket', 'Jump-rope': 'Jump rope',
  'Sidewalk chalk': 'Chalk', 'Soap bubbles': 'Bubbles', 'Bubble blower': 'Bubble wand',
  'Paddleboat': 'Paddle boat', 'Pedal boat': 'Pedalo', 'Toy train': 'Mini train', 'Miniature train': 'Mini train',
  'Amphitheater': 'Amphitheatre', 'Arbor': 'Arbour', 'Bird bath': 'Birdbath', 'Bird house': 'Birdhouse',
  'Pine cone': 'Pinecone', 'Leaves': 'Fallen leaves', 'Dry leaves': 'Fallen leaves',
  'Woodchips': 'Wood chips', 'Bark chips': 'Bark mulch', 'Astro turf': 'Astroturf', 'Fake grass': 'Artificial turf',
  'Bike stand': 'Bicycle stand', 'Cycle stand': 'Bike rack', 'Pullup bar': 'Pull-up bar',
  'Jogging path': 'Jogging track', 'Walking path': 'Walking track', 'Running path': 'Running track',
  'Ladybird': 'Ladybug', 'Bumblebee': 'Bee', 'Honeybee': 'Bee', 'Parakeet': 'Parrot', 'Mynah': 'Bird',
  'Shovel': 'Spade', 'Pail': 'Bucket', 'Shrubbery': 'Bushes', 'Bush': 'Bushes', 'Lawn grass': 'Grass', 'Turf grass': 'Grass'
 }
};
