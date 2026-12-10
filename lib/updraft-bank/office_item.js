export default {
 id: 'office_item',
 title: 'Name something in an office',
 icon: '🖥️',
 note: 'From desk, laptop and stapler to printer, whiteboard and coffee mug.',
 common: `Desk|Chair|Computer|Laptop|Monitor|Keyboard|Mouse|Printer|Pen|Pencil|
  Notebook|Paper|Stapler|Tape|Scissors|Folder|File|Binder|Calendar|Whiteboard|
  Marker|Highlighter|Sticky notes|Calculator|Phone|Coffee mug|Trash can|
  Shredder|Scanner|Photocopier|Clock|Lamp`,
 uncommon: `Office chair|Swivel chair|Standing desk|Cubicle|Filing cabinet|Bookshelf|
  Mousepad|Webcam|Headset|Microphone|Speaker|Docking station|Power strip|
  Extension cord|Charger|USB drive|Flash drive|External hard drive|Ethernet cable|
  HDMI cable|Router|Modem|Server rack|Projector|Projector screen|Conference table|
  Meeting room|Water cooler|Coffee machine|Microwave|Refrigerator|Vending machine|
  Bulletin board|Corkboard|Pushpin|Thumbtack|Paperclip|Binder clip|Rubber band|
  Envelope|Stamp|Letterhead|Business card|Notepad|Legal pad|Clipboard|Ruler|
  Eraser|Correction fluid|White-out|Glue stick|Hole punch|Three-hole punch|
  Staple remover|Staples|Tape dispenser|Desk organizer|Pen holder|In-tray|
  Out-tray|Letter tray|ID badge|Lanyard|Keycard|Nameplate|Hand sanitizer|Tissue box`,
 rare: `Ergonomic chair|Kneeling chair|Monitor arm|Monitor stand|Laptop stand|
  Footrest|Wrist rest|Desk mat|Cable tray|Cable organizer|Cable ties|Surge protector|
  UPS|Uninterruptible power supply|VoIP phone|Speakerphone|Conference phone|
  Laser printer|Inkjet printer|Toner cartridge|Ink cartridge|A4 paper|Ream of paper|
  Label maker|Laminator|Laminating pouch|Binding machine|Comb binder|Paper cutter|
  Guillotine|Trimmer|Stamp pad|Ink pad|Date stamp|Rubber stamp|Checkbook|
  Invoice|Receipt|Ledger|Timecard|Shredder oil|Recycling bin|Lockbox|Safe|
  Drawer organizer|Hanging file|Manila folder|Accordion folder|Ring binder|
  Sheet protector|Page divider|Index tabs|Index cards|Post-it flags|Dry erase eraser|
  Whiteboard cleaner|Flip chart|Easel|Laser pointer|Clickers|Presentation remote|
  Drawing tablet|Stylus|Graphics tablet|Smartboard|Barcode scanner|Card reader|
  Check scanner|Postage meter|Mail scale|Letter opener|Paperweight|Desk bell|
  Name tag|Visitor badge|Sign-in book|Visitor log|First aid kit|Fire extinguisher|
  Thermostat|Air purifier|Desk fan|Space heater|Coat rack|Umbrella stand|Potted plant`,
 deep: `Privacy screen|Blue light filter|Mechanical keyboard|Vertical mouse|Trackball|
  Num pad|KVM switch|USB hub|Cardholder|MagSafe stand|Cable sleeve|Cord cover|
  Floor cable cover|Chair mat|Acoustic panel|Sound masking|Desk divider|
  Modesty panel|Privacy pod|Phone booth|Sit-stand converter|Balance board|
  Under-desk treadmill|Under-desk bike|Monitor hood|Color calibrator|Dictaphone|
  Voice recorder|Transcription pedal|Microfiche reader|Typewriter|Adding machine|
  Graphing calculator|Financial calculator|Architect scale|Drafting compass|
  T-square|French curve|Cutting mat|Self-healing mat|X-Acto knife|Rotary cutter|
  Bone folder|Scoring board|Corner rounder|Eyelet punch|Grommet press|
  Thermal binder|Spiral coil|Bookends|Magazine rack|Catalog rack|Brochure holder|
  Suggestion box|Ballot box|Time clock|Punch clock|Biometric scanner|
  Security camera|Access keypad|Badge reel|Retractable lanyard|Key cabinet|
  Key tag|Petty cash box|Cash drawer|Coin counter|Bill counter|UV detector|
  Counterfeit pen|Wax seal|Embosser|Notary stamp|Carbon paper|NCR form|
  Steno pad|Gregg ruled pad|Dot grid notebook|Planner|Day planner|Desk blotter|
  Leather blotter|Fountain pen|Rollerball pen|Gel pen|Mechanical pencil|
  Lead refill|Kneaded eraser|Electric sharpener|Pencil sharpener|Compass|
  Protractor|Drafting lamp|Banker's lamp|Task light|Ring light|Green screen|
  Teleprompter|Document camera|Overhead projector|Transparency film|Slide projector|
  Carousel tray|Rolodex|Address book|Telephone directory|Fax machine|Telex|
  Pneumatic tube|Espresso machine|Keurig|Tea kettle|Sugar packets`,
 aliases: {
  'PC': 'Computer', 'Desktop': 'Computer', 'Desktop computer': 'Computer', 'Screen': 'Monitor',
  'Display': 'Monitor', 'Computer mouse': 'Mouse', 'Computer keyboard': 'Keyboard',
  'Swivel': 'Swivel chair', 'Desk chair': 'Office chair', 'Workstation': 'Desk',
  'Table': 'Desk', 'Copier': 'Photocopier', 'Xerox machine': 'Photocopier', 'Xerox': 'Photocopier',
  'Copy machine': 'Photocopier', 'Post-it': 'Sticky notes', 'Post-its': 'Sticky notes',
  'Post it notes': 'Sticky notes', 'Sticky note': 'Sticky notes', 'Paper clips': 'Paperclip',
  'Paper-clip': 'Paperclip', 'Binder clips': 'Binder clip', 'Bulldog clip': 'Binder clip',
  'Gem clip': 'Paperclip', 'Pin': 'Pushpin', 'Thumb tack': 'Thumbtack', 'Drawing pin': 'Pushpin',
  'Notice board': 'Bulletin board', 'Pinboard': 'Corkboard', 'Dry erase board': 'Whiteboard',
  'White board': 'Whiteboard', 'Whiteboard marker': 'Marker', 'Sharpie': 'Marker',
  'Sellotape': 'Tape', 'Scotch tape': 'Tape', 'Cello tape': 'Tape', 'Adhesive tape': 'Tape',
  'Dustbin': 'Trash can', 'Bin': 'Trash can', 'Wastebasket': 'Trash can', 'Garbage bin': 'Trash can',
  'Paper shredder': 'Shredder', 'Punching machine': 'Hole punch', 'Puncher': 'Hole punch',
  'Pendrive': 'USB drive', 'Pen drive': 'USB drive', 'Thumb drive': 'USB drive',
  'Memory stick': 'USB drive', 'Coffee cup': 'Coffee mug', 'Mug': 'Coffee mug',
  'Water dispenser': 'Water cooler', 'Fridge': 'Refrigerator', 'Earphones': 'Headset',
  'Headphones': 'Headset', 'Web cam': 'Webcam', 'Printer paper': 'A4 paper',
  'Copy paper': 'A4 paper', 'Tipex': 'Correction fluid', 'Tipp-Ex': 'Correction fluid',
  'Whitener': 'Correction fluid', 'Files': 'File',
  'Folders': 'Folder', 'Ring file': 'Ring binder', 'Box file': 'Filing cabinet',
  'File cabinet': 'Filing cabinet', 'Writing pad': 'Notepad', 'Memo pad': 'Notepad',
  'Diary': 'Planner', 'Telephone': 'Phone', 'Landline': 'Phone', 'Desk phone': 'VoIP phone',
  'ID card': 'ID badge', 'Access card': 'Keycard', 'Swipe card': 'Keycard',
  'Plant': 'Potted plant', 'Desk plant': 'Potted plant', 'Tissues': 'Tissue box',
  'Sanitizer': 'Hand sanitizer', 'Rubber': 'Eraser', 'Scale': 'Ruler', 'Staple pins': 'Staples',
  'Envelopes': 'Envelope', 'Rubber bands': 'Rubber band', 'Markers': 'Marker',
  'Highlighters': 'Highlighter', 'Pens': 'Pen', 'Pencils': 'Pencil', 'Notebooks': 'Notebook'
 }
};
