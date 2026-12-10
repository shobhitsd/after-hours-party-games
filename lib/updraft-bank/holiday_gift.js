export default {
 id: 'holiday_gift',
 title: 'Name a popular gift item',
 icon: '🎁',
 note: 'From perfume, watches and chocolates to gift cards, books and flowers.',
 common: `Perfume|Watch|Chocolates|Flowers|Gift card|Book|Jewelry|Clothes|Shoes|Bag|
  Handbag|Wallet|Mug|Candle|Teddy bear|Toy|Video game|Headphones|Phone|Laptop|
  Smartwatch|Cash|Sweets|Mithai|Dry fruits|Wine|Cake|Greeting card|Photo frame|
  Sunglasses`,
 uncommon: `Necklace|Bracelet|Earrings|Ring|Cologne|Skincare set|Makeup kit|Lipstick|
  Scented candle|Essential oil diffuser|Plant|Bonsai|Succulent|Bouquet|Roses|
  Board game|Puzzle|Lego|Action figure|Doll|Plushie|Bicycle|Scooter|Skateboard|
  Bluetooth speaker|Earbuds|AirPods|Kindle|E-reader|Tablet|Camera|Polaroid|
  Gaming console|Controller|Coffee maker|Espresso machine|Air fryer|Blender|
  Toaster|Kettle|Tea set|Wine glasses|Whiskey bottle|Champagne|Cheese board|
  Hampers|Gift basket|Bath bomb|Robe|Slippers|Scarf|Gloves|Hat|Beanie|Tie|
  Belt|Cufflinks|Backpack|Luggage|Suitcase|Passport holder|Travel pillow|
  Journal|Diary|Fountain pen|Art supplies|Guitar|Headphones stand`,
 rare: `Spa voucher|Concert tickets|Movie tickets|Flight tickets|Vacation package|
  Hotel stay|Cooking class|Subscription box|Streaming subscription|Gym membership|
  Massage gun|Foot massager|Neck massager|Weighted blanket|Silk pillowcase|
  Electric toothbrush|Hair dryer|Dyson Airwrap|Curling iron|Beard grooming kit|
  Shaving kit|Manicure set|Tool kit|Swiss Army knife|Multi-tool|Flashlight|
  Camping gear|Hammock|Yoga mat|Dumbbells|Water bottle|Thermos|Yeti tumbler|
  Stanley cup|Cocktail shaker|Decanter|Wine opener|Beer brewing kit|Coffee grinder|
  French press|Matcha set|Fondue set|Waffle maker|Popcorn maker|Ice cream maker|
  Indoor herb garden|Bird feeder|Wind chime|Telescope|Binoculars|Drone|
  VR headset|Smart home hub|Smart bulb|Digital photo frame|Record player|
  Turntable|Vinyl record|Sheet music|Ukulele|Keyboard|Caricature|Custom portrait|
  Personalized mug|Engraved pen|Monogrammed towel|Scrapbook|Memory book|
  Coupon book|Lottery ticket|Scratch card|Gold coin|Silver coin|Shagun envelope`,
 deep: `Saregama Carvaan|Kindle Paperwhite|Instant camera|Film camera|Leather journal|
  Calligraphy set|Watercolor set|Sketchbook|Embroidery kit|Knitting kit|
  Crochet kit|Candle making kit|Terrarium kit|Pottery kit|Paint by numbers|
  Diamond painting|3D wooden puzzle|Escape room game|Trivia game|Playing cards|
  Chess set|Backgammon set|Carrom board|Monopoly|Scrabble|Catan|UNO|
  Switch|PlayStation|Xbox|Steam gift card|Amazon gift card|Bookstore voucher|
  Restaurant voucher|Food delivery voucher|Coffee subscription|Wine club|
  Cheese of the month|Flower subscription|Adopt a star|Plant a tree|Charity donation|
  Custom bobblehead|Star map|Sound wave art|Personalized calendar|Photo blanket|
  Custom socks|Funny socks|Fuzzy socks|Cashmere sweater|Silk scarf|Pashmina|
  Leather gloves|Driving gloves|Keychain|Car accessories|Dash cam|Tire inflator|
  Portable charger|Power bank|Wireless charging pad|Phone stand|Tablet stand|
  Laptop sleeve|Cable organizer|Packing cubes|Toiletry bag|Dopp kit|
  Jewelry organizer|Watch winder|Valet tray|Shoe horn|Umbrella|Rain jacket|
  Picnic basket|Picnic blanket|Cooler bag|Insulated lunchbox|Bento box|
  Apron|Oven mitts|Cast iron skillet|Chef knife|Spice rack|Gourmet olive oil|
  Truffle oil|Artisan honey|Hot sauce set|Tea sampler|Coffee sampler|
  Chocolate truffle|Macarons|Cookie tin|Fruit basket|Dry fruit box|Kaju katli box|
  Pooja thali|Silver idol|Idol|Diya set|Brass lamp|Incense burner|Wall clock|
  Snow globe|Music box|Souvenir|Refrigerator magnet|Keyring|Ornament|Stocking stuffer`,
 aliases: {
  'Chocolate': 'Chocolates', 'Chocolate box': 'Chocolates', 'Box of chocolates': 'Chocolates',
  'Flower': 'Flowers', 'Flower bouquet': 'Bouquet', 'Gift voucher': 'Gift card',
  'Voucher': 'Gift card', 'Books': 'Book', 'Novel': 'Book', 'Jewellery': 'Jewelry',
  'Clothing': 'Clothes', 'Shirt': 'Clothes', 'T-shirt': 'Clothes', 'Sweater': 'Clothes',
  'Dress': 'Clothes', 'Sneakers': 'Shoes', 'Purse': 'Handbag', 'Tote bag': 'Bag',
  'Leather wallet': 'Wallet', 'Coffee mug': 'Mug', 'Cup': 'Mug', 'Candles': 'Candle',
  'Soft toy': 'Plushie', 'Stuffed animal': 'Plushie', 'Toys': 'Toy', 'Games': 'Video game',
  'Video games': 'Video game', 'Earphones': 'Earbuds', 'Wireless earbuds': 'Earbuds',
  'Smartphone': 'Phone', 'Mobile phone': 'Phone', 'iPhone': 'Phone', 'iPad': 'Tablet',
  'Money': 'Cash', 'Gift envelope': 'Shagun envelope', 'Lifafa': 'Shagun envelope',
  'Indian sweets': 'Mithai', 'Sweets box': 'Mithai', 'Dry fruit': 'Dry fruits',
  'Almonds and cashews': 'Dry fruits', 'Wine bottle': 'Wine', 'Red wine': 'Wine',
  'Greeting cards': 'Greeting card', 'Card': 'Greeting card', 'Picture frame': 'Photo frame',
  'Wristwatch': 'Watch', 'Wrist watch': 'Watch', 'Smart watch': 'Smartwatch',
  'Apple Watch': 'Smartwatch', 'Fragrance': 'Perfume', 'Body spray': 'Perfume',
  'Deodorant': 'Perfume', 'Shades': 'Sunglasses', 'Lego set': 'Lego', 'Legos': 'Lego',
  'Boardgames': 'Board game', 'Jigsaw puzzle': 'Puzzle', 'Portable speaker': 'Bluetooth speaker',
  'Speaker': 'Bluetooth speaker', 'Instant pot': 'Air fryer', 'Coffee machine': 'Coffee maker',
  'Gift hamper': 'Hampers', 'Hamper': 'Hampers', 'Bathrobe': 'Robe', 'Necklace pendant': 'Necklace',
  'Gold ring': 'Ring', 'Stud earrings': 'Earrings', 'Makeup': 'Makeup kit', 'Cosmetics': 'Makeup kit',
  'Skincare': 'Skincare set', 'Potted plant': 'Plant', 'Tickets': 'Concert tickets',
  'Gift certificate': 'Gift card', 'Scrap book': 'Scrapbook', 'Key chain': 'Keychain',
  'Powerbank': 'Power bank', 'Portable battery': 'Power bank', 'Turntable record player': 'Record player',
  'Vinyl': 'Vinyl record', 'Silver coin gift': 'Silver coin', 'Gold coin gift': 'Gold coin',
  'Bike': 'Bicycle', 'PS5': 'PlayStation', 'Nintendo Switch': 'Switch', 'Scented candles': 'Scented candle',
  'Socks': 'Fuzzy socks', 'Umbrellas': 'Umbrella', 'Chocolates and flowers': 'Chocolates'
 }
};
