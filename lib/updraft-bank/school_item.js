export default {
 id: 'school_item',
 title: 'Name something in a school',
 icon: '🎒',
 note: 'From backpack, blackboard and textbooks to locker, ruler and globe.',
 common: `Desk|Chair|Blackboard|Whiteboard|Chalk|Marker|Backpack|Book|Textbook|Notebook|
  Pen|Pencil|Eraser|Sharpener|Ruler|Pencil case|Locker|Teacher|Student|Globe|
  Map|Clock|Bell|Lunchbox|Water bottle|Homework|Exam|Report card|Bus|School bus|
  Playground|Library`,
 uncommon: `Chalkboard|Duster|Chalkboard eraser|Projector|Smartboard|Computer|Tablet|Calculator|
  Compass|Protractor|Set square|Geometry box|Crayon|Colored pencil|Sketchbook|
  Watercolor|Paintbrush|Glue|Glue stick|Scissors|Tape|Folder|Binder|Highlighter|
  Flashcards|Dictionary|Encyclopedia|Atlas|Periodic table|Skeleton|Microscope|
  Beaker|Test tube|Bunsen burner|Lab coat|Safety goggles|Gym|Basketball hoop|
  Trophy|Stage|Auditorium|Cafeteria|Lunch tray|Canteen|Flag|Flagpole|Bulletin board|
  Poster|Uniform|Tie|ID card|Hall pass|Detention slip|Trophy case|Fire alarm`,
 rare: `Podium|Lectern|Teacher's desk|Staff room|Principal's office|Nurse's office|
  Sick bay|Infirmary|Counselor's office|Computer lab|Science lab|Chemistry lab|
  Physics lab|Biology lab|Art room|Music room|Piano|Metronome|Music stand|
  Woodshop|Kiln|Easel|Canvas|Construction paper|Craft paper|Pipe cleaner|
  Index card|Loose leaf|Graph paper|Ruled paper|Tracing paper|Clipboard|
  Hole punch|Stapler|Paperclip|Rubber stamp|Gold star|Sticker|Merit badge|
  Yearbook|Graduation cap|Diploma|Certificate|Award|Medal|Attendance sheet|
  Roll call|Register|Gradebook|Syllabus|Timetable|Schedule|Bell schedule|
  Fountain pen|Inkwell|Gel pen|Mechanical pencil|Lead|Correction tape|Whitener|
  Abacus|Counting blocks|Flash card|Alphabet chart|Number line|World map|
  Wall map|Terrarium|Aquarium|Class pet|Hamster cage|Cubby|Coat hook|
  Water fountain|Drinking fountain|Vending machine|Bike rack|Crosswalk|Stop sign`,
 deep: `Overhead projector|Transparency|Slide rule|Logarithm table|Graphing calculator|
  Vernier caliper|Micrometer|Spring scale|Triple beam balance|Graduated cylinder|
  Erlenmeyer flask|Petri dish|Pipette|Dropper|Litmus paper|pH strip|Prism|
  Tuning fork|Magnet|Bar magnet|Galvanometer|Ammeter|Voltmeter|Circuit board|
  Pendulum|Inclined plane|Pulley|Anatomical model|Torso model|DNA model|
  Molecular model|Solar system model|Orrery|Telescope|Barometer|Thermometer|
  Rain gauge|Anemometer|Compass needle|Fossil|Rock collection|Mineral kit|
  Dissection kit|Scalpel|Forceps|Specimen jar|Microscope slide|Coverslip|Staining tray|
  Fume hood|Eyewash station|Fire blanket|First aid box|AED|Defibrillator|
  Duplicator|Mimeograph|Stencil|Spirit duplicator|Laminator|Die cutter|
  Paper cutter|Kiln shelf|Pottery wheel|Loom|Drawing board|T-square|
  Drafting table|French curve|Caliper|Compass divider|Ballpoint pen|Felt-tip pen|
  Oil pastel|Charcoal stick|Chalk pastel|Tempera paint|Poster paint|Palette|
  Apron|Smock|Gym mat|Pommel horse|Vaulting box|Balance beam|Uneven bars|
  Climbing rope|Dodgeball|Cones|Whistle|Stopwatch|Megaphone|Scoreboard|
  Bleachers|P.E. kit|Jump rope|Hula hoop|Beanbag|Parachute|Tetherball|
  Four square|Hopscotch|Monkey bars|Slide|Swing set|Seesaw|Sandbox|
  Recess bell|Tardy slip|Permission slip|Excuse note|Hall monitor sash|
  Safety patrol belt|Scantron|Bubble sheet|Blue book|Answer key|
  Lesson plan|Curriculum|Chalk holder|Pencil grip|Book cover|Bookworm|
  Library card|Card catalog|Dewey decimal|Book cart|Return slot|Reading corner|
  Bean bag chair|Cushion|Carpet square|Nap mat|Lunch ticket|Milk carton`,
 aliases: {
  'School bag': 'Backpack', 'Bookbag': 'Backpack', 'Satchel': 'Backpack', 'Rucksack': 'Backpack',
  'Knapsack': 'Backpack', 'Black board': 'Blackboard', 'Chalk board': 'Chalkboard',
  'Green board': 'Blackboard', 'White board': 'Whiteboard', 'Pencil box': 'Pencil case',
  'Pencil pouch': 'Pencil case', 'Rubber': 'Eraser', 'Pencil sharpener': 'Sharpener',
  'Scale': 'Ruler', 'Colour pencils': 'Colored pencil', 'Colouring pencils': 'Colored pencil',
  'Crayons': 'Crayon', 'Markers': 'Marker', 'Books': 'Book', 'Textbooks': 'Textbook',
  'Text book': 'Textbook', 'Note book': 'Notebook', 'Exercise book': 'Notebook',
  'Copy': 'Notebook', 'Lunch box': 'Lunchbox', 'Tiffin': 'Lunchbox', 'Tiffin box': 'Lunchbox',
  'Flask': 'Water bottle', 'Sipper': 'Water bottle', 'School uniform': 'Uniform',
  'Necktie': 'Tie', 'School bell': 'Bell', 'Lockers': 'Locker', 'School desks': 'Desk',
  'Benches': 'Desk', 'Chalks': 'Chalk', 'Chalk stick': 'Chalk', 'Chalk duster': 'Duster',
  'Board eraser': 'Duster', 'Sketch book': 'Sketchbook', 'Drawing book': 'Sketchbook',
  'Paints': 'Watercolor', 'Watercolours': 'Watercolor', 'Paint brush': 'Paintbrush',
  'Fevicol': 'Glue', 'Gum': 'Glue', 'Geometry set': 'Geometry box', 'Compass box': 'Geometry box',
  'Pens': 'Pen', 'Pencils': 'Pencil', 'Test': 'Exam', 'Question paper': 'Exam',
  'Answer sheet': 'Exam', 'Marksheet': 'Report card', 'Grades': 'Report card',
  'Smart board': 'Smartboard', 'Interactive whiteboard': 'Smartboard',
  'Notice board': 'Bulletin board', 'Canteen food': 'Canteen', 'Dining hall': 'Cafeteria',
  'Sports ground': 'Playground', 'Yard': 'Playground', 'Swing': 'Swing set',
  'Swings': 'Swing set', 'Monkeybar': 'Monkey bars', 'Teeter totter': 'Seesaw',
  'Time table': 'Timetable', 'Class schedule': 'Schedule', 'Teachers': 'Teacher',
  'Students': 'Student', 'Pupils': 'Student', 'Principal': "Principal's office",
  'Laboratory': 'Science lab', 'Test tubes': 'Test tube', 'Beakers': 'Beaker',
  'Correction fluid': 'Whitener', 'Tipp-Ex': 'Whitener', 'Glue bottle': 'Glue',
  'Sticky tape': 'Tape', 'Cello tape': 'Tape', 'Hallway': 'Locker'
 }
};
