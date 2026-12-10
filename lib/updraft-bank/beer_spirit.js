export default {
 id: 'beer_spirit',
 title: 'Name a beer, whisky or spirit',
 icon: '🍺',
 note: 'From lager, IPA and bourbon to scotch, gin, rum and tequila.',
 common: `Beer|Whisky|Whiskey|Vodka|Rum|Gin|Tequila|Bourbon|Scotch|Lager|Ale|IPA|Stout|
  Brandy|Cognac|Mezcal|Pilsner|Wheat beer|Pale ale|Porter|Dark rum|White rum|
  Spiced rum|Single malt|Blended whisky|Rye whiskey|Irish whiskey|Sake|Soju|Absinthe`,
 uncommon: `Guinness|Heineken|Budweiser|Corona|Stella Artois|Kingfisher|Carlsberg|Hoegaarden|
  Blue Moon|Amber ale|Brown ale|Red ale|Belgian ale|Saison|Sour beer|Gose|Kolsch|
  Bock|Doppelbock|Dunkel|Hefeweizen|Witbier|Tripel|Dubbel|Quadrupel|Barleywine|
  Double IPA|New England IPA|Session IPA|Hazy IPA|Bitter|Mild ale|Cream ale|
  Cider|Hard cider|Perry|Mead|Grappa|Armagnac|Calvados|Pisco|Cachaca|Schnapps|
  Sambuca|Ouzo|Pastis|Raki|Arak|Baijiu|Shochu|Awamori|Feni|Cashew feni|
  Old Monk|Amrut|Paul John|Jack Daniel's|Jim Beam|Johnnie Walker|Jameson|Glenfiddich|
  Glenlivet|Macallan|Chivas Regal|Hendrick's|Tanqueray|Bombay Sapphire|Bacardi|
  Captain Morgan|Patron|Don Julio|Jose Cuervo|Grey Goose|Absolut|Smirnoff`,
 rare: `Lambic|Kriek|Faro|Gueuze|Berliner Weisse|Flanders red ale|Altbier|Rauchbier|
  Marzen|Oktoberfest|Schwarzbier|Vienna lager|Czech Pilsner|German Pilsner|
  California common|Steam beer|Scotch ale|Wee heavy|Irish red ale|ESB|Extra Special Bitter|
  Oatmeal stout|Milk stout|Imperial stout|Russian Imperial Stout|Baltic porter|
  Robust porter|Biere de Garde|Grisette|Grodziskie|Sahti|Kvass|Chicha|Pulque|
  Akvavit|Aquavit|Jenever|Genever|Sloe gin|Dry gin|London Dry Gin|Old Tom Gin|
  Plymouth gin|Navy strength gin|Blanco tequila|Reposado|Anejo|Extra Anejo|
  Cristalino|Sotol|Raicilla|Bacanora|Rhum agricole|Overproof rum|Navy rum|
  Demerara rum|Gold rum|Aged rum|Applejack|Kirsch|Kirschwasser|Slivovitz|
  Rakija|Palinka|Tuica|Pear brandy|Eau de vie|Marc|Bagaceira|Orujo|
  Tsipouro|Tsikoudia|Mastika|Chacha|Singani|Aguardiente|Clairin|Rhum Barbancourt|
  Tennessee whiskey|Canadian whisky|Japanese whisky|Yamazaki|Hibiki|Nikka|
  Suntory|Islay whisky|Speyside whisky|Highland whisky|Lowland whisky|Campbeltown whisky|
  Lagavulin|Laphroaig|Ardbeg|Oban|Talisker|Dalmore|Glenmorangie|Balvenie|
  Springbank|Bushmills|Tullamore Dew|Redbreast|Maker's Mark|Woodford Reserve|
  Buffalo Trace|Wild Turkey|Knob Creek|Bulleit|Blanton's|Pappy Van Winkle|
  Crown Royal|Hennessy|Remy Martin|Courvoisier|Martell|Chartreuse|Benedictine|
  Jagermeister|Fernet-Branca|Aperol|Campari|Amaro|Grand Marnier|Cointreau|Triple sec`,
 deep: `Eisbock|Kellerbier|Zwickelbier|Landbier|Exportbier|Helles|Munich Helles|
  Dortmunder|Dampfbier|Roggenbier|Lichtenhainer|Broyhan|Zoigl|Mumme|
  Trappist beer|Westvleteren|Chimay|Orval|Rochefort|Westmalle|Achel|La Trappe|
  Pilsner Urquell|Budvar|Asahi|Sapporo|Kirin|Tsingtao|Tiger Beer|Chang|Singha|
  Bira 91|Simba|White Owl|Kati Patang|Medusa|Haywards 5000|Knock Out|Royal Challenge|
  McDowell's No. 1|Officer's Choice|Imperial Blue|Royal Stag|Blenders Pride|
  Antiquity Blue|Signature|Rampur|Indri|GianChand|Godawan|Solan Gold|
  Bagpiper|Peter Scot|Black Dog|Teachers|100 Pipers|Vat 69|Ballantine's|
  Dewar's|Famous Grouse|Monkey Shoulder|Naked Malt|Auchentoshan|Bruichladdich|
  Bunnahabhain|Caol Ila|Bowmore|Kilchoman|Port Charlotte|Octomore|Aberlour|
  Glenfarclas|GlenDronach|Glengoyne|BenRiach|Cardhu|Cragganmore|Craigellachie|
  Clynelish|Highland Park|Scapa|Talisker Storm|Tobermory|Jura|Arran|Campbeltown Loch|
  Kilkerran|Glen Scotia|Kavalan|Omar|Hakushu|Yoichi|Miyagikyo|Chichibu|Mars Iwai|
  Korn|Doppelkorn|Obstler|Williamsbirne|Mirabelle brandy|Poire Williams|Framboise|
  Himbeergeist|Quetsch|Zwetschgenwasser|Pflümli|Rakia|Loza|Travaria|
  Dunjevača|Kajsijevača|Viljamovka|Šljivovica|Zivania|Törkölypálinka|Unicum|
  Becherovka|Krupnik|Żubrówka|Bison grass vodka|Wyborowa|Belvedere|Chopin|
  Stolichnaya|Ketel One|Tito's|Beluga|Russian Standard|Ciroc|Svedka|Skyy|
  Reyka|Hangar 1|Potato vodka|Rye vodka|Wheat vodka|Corn vodka|Malt liquor|
  Ice beer|Dry beer|Light beer|Non-alcoholic beer|Root beer|Ginger beer|Small beer|
  Corn whiskey|Moonshine|White dog|White lightning|Poitín|Poteen|Malt whisky|
  Grain whisky|Blended malt|Single pot still|Peated whisky|Cask strength|
  Bottled in bond|Small batch bourbon|Straight bourbon|Wheated bourbon|High rye bourbon|
  Malort|Jeppson's Malort|Kummel|Anisette|Galliano|Drambuie|Disaronno|Amaretto|
  Frangelico|Kahlua|Baileys|Tia Maria|Chambord|St-Germain|Maraschino|Midori|
  Blue Curacao|Creme de menthe|Creme de cassis|Creme de cacao|Sloe berry gin|
  Bathtub gin|Botanical gin|Roku gin|Monkey 47|Botanist|Beefeater|Gordon's`,
 aliases: {
  'Whiskey': 'Whiskey', 'Scotch whisky': 'Scotch', 'Single malt whisky': 'Single malt',
  'Single malt scotch': 'Single malt', 'Indian pale ale': 'IPA', 'India pale ale': 'IPA',
  'Craft beer': 'IPA', 'Draught beer': 'Beer', 'Draft beer': 'Beer', 'Pint': 'Beer',
  'Weissbier': 'Hefeweizen', 'Weizen': 'Hefeweizen', 'German wheat beer': 'Hefeweizen',
  'Belgian white': 'Witbier', 'Belgian wit': 'Witbier', 'Belgian witbier': 'Witbier',
  'Pils': 'Pilsner', 'Pilsener': 'Pilsner', 'Czech pils': 'Czech Pilsner',
  'NEIPA': 'New England IPA', 'DIPA': 'Double IPA', 'Imperial IPA': 'Double IPA',
  'RIS': 'Russian Imperial Stout', 'Guinness stout': 'Guinness', 'Kingfisher beer': 'Kingfisher',
  'Jack Daniels': "Jack Daniel's", 'JD': "Jack Daniel's", 'Johnnie Walker Black': 'Johnnie Walker',
  'Johnny Walker': 'Johnnie Walker', 'Hendricks': "Hendrick's", 'Makers Mark': "Maker's Mark",
  'Blantons': "Blanton's", 'Titos': "Tito's", 'Gordons': "Gordon's", 'Jager': 'Jagermeister',
  'Jägermeister': 'Jagermeister', 'Cachaça': 'Cachaca', 'Mezcal joven': 'Mezcal',
  'Mescal': 'Mezcal', 'Tequila blanco': 'Blanco tequila', 'Silver tequila': 'Blanco tequila',
  'Tequila reposado': 'Reposado', 'Tequila anejo': 'Anejo', 'Añejo': 'Anejo',
  'Cointreau liqueur': 'Cointreau', 'Triple sec liqueur': 'Triple sec',
  'Baileys Irish Cream': 'Baileys', 'Kahlúa': 'Kahlua', 'Cognac brandy': 'Cognac',
  'Remy': 'Remy Martin', 'Rémy Martin': 'Remy Martin', 'Hennessy XO': 'Hennessy',
  'Old monk rum': 'Old Monk', 'Feni Goa': 'Feni', 'Palm feni': 'Feni',
  'Coconut feni': 'Feni', 'Malt whiskey': 'Malt whisky', 'Rye whisky': 'Rye whiskey',
  'Canadian Club': 'Canadian whisky', 'Crown': 'Crown Royal', 'Suntory Toki': 'Suntory',
  'Bira': 'Bira 91', 'Royal Stag whisky': 'Royal Stag', 'Blenders': 'Blenders Pride',
  'McDowells': "McDowell's No. 1", 'Zubrowka': 'Żubrówka', 'Kriek lambic': 'Kriek',
  'London dry': 'London Dry Gin', 'Bombay': 'Bombay Sapphire', 'Tanqueray gin': 'Tanqueray',
  'Grey Goose vodka': 'Grey Goose', 'Smirnoff vodka': 'Smirnoff', 'Absolut vodka': 'Absolut',
  'Bacardi rum': 'Bacardi', 'Jose Cuervo tequila': 'Jose Cuervo', 'Patrón': 'Patron',
  'Moonshine whiskey': 'Moonshine', 'Aquavit spirit': 'Aquavit',
  'Schnaps': 'Schnapps', 'Eau-de-vie': 'Eau de vie', 'Cider beer': 'Cider',
  'Hard apple cider': 'Hard cider', 'Raki Turkish': 'Raki', 'Ouzo Greek': 'Ouzo',
  'Absinthe fairy': 'Absinthe', 'Pisco sour spirit': 'Pisco', 'Amrut fusion': 'Amrut'
 }
};
