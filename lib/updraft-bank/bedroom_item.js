export default {
 id: 'bedroom_item',
 title: 'Name something in a bedroom',
 icon: '🛏️',
 note: 'From bed, pillow and wardrobe to alarm clock, lamp and curtains.',
 common: `Bed|Pillow|Blanket|Mattress|Bed sheet|Duvet|Comforter|Wardrobe|Closet|Nightstand|
  Lamp|Alarm clock|Mirror|Curtains|Dresser|Chest of drawers|Rug|Carpet|Fan|
  Ceiling fan|Air conditioner|Hanger|Slippers|Pajamas|Teddy bear|Bookshelf|
  Clock|Chair|Table|Cushion`,
 uncommon: `Headboard|Bed frame|Box spring|Mattress topper|Mattress protector|Pillowcase|
  Quilt|Throw blanket|Bolster|Body pillow|Bedspread|Quilt cover|Duvet cover|
  Bedside table|Bedside lamp|Table lamp|Reading lamp|Floor lamp|Night light|
  Chandelier|Blinds|Drapes|Blackout curtains|Valance|Desk|Study table|Office chair|
  Vanity|Dressing table|Stool|Bench|Ottoman|Bean bag|Armchair|Shoe rack|
  Laundry basket|Hamper|Ironing board|Iron|Steamer|Jewelry box|Watch box|
  Perfume bottle|Hairbrush|Comb|Phone charger|Power strip|Extension cord|
  Television|TV|Remote control|Speaker|Smart speaker|Laptop|Books|Diary|
  Journal|Photo frame|Wall art|Poster|Painting|Tapestry|Dreamcatcher|Plant`,
 rare: `Four-poster bed|Canopy bed|Bunk bed|Trundle bed|Murphy bed|Daybed|Futon|
  Waterbed|Hammock|Crib|Bassinet|Cot|Diwan|Charpai|Mosquito net|Macchardani|
  Bed skirt|Dust ruffle|Sham|Throw pillow|Accent pillow|Weighted blanket|
  Electric blanket|Heating pad|Hot water bottle|Feather pillow|Memory foam pillow|
  Neck pillow|Cervical pillow|Satin pillowcase|Silk pillowcase|Eye mask|Sleep mask|
  Earplugs|White noise machine|Humidifier|Air purifier|Diffuser|Aromatherapy diffuser|
  Incense holder|Candle|Scented candle|Tissue box|Trash can|Wastebasket|
  Coat rack|Clothes horse|Drying rack|Valet stand|Tie rack|Belt rack|
  Trouser hanger|Velvet hanger|Shoe tree|Shoe box|Under-bed storage|Storage bin|
  Trunk|Hope chest|Cedar chest|Safe|Lockbox|Skylight|Window sill|Radiator|
  Space heater|Ceiling medallion|Crown molding|Skirting board|Full-length mirror|
  Cheval mirror|Wall mirror|Ring light|Makeup organizer|Trinket dish|Catchall tray`,
 deep: `Trundle mattress|Split king bed|Adjustable bed|Platform bed|Sleigh bed|
  Divan bed|Folding bed|Rollaway bed|Air mattress|Inflatable mattress|
  Tatami mat|Floor mattress|Shikibuton|Kakebuton|Down comforter|Goose down duvet|
  Microfiber quilt|Dohar|Razai|Jaipuri razai|Gadda|Takia|Goltakia|Masand|
  Almirah|Godrej almirah|Armoire|Chiffarobe|Highboy|Lowboy|Credenza|
  Secretary desk|Floating shelf|Corner shelf|Wall sconce|Swing arm lamp|
  Touch lamp|Salt lamp|Himalayan salt lamp|Lava lamp|Fairy lights|String lights|
  LED strip lights|Projector|Star projector|Digital clock|Projection clock|
  Sunrise alarm clock|Docking station|Wireless charger|Bedside carafe|Water glass|
  Coaster|Booklight|Bookmark|Reading glasses|Spectacles|Glasses case|
  Retainer case|CPAP machine|Inhaler|Medicine bottle|Painkillers|Balm|
  Vicks VapoRub|Lip balm|Hand cream|Foot cream|Robe|Bathrobe|Housecoat|
  Kimono|Slipper socks|Bed socks|Nightcap|Hair bonnet|Silk bonnet|Satin scarf|
  Scrunchie|Hair tie|Lint roller|Sewing kit|Shoe horn|Mothballs|Naphthalene balls|
  Cedar blocks|Sachet|Lavender sachet|Potpourri|Throw rug|Sheepskin rug|
  Runner rug|Tatami|Wall clock|Grandfather clock|Cuckoo clock|Calendar|
  Pinboard|Corkboard|Bulletin board|Whiteboard|Pegboard|Doorstop|Draft excluder|
  Key hook|Umbrella stand|Dog bed|Cat bed|Yoga mat|Dumbbells|Treadmill`,
 aliases: {
  'Bedsheet': 'Bed sheet', 'Sheets': 'Bed sheet', 'Bed sheets': 'Bed sheet', 'Pillows': 'Pillow',
  'Blankets': 'Blanket', 'Curtain': 'Curtains', 'Drapery': 'Drapes', 'Night stand': 'Nightstand',
  'Bed side table': 'Bedside table', 'Side table': 'Bedside table', 'End table': 'Bedside table',
  'Cupboard': 'Wardrobe', 'Closet wardrobe': 'Wardrobe', 'Clothes closet': 'Closet',
  'Hangers': 'Hanger', 'Clothes hanger': 'Hanger', 'Coat hanger': 'Hanger',
  'Dressing mirror': 'Full-length mirror', 'Standing mirror': 'Full-length mirror',
  'AC': 'Air conditioner', 'A/C': 'Air conditioner', 'Ceiling fan light': 'Ceiling fan',
  'Table fan': 'Fan', 'Pedestal fan': 'Fan', 'Drawers': 'Chest of drawers',
  'Dresser drawers': 'Dresser', 'Pillow cover': 'Pillowcase', 'Pillow slip': 'Pillowcase',
  'Bed cover': 'Bedspread', 'Bedspread cover': 'Bedspread', 'Comforters': 'Comforter',
  'Razai quilt': 'Razai', 'Dohars': 'Dohar', 'Bedding': 'Bed sheet', 'Plushie': 'Teddy bear',
  'Stuffed animal': 'Teddy bear', 'Soft toy': 'Teddy bear', 'Charger': 'Phone charger',
  'Charging cable': 'Phone charger', 'USB cable': 'Phone charger', 'Picture frame': 'Photo frame',
  'Photograph': 'Photo frame', 'Photos': 'Photo frame', 'Book shelf': 'Bookshelf',
  'Bookcase': 'Bookshelf', 'Alarm': 'Alarm clock', 'Watch': 'Watch box', 'Jewellery box': 'Jewelry box',
  'Jewellery': 'Jewelry box', 'Clothes basket': 'Laundry basket', 'Dirty clothes basket': 'Hamper',
  'Ironing': 'Ironing board', 'Clothes iron': 'Iron', 'Steam iron': 'Iron',
  'Sleeping mask': 'Sleep mask', 'Blindfold': 'Eye mask', 'Ear plugs': 'Earplugs',
  'Dustbin': 'Trash can', 'Garbage bin': 'Trash can', 'Nightlamp': 'Night light',
  'Bedside light': 'Bedside lamp', 'Reading light': 'Reading lamp', 'Desk lamp': 'Table lamp',
  'PJs': 'Pajamas', 'Pyjamas': 'Pajamas', 'Nightwear': 'Pajamas', 'Nightie': 'Pajamas',
  'Chappals': 'Slippers', 'Bedroom slippers': 'Slippers', 'Book': 'Books', 'Novels': 'Books',
  'Plants': 'Plant', 'Potted plant': 'Plant', 'Houseplant': 'Plant', 'Cushions': 'Cushion',
  'Throw cushions': 'Throw pillow', 'Cushion cover': 'Pillowcase', 'Macchardani net': 'Mosquito net',
  'Khatiya': 'Charpai', 'Cot bed': 'Cot'
 }
};
