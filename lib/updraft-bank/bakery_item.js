export default {
 id: 'bakery_item',
 title: 'Name a bakery item',
 icon: '🥐',
 note: 'From croissants, bagels and sourdough to puffs and buns.',
 common: `Bread|Croissant|Bagel|Muffin|Cupcake|Donut|Cake|Pastry|Cookie|Brownie|Baguette|Sourdough|
  Roll|Bun|Scone|Cinnamon roll|Danish|Eclair|Tart|Pie|Biscuit|Rusk|Toast|Puff|Cream roll|
  Banana bread|Pound cake|Swiss roll|Garlic bread|Focaccia`,
 uncommon: `Brioche|Ciabatta|Pain au chocolat|Macaron|Macaroon|Madeleine|Churro|Pretzel|Soft pretzel|
  English muffin|Crumpet|Pita|Naan|Lavash|Rye bread|Pumpernickel|Whole wheat bread|Multigrain bread|
  White bread|Milk bread|Pav|Ladi pav|Bun maska|Khari|Veg puff|Egg puff|Paneer puff|Chicken puff|
  Mawa cake|Plum cake|Fruit cake|Sponge cake|Cheesecake|Tiramisu|Black Forest cake|Pineapple cake|
  Red velvet cupcake|Blueberry muffin|Chocolate chip cookie|Oatmeal cookie|Shortbread|Palmier|
  Mille-feuille|Napoleon|Cannoli|Profiterole|Cream puff|Choux pastry|Lemon tart|Apple pie|
  Strudel|Apple strudel|Baklava|Panettone|Stollen|Babka|Challah|Hot cross bun|Cinnamon bun|
  Iced bun|Chelsea bun|Sticky bun|Pecan roll|Poppy seed roll|Kaiser roll|Dinner roll|
  Hamburger bun|Hot dog bun|Breadstick|Grissini|Crouton|Tartlet|Petit four|Blondie|Flapjack`,
 rare: `Kouign-amann|Canelé|Financier|Clafoutis|Galette|Gougère|Pain aux raisins|Chausson aux pommes|
  Paris-Brest|Saint-Honoré|Religieuse|Opera cake|Charlotte|Bûche de Noël|Kugelhopf|Gugelhupf|
  Bienenstich|Schwarzwälder Kirschtorte|Berliner|Krapfen|Pączki|Kolache|Klobasnek|Rugelach|
  Hamentashen|Mandelbrot|Bialy|Knish|Pandesal|Ensaymada|Concha|Pan dulce|Bolillo|Telera|
  Tres leches cake|Alfajor|Empanada|Pastel de nata|Bolo rei|Pão de queijo|Broa|Mantecado|
  Polvorón|Magdalena|Ensaimada|Croissant aux amandes|Almond croissant|Cruffin|Cronut|
  Cinnamon twist|Bear claw|Cruller|Long john|Boston cream donut|Jelly donut|Glazed donut|
  Old-fashioned donut|Apple fritter|Beignet|Zeppole|Sufganiyot|Loukoumades|Churros|
  Pizzelle|Biscotti|Cantucci|Amaretti|Sfogliatella|Baba au rhum|Rum baba|Maritozzo|Cornetto|
  Pandoro|Colomba|Taralli|Fougasse|Pain de campagne|Pain Poilâne|Miche|Épi|Batard|Boule|
  Tiger bread|Dutch crunch|Damper|Soda bread|Irish soda bread|Barmbrack|Soda farl|Bara brith|
  Welsh cake|Lardy cake|Sally Lunn|Eccles cake|Bakewell tart|Treacle tart|Banoffee pie|
  Mince pie|Sausage roll|Cornish pasty|Steak bake|Pork pie|Scotch pie|Bridie|Karelian pasty|
  Cardamom bun|Kanelbulle|Semla|Kringle|Danish kringle|Wienerbrød|Tebirkes|Spandauer|
  Lussekatt|Saffron bun|Teacake|Tunnock's teacake|Jaffa cake|Battenberg|Victoria sponge`,
 deep: `Shokupan|Japanese milk bread|Melonpan|Anpan|Curry pan|Kare pan|Cream pan|Yakisoba pan|
  Soboro bread|Soboro-ppang|Red bean bun|Taro bun|Pineapple bun|Bolo bao|Polo bun|Egg tart|
  Dan tat|Char siu bao|Cocktail bun|Wife cake|Sweetheart cake|Mooncake|Suncake|Nai wong bao|
  Mochi bread|Cheese tart|Castella|Baumkuchen|Dacquoise|Joconde|Sablé|Breton galette|
  Tuile|Langue de chat|Cigarette russe|Speculoos|Speculaas|Stroopwafel|Oliebol|Ontbijtkoek|
  Krentenbol|Suikerbrood|Bossche bol|Moorkop|Tompouce|Vlaai|Limburgse vlaai|Esterházy torte|
  Dobos torte|Sacher torte|Linzer torte|Prinzregententorte|Käsekuchen|Streuselkuchen|
  Pflaumenkuchen|Zwiebelkuchen|Laugengebäck|Laugenstange|Laugenbrezel|Weltmeisterbrot|
  Bauernbrot|Pumpernickel roll|Vollkornbrot|Brötchen|Schrippe|Semmel|Mohnkuchen|
  Nusszopf|Hefezopf|Buchteln|Germknödel|Dampfnudel|Vanillekipferl|Lebkuchen|Zimtsterne|
  Pfeffernüsse|Springerle|Aachener Printen|Nürnberger Elisenlebkuchen|Dominoes|Baumstriezel|
  Kürtőskalács|Trdelník|Vánočka|Mazanec|Větrník|Rakvička|Kremšnita|Bled cream cake|
  Gibanica|Prekmurska gibanica|Povitica|Potica|Orehnjača|Makovnjača|Burek|Pogača|
  Somun|Lepinja|Simit|Açma|Çörek|Katmer|Baklava roll|Kunafa|Revani|Şekerpare|
  Tulumba|Lokma|Koulouri|Tsoureki|Vasilopita|Melomakarona|Kourabiedes|Diples|Spanakopita|
  Tiropita|Bougatsa|Kalitsounia|Khachapuri|Shotis puri|Tonis puri|Lavash bread|Matnakash|
  Sangak|Barbari|Taftoon|Pita pocket|Laffa|Taboon|Khubz|Samoon|Kaak|Maamoul|Kleicha|
  Khari biscuit|Jeera khari|Butter khari|Nankhatai|Shrewsbury biscuit|Osmania biscuit|
  Dilkhush|Dilpasand|Bun omelette|Jam bun|Coconut bun|Tutti frutti bun|Mava bun|
  Jam roll|Honey cake|Iyengar bakery cake|Masala bun|Kharwas cake|Chhena cake|Rava cake|
  Suji cake|Atta biscuit|Ajwain biscuit|Pista biscuit|Almond biscuit|Cashew biscuit|
  Jeera puff|Masala puff|Mushroom puff|Cheese puff|Cinnamon twist donut|French cruller`,
 aliases: {
  'Loaf': 'Bread', 'Bread loaf': 'Bread', 'Doughnut': 'Donut', 'Doughnuts': 'Donut', 'Donuts': 'Donut',
  'Croissants': 'Croissant', 'Bagels': 'Bagel', 'Muffins': 'Muffin', 'Cupcakes': 'Cupcake',
  'Cookies': 'Cookie', 'Brownies': 'Brownie', 'Scones': 'Scone', 'Éclair': 'Eclair', 'Eclairs': 'Eclair',
  'Tarts': 'Tart', 'Pies': 'Pie', 'Biscuits': 'Biscuit', 'Rusks': 'Rusk', 'Toast bread': 'Toast',
  'Veg puffs': 'Veg puff', 'Vegetable puff': 'Veg puff', 'Curry puff': 'Veg puff', 'Puff pastry': 'Puff',
  'Puffs': 'Puff', 'Cream bun': 'Cream roll', 'Chocolate croissant': 'Pain au chocolat',
  'Cinnamon rolls': 'Cinnamon roll', 'Danish pastry': 'Danish', 'Macarons': 'Macaron',
  'Macaroons': 'Macaroon', 'Madeleines': 'Madeleine', 'Pretzels': 'Pretzel',
  'English muffins': 'English muffin', 'Crumpets': 'Crumpet', 'Pita bread': 'Pita', 'Naan bread': 'Naan',
  'Pao': 'Pav', 'Ladi pao': 'Ladi pav', 'Maska bun': 'Bun maska', 'Khari puff': 'Khari',
  'Plumcake': 'Plum cake', 'Fruitcake': 'Fruit cake', 'Cheesecakes': 'Cheesecake',
  'Red velvet': 'Red velvet cupcake', 'Choc chip cookie': 'Chocolate chip cookie',
  'Palmiers': 'Palmier', 'Little hearts': 'Palmier', 'Mille feuille': 'Mille-feuille',
  'Napoleon pastry': 'Napoleon', 'Cannolo': 'Cannoli', 'Profiteroles': 'Profiterole',
  'Choux': 'Choux pastry', 'Strudels': 'Strudel', 'Hot cross buns': 'Hot cross bun',
  'Dinner rolls': 'Dinner roll', 'Burger bun': 'Hamburger bun', 'Hotdog bun': 'Hot dog bun',
  'Breadsticks': 'Breadstick', 'Bread stick': 'Breadstick', 'Soup sticks': 'Breadstick',
  'Croutons': 'Crouton', 'Tartlets': 'Tartlet', 'Petit fours': 'Petit four', 'Petits fours': 'Petit four',
  'Canele': 'Canelé', 'Financiers': 'Financier', 'Gougere': 'Gougère', 'Buche de Noel': 'Bûche de Noël',
  'Yule log': 'Bûche de Noël', 'Black forest': 'Black Forest cake', 'Paczki': 'Pączki',
  'Hamantaschen': 'Hamentashen', 'Pan de sal': 'Pandesal', 'Pao de queijo': 'Pão de queijo',
  'Portuguese egg tart': 'Pastel de nata', 'Egg custard tart': 'Egg tart',
  'Sausage rolls': 'Sausage roll', 'Mince pies': 'Mince pie', 'Cornish pasties': 'Cornish pasty',
  'Pork pies': 'Pork pie', 'Cardamom buns': 'Cardamom bun', 'Cinnamon bun Swedish': 'Kanelbulle',
  'Battenberg cake': 'Battenberg', 'Victoria sponge cake': 'Victoria sponge', 'Jaffa cakes': 'Jaffa cake',
  'Sachertorte': 'Sacher torte', 'Linzertorte': 'Linzer torte', 'Dobostorte': 'Dobos torte',
  'Chimney cake': 'Kürtőskalács', 'Japanese cheesecake': 'Cheese tart', 'Pulla': 'Cardamom bun',
  'Aloo puff': 'Veg puff', 'Paneer patties': 'Paneer puff', 'Aloo patties': 'Veg puff',
  'Dil pasand': 'Dilpasand', 'Nan khatai': 'Nankhatai', 'Tea rusk': 'Rusk', 'Cake rusk': 'Rusk',
  'Wholemeal bread': 'Whole wheat bread', 'Brown bread': 'Whole wheat bread', 'Sweet bun': 'Iced bun',
  'Jam bun': 'Jam bun', 'Brioche bun': 'Brioche', 'Ciabatta roll': 'Ciabatta', 'Baguettes': 'Baguette'
 }
};
