export default {
 id: 'bathroom_item',
 title: 'Name something in a bathroom',
 icon: '🚿',
 note: 'From toothbrush, soap and towel to shower, mirror and bathmat.',
 common: `Toothbrush|Toothpaste|Soap|Shampoo|Conditioner|Towel|Shower|Bathtub|Toilet|Sink|
  Mirror|Toilet paper|Bathmat|Bucket|Mug|Faucet|Tap|Razor|Shaving cream|Mouthwash|
  Dental floss|Hairbrush|Comb|Lotion|Moisturizer|Body wash|Face wash|Sponge|Loofah|
  Shower curtain|Trash can|Deodorant`,
 uncommon: `Hand soap|Liquid soap|Soap dish|Toothbrush holder|Towel rack|Towel ring|Toilet brush|
  Plunger|Shower head|Handheld shower|Drain|Exhaust fan|Scale|Weighing scale|
  Hair dryer|Blow dryer|Curling iron|Straightener|Electric toothbrush|Water flosser|
  Shaving brush|Aftershave|Perfume|Cologne|Sunscreen|Lip balm|Cotton swabs|Q-tips|
  Cotton balls|Cotton pads|Tissue box|Wet wipes|Flush|Bidet|Health faucet|Jet spray|
  Bathrobe|Shower cap|Slippers|Bath bombs|Bath salts|Bubble bath|Body scrub|Exfoliator|
  Face mask|Toner|Serum|Eye cream|Nail clipper|Tweezers|Scissors|Nail file|Pumice stone|
  Back scrubber|Stool|Patla|Laundry basket|Hamper|Air freshener|Reed diffuser|Scented candle`,
 rare: `Geyser|Water heater|Immersion rod|Soap dispenser|Automatic soap dispenser|
  Medicine cabinet|Vanity|Vanity mirror|Makeup mirror|Magnifying mirror|Pedestal sink|
  Jacuzzi|Whirlpool|Steam shower|Sauna|Heated towel rail|Towel warmer|Bath tray|
  Bath caddy|Shower caddy|Corner shelf|Suction hook|Door hook|Robe hook|Toilet seat|
  Toilet seat cover|Squatty Potty|Step stool|Potty seat|Grab bar|Safety rail|
  Non-slip mat|Anti-slip mat|Drain strainer|Hair catcher|Shower squeegee|Tile cleaner|
  Toilet cleaner|Harpic|Bleach|Disinfectant|Mop|Scrub brush|Grout brush|Rags|
  Washcloth|Face towel|Hand towel|Bath sheet|Turban towel|Hair wrap|Microfiber towel|
  Electric razor|Trimmer|Beard trimmer|Epilator|Wax strips|Depilatory cream|
  Shaving gel|Styptic pencil|Alum block|Fitkari|Talcum powder|Prickly heat powder|
  Deodorant stick|Roll-on|Body mist|Hand cream|Foot cream|Cuticle oil|Retinol|
  Micellar water|Cleansing oil|Makeup remover|Dry shampoo|Hair oil|Hair serum|
  Leave-in conditioner|Hair gel|Hair wax|Pomade|Hairspray|Mousse|Bobby pins|
  Hair clips|Scrunchie|Hair tie|Headband|Shower radio|Waterproof speaker`,
 deep: `Thermostatic mixer|Diverter|Concealed cistern|Flush plate|Angle valve|Stopcock|
  P-trap|U-bend|Silicone sealant|Grout|Ventilator|Louver window|Frosted glass|
  Glass partition|Shower enclosure|Wet room|Kallista|Bidet seat|Washlet|
  Smart toilet|Sensor faucet|Pop-up drain|Overflow drain|Bathtub stopper|Rubber duck|
  Bath pillow|Neck pillow|Shower bench|Teak shower mat|Bamboo bathmat|Diatomite bathmat|
  Aromatherapy steamer|Shower tablet|Eucalyptus bundle|Konjac sponge|Dry brush|
  Gua sha|Jade roller|Ice roller|Pore strip|Blackhead extractor|Comedone extractor|
  Tongue scraper|Jibhi|Waterpik|Interdental brush|Retainer case|Denture cup|
  Mouthguard|Contact lens case|Lens solution|Saline solution|Eye drops|Ear drops|
  Nasal spray|Neti pot|First aid kit|Band-Aid|Antiseptic|Dettol|Savlon|
  Hydrogen peroxide|Rubbing alcohol|Witch hazel|Tea tree oil|Aloe vera gel|
  Petroleum jelly|Vaseline|Cold cream|Barrier cream|Diaper cream|Baby oil|
  Baby powder|Baby shampoo|Tear-free shampoo|Sanitary pads|Tampons|Menstrual cup|
  Panty liners|Pregnancy test|Thermometer|Bathroom clock|Night light|
  Motion sensor light|Cabinet organizer|Drawer divider|Acrylic tray|Apothecary jar|
  Tumbler glass|Gargle glass|Pee funnel|Urine pot|Bedpan|Enema bulb|Douche|
  Linen spray|Room spray|Toilet drops|Poo-Pourri|Matchbox|Charcoal pouch|
  Dehumidifier|Moisture absorber|Mildew spray|Limescale remover|Hard water filter|
  Shower filter|Towel hooks|Valet tray|Jewelry dish|Ring holder|Watch tray`,
 aliases: {
  'Tooth brush': 'Toothbrush', 'Tooth paste': 'Toothpaste', 'Toilet roll': 'Toilet paper',
  'TP': 'Toilet paper', 'Loo roll': 'Toilet paper', 'Washbasin': 'Sink', 'Basin': 'Sink',
  'Commode': 'Toilet', 'WC': 'Toilet', 'Loo': 'Toilet', 'Showerhead': 'Shower head',
  'Bath mat': 'Bathmat', 'Bath tub': 'Bathtub', 'Tub': 'Bathtub', 'Bath towel': 'Towel',
  'Towels': 'Towel', 'Soap bar': 'Soap', 'Bar soap': 'Soap', 'Hairdryer': 'Hair dryer',
  'Blowdryer': 'Blow dryer', 'Hair straightener': 'Straightener', 'Flat iron': 'Straightener',
  'Curler': 'Curling iron', 'Floss': 'Dental floss', 'Earbuds': 'Cotton swabs',
  'Ear swabs': 'Cotton swabs', 'Cotton bud': 'Cotton swabs',
  'Dustbin': 'Trash can', 'Bin': 'Trash can', 'Wastebasket': 'Trash can', 'Garbage can': 'Trash can',
  'Bath mug': 'Mug', 'Plastic mug': 'Mug', 'Bath bucket': 'Bucket', 'Water heater geyser': 'Geyser',
  'Bathroom scale': 'Weighing scale', 'Weight machine': 'Weighing scale', 'Weighing machine': 'Weighing scale',
  'Handwash': 'Hand soap', 'Liquid handwash': 'Hand soap', 'Bodywash': 'Body wash',
  'Shower gel': 'Body wash', 'Facewash': 'Face wash', 'Cleanser': 'Face wash',
  'Razor blade': 'Razor', 'Shaver': 'Electric razor', 'Safety razor': 'Razor',
  'Beard oil': 'Hair oil', 'Body lotion': 'Lotion', 'Moisturiser': 'Moisturizer',
  'Bath sponge': 'Sponge', 'Bath loofah': 'Loofah', 'Bathrobe gown': 'Bathrobe',
  'Dressing gown': 'Bathrobe', 'Robe': 'Bathrobe', 'Bathroom slippers': 'Slippers',
  'Flip flops': 'Slippers', 'Chappal': 'Slippers', 'Hair comb': 'Comb', 'Hair brush': 'Hairbrush',
  'Nail cutters': 'Nail clipper', 'Nail clippers': 'Nail clipper', 'Tissues': 'Tissue box',
  'Facial tissue': 'Tissue box', 'Kleenex': 'Tissue box', 'Shower curtain rod': 'Shower curtain',
  'Bum gun': 'Health faucet', 'Bidet spray': 'Jet spray', 'Taps': 'Tap', 'Exhaust': 'Exhaust fan',
  'Laundry hamper': 'Hamper', 'Washing basket': 'Laundry basket', 'Rubber ducky': 'Rubber duck',
  'Bandages': 'Band-Aid', 'First aid': 'First aid kit', 'Cotton wool': 'Cotton balls',
  'Body spray': 'Deodorant', 'Antiperspirant': 'Deodorant', 'Scent': 'Perfume'
 }
};
