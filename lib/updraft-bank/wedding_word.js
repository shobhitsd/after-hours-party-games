export default {
 id: 'wedding_word',
 title: 'Name something at a wedding',
 icon: '💒',
 note: 'Ceremony, outfits, rituals, decor, food or guests.',
 common: `Bride|Groom|Ring|Wedding ring|Wedding dress|Suit|Cake|Wedding cake|Flowers|Bouquet|Music|Dance|DJ|
  Invitation|Card|Gift|Presents|Photographer|Camera|Video|Guests|Family|Friends|Priest|Pandit|Vows|Kiss|
  Ceremony|Reception|Party|Dinner|Buffet|Champagne|Sweets|Mithai|Garland|Varmala|Jaimala|Mandap|Sangeet|
  Mehendi|Haldi|Baraat|Sherwani|Lehenga|Saree|Veil|Tie|Bow tie|Church|Temple`,
 uncommon: `Bridesmaid|Groomsman|Best man|Maid of honour|Flower girl|Ring bearer|Father of the bride|Mother of the bride|
  In-laws|Officiant|Toast|Speech|First dance|Aisle|Altar|Pews|Arch|Chuppah|Stage|Sofa|Chair covers|Fairy lights|
  Candles|Chandelier|Centrepiece|Tablecloth|Napkin|Menu|Place card|Seating chart|Guestbook|Photo booth|
  Confetti|Rice|Rose petals|Sparklers|Fireworks|Limousine|Car|Horse|Mare|Ghodi|Doli|Palki|Pagdi|Turban|
  Safaa|Mangalsutra|Sindoor|Bangles|Chooda|Kaleera|Maang tikka|Payal|Jhumka|Necklace|Gajra|Dhol|
  Shehnai|Band|Bhangra|Cocktail|Open bar|Wine|Laddoo|Barfi|Gulab jamun|Biryani|Pulao|Paneer|Starter|Dessert`,
 rare: `Eternity ring|Trousseau|Garter|Tiara|Corsage|Boutonniere|Buttonhole|Tuxedo|
  Morning suit|Kilt|Anarkali|Kurta pyjama|Bandhgala|Jutti|Mojari|Stilettos|Cummerbund|Cufflinks|Pocket square|
  Havan|Agni|Sacred fire|Saptapadi|Saat phere|Pheras|Kanyadaan|Vidaai|Griha pravesh|Joota chupai|
  Milni|Tilak|Roka|Engagement|Sagai|Chunni|Shagun|Lifafa|Envelope|Registry|Honeymoon|Save the date|RSVP|
  Thank you card|Wedding planner|Caterer|Florist|Makeup artist|Mehendi artist|Videographer|Drone|Candid photography|
  Pre-wedding shoot|Bachelorette|Bachelor party|Bridal shower|Rehearsal dinner|Cake topper|Tiered cake|
  Cutting the cake|Bouquet toss|Garter toss|Receiving line|Processional|Recessional|Wedding march|Here Comes the Bride|
  Banquet hall|Farmhouse|Resort|Destination wedding|Courthouse|Registry office|Marriage certificate`,
 deep: `Nuptials|Matrimony|Betrothal|Dowry|Mahr|Nikah|Nikahnama|Qubool hai|Walima|Anand Karaj|Laavan|Chhatri|
  Kalash|Toran|Rangoli|Chowk|Hawan kund|Palkhi|Sehra|Kalgi|Sarpech|Haathphool|Kamarbandh|Vanki|Bajuband|
  Odhni|Gharchola|Panetar|Kanjeevaram|Banarasi|Paithani|Kasavu|Veshti|Mundu|Tali|Thali|Muhurtham|Arundhati|
  Talambralu|Jeelakarra bellam|Mangalashtak|Antarpat|Laja homam|Ashirwad|Sangeet night|Ladies sangeet|
  Dholki|Giddha|Garba|Dandiya|Tappe|Boliyaan|Baraati|Samdhi|Saali|Jija|Mithai box|Bhaji box|Tambulam|
  Return gift|Favours|Bonbonniere|Place setting|Charger plate|Flute|Champagne flute|Toasting glass|Cake knife|
  Cake server|Unity candle|Sand ceremony|Handfasting|Ketubah|Hora|Mazel tov|Breaking the glass|Katubah|
  Confetti cannon|Cold pyro|Dry ice|Smoke machine|LED wall|Hashtag|Wedding website|Seating plan|Escort card`,
 aliases: {
  'Bridal gown': 'Wedding dress', 'Gown': 'Wedding dress', 'Bridal dress': 'Wedding dress',
  'Wedding band': 'Wedding ring', 'Maid of honor': 'Maid of honour', 'Bridesmaids': 'Bridesmaid',
  'Groomsmen': 'Groomsman', 'Centerpiece': 'Centrepiece', 'Safa': 'Safaa', 'Pagri': 'Pagdi',
  'Mehndi': 'Mehendi', 'Henna': 'Mehendi', 'Phere': 'Pheras', 'Seven vows': 'Saat phere',
  'Shoe hiding': 'Joota chupai', 'Joota chhupai': 'Joota chupai', 'Bidai': 'Vidaai',
  'Bidaai': 'Vidaai', 'Shagun envelope': 'Lifafa', 'Gift envelope': 'Lifafa', 'Cash gift': 'Shagun',
  'Wedding card': 'Invitation', 'Invite': 'Invitation', 'Wedding invite': 'Invitation',
  'Guest book': 'Guestbook', 'Photobooth': 'Photo booth', 'Maid': 'Maid of honour',
  'Purohit': 'Priest', 'Pastor': 'Priest', 'Minister': 'Officiant', 'Maulvi': 'Officiant', 'Qazi': 'Officiant',
  'Qubool': 'Qubool hai', 'Anand karaj': 'Anand Karaj', 'Lavan': 'Laavan', 'Mangal sutra': 'Mangalsutra',
  'Vermilion': 'Sindoor', 'Kalire': 'Kaleera', 'Kaleere': 'Kaleera', 'Chura': 'Chooda',
  'Bangle': 'Bangles', 'Flower garland': 'Garland', 'Mala': 'Garland', 'Petals': 'Rose petals',
  'Limo': 'Limousine', 'Wedding car': 'Car', 'Palanquin': 'Palki',
  'Wedding favours': 'Favours', 'Wedding favors': 'Favours', 'Bonbonnieres': 'Bonbonniere',
  'Hathphool': 'Haathphool', 'Mang tikka': 'Maang tikka', 'Tikka': 'Maang tikka',
  'Hen party': 'Bachelorette', 'Stag party': 'Bachelor party', 'Stag do': 'Bachelor party', 'Hen do': 'Bachelorette',
  'Save-the-date': 'Save the date', 'Wedding vows': 'Vows', 'Wedding dance': 'First dance',
  'Wedding music': 'Music', 'Band baja': 'Band', 'Baarat': 'Baraat', 'Barat': 'Baraat',
  'Sari': 'Saree', 'Lehnga': 'Lehenga', 'Tux': 'Tuxedo', 'Kamarband': 'Kamarbandh',
  'Chhatri': 'Chhatri', 'Baraat horse': 'Ghodi', 'Wedding mandap': 'Mandap', 'Havan kund': 'Hawan kund'
 }
};
