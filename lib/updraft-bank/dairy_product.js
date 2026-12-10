export default {
 id: 'dairy_product',
 title: 'Name a dairy product',
 icon: '🧀',
 note: 'From milk, butter and paneer to cheese, yogurt and ghee.',
 common: `Milk|Butter|Cheese|Yogurt|Cream|Ice cream|Ghee|Paneer|Curd|Buttermilk|Whipped cream|
  Sour cream|Cream cheese|Cheddar|Mozzarella|Parmesan|Cottage cheese|Milkshake|Lassi|
  Condensed milk|Milk powder|Skim milk|Whole milk|Salted butter|Unsalted butter|Kulfi|
  Custard|Pudding|Whey|Kefir`,
 uncommon: `Feta|Brie|Camembert|Gouda|Swiss cheese|Blue cheese|Gorgonzola|Roquefort|Ricotta|
  Mascarpone|Provolone|Monterey Jack|Pepper Jack|Colby|Edam|Havarti|Gruyere|Emmental|
  Manchego|Halloumi|Burrata|Goat cheese|Chevre|Feta cheese|Paneer tikka|Chaas|Dahi|
  Shrikhand|Mishti doi|Rabri|Khoya|Mawa|Chenna|Malai|Clotted cream|Creme fraiche|
  Half and half|Evaporated milk|Lactose-free milk|A2 milk|Buffalo milk|Goat milk|Sheep milk|
  Cultured butter|Clarified butter|Brown butter|Gelato|Frozen yogurt|Sorbet|Sherbet|
  Greek yogurt|Skyr|Labneh|Ayran|String cheese|Cheese spread|Processed cheese|Cheese slice|
  String mozzarella|Queso fresco|Cotija|Oaxaca cheese|Paneer bhurji|Raita|Kalakand`,
 rare: `Pecorino|Pecorino Romano|Parmigiano Reggiano|Grana Padano|Asiago|Fontina|Taleggio|
  Stracciatella|Caciocavallo|Scamorza|Bocconcini|Comte|Raclette|Morbier|Reblochon|
  Munster|Roquefort cheese|Boursin|Neufchatel|Port Salut|Mimolette|Cantal|Saint-Nectaire|
  Stilton|Wensleydale|Red Leicester|Double Gloucester|Lancashire|Cheshire|Caerphilly|
  Cornish Yarg|Jarlsberg|Limburger|Tilsit|Appenzeller|Tete de Moine|Vacherin|Sbrinz|
  Kashkaval|Akkawi|Nabulsi|Kasseri|Graviera|Kefalotyri|Mizithra|Anari|Tulum|Beyaz peynir|
  Lor|Suluguni|Bryndza|Oscypek|Sirene|Urda|Telemea|Brunost|Gjetost|Gamle Ost|
  Vasterbotten|Herrgard|Prastost|Danablu|Esrom|quark|Fromage blanc|Petit-Suisse|
  Crème anglaise|Crème pâtissière|Dulce de leche|Cajeta|Kajmak|Kaymak|Smetana|
  Ryazhenka|Varenets|Matsoni|Filmjölk|Viili|Amasi|Kumis|Airag|Tarag|Qurut|Kashk|
  Nolen gur mishti doi|Kharwas|Colostrum|Casein|Casein protein|Whey protein|
  Butterfat|Milk fat|Anhydrous milk fat|Dry buttermilk|Sweetened condensed milk|
  Malted milk|Chocolate milk|Strawberry milk|Eggnog|Kheer|Basundi|Payasam|Doodh`,
 deep: `Acidophilus milk|Raw milk|Jersey milk|Guernsey milk|Camel milk|Yak milk|Reindeer milk|
  Moose milk|Donkey milk|Mare milk|Water buffalo mozzarella|Mozzarella di bufala|
  Fiordilatte|Caciotta|Crescenza|Robiola|Squacquerone|Puzzone di Moena|Bitto|Castelmagno|
  Bra|Raschera|Toma|Valtellina Casera|Montasio|Piave|Provolone Valpadana|Ragusano|
  Ubriaco|Testun|Casu marzu|Brillat-Savarin|Chaource|Langres|Époisses|Livarot|Pont-l'Évêque|
  Maroilles|Vieux-Boulogne|Tomme de Savoie|Beaufort|Abondance|Ossau-Iraty|Rocamadour|
  Valençay|Crottin de Chavignol|Sainte-Maure|Chabichou|Pélardon|Picodon|Banon|Cabécou|
  Cabrales|Idiazabal|Roncal|Mahón|Tetilla|Garrotxa|Torta del Casar|Queso de la Serena|
  Queijo Serra da Estrela|Queijo São Jorge|Queijo de Azeitão|Azeitao|Requeijão|
  Coalho|Queijo Minas|Catupiry|Panela|Asadero|Queso Menonita|Chihuahua cheese|
  Quesillo|Cuajada|Suero costeño|Nata|Crema espesa|Crème double|Double cream|Single cream|
  Whipping cream|Heavy cream|Light cream|Table cream|Coffee creamer|
  Sour cream dip|Cultured buttermilk|Bulgarian yogurt|Lebanese labneh|Strained yogurt|
  Bulgarian sirene|Greek feta|Cypriot halloumi|Saganaki cheese|Chhena murki|
  Kaladi|Bandhel cheese|Bandel|Chhurpi|Kalimpong cheese|Dacca cheese|Surti paneer|
  Amul butter|Amul cheese|Gowardhan ghee|Nandini milk|Bilona ghee|Vedic ghee|
  Makhan|Makkhan|Loni|Nuni|Chhachh|Mattha|Mor|Majjige|Pachadi|
  Doodhpak|Pedha|Burfi|Kunda|Palkova|Therattipal|Srikhand|Amrakhand|Kesar lassi|
  Mango lassi|Sweet lassi|Salted lassi|Rose lassi|Bhang lassi|Milk cake|Milk peda|
  Evaporated skim milk|Dry whole milk|Skim milk powder|Butter oil|Ghee residue|Khurchan`,
 aliases: {
  'Cow milk': 'Milk', 'Full cream milk': 'Whole milk', 'Full-fat milk': 'Whole milk',
  'Skimmed milk': 'Skim milk', 'Low-fat milk': 'Skim milk', '2% milk': 'Milk',
  'Yoghurt': 'Yogurt', 'Greek yoghurt': 'Greek yogurt', 'Natural yogurt': 'Yogurt',
  'Plain yogurt': 'Yogurt', 'Yoghurt drink': 'Lassi', 'Dahi curd': 'Dahi',
  'Desi ghee': 'Ghee', 'Clarified butter ghee': 'Clarified butter', 'Unsalted': 'Unsalted butter',
  'Salted': 'Salted butter', 'White butter': 'Makhan', 'Home butter': 'Makhan',
  'Cheddar cheese': 'Cheddar', 'Mozzarella cheese': 'Mozzarella', 'Parmesan cheese': 'Parmesan',
  'Parmigiano': 'Parmigiano Reggiano', 'Swiss': 'Swiss cheese', 'Blue': 'Blue cheese',
  'Bleu cheese': 'Blue cheese', 'Feta': 'Feta', 'Brie cheese': 'Brie', 'Gouda cheese': 'Gouda',
  'Camembert cheese': 'Camembert', 'Ricotta cheese': 'Ricotta', 'Mascarpone cheese': 'Mascarpone',
  'Gruyère': 'Gruyere', 'Emmentaler': 'Emmental', 'Provolone cheese': 'Provolone',
  'Creamcheese': 'Cream cheese', 'Philadelphia': 'Cream cheese', 'Cottage': 'Cottage cheese',
  'Khoa': 'Khoya', 'Mava': 'Mawa', 'Chhena': 'Chenna', 'Chaach': 'Chaas', 'Chach': 'Chaas',
  'Mattha buttermilk': 'Buttermilk', 'Taak': 'Buttermilk', 'Chhach': 'Chaas',
  'Fresh cream': 'Cream', 'Cooking cream': 'Cream', 'Whipping': 'Whipped cream',
  'Chantilly': 'Whipped cream', 'Crème fraîche': 'Creme fraiche', 'Powdered milk': 'Milk powder',
  'Dried milk': 'Milk powder', 'Skim powder': 'Skim milk powder', 'Condensed': 'Condensed milk',
  'Milkmaid': 'Sweetened condensed milk', 'Evaporated': 'Evaporated milk',
  'Choc milk': 'Chocolate milk', 'Milk shake': 'Milkshake', 'Frozen yoghurt': 'Frozen yogurt',
  'Froyo': 'Frozen yogurt', 'Ice-cream': 'Ice cream', 'Gelato ice cream': 'Gelato',
  'Buffalo mozzarella': 'Mozzarella di bufala', 'Fresh mozzarella': 'Bocconcini',
  'Chevre cheese': 'Chevre', 'Chèvre': 'Chevre', 'Comté': 'Comte', 'Munster cheese': 'Munster',
  'Muenster': 'Munster', 'Edam cheese': 'Edam', 'Havarti cheese': 'Havarti',
  'Manchego cheese': 'Manchego', 'Halloumi cheese': 'Halloumi', 'Burrata cheese': 'Burrata',
  'Stilton cheese': 'Stilton', 'Quark cheese': 'quark', 'Labna': 'Labneh', 'Labaneh': 'Labneh',
  'Dulce': 'Dulce de leche', 'Caramel milk': 'Dulce de leche', 'Whey powder': 'Whey protein',
  'Gjetost': 'Gjetost', 'Brown cheese': 'Brunost', 'Kajmak cream': 'Kajmak',
  'Soft cheese': 'Brie', 'Hard cheese': 'Parmesan', 'Processed cheese slice': 'Cheese slice',
  'American cheese': 'Processed cheese', 'Makhhan': 'Makhan', 'Malai cream': 'Malai'
 }
};
