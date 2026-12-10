export default {
 id: 'wine_grape',
 title: 'Name a wine or grape variety',
 icon: '🍷',
 note: 'From Cabernet, Merlot and Chardonnay to Champagne, Prosecco and Malbec.',
 common: `Cabernet Sauvignon|Merlot|Chardonnay|Pinot Noir|Pinot Grigio|Sauvignon Blanc|
  Riesling|Syrah|Shiraz|Malbec|Zinfandel|Champagne|Prosecco|Rosé|Red wine|
  White wine|Sparkling wine|Port|Sherry|Sangria|Chianti|Moscato|Pinot Gris|
  Tempranillo|Grenache|Concord|Thompson seedless`,
 uncommon: `Cabernet Franc|Sangiovese|Nebbiolo|Barolo|Barbaresco|Brunello|Pinotage|
  Carmenere|Chenin Blanc|Viognier|Gewurztraminer|Semillon|Muscat|Albariño|
  Verdejo|Grüner Veltliner|Torrontés|Cava|Asti|Lambrusco|Beaujolais|Gamay|
  Bordeaux|Burgundy|Chablis|Sancerre|Rioja|Cotes du Rhone|Chateauneuf-du-Pape|
  Amarone|Valpolicella|Soave|Barbera|Dolcetto|Primitivo|Nero d'Avola|Montepulciano|
  Vermentino|Fiano|Trebbiano|Glera|Prosecco rosé|Crémant|Franciacorta|Madeira|
  Marsala|Vermouth|Ice wine|Late harvest|Sauternes|Tokaji|Vin Santo|Red Globe|
  Flame seedless|Black Beauty|Sultana|Muscat of Alexandria`,
 rare: `Petit Verdot|Petite Sirah|Mourvèdre|Monastrell|Carignan|Cinsault|Tannat|
  Touriga Nacional|Baga|Alfrocheiro|Tinta Roriz|Mencía|Garnacha|Cariñena|
  Macabeo|Xarel-lo|Parellada|Godello|Loureiro|Alvarinho|Arinto|Fernão Pires|
  Encruzado|Vinho Verde|Oloroso|Fino|Manzanilla|Amontillado|Pedro Ximénez|
  Moscatel|Palomino|Roussanne|Marsanne|Picpoul|Colombard|Muscadet|Melon de Bourgogne|
  Savagnin|Trousseau|Poulsard|Aligoté|Pinot Blanc|Auxerrois|Sylvaner|Müller-Thurgau|
  Scheurebe|Kerner|Bacchus|Dornfelder|Lemberger|Blaufränkisch|Zweigelt|St. Laurent|
  Sankt Laurent|Furmint|Hárslevelű|Kadarka|Kékfrankos|Assyrtiko|Moschofilero|
  Agiorgitiko|Xinomavro|Malagousia|Vidiano|Saperavi|Rkatsiteli|Mtsvane|Kisi|
  Aglianico|Sagrantino|Lagrein|Teroldego|Schiava|Corvina|Rondinella|Garganega|
  Cortese|Gavi|Arneis|Greco|Falanghina|Pecorino|Verdicchio|Friulano|Ribolla Gialla|
  Malvasia|Cannonau|Vermentino di Gallura|Carignano|Frappato|Nerello Mascalese|
  Etna Rosso|Zibibbo|Catarratto|Grillo|Inzolia|Catawba|Niagara|Scuppernong|
  Muscadine|Norton|Concord grape|Vidal Blanc|Seyval Blanc|Chambourcin|Baco Noir|
  Marquette|Frontenac|Riesling icewine|Sula|Grover|Fratelli`,
 deep: `Tinta Barroca|Tinto Cão|Touriga Franca|Trincadeira|Castelão|Alicante Bouschet|
  Graciano|Mazuelo|Bobal|Prieto Picudo|Hondarrabi Zuri|Txakoli|Albillo|Listán Negro|
  Listán Blanco|Marmajuelo|Gual|Malvasía Volcánica|Pinot Meunier|Chasselas|
  Petite Arvine|Humagne Rouge|Cornalin|Amigne|Heida|Completer|Räuschling|
  Jacquère|Altesse|Mondeuse|Persan|Gringet|Roussanne Savoie|Fer Servadou|
  Négrette|Duras|Braucol|Mauzac|Len de l'El|Prunelard|Abouriou|Gros Manseng|
  Petit Manseng|Courbu|Baroque|Tannat Madiran|Clairette|Bourboulenc|Terret Noir|
  Counoise|Vaccarèse|Muscardin|Picardan|Ugni Blanc|Folle Blanche|Baco Blanc|
  Pineau d'Aunis|Grolleau|Romorantin|Menu Pineau|Tressallier|César|Meslier Saint-François|
  Sacy|Tibouren|Sciaccarellu|Niellucciu|Vermentinu|Biancu Gentile|Rossese|Pigato|
  Ormeasco|Bosco|Albarola|Freisa|Grignolino|Ruché|Pelaverga|Brachetto|Vespolina|
  Bonarda|Croatina|Uva Rara|Erbaluce|Timorasso|Nascetta|Favorita|Nosiola|
  Marzemino|Enantio|Pignolo|Refosco|Schioppettino|Tazzelenghe|Picolit|Verduzzo|
  Moscato Giallo|Moscato Rosa|Lambrusco Grasparossa|Lambrusco Sorbara|Albana|
  Pignoletto|Sangiovese Grosso|Canaiolo|Colorino|Ciliegiolo|Malvasia Nera|
  Prugnolo Gentile|Vernaccia|Vernaccia di San Gimignano|Ansonica|Aleatico|
  Lacrima di Morro|Montepulciano d'Abruzzo|Cerasuolo|Passerina|Cococciola|
  Tintilia|Piedirosso|Coda di Volpe|Biancolella|Forastera|Pallagrello|Casavecchia|
  Gaglioppo|Magliocco|Greco di Bianco|Nero di Troia|Bombino Nero|Bombino Bianco|
  Susumaniello|Negroamaro|Verdeca|Bianco d'Alessano|Moscato di Trani|Perricone|
  Nerello Cappuccio|Carricante|Monica|Nuragus|Nasco|Semidano|Torbato|Bovale|
  Kadarka Hungarian|Irsai Olivér|Cserszegi Fűszeres|Olaszrizling|Juhfark|
  Királyleányka|Fetească Albă|Fetească Neagră|Fetească Regală|Grasă de Cotnari|
  Băbească Neagră|Plavac Mali|Pošip|Grk|Malvazija Istarska|Teran|Babić|
  Šipon|Rebula|Zelen|Pinela|Frankovka|Veltlínské zelené|Pálava|Svatovavřinecké|
  Koshu|Muscat Bailey A|Delaware|Kyoho|Pione|Shine Muscat|Cotton Candy grape|
  Moon Drops|Witch Fingers|Autumn Royal|Crimson Seedless|Ruby Seedless|Black Monukka|
  Sonaka|Anab-e-Shahi|Bangalore Blue|Dilkhush|Sharad Seedless`,
 aliases: {
  'Cabernet': 'Cabernet Sauvignon', 'Cab sauv': 'Cabernet Sauvignon', 'Cab': 'Cabernet Sauvignon',
  'Sauv blanc': 'Sauvignon Blanc', 'Sauvignon': 'Sauvignon Blanc', 'Pinot': 'Pinot Noir',
  'Pinot grigio wine': 'Pinot Grigio', 'Chardonnay wine': 'Chardonnay', 'Shiraz wine': 'Shiraz',
  'Syrah wine': 'Syrah', 'Zinfandel rose': 'Zinfandel', 'White Zinfandel': 'Zinfandel',
  'Rose': 'Rosé', 'Rose wine': 'Rosé', 'Prosecco wine': 'Prosecco', 'Champagne wine': 'Champagne',
  'Brunello di Montalcino': 'Brunello', 'Chablis wine': 'Chablis', 'Cotes du Rhone wine': 'Cotes du Rhone',
  'Côtes du Rhône': 'Cotes du Rhone', 'Chateauneuf du Pape': 'Chateauneuf-du-Pape',
  'Châteauneuf-du-Pape': 'Chateauneuf-du-Pape', 'Gewürztraminer': 'Gewurztraminer',
  'Gruner Veltliner': 'Grüner Veltliner', 'Gruner': 'Grüner Veltliner', 'Albarino': 'Albariño',
  'Torrontes': 'Torrontés', 'Carménère': 'Carmenere', 'Nero d Avola': "Nero d'Avola",
  'Cremant': 'Crémant', 'Port wine': 'Port', 'Tawny port': 'Port', 'Ruby port': 'Port',
  'Vintage port': 'Port', 'Pedro Ximenez': 'Pedro Ximénez', 'PX': 'Pedro Ximénez',
  'Petite Syrah': 'Petite Sirah', 'Durif': 'Petite Sirah', 'Mourvedre': 'Mourvèdre',
  'Mataro': 'Mourvèdre', 'Tempranillo Rioja': 'Rioja', 'Garnacha tinta': 'Garnacha',
  'Mencia': 'Mencía', 'Xarel lo': 'Xarel-lo', 'Aligote': 'Aligoté', 'Muller Thurgau': 'Müller-Thurgau',
  'Blaufrankisch': 'Blaufränkisch', 'Lemberger wine': 'Lemberger', 'Harslevelu': 'Hárslevelű',
  'Kekfrankos': 'Kékfrankos', 'Beaujolais Nouveau': 'Beaujolais', 'White Burgundy': 'Chardonnay',
  'Red Burgundy': 'Pinot Noir', 'Chianti Classico': 'Chianti', 'Sancerre wine': 'Sancerre',
  'Icewine': 'Ice wine', 'Eiswein': 'Ice wine', 'Tokay': 'Tokaji', 'Tokaji Aszu': 'Tokaji',
  'Sémillon': 'Semillon', 'Muscatel': 'Muscat', 'Moscato d Asti': 'Moscato',
  'Lambrusco wine': 'Lambrusco', 'Valpolicella Ripasso': 'Valpolicella', 'Amarone della Valpolicella': 'Amarone',
  'Glera grape': 'Glera', 'Thompson': 'Thompson seedless', 'Green grape': 'Thompson seedless',
  'Black grape': 'Concord', 'Red grape': 'Red Globe', 'Flame': 'Flame seedless',
  'Shine muscat grape': 'Shine Muscat', 'Kyoho grape': 'Kyoho', 'Malbec wine': 'Malbec',
  'Merlot wine': 'Merlot', 'Riesling wine': 'Riesling', 'Cab Franc': 'Cabernet Franc'
 }
};
