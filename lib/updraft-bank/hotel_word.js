export default {
 id: 'hotel_word',
 title: 'Name something in a hotel',
 icon: '🏨',
 note: 'Rooms, amenities, lobby, staff or services.',
 common: `Bed|Pillow|Blanket|Bed sheet|Towel|Soap|Shampoo|Toothbrush|Toothpaste|TV|Television|Remote|Air conditioner|AC|
  Fan|Lamp|Mirror|Wardrobe|Closet|Hanger|Desk|Chair|Sofa|Table|Curtains|Window|Balcony|Bathroom|Shower|Bathtub|
  Toilet|Sink|Toiletries|Mini bar|Fridge|Kettle|Tea|Coffee|Water bottle|Key|Keycard|Reception|Lobby|Lift|Elevator|
  Room service|Housekeeping|Wi-Fi|Breakfast|Buffet|Menu|Bellboy|Manager|Check-in|Check-out|Luggage|Safe`,
 uncommon: `Bathrobe|Slippers|Hairdryer|Iron|Ironing board|Doorbell|Do not disturb sign|Peephole|Deadbolt|Chain lock|
  Safety latch|Telephone|Intercom|Notepad|Pen|Luggage rack|Baggage cart|Concierge|Valet|Doorman|Porter|Housekeeper|
  Chef|Waiter|Bartender|Swimming pool|Pool|Gym|Fitness centre|Spa|Sauna|Steam room|Jacuzzi|Hot tub|Conference room|
  Banquet hall|Ballroom|Bar|Lounge|Restaurant|Dining room|Parking|Shuttle|Laundry|Dry cleaning|Wake-up call|
  Extra bed|Rollaway bed|Crib|Duvet|Comforter|Mattress|Headboard|Nightstand|Bedside table|Alarm clock|
  Coffee maker|Mug|Glass|Wine glass|Corkscrew|Ice bucket|Conditioner|Body wash|Lotion|Shower cap|Vanity kit|
  Shaving kit|Comb|Tissue box|Trash can|Dustbin|Toilet paper|Bidet|Bath mat|Hand towel|Face towel|Scale|
  Thermostat|Switchboard|Power outlet|USB port|Blackout curtains|Sheer curtains|Carpet|Rug|Painting|Vase`,
 rare: `Turn-down service|Welcome drink|Fruit basket|Complimentary water|Breakfast voucher|Key fob|Wristband|
  Master key|Passkey|Service elevator|Fire exit|Emergency light|Smoke detector|Sprinkler|Fire extinguisher|
  Evacuation map|Room directory|Guestbook|Feedback form|Tip|Gratuity|Bill|Invoice|Folio|Deposit|Reservation|
  Booking|Confirmation|Suite|Penthouse|Presidential suite|Honeymoon suite|Connecting room|Adjoining room|Twin room|
  Double room|Single room|King bed|Queen bed|Sofa bed|Daybed|Bunk bed|Pillow menu|Feather pillow|Memory foam pillow|
  Hypoallergenic pillow|Blanket chest|Bed runner|Throw pillow|Cushion|Bolster|Valet stand|Trouser press|Shoe horn|
  Shoe shine|Sewing kit|Lint roller|Umbrella|Bible|Gita|Prayer mat|Qibla direction|Espresso machine|Capsule|
  Sugar|Creamer|Teabag|Snack tray|Pringles|Nuts|Chocolates|Mints|Water carafe|Coaster|Ashtray|Matchbox|
  Dressing table|Vanity mirror|Magnifying mirror|Heated towel rail|Rain shower|Handheld shower|Grab bar|Shower curtain|
  Plunger|Air freshener|Sanitiser`,
 deep: `Turndown|Bellhop|Bell captain|Night auditor|Duty manager|General manager|Executive chef|Sommelier|
  Maitre d'|Hostess|Busboy|Chambermaid|Valet parking|Bell stand|Check-in desk|Podium|
  Baggage tag|Luggage storage|Bell closet|Executive lounge|Club floor|Concierge desk|Travel desk|Tour desk|
  Business centre|Boardroom|Meeting room|Pre-function area|Atrium|Mezzanine|Courtyard|Rooftop bar|Infinity pool|
  Poolside bar|Cabana|Sun lounger|Pool towel|Changing room|Locker room|Massage table|Treatment room|Reflexology|
  Facial|Manicure|Pedicure|Hammam|Plunge pool|Cold plunge|Ice machine|Vending machine|Ice dispenser|Water dispenser|
  Luggage scale|Trouser hanger|Skirt hanger|Padded hanger|Suit bag|Garment bag|Laundry bag|Laundry slip|
  Shoe bag|Door hanger|Make up room sign|Privacy sign|Electronic lock|RFID keycard|Magnetic stripe|Deadlatch|
  Panic button|House phone|Speed dial|Voicemail|Message light|Doorknob|Threshold|Soundproofing|Double glazing|
  Balcony railing|Patio chair|Outdoor table|Drying rack|Clothesline|Retractable clothesline|Bidet spray|Health faucet|
  Jet spray|Shataf|Loofah|Bath salts|Bath bomb|Pumice stone|Nail file|Cotton swabs|Earbuds|Cotton pads|Sanitary bag|
  Disposable razor|Mouthwash|Slipper bag|Hotel stationery|Postcard|Envelope|Door stopper|Draft stopper`,
 aliases: {
  'Key card': 'Keycard', 'Room key': 'Keycard', 'Swipe card': 'Keycard', 'Card key': 'Keycard',
  'Bedspread': 'Bed sheet', 'Bedsheet': 'Bed sheet', 'Sheets': 'Bed sheet', 'Sheet': 'Bed sheet',
  'Robe': 'Bathrobe', 'Dressing gown': 'Bathrobe', 'Minibar': 'Mini bar', 'Mini fridge': 'Fridge', 'Refrigerator': 'Fridge',
  'Wifi': 'Wi-Fi', 'Wireless internet': 'Wi-Fi', 'Telly': 'TV', 'TV remote': 'Remote', 'Remote control': 'Remote',
  'Air conditioning': 'Air conditioner', 'A/C': 'AC', 'Climate control': 'Thermostat',
  'DND sign': 'Do not disturb sign', 'DND': 'Do not disturb sign', 'Do not disturb': 'Do not disturb sign',
  'Blow dryer': 'Hairdryer', 'Hair dryer': 'Hairdryer', 'Clothes iron': 'Iron', 'Steam iron': 'Iron',
  'Electric kettle': 'Kettle', 'Water boiler': 'Kettle', 'Tea kettle': 'Kettle',
  'Luggage trolley': 'Baggage cart', 'Bell cart': 'Baggage cart', 'Luggage stand': 'Luggage rack',
  'Front desk': 'Reception', 'Reception desk': 'Reception', 'Check in': 'Check-in', 'Check out': 'Check-out',
  'Safety deposit box': 'Safe', 'Locker': 'Safe', 'Digital safe': 'Safe', 'Vault': 'Safe',
  'Gymnasium': 'Gym', 'Workout room': 'Gym', 'Fitness center': 'Fitness centre', 'Business center': 'Business centre',
  'Washroom': 'Bathroom', 'Restroom': 'Bathroom', 'Loo': 'Toilet', 'Commode': 'Toilet',
  'Washbasin': 'Sink', 'Basin': 'Sink', 'Faucet': 'Sink', 'Tub': 'Bathtub', 'Bath': 'Bathtub',
  'Body lotion': 'Lotion', 'Moisturiser': 'Lotion', 'Moisturizer': 'Lotion', 'Shower gel': 'Body wash',
  'Tissues': 'Tissue box', 'Kleenex': 'Tissue box', 'Rubbish bin': 'Dustbin', 'Garbage can': 'Trash can',
  'Bin': 'Dustbin', 'Waste basket': 'Trash can', 'Toilet roll': 'Toilet paper', 'TP': 'Toilet paper',
  'Tea bags': 'Teabag', 'Coffee pods': 'Capsule', 'Nespresso': 'Espresso machine',
  'Wake up call': 'Wake-up call', 'Rollaway': 'Rollaway bed', 'Cot': 'Crib', 'Baby bed': 'Crib',
  'Bedside lamp': 'Lamp', 'Table lamp': 'Lamp', 'Reading light': 'Lamp', 'Ceiling fan': 'Fan',
  'Clothes hanger': 'Hanger', 'Coat hanger': 'Hanger', 'Cupboard': 'Wardrobe', 'Almirah': 'Wardrobe',
  'Armchair': 'Chair', 'Couch': 'Sofa', 'Settee': 'Sofa', 'Drapes': 'Curtains', 'Blinds': 'Curtains',
  'Plug': 'Power outlet', 'Socket': 'Power outlet', 'Wall socket': 'Power outlet', 'Charging port': 'USB port',
  'Bell boy': 'Bellboy', 'Bellman': 'Bellboy', 'Cleaner': 'Housekeeper', 'Maid': 'Housekeeper',
  'Cleaning staff': 'Housekeeping', 'Room cleaning': 'Housekeeping', 'Front office': 'Reception',
  'Phone': 'Telephone', 'Landline': 'Telephone', 'Room phone': 'Telephone', 'Bottled water': 'Water bottle',
  'Drinking water': 'Water bottle', 'Breakfast buffet': 'Buffet', 'Complimentary breakfast': 'Breakfast',
  'Turndown service': 'Turn-down service', 'Bath slippers': 'Slippers', 'Disposable slippers': 'Slippers',
  'Makeup mirror': 'Magnifying mirror', 'Vanity': 'Dressing table', 'Q-tips': 'Earbuds', 'Cotton buds': 'Earbuds',
  'Sanitizer': 'Sanitiser', 'Hand sanitiser': 'Sanitiser', 'Hand sanitizer': 'Sanitiser',
  'Baggage': 'Luggage', 'Suitcase': 'Luggage', 'Shoeshine': 'Shoe shine', 'Shoehorn': 'Shoe horn'
 }
};
