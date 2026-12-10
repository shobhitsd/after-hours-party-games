export default {
 id: 'building',
 title: 'Name a type of building or structure',
 icon: '🏗️',
 note: 'Hut, temple, skyscraper, lighthouse…',
 common: `House|Hut|Temple|Church|Mosque|School|Hospital|Skyscraper|Lighthouse|Castle|Palace|Tower|Bridge|Fort|Apartment|
  Bungalow|Villa|Cottage|Hotel|Mall|Office|Factory|Stadium|Museum|Library|Bank|Police station|Fire station|
  Railway station|Airport|Cinema|Theatre|Restaurant|Tent|Igloo|Pyramid|Dam|Barn|Garage|Warehouse|Gurdwara|Post office|
  Prison|Market|Mansion|Farmhouse|Treehouse|Shed|Hostel|College|University|Gym|Bus stop|Petrol pump|Windmill`,
 uncommon: `Cathedral|Chapel|Synagogue|Pagoda|Stupa|Shrine|Dargah|Mausoleum|Tomb|Monument|Memorial|Statue|Arch|Gateway|Wall|
  Watermill|Water tower|Silo|Greenhouse|Observatory|Planetarium|Aquarium|Amphitheatre|Arena|Auditorium|Concert hall|
  Opera house|Town hall|Parliament|Courthouse|Embassy|Consulate|Barracks|Bunker|Citadel|Tower block|High-rise|
  Condominium|Penthouse|Duplex|Row house|Townhouse|Chawl|Haveli|Mud house|Log cabin|Cabin|Chalet|Lodge|Inn|
  Guest house|Resort|Dharamshala|Ashram|Monastery|Convent|Abbey|Minaret|Bell tower|Clock tower|Watchtower|
  Control tower|Radio tower|Transmission tower|Pier|Jetty|Dock|Harbour|Aqueduct|Viaduct|Flyover|Underpass|Tunnel|
  Footbridge|Suspension bridge|Drawbridge|Toll plaza|Metro station|Bus station|Hangar|Car park|Office block|IT park|
  Data centre|Power station|Nuclear power plant|Wind turbine|Refinery|Mill|Steel plant|Brewery|Workshop|Stable|
  Cowshed|Chicken coop|Kennel|Birdhouse|Granary|Cold storage|Water tank|Reservoir|Well|Stepwell|Ghat|Fountain|Gazebo|
  Pavilion|Bandstand|Kiosk|Shack|Teepee|Wigwam|Yurt|Stilt house|Manor|Château|Ranch|Clinic|Dispensary|Nursing home|
  Orphanage|Old age home|Dormitory|Boarding school|Madrasa|Laboratory|Art gallery|Multiplex|Sports complex|
  Swimming pool|Ice rink|Bowling alley|Casino|Nightclub|Pub|Café|Dhaba|Canteen|Motel|Basilica|Fire temple|Obelisk|
  Jain temple|Showroom|Supermarket|Bazaar|Crematorium|Helipad|Spaceport|Launch pad|Oil rig|Chimney|Cooling tower|Kiln|
  Brick kiln|Car wash|Studio|Pillar|Burj Khalifa|Empire State Building|Palace of Versailles|Forbidden City|
  Château de Montsoreau|Willis Tower|Alhambra|Neuschwanstein Castle|Petronas Towers|Tower of London|Potala Palace|
  Bastille|Windsor Castle|Taipei 101|Mode Gakuen Cocoon Tower|Topkapı Palace|Chrysler Building|Winter Palace|
  Uffizi Gallery|One World Trade Center|Mirante do Vale|Abeno Harukas|Prague Castle|Summer Palace|The Shard|
  Shanghai World Financial Center|Apostolic Palace|Hawa Mahal|Doge's Palace|Golestan Palace|Abraj Al Bait|
  Tuileries Palace|Galata Tower|Wartburg|Edinburgh Castle|Malbork Castle|Shanghai Tower|Ryugyong Hotel|
  Catherine Palace|Hofburg Palace|Kronborg`,
 rare: `Ziggurat|Cenotaph|Chhatri|Catacomb|Crypt|Triumphal arch|Gopuram|Mandapa|Torana|Palisade|Stockade|Bastion|Keep|
  Pillbox|Armoury|Arsenal|Secretariat|Stock exchange|Customs house|Checkpost|Morgue|Funeral home|Heliport|Boathouse|
  Barrage|Weir|Dyke|Embankment|Seawall|Breakwater|Canal|Lock|Water treatment plant|Sewage treatment plant|
  Pumping station|Substation|Mine shaft|Smithy|Sawmill|Paper mill|Textile mill|Foundry|Distillery|Winery|
  Grain elevator|Dovecote|Aviary|Beehive|Pigsty|Kutcha house|Pucca house|Longhouse|Hogan|Pueblo|Adobe house|Homestead|
  Hacienda|Sanatorium|Hospice|Shelter|Gurukul|Anganwadi|Velodrome|Hippodrome|Racecourse|Drive-in|Sarai|Caravanserai|
  Gompa|Chaitya|Vihara|Idgah|Imambara|Mastaba|Ossuary|Tower house|Motte-and-bailey|Barbican|Pergola|Conservatory|
  Orangery|Folly|Grotto|Belvedere|Rotunda|Colonnade|Baptistery|Lych gate|Stave church|Mission|Vicarage|Hermitage|
  Lean-to|Outhouse|Annexe|Granny flat|Bedsit|Studio apartment|Semi-detached house|Detached house|Maisonette|Loft|
  Tenement|Brownstone|Prefab|Nissen hut|Bothy|Croft|Crannog|Broch|Roundhouse|Dolmen|Menhir|Stone circle|Cairn|Barrow|
  Henge|Megalith|Arcology|Supertall|Space station|Observation tower|Signal box|Interchange|Skywalk|
  Cable-stayed bridge|Truss bridge|Arch bridge|Pontoon bridge|Rope bridge|Living root bridge|Covered bridge|
  Bascule bridge|Swing bridge|Lift bridge|Cantilever bridge|Beam bridge|Causeway|Tram depot|Bus depot|Engine shed|
  Goods shed|Platform|Terminal|Freight terminal|Container terminal|Dry dock|Shipyard|Slipway|Quay|Marina|Fish market|
  Abattoir|Tannery|Ginnery|Oil mill|Sugar mill|Rice mill|Flour mill|Cement plant|Chemical plant|Gas holder|Tide mill|
  Wind farm|Solar farm|Hydroelectric plant|Thermal power plant|Telephone exchange|Radio telescope|Weather station|
  Kensington Palace|Dolmabahçe Palace|Luxembourg Palace|Changdeokgung|Sanssouci|Hampton Court Palace|
  Mariinskyi Palace|The Crystal Palace|Oriental Pearl Tower|Jin Mao Tower|Palace of Culture and Science|
  Takht-e Soleyman|Karlštejn Castle|Alamut Castle|Grande Arche|Palace of the Shirvanshahs|Bran Castle|
  Edifício Altino Arantes|Kernavė|Camelot|Mir Castle Complex|30 St Mary Axe|Buda Castle|Montparnasse Tower|
  Edifício Itália|Maiden Tower|Gyeongbokgung|Generalife|Hohenzollern Castle|Bratislava Castle|
  International Commerce Centre|Trump Tower|Azadi Tower|Palais des Papes|Amber Fort|Würzburg Residence|
  Reales Alcázares|Durham Castle|7 World Trade Center|Palace of Whitehall|Palace of the Parliament|Livadia Palace|
  Royal Palace of Madrid|Citadel of Salah Ed-Din|Bank of China Tower|Woolworth Building|New York Times Building|
  Holyrood Palace|Khotyn Fortress|Sforza Castle|Turning Torso|Palais Bourbon|Royal Castle in Warsaw|Stirling Castle|
  Toompea Castle|Shanhai Pass|Kuala Lumpur Tower|Bank of America Tower|Commerzbank Tower|Lakhta Centre|
  Hwaseong Fortress|Khan's Palace|Zwinger|CITIC Plaza|Q1 Tower|Kingdom Centre|Landmark 81|Pena Palace|
  Linderhof Palace|Basilica Cistern|Vaduz Castle|Riga Castle|Château de Vincennes|Shun Hing Square|Mercury City Tower|
  Zifeng Tower|Gonbad-e Qabus|Christiansborg Palace|Conwy Castle|Hohensalzburg Fortress|Eltz Castle|Heidelberg Castle|
  Hermann Castle|875 North Michigan Avenue|U.S. Bank Tower|Aon Center|Almas Tower|Messeturm|Torre Glòries|Merdeka 118|
  Louvre Palace|Mukden Palace|Eggenberg Castle, Graz|Royal Palaces of Abomey|Dublin Castle|Caernarfon Castle|
  Kamianets-Podilskyi Castle|Swallow's Nest|Kuressaare Castle|40 Wall Street|Transamerica Pyramid|Palazzo Farnese|
  Rosenborg Castle|Gripsholm Castle|Miramare Castle|Lubart's Castle|Al Hamra Tower|Tuntex Sky Tower|Domus Aurea|
  Bellevue Palace|Beaumaris Castle|Acrocorinth|Trakai Island Castle|Akershus Fortress|Lotte World Tower|23 Marina|
  Rose Tower|Central Plaza|Peleș Castle|Royal Pavilion|Corvin Castle|Dover Castle|70 Pine Street|Flame Towers|
  Ping An Finance Centre|Yokohama Landmark Tower|30 Rockefeller Plaza|Dharahara|Lambeth Palace|Herrenchiemsee|
  Norbulingka|Kroměříž Castle|Castel Nuovo|Rumeli Hisarı|Konopiště Castle|Warwick Castle|Elmina Castle|Princess Tower|
  3 World Trade Center|Emirates Office Tower|MetLife Building|Mole Antonelliana|Hôtel Matignon|Yıldız Palace|
  Beylerbeyi Palace|Palácio do Planalto|Chaillot Palace|Książ Castle and park complex|Devín Castle|432 Park Avenue|
  Citigroup Center|Rundāle Palace|Chehel Sotun|Palau Güell|Queen's House|Çırağan Palace|Palazzo Chigi|Aljafería|
  Grand Kremlin Palace|Nuremberg Castle|Arundel Castle|Leeds Castle|Egeskov Castle|Wawel Castle|Pembroke Castle|
  Kalmar Castle|Torre Moeve|Seagram Building|Telekom Tower|Luxor Resort & Casino|Jumeirah Emirates Towers Hotel|
  Cayan Tower|Marina 101|Cecilienhof|Prince's Palace of Monaco|Deoksugung|Palace of Tau|Dresden Castle|
  National Palace|Vorontsov Palace|Saint Michael's Castle|Kadriorg Palace|Liechtenstein Castle|Hochosterwitz Castle|
  Gediminas' Tower|Ljubljana Castle|Seven Sisters|Bank of America Plaza|Bitexco Financial Tower|Triumph Palace|
  Trump World Tower|Singer Building|The Center|The STRAT Hotel, Casino & SkyPod|Kingkey 100|Palace of Mafra|
  Leinster House|Palace of Moncloa|Putin's Palace|Turku Castle|Haapsalu Castle|Citadel of Aleppo|Margat|Chinon Castle|
  Tintagel Castle|Castle of Saint George|4 Times Square|Bellagio Hotel & Casino|One Canada Square|Avaz Twist Tower|
  Grand Lisboa|Edifício Copan|Plaza Hotel|2 World Trade Center|Tour First|4 World Trade Center|
  Shimao International Plaza|Hyatt Regency Paris Etoile|Einstein Tower|Tauride Palace|Uraniborg|Olavinlinna Castle|
  Hever Castle|Rock of Cashel|Harlech Castle|Bamburgh Castle|Nina Tower|Columbia Center|Istanbul Sapphire|
  Two Prudential Plaza|First Canadian Place|Warsaw radio mast|Gatchina Palace|Great Palace of Constantinople|
  Mysore Palace|Mariinsky Palace|Dunnottar Castle|Moritzburg Castle|Bodrum Castle|Loarre Castle|Linlithgow Palace|
  Pidhirtsi Castle|Český Krumlov Castle|Vehicle Assembly Building|Torre de Cristal|Barolo Palace|731 Lexington Avenue|
  Millennium Tower|Philadelphia City Hall|China Zun|Gran Torre Costanera|China World Trade Center Tower III|
  Emperador Castellana Tower|Darul Aman Palace|Boukoleon Palace|Grassalkovich Palace|Istana Nurul Iman|Bellver Castle|
  Cardiff Castle|Ludlow Castle|Smederevo Fortress|Castel dell'Ovo|Aspire Tower|JPMorgan Chase Tower|CitySpire|
  Ocean Heights|CTF Finance Centre|Hearst Tower|Plasco Building|Minsheng Bank Building|Elite Residence|
  Hermannsdenkmal|Saint-Jacques Tower|Powder Tower|Kremlin Senate|Ca' Pesaro|Marble Palace|Ca' Rezzonico|Kafes|
  Jal Mahal|Grandmaster's Palace|Ali Qapu|Trenčín Castle|Špilberk Castle|Château du Haut-Koenigsbourg|Osu Castle|
  Montréal Castle|Vyborg Castle|Königsberg Castle|Urquhart Castle|Castle of Pierrefonds|Alnwick Castle|Glamis Castle|
  MGM Grand Las Vegas|8 Canada Square|Main Tower|The Venetian|Post Tower|HHHR Tower|28 Liberty Street|
  111 West 57th Street|One57|Tower 42|Eurasia|Mandalay Bay|SEG Plaza|Giotto's Campanile|Cœur Défense|
  Charlottenlund Palace|Chapultepec Castle|Łazienki Palace|New Palace|Yonghe Temple|Changgyeonggung|
  Tsaritsyno Park + palace|Presidential Palace of Lithuania|Sintra National Palace|Hasht Behesht Palace|
  Alexander Palace|Olesko Castle|Caerphilly Castle|Hohenwerfen Castle|Orava Castle|Rochester Castle|Rozafa Fortress|
  Saint Hilarion Castle|Ananuri|Dumbarton Castle|Bahrain World Trade Center|BMW Headquarters|Eldorado Business Tower|
  Wells Fargo Plaza|Pirelli Tower|AON Hanoi Landmark Tower|One Raffles Place|8 Spruce Street|Al Yaqoub Tower|
  Gate of Europe|Torre Picasso|Söyembikä Tower|Huis ten Bosch|Palazzina di caccia of Stupinigi|Sans-Souci Palace|
  Ludwigsburg Palace|Wallenstein Palace|Presidential Palace|Palácio da Alvorada|Lake Palace|Yusupov Palace on Moika|
  Palanok Castle|Château Gaillard|Vajdahunyad Castle|Château de Loches|Palazzo dei Normanni|20 Exchange Place|
  Koryo Hotel|New York World Building|X-Seed 4000|Torre PwC|Wuhan Greenland Center|Comcast Center|Evolution Tower|
  The Marina Torch|Barbican Estate|Ka'ba-ye Zartosht|Malacañang Palace|Anichkov Palace|Soestdijk Palace|Palazzo Rosso|
  Palace of the Porphyrogenitus|Branicki Palace|Lincoln Castle|Häme Castle|Schloss Esterházy|Moorish Castle|
  Poenari Castle|York Castle|Canossa Castle|Berg Castle|Paphos Castle|Malmö Castle|Lida Castle|Golubac|Będzin Castle|
  Gaziantep Castle|Kreva Castle|Rabati Castle|Torre Ejecutiva Pemex|Tower 185|Goldin Finance 117|
  Los Angeles City Hall|Aqua|Carnegie Hall Tower|Six Senses Residences|Torre Mayor|Moshe Aviv Tower|
  Renaissance Center|Williams Tower|Tour Hekla|The Venetian Macao|Umeda Sky Building|Imperia Tower|
  Al Faisaliah Centre|Ferdowsi Mausoleum|Ardashir Palace|Palace of Blachernae|Belweder|Château de Saint-Cloud|
  Ruzhany Palace|Papal Palace of Castel Gandolfo|Ishak Pasha Palace|Saxon Palace|Qasr al-Hayr al-Gharbi|
  Kufstein Fortress|Marksburg|Ostroh Castle|Blarney Castle|Ankara Castle|Rhuddlan Castle|Castel Sant'Elmo|
  Monmouth Castle|Sigmaringen Castle|Antonia Fortress|Dunfermline Palace|Bilhorod-Dnistrovskyi Fortress|Örebro Castle|
  20 Fenchurch Street|Key Tower|Lodha World One|383 Madison Avenue|Tour Total|Warsaw Trade Tower|
  Manhattan Life Insurance Building|One Penn Plaza|One Liberty Plaza|200 Vesey Street|One Worldwide Plaza|Ušće Tower|
  One Island East|Wuhan Center|Kinsky Palace|Belém Palace|Palace of Aachen|Grand Ducal Palace|Palazzo Ducale|
  Ahsan Manzil|Het Loo Palace|Kew Palace|Al-Azm Palace|Gyeonghuigung|Old Royal Palace|Fondaco dei Turchi|
  Quinta da Regaleira|La Fortaleza|State Kremlin Palace|Palace of Culture|Palace of Facets|Stroganov Palace|
  Château de Brissac|Forchtenstein Castle|Palace of Venaria|Český Šternberk Castle|Castello Estense|
  Château de Montségur|Castle of the Moors|Dunvegan Castle|Old Castle|Falkland Palace|Château de Foix|Fraxinetum|
  Winchester Castle|Vadstena Castle|Kenilworth Castle|Larnaca Castle|Babak Castle|Lublin Castle|Carlisle Castle|
  Castle of Guimarães|Skokloster Castle|Nottingham Castle|Torre Latinoamericana|Yanggakdo International Hotel|
  Carlton Centre|555 California Street|22 Bishopsgate|UniCredit Tower|Burj Al Alam|Central Market Project|
  Capital Gate|Solow Building|Park Row Building|Westendstrasse 1|One Astor Plaza|Exxon Building|
  Tianjin World Financial Center|Gate to the East|SiS Rinku Tower|Heron Tower|Vasco da Gama Tower|30 Hudson Yards|
  Victoria Tower|Dubai Creek Tower|Basilica Palladiana|Gresham Palace|Presidential Palace of Vietnam|City Palace|
  Rova of Antananarivo|Palazzo Corsini|Greenwich Palace|São Bento Palace|Palácio da Bolsa|Sponza Palace|Achilleion|
  Valère Castle|Tre Kronor Castle|Carisbrooke Castle|Borgholm Castle|Guédelon Castle|Kolossi Castle|Vianden Castle|
  Navahrudak Castle|Trosky Castle|Dunstanburgh Castle|Cape Coast Castle|Dunrobin Castle|Qasr Mshatta|Kaunas Castle|
  Veliki Tabor Castle|Tour Areva|E-Tower|Wenzhou World Trade Center|311 South Wacker Drive|Cheung Kong Center|
  John Hancock Tower|Sunshine 60|The Exchange 106|Gate Tower Building|Grand Hyatt Manila|Sky Tower|550 Madison Avenue|
  Trianon|Hotel Arts|Flamingo Las Vegas|New York-New York Hotel and Casino|Burj Rafal|The Index|Scotia Plaza|
  Europa Tower|One Vanderbilt|The Link|Residential Intempo|Wilshire Grand Center|Tughrul Tower|Richmond Palace|
  Frederiksberg Palace|Ca' Vendramin Calergi|Château de Rambouillet|Daming Palace|Staszic Palace|Palazzo Pubblico|
  Presidential Mansion|Imperial City of Hue|Schloss Wilhelmshöhe|Belvoir Castle|Czocha Castle|Kerak Castle|
  Citadel of Damascus|Tantallon Castle|Château de Castelnaud-la-Chapelle|Alanya Castle|Qasr al-Hayr al-Sharqi|
  Caerlaverock Castle|Aragonese Castle|Castle of Almansa|Warkworth Castle|Kilkenny Castle|Loch Leven Castle|
  Doune Castle|Läckö Castle|Hillsborough Castle|Château des ducs de Bretagne|Ujazdów Castle|Bunratty Castle|
  Kamerlengo Castle|Sidon Sea Castle|Old Grodno Castle|Nyköping Castle|Qal'at Ja'bar|Codnor Castle|
  Vilnius Castle Complex|63 Building|Tomorrow Square|60 Wall Street|India Tower|Torre de Madrid|Edificio España|
  Republic Plaza|Eurotower|Tour Shape|AXA Equitable Center|DC Towers|120 Collins Street|Ponte City Apartments|
  Warsaw Spire|Torre dei Conti|Tour Égée|Tour Défense 2000|33 Thomas Street|Tour France|Tour Majunga|
  Shalom Meir Tower|Les Mercuriales|30 Hudson Street|Lotus Tower|Alphabetic Tower`,
 deep: `Matha|Koothambalam|Nalukettu|Wada|Pol house|Bhunga|Dzong|Torii|Shinto shrine|Minka|Machiya|Hanok|Siheyuan|Tulou|
  Riad|Ksar|Kasbah|Trullo|Palazzo|Schloss|Burg|Alcázar|Kremlin|Dacha|Izba|Rondavel|Kraal|Boma|Ger|Bure|Fale|Marae|
  Sod house|Dugout|Earth lodge|Cliff dwelling|Cave dwelling|Pit house|Wattle and daub hut|Bahay kubo|Machan|Baradari|
  Hammam|Bathhouse|Thermae|Nymphaeum|Forum|Stoa|Agora|Acropolis|Odeon|Hypogeum|Tholos|Kiva|Teocalli|Temple tank|
  Choultry|Khanqah|Zawiya|Ribat|Han|Funduq|Arcade|Galleria|Covered market|Souk|Mandi|Haat|Entrepôt|Martello tower|
  Blockhouse|Redoubt|Ravelin|Star fort|Casemate|Hillfort|Oppidum|Castellum|Peel tower|Shell keep|Gatehouse|
  Beacon tower|Kazimierz Palace|Hofburg, Innsbruck|Glienicke Palace|Bridewell Palace|Troja Palace|
  Summer Palace of Peter I|Casa de Pilatos|Constantine Palace|Krásna Hôrka Castle|Palacio de San Telmo|Geguti|
  Zvolen Castle|Montaza Palace|Palace of Ajuda|Dusit Palace|Hisham's Palace|Palace of Viceroy Laserna|Uzhhorod Castle|
  Łańcut Castle|Bagras|Burg Kreuzenstein|Burghausen Castle|Sarvestan Palace|Dunstaffnage Castle|Castle Stalker|
  Colchester Castle|Raseborg Castle|Castle of Coca|Červený Kameň Castle|Culzean Castle|Porto Palermo Fortress|
  Château de Beynac|Krasiczyn Castle|Loket Castle|Viljandi Castle|Kastelholm Castle|Byblos Castle|Chirk Castle|
  Cēsis Castle|Oxford Castle|Medininkai Castle|Castle of Melfi|Budatín Castle|Dubovac Castle|Tour Part-Dieu|
  Busan Lotte World Tower|Arraya Tower|225 Liberty Street|Miami Tower|Tour CB21|One Court Square|One Churchill Place|
  Grand International Mansion|500 Fifth Avenue|Berjaya Times Square|Bertelsmann Building|1 Wall Street|The Palazzo|
  One Grand Central Place|Rialto Towers|One Times Square|Tianjin Chow Tai Fook Binhai Center|
  Manhattan Municipal Building|Midtown Tower|Tour Ariane|Beyazıt Tower|Tour Duo|Munttoren|
  Presidential Palace of Nanjing|Charlottenhof Palace|Palazzo Braschi|Monbijou Palace|Mandalay Palace|Palazzo Re Enzo|
  Yelagin Palace|Palace of Charles V|Černín Palace|Bahia Palace|Noordeinde Palace|Krasiński Palace|Palace of Nestor|
  Palazzo Pamphilj|Vimanmek Mansion|San Anton Palace|Aga Khan Palace|Palace of the Dukes of Burgundy|Singha Durbar|
  CEC Palace|Old Sarum|Frankenstein Castle|Portchester Castle|Castle of Xabier|Aberystwyth Castle|Het Steen|
  Castel Capuano|Castle of Rivoli|Chepstow Castle|Castle of Racconigi|Craigievar Castle|Ramana Tower|Limassol Castle|
  Carrickfergus Castle|San Andrés Castle|Hambach Castle|Kimbolton Castle|Rakvere Castle|Bouzov Castle|Slane Castle|
  Château de Talcy|Framlingham Castle|Kaunas Fortress|Pernštejn Castle|Château de Châteaudun|Tattershall Castle|
  Scarborough Castle|Pieskowa Skała|Loevestein Castle|Royal Palace of Olite|Voruta|Lampron|Zolochiv Castle|
  Dinefwr Castle|Belfast Castle|Turaida Castle|Qasr Azraq|Tour Incity|56 Leonard Street|General Electric Building|
  Broadgate Tower|Emirates Crown|Złota 44|Złote Tarasy|Dubai World Trade Centre|Chongqing World Financial Center|
  BahnTower|101 Collins Street|Beograđanka|Deutsche Bank Building|Tour Alto|New York Life Building|Highcliff|
  Capital Tower|Mode Gakuen Spiral Towers|Lever House|The Landmark|Tribune Tower|Neva Towers|
  Treasure Island Hotel and Casino|Tour Trinity|Wynn Las Vegas|Salesforce Tower|Turkmenistan Tower|Tour Carpe Diem|
  Michael's Gate|Tour Saint-Gobain|HSBC Building|Triangle|Doha Tower|St. Regis Chicago|Sofiero Palace|
  Ostankino Palace|Bogor Palace|Government Palace|Scone Palace|Tajbeg Palace|Beaumont Palace|Beiteddine Palace|
  Baron Empain Palace|Verdala Palace|Schloss Weißenstein|Legislative Palace|Tachara|Kosava Castle|
  Palazzo della Ragione|Ak-Saray Palace|People's Palace, Damascus|Swedish House of Nobility|Falaknuma Palace|
  Palacio de las Cortes|Gutenberg Castle|Cahir Castle|Pfalzgrafenstein Castle|Albrechtsburg|Kost Castle|
  Peveril Castle|Orlík Castle|Château du Plessis-Bourré|Powis Castle|Braemar Castle|Moszna Castle|Zbarazh Castle|
  Nimrod Fortress|Bohus Fortress|Castello Ursino|Medvedgrad|Dunluce Castle|Kórnik Castle|Blair Castle|Reccopolis|
  Kyburg Castle|Launceston Castle|Sandal Castle|Castle of La Mota|Castle of Caen|Château de Commarque|Uppsala Castle|
  Tirol Castle|King John's Castle|Kızıl Kule|Montjuïc Castle|Grabštejn|Frangokastello|Raglan Castle|Koluvere Castle|
  Bauska Castle|Pevensey Castle|Brougham Castle|Gola Dzierżoniowska Castle|Ostrožac Castle|Knutstorp Castle|
  Holt Castle|Castell Coch|Tmogvi|Conisbrough Castle|Newcastle upon Tyne Castle|Othello Castle|
  Château de Roquetaillade|Herat Citadel|30 Park Place|Silberturm|TC Energy Center|Prudential Tower|
  Chongqing World Trade Center|Kavanagh building|DAMAC Heights|Beetham Tower|Tropicana Las Vegas|
  General Motors Building|Confinanzas Financial Center|Renaissance Tower|Times Square Tower|Water Tower Place|
  InterContinental Warsaw|122 Leadenhall Street|Olympia Centre|270 Park Avenue|SunTrust Plaza|Louisiana State Capitol|
  10 Hudson Yards|777 Tower|Tokyo Opera City Tower|Torre Velasca|Sahara Las Vegas|Tours Société Générale|
  Equitable Building|Shinjuku Park Tower|Tour Franklin|Centre Point|Euston Tower|1201 Third Avenue|Town Hall Tower|
  Omar Khayyam Mausoleum|De La Fratta|Schloss Nordkirchen|Palais Schwarzenberg|Palazzo Dario|Czapski Palace|
  Primate's Palace|Palazzo Contarini del Bovolo|Maimun Palace|Cybele Palace|Potocki Palace|Prince Gong's Mansion|
  Mikhaylovsky Palace|Ribeira Palace|Belosselsky Belozersky Palace|Noor Mahal|Amusement Palace|Savoy Palace|
  Palais de la Cité|Palace of Linares|Perdana Putra|Leh Palace|Monserrate Palace|Palazzo Ferreria|
  Ashford Castle, County Mayo|Ashtown Castle|Lenzburg Castle|Landskron Castle|Kremenets Castle|Křivoklát Castle|
  Laiuse Castle|Riegersburg Castle|Château de Troussay|Fredriksten|Castle of Mey|Halton Castle|Dolwyddelan Castle|
  Birr Castle|Castelvecchio|Altenburg Abbey|Qal'eh Dokhtar|Rudkhan Castle|Craigmillar Castle|Santa Bárbara Castle|
  Lancaster Castle|Blackness Castle|Fortress of Prizren|Letohrádek Hvězda|Fénis Castle|Castle of Almourol|Trim Castle|
  Dubno Castle|Biržai Castle|Lindisfarne Castle|Kodak Fortress|Herstmonceux Castle|Dunster Castle|Petrelë Fortress|
  Baghaberd|Bobolice Castle|Berkeley Castle|Goodrich Castle|Eilean Donan Castle|Bash Tapia Castle|Castle of Pico|
  Tour Oxygène|Shin Kong Life Tower|Hotel Vancouver|599 Lexington Avenue|Plaza 66|Nabemba Tower|Terminal Tower|
  Guy's Hospital|Chelsea Tower|Palais Royale|Absolute World|Vdara|Aria Resort and Casino|Karlatornet|
  American Radiator Building|Park Tower|Heritage Plaza|Tun Perak Tower|Four Seasons Hotel Miami|Sulafa Tower|
  Lake Point Tower|Park MGM|Dalian Eton Center|Smith Tower|L'archipel|Tour D2|Tour Eria|Aljaž Tower|Iberdrola Tower|
  1345 Avenue of the Americas|Brooklyn Tower|53W53|Two International Finance Centre|Torre Europa|Changsha IFS|
  AZ Tower|Leaning Tower of Toruń|Svanetian tower|Torre del Mangia|Palais Augarten|Palazzo Altemps|
  Imperial Castle in Poznań|Mattancherry Palace|Palais de la Légion d'Honneur|Kikin Hall|Hanuman Dhoka|Nitra Castle|
  Charlottenborg Palace|Solliden Palace|Palace of Darius in Susa|Vrana Palace|Ihlamur Palace|Ostrogski Palace|
  Hallwyl Museum|Palace of Yamamah|Liria Palace|Zvíkov Castle|Castillo de San Felipe de Barajas|Château de Gien|
  Château du Rivau|Aarburg Castle|Castle of the counts of Gruyères|Lockenhaus Castle|Buonconsiglio Castle|Plassenburg|
  Šariš Castle|Sümeg Castle|Donnington Castle|New Grodno Castle|Ľubovňa Castle|Château de Lunéville|Kidwelly Castle|
  Hedingham Castle|Criccieth Castle|Fort Bard|Deal Castle|Muness Castle|Ponferrada Castle|Château de Falaise|
  Chojnik Castle|Trausnitz Castle|Grodziec Castle|Bolton Castle|Duart Castle|Laxenburg castles|Veveří Castle|
  Marburg Castle|Ducal Castle|Stahleck Castle|Raby Castle|Atalaya Castle|Castillo de San Servando|Kildrummy Castle|
  Glimmingehus|Royal Palace of La Almudaina|Castle of Óbidos|Ardvreck Castle|Malahide Castle|Qasr ibn Wardan|
  Ross Castle|Tenczyn Castle|Crathes Castle|Middleham Castle|Duffield Castle|Ioannina Castle|Upnor Castle|
  Brzeg Castle|OpernTurm|55 Water Street|277 Park Avenue|CenterPoint Energy Plaza|Cathedral of Learning|
  Sinar Mas Center|200 West Street|Longxi International Hotel|Palazzo Lombardia|40 Bank Street|Barclay Tower|
  Skyland Istanbul|Act Tower|1 New York Plaza|Morgan Stanley Building|Comcast Technology Center|IDS Center|
  South Tower|Azrieli Sarona Tower|35 Hudson Yards|Jardine House|Palacio Salvo|Riviera Hotel and Casino|Zunda Towers|
  Living Shangri-La|Johnson Wax Headquarters|NBC Tower|Maastoren|Roppongi Hills Mori Tower|Baghdad Tower|Yyldyz Hotel|
  250 Vesey Street|Metropolitan Tower|Enterprise Plaza|Toronto Eaton Centre|First Hawaiian Center|Midland Square|
  Laboe Naval Memorial|Palms Casino Resort|Paramount Plaza|Tour Légende|Tour Eqho|The Orion|Kharaqan Towers|
  200 Liberty Street|Tour La Marseillaise|Allianz Tower|The Austonian|KOMTAR|Avicenna Mausoleum|Torre de la Calahorra|
  Bonde Palace|Palazzo Barbaran da Porto|Rheinsberg Palace|Summer Archbishop's Palace|Sapieha Palace, Warsaw|
  Palazzo dei Camerlenghi|Hotel Danieli|Tessin Palace|Aynalıkavak Palace|Palais Schaumburg|Palazzo Davanzati|
  The Istana|Oscarshall|Villa del Priorato di Malta|Sorgenfri Palace|Çankaya Mansion|Ras el-Tin Palace|
  Santa Cruz Palace|Banate Administration Building|Palazzo Massimo alle Colonne|Palace Modello|Rideau Hall|
  Peterhof Grand Palace|Gomel Palace|Natoli Palace|Palazzo Pisani Moretta|Massandra Palace|Bangabhaban|Cipanas Palace|
  Lietava Castle|Berwick Castle|Maus Castle|Castle of Moncalieri|Põltsamaa Castle|Huntly Castle|
  New Castle of Manzanares el Real|Denbigh Castle|Katz Castle|Laugharne Castle|Chester Castle|
  Château de Beauregard, Loire Valley|Chlemoutsi|Calatrava la Vieja|Angelokastro|Vischering Castle|Nový zámok|
  Canterbury Castle|Castle of Almodóvar del Río|Bergenhus Fortress|Josselin Castle|Hermitage Castle|Mamure Castle|
  Sudeley Castle|Platamon Castle|Celje Castle|Olyka Castle|Pischalauski Castle|Lviv High Castle|Château des Milandes|
  Cardigan Castle|Inverness Castle|Château de Menthon-Saint-Bernard|Carreg Cennen Castle|Vivari Fortress|
  Falak-ol-Aflak|Skipton Castle|Shahbulag Castle|Castillo de San Juan Bautista|Aberdour Castle|Ventspils Castle|
  Powderham Castle|Zerzevan Castle|Olympic Tower|Fisher Building|Hotel Kazakhstan|300 North LaSalle|
  Four Seasons Hotel New York|14 Wall Street|MLC Centre|Bank of Shanghai Headquarters|Bocom Financial Towers|
  Centrum LIM|Suzhou IFS|25 Bank Street|10 Upper Bank Street|The Harbourfront Landmark|Forum 66|Tour Granite|
  Fox Plaza|Kista Science Tower|Fontainebleau Las Vegas|Harbour Centre|345 California Center|COSCO Tower|K11|
  Americas Tower|City-Hochhaus Leipzig|New York Hilton Midtown|City-Haus|Hard Rock Hotel and Casino|One Shell Plaza|
  Fortune Center|Khalid Al Attar Tower 2|15 Hudson Yards|Three First National Plaza|International Commerce Center 1|
  Lotte Center Hanoi|The Masterpiece|Legacy at Millennium Park|Petronas Tower 3|JR Central Towers|Random House Tower|
  Lee Garden One|220 Central Park South|Parus Business Centre|Swissôtel The Stamford|Dubai Towers Doha|The San Remo|
  Central Park Place|Watts Towers|Guardian Building|Tour Initiale|Willis Building|Yser Tower|2Cal|Strata SE1|
  Gas Company Tower|55 Hudson Yards|Torre dei Lamberti|Tyholttårnet|Sukharev Tower|Delano Las Vegas|
  1095 Avenue of the Americas|Hopewell Centre|Palazzo Doria-Pamphilj|Kangavar Palace|Klungkung Palace|
  Belvedere on the Pfingstberg|Gartenpalais Liechtenstein|Wrangel Palace|Batoni Castle|
  Villa Medicea of Poggio a Caiano|Saheb Qaraniyeh Palace|Palace of Heavenly Purity|Cuba Palace|
  Palazzo Corner Spinelli|National Assembly Building|Copper-Roof Palace|Ospedale L'Albergo Reale dei Poveri|
  Mateus Palace|Vladimir Palace|Gustavo Capanema Palace|Royal Palace of Genoa|Cantacuzino palace|Qasr al-Basha|
  Villa Ephrussi de Rothschild|Dulber|Palazzo dello Spagnolo|North Carolina State Capitol|Carew Castle|
  Rožmberk Castle|Buchlov|Tarasp Castle|Bernstein Castle|Suel castle|Larissa Fortress|Ahrensburg Castle|
  Château de Dinan|Burg Mauterndorf|Peñafiel Castle|Château de Choisy|Moritzburg|Royal Castle, Poznań|
  Château de Châlus-Chabrol|Château de Clisson|Krzyżtopór|Medzhybizh Fortress|Cawdor Castle|Restormel Castle|
  Flint Castle|Castillo de Mequinenza|Murol Castle|Brough Castle|Castle of Gibralfaro|Castillo de La Calahorra|
  Fakhr-al-Din al-Maani Castle|Sønderborg Castle|Château de Vitré|Lewes Castle|Castle of Gormaz|Samobor Castle|
  Verrès Castle|Castle of Marvão|Citadel of Besançon|Château de Fénelon|Burg Castle|Rzeszów Castle|Meersburg Castle|
  Quadrangular castle|Larnach Castle|Sanok Castle|Vittskövle Castle|Manorbier Castle|Château d'Ancy-le-Franc|
  Appleby Castle|Arad Fort|Chastel Rouge|Visconti Castle|Masyaf Castle|Castle Rushen|Kanina Fortress|Neuchâtel Castle|
  Blagaj Fortress|Fortezza of Rethymno|Baranów Sandomierski Castle|Kajaani Castle|Peckforton Castle|Koz Castle|
  Drumlanrig Castle|Castle of Diósgyőr|Orford Castle|Peniscola Castle|Llansteffan Castle|Pontefract Castle|
  Drum Castle|Castle of Silves|Steinvikholm Castle|Bolsover Castle|Castle da Rocha Forte|Castle of Zafra|
  Schengen Castle|Trakai Peninsula Castle|Richmond Castle|Manderley Castle|Abu Qubays|Château de Saché|Tauragė Castle|
  Maribor Castle|Raka Castle|New Navarino Fortress|Castle Bolczów|Torrechiara Castle|One Wall Centre|WestendGate|
  Shenzhen Special Zone Press Tower|Capella Tower|Dubai City Tower|Nauru House|Buffalo City Hall|26 Broadway|
  One Prudential Plaza|Island Shangri-La, Hong Kong|1000 de La Gauchetière|1250 René-Lévesque|The El Dorado|
  1600 Smith Street|Shinjuku Center Building|Wrigley Building|St George Wharf Tower|One Dag Hammarskjöld Plaza|
  Hyatt Center|CBS Building|World Trade Center Mexico City|Vision Tower|425 Fifth Avenue|101 Park Avenue|
  Credit Lyonnais Building|140 Broadway|590 Madison Avenue|Southeast Financial Center|Barclay-Vesey Building|
  Daily News Building|Delftse Poort|Encore|One Lujiazui|Chanin Building|Kempinski The Boulevard Dubai|Grunewald Tower|
  Tour Les Poissons|Bierpinsel|Gerbrandy Tower|Thamrin Nine|Turtle Tower|Tun Mustapha Tower|
  Sheraton Huzhou Hot Spring Resort|Fountain Place|Shinjuku Mitsui Building|Raffles City Chongqing|The Red Apple|
  Wuxi Maoye City - Marriott Hotel|245 Park Avenue|Hidirlik Tower|Izumi Garden Tower|Oslo Plaza|Gros Horloge|
  Vijaya Stambha|Palais Todesco|Schloss Belvedere|Altenstein Palace|Electoral Palace Koblenz|Bishop's Palace, Kraków|
  Branicki Palace, Warsaw|Schwarzenberg Palace|Palace of Daphne|Królikarnia|Governorate's Palace|Palais Coburg|
  Palazzo Doria Tursi|Prince-Bishops' Palace|Palazzo della Pilotta|Brühl Palace, Warsaw|Maslak Pavilion|
  Palazzo Pretorio|Palazzetto Zuccari|Palazzo Contarini Fasan|Kozłówka Palace|Khaplu Palace|Palazzo Barbaro Wolkoff|
  Palazzo Bianco|Festetics Palace|Madrasah of Granada|Nicholas Palace|Sharaf Caravanserai|Palace of the Senate|
  City Palace, Udaipur|Paço de São Cristóvão|Virreina Palace|Old Palace|Chowmahalla Palace|Kubadabad Palace|
  Palazzo Massimo alle Terme|Izrael Poznański Palace|Bengaluru Palace|Dar Batha|Balchik Palace|Palazzo Pisani Gritti|
  Monsoon Palace|Jag Mandir|Radvila Palace|Petrovsky Palace, Moscow|Laxmi Vilas Palace|Thun Palace|Lalitha Mahal|
  Fort la Latte|Leap Castle|Château de Montpoupon|Teck|Aigle Castle|Castle of Fougères|Schattenburg|Dartmouth Castle|
  Château de Tarascon|Château de Sedan|Kokořín Castle|Rothesay Castle|Nassau Castle|Střekov Castle|Castle of Biar|
  Banská Bystrica Castle|Château de Termes|Edzell Castle|Castle Rising Castle|Castell Aberlleiniog|Duino Castle|
  Hoşap Castle|Château d'Annecy|St Andrews Castle|Zhovkva Castle|Dunguaire Castle|Château de Najac|Fort Nassau|
  Norham Castle|Bäckaskog Castle|Fort Coenraadsburg|Lost Gardens of Heligan|Jaunpils Castle|Kyiv Castle|
  Sabayil Castle|Swords Castle|Roslin Castle|Grodno Castle|Castle of Cardona|Wallingford Castle|Château de Puymartin|
  Walmer Castle|Château de Montreuil-Bellay|Château de Suscinio|Deganwy Castle|Château de Flers|Château de Bonaguil|
  Cilgerran Castle|Dunbar Castle|Château de la Brède|Ballindalloch Castle|Aydon Castle|Srebrenik Fortress|
  Grosmont Castle|Melbourne Castle|Castle of Bouka|Devizes Castle|Clervaux Castle|Sandomierz Castle|
  Old Navarino Castle|Nizwa Fort|Aqaba Fortress|Ballymoon Castle|Niedzica Castle|Pendragon Castle|Bogenšperk Castle|
  Fort Al Jalali|Nakhal Fort|Glamoč Fortress|Toruń Castle|Yarmouth Castle|Atashgah Castle|W. R. Grace Building|
  Samsung Tower Palace|888 7th Avenue|Oxford Tower|Deutsche Bank Place|Victoria Towers|Cologne Tower|Tour CBX|
  Carew Tower|Shiodome City Center|1221 Avenue of the Americas|Montevideo|1717 Broadway|181 West Madison Street|
  Sun Hung Kai Centre|Riverview Plaza|Shanghai Wheelock Square|F&F Tower|Madou Plaza Tower|
  Dalian International Trade Center|Saint Luke's Tower|Trump Towers Istanbul|Alor Setar Tower|Freedom Tower|
  712 Fifth Avenue|Sail Tower|Vysotsky|Comerica Bank Tower|The Arch|Marquis Residences|Red Gate Building|
  Martinelli Building|Crown Melbourne|China Resources Tower|Scandic Victoria Tower|Torres de Colón|
  Flag Tower of Hanoi|Sosan Hotel|Guoco Tower|Hanking Center|Place Ville Marie|RSA Battle House Tower|Hotel Sky|
  Mouse Tower|Millennium Centre|Rembrandt Tower|North Dakota State Capitol|1 Cal Plaza|750 Seventh Avenue|Tour Adria|
  CMA CGM Tower|JW Marriott Panama|West Tower, Liverpool|Tour Sequoia|Deji Plaza Phase 2|Dayabumi Complex|
  Bank of China Tower, Shanghai|Yueyang Tower|Montelbaanstoren|Broch of Gurness|One Manhattan Square|
  Two World Trade Center|Kärnan|1 World Trade Center|Amazon Tall Tower Observatory|Pyongyang Maternity Hospital|
  1101 Brickell|Aladdin Tower|Tower of the Sun|Frankish Tower|Torre Reforma|345 Park Avenue|Mukaab|Gregorian Tower|
  Winter Palace of Prince Eugene|Clam-Gallas Palace|Palais Mollard-Clary|Palau Reial Major|Electoral Palace|
  Stadtpalais Liechtenstein|Palazzo Cellammare|Palais de Rumine|Arvfurstens palats|Palazzo Abatellis|Sternberg Palace|
  Archbishop's Palace|Palacio Federal Legislativo|Palazzo della Loggia|Prinsenhof|Palazzo San Giorgio|
  Palazzo Uguccioni|Murabba Palace|Palazzo Pallavicini-Rospigliosi|Metropolitan Palace|Palace of Antiochos|
  Palacio de Galiana|Crețulescu Palace|Miramar Palace|Palais du Pharo|Palazzo Tiepolo|Ubud Palace|Chavarri Palace|
  Pszczyna Castle|San Martín Palace|Shams-ol-Emareh|New Michael Palace|Palau de la Generalitat Valenciana|
  Palazzo Soranzo|Palace of Queen Arwa|Palazzo Chigi-Saracini|Slushko Palace|Dar Si Said Museum|Jorasanko Thakur Bari|
  Lok Bhavan|Bara Katra|Palacio de las Garzas|Heliopolis Palace|Pagaruyung Palace|Nurullabay's palace|
  Villa del Principe|Palace of Nakhchivan Khans|Ceremonial Palace of Georgia|Bo Palace|Herrenhausen Palace|
  New Slains Castle|Rosenburg Castle|Fürsteneck Castle|Armadale Castle|Eternal Golden Castle|Hardegg Castle|
  Turňa Castle|Château de Langoiran|Castle of Elvas|Castle Cornet|Arolsen Castle|Château d'Azay-le-Ferron|
  Sparrenberg Castle|Landštejn Castle|Houska Castle|Mikulov Castle|Rydboholm Castle|Dunollie Castle|Castle Fraser|
  Chmemis Castle|Coity Castle|Vufflens Castle|Château d'Aguilar|Doonagore Castle|Panemunė Castle|Castle Tioram|
  Lismore Castle|Broughty Castle|Shrewsbury Castle|Fortress of Saint Barbara|Lochranza Castle|Kilkea Castle|
  Burgdorf Castle|Borgeby Castle|Cuéllar Castle|Palace of the Kings of Majorca|Thun Castle|Redwood Castle|
  Castell Dinas Brân|Castillo de Belmonte|Fortress of Deva|Siesikai Castle|Portuguese Castle|Mokrice Castle|
  Château d'Ainay-le-Vieil|Carmine Castle|Muráň Castle|SnowCastle of Kemi|Castello Aragonese|Wettin Castle|
  Blatná Chateau|Llandovery Castle|Pennard Castle|Prudhoe Castle|Château de Montgeoffroy|Ansembourg Castle|
  Brodie Castle|Castello di Otranto|Castle of Púbol|Elizabeth Castle|Spøttrup Borg|Monzón Castle|Newcastle Castle|
  Kenfig Castle|Château du Lude|Claypotts Castle|Butrón|Belsay Castle|Dalhousie Castle|Château de Fougères-sur-Bièvre|
  Ogmore Castle|Caludon Castle|Saranta Kolones|Burg Seebenstein|Llawhaden Castle|Peel Castle|Château de Biron|
  Ormonde Castle|Svirzh Castle|Poděbrady Castle|Itter Castle|Lielstraupe Castle|Lubcha Castle|White Castle|
  Noushijan Tappe|Hastings Castle|Kinbane Castle|Swansea Castle|Floors Castle|Tong Pass|Rashkan Castle|Shush Castle|
  Skenfrith Castle|Nowy Sącz Castle|Dudley Castle|Knaresborough Castle|Lambsar Castle|Gołuchów Castle|Delgatie Castle|
  Gerdkuh|Castillo de Santa Catalina|Qalaat al-Madiq|Pazin Castle|Carmarthen Castle|250 East 57th Street|
  Trust Bank Building|Cadillac Place|Chongnyon Hotel|Chase Tower|Post & Telecommunication Hub|Indi Home|Édifice Price|
  Rogers Tower|Chicago Temple Building|Chongqing Poly Tower|Veer Towers|Yingli Tower|8 Shenton Way|Sede do BankBoston|
  Stardust Resort and Casino|Jumeirah Beach Residence|Pavilion Kuala Lumpur|Hanza Tower|Diamond Tower|W Barcelona|
  The Epic|Helmsley Building|Tower 49|Babka Tower|Liberty Hall|Lipstick Building|111 South Wacker Drive|
  Haeundae LCT The Sharp|Millenia Tower|50 West Street|De Rotterdam|Tour de la Bourse|Katara Towers|Paradox Vancouver|
  Xiamen International Centre|Richard J. Daley Center|Hotel Porta Fira|Osaka Bay Tower|919 Third Avenue|The Ansonia|
  Spektrum|Dubai Pearl|El Faro Towers|Emley Moor transmitting station|Kėdainiai minaret|
  Le Centre Sheraton Montreal Hotel|Paris Tribunal|CityPoint|Tour Pleyel|Het Strijkijzer|St. Urban Tower|The 42|
  Tour Europlaza|Millbank Tower|Old Town Bridge Tower|Finance Tower|Belvedere Tower in the Buda Hills|Blatnica Castle|
  Gulliver|Shangri-La Toronto|Chang Fu Jin Mao Tower|Odinstårnet|10 East 40th Street|Malá Strana Bridge Tower|
  Torres Blancas|Times Tower|Gardoš Tower|Iset Tower|Breda Tower|Generali Tower|Maxis Tower|1400 Smith Street|
  One Rincon Hill|Oblisco Capitale|Stockholm Telephone tower|Towers of Silence in Yazd|Palais Strozzi|
  Palazzo del Capitaniato|Palais Pallavicini|Japanisches Palais|Palais Trautson|Dechencholing Palace|
  Myślewicki Palace|Palazzo Spinelli di Laurino|Karlberg Palace|Toskánský palác|Esterházy Palace|Palazzo Koch|
  Unhyeongung|Ming Palace|Jahangir Mahal, Orchha|Suan Pakkad Palace|Andafiavaratra Palace|Palace of Khudáyár Khán|
  Palazzo Contarini Polignac|Palace of Infante don Luis|Royal Palace of Pedralbes|Palazzo del Comune|Verkiai Palace|
  Villa Wolkonsky|Lubomirski Palace|Palais d’Antoniadis|Palace of Ganja Khans|Palace of Lausus|Mostowski Palace|
  Ajuria Enea|Palacio de las Dueñas|Palazzo Giustiniani|Carthage Palace|Palazzo Ruspoli|Palazzo Chiaramonte|
  Manial Palace and Museum|Ghumdan Palace|Palace of the Nation|Panah Ali Khan’s Palace|Palazzo Giustinian|
  Palais Wilson|Heydar Aliyev Palace|Yusupov Palace|Palais Idéal|Egmont Palace|Khawanaq|Palais de la Berbie|
  Rais Palace|Palazzo Vilhena|Palazzo Maffei|Gulustan Palace|Dalkeith Palace|Raghadan Palace|Palazzo Balbi|
  Dar Jamaï palace|El Mechouar Palace|Partal|Alsnö hus|Balvenie Castle|Château Saint-Maire|Laufen Castle|
  Lissingen Castle|Berry Pomeroy Castle|Burg Güssing|Lemberk Castle|Reuland Castle|Bonțida Bánffy Castle|
  Karlsburg Castle|Dinas Emrys|Bourzey Castle|Švihov Castle|Burg Freundsberg|Agliè Castle|Château de Gisors|
  Schloss Bruck|Giebichenstein Castle|Stafford Castle|Fort de Joux|Hrubý Rohozec|Bosjökloster|Enniskillen Castle|
  Castle Pollenzo|Jabrin|Justinian Fortress|Château des Baux|Altena Castle|Castle Menzies|Forte Spagnolo|
  Old Town, Varaždin|Hertford Castle|Barnwell Castle|Brest Castle|Donnafugata Castle|Château d'Arques|
  Ammersoyen Castle|Castle of Xàtiva|Larochette Castle|Schallaburg|Wildenstein Castle|Brandenbourg Castle|
  Lahneck Castle|Belgorod Kievsky|Castle of Burgos|Pardubice Castle|Kuusisto Castle|Château de Montrichard|
  Kežmarok Castle|Łęczyca Castle|Dinaburga Castle|Chęciny Castle|Bítov Castle|Mont Orgueil|Lympne Castle|
  Nunney Castle|Caldicot Castle|Camber Castle|Château de Billy|St Donat's Castle|Castle of Lorca|Bourscheid Castle|
  Kruševac Fortress|St. Philip's Castle|Southsea Castle|Genovevaburg|Taymouth Castle|Château de Combourg|
  Darłowo Castle|Portland Castle|Château de Châteauneuf|Roman Theatre of Cádiz|Dunscaith Castle|Scaligero Castle|
  Airth Castle|Château de Nemours|Castelgrande|Norviliškės Castle|Hadleigh Castle|Bothal Castle|Candleston Castle|
  Bodelwyddan Castle|Svartholm Fortress|Ängsö Castle|Fort Goede Hoop|Cambridge Castle|Qal'at Najm|Castle Campbell|
  Ivrea Castle|Noltland Castle|Halshany Castle|Ludza Castle|Château de Belcastel|Snežnik Castle|Gradačac Castle|
  Oxwich Castle|Bock|Castillo de San Felipe|Dornoch Castle|St Mawes Castle|Montgomery Castle|Brežice Castle|
  Duffus Castle|Stokesay Castle|Tynemouth Castle and Priory|Cocentaina Castle|Mains Castle|Tematín|Donegal Castle|
  Velenje Castle|Odiham Castle|Auckland Castle|Trsat Castle|Muncaster Castle|Featherstone Castle|Castle of Mytilene|
  Marbin Fortress|Kirby Muxloe Castle|Oystermouth Castle|Old Wardour Castle|Gniew Castle|Araklovon Castle|
  Sigulda Medieval Castle|Wolvesey Castle|Borač Castle|Roxburgh Castle|Ptuj Castle|Whittington Castle|
  Zvornik Fortress|Khornabuji Castle|Brownsea Castle|Bungay Castle|Assos Castle|St Fagans Castle|Neidpath Castle|
  Toolse Castle|Carteia|Shahdiz Castle|Square Capital Tower|333 South Wabash|111 Westminster Street|
  Bucharest Tower Center|Frankfurter Büro Center|Grand Prince Hotel Akasaka|Aura|Reliance Building|
  China International Center|Vienna Twin Tower|The Heritage at Millennium Park|World Port Center|TaunusTurm|
  Grand Promenade|77 West Wacker Drive|Sea Towers|Błękitny Wieżowiec|Empire Tower|Britam Tower|Belgrade Tower|
  Haeundae I Park|Treptowers|NEC Supertower|Hoftoren|One Boston Place|Fulbright Tower|U.S. Bank Center|
  Loews Philadelphia Hotel|Wuxi IFS|Taipei Nan Shan Plaza|Suncor Energy Centre|BNY Mellon Center|
  Glasgow Science Centre|Infinity Tower|Standard Chartered Bank Building|Newfoundland|Moscow Towers|Parc1|
  150 North Riverside Chicago|One America Plaza|Astro Tower|Tour Aurore|Tehran International Tower|The Bow|
  Aliabad Tower|100 Light Street|50 Fremont Center|Castellana 81|1211 Avenue of the Americas|Brisbane Skytower|
  Jiali Plaza|Elsa Tower 55|Tianjin Modern City Office Tower|Trump Palace Condominiums|Mather Tower|Chongqing IFS T1|
  Chengdu Greenland Tower|Via 57 West|Williamsburgh Savings Bank Tower|New York Marriott Marquis|
  Four Seasons Hotel Hong Kong|155 North Wacker|Bush Tower|1271 Avenue of the Americas|One Madison|
  The Sherry-Netherland|China Online Centre|Alvear Tower|101 California Street|90 West Street|Round Tower|Tower 2000|
  Wuxi Suning Plaza 1|Baba Qasem Mausoleum|Jewel Tower|Sathorn Unique Tower|Nelson Tower|Titanium La Portada|
  Torre Eurosky|Suzhou Zhongnan Center|IQ-quarter|Tower of Penegate|Kočani Medieval Towers|330 West 42nd Street|
  Attar Mausoleum|Baba Taher Mausoleum|Shams al-Rasul Mausoleum|Seh Gonbad Tower|Torre dei Capocci|
  torre di Santo Stefano|Palais Equitable|Salzburg Residenz|Blank Palace|Palazzo Marigliano|Palazzo Salimbeni|
  Catete Palace|Ulvsunda Castle|Palazzo San Felice|Sapieha Palace|Palace Kasepuhan|Palazzo Altieri|Palais Esterházy|
  Oranienbaum Palace|Sardar Palace in Erivan|Palazzo Orsini di Gravina|Palazzo Venezia|Priory Palace|
  Palazzo del Panormita|Kraton Kanoman|Palais du Rhin|Wrocław Palace|Friedrichstein Castle|Palazzo Doria d'Angri|
  Manhyia Palace|Mandarin's House|Palazzo Valentini|Jaganmohan Palace|Gezirah Palace|Tyresö Palace|Schönborn Palace|
  Ranighat Palace|Palazzo Cavalli|Palazzo dei Papi di Viterbo|Deutschhaus Mainz|Tiškevičiai Palace|Palazzo Vermexio|
  Pearl Palace|Palais Auersperg|Galatas Palace|Palace of the Four Winds|Monterrey Palace|Alexis Palace|
  Palazzo Ferro Fini|Reggia di Quisisana|Shiv Niwas Palace|Słobity Palace|Palacio de Rajoy|Royal Palace Museum|
  Palazzo Giustinian Lolin, Venice|Washington Place|Tipu Sultan's Summer Palace|Palazzo Venier dei Leoni|
  Royal Jewelry Museum|Jadran Palace|Palazzo di Spagna|Palacio de Villena|Sikandar Bagh|Hôtel Saint-Pol|
  Necessidades Palace|Palazzo Beneventano del Bosco|Palais Toskana|Palazzo Biscari|Kamieniec Ząbkowicki Palace|
  Tiradentes Palace|Považský hrad|Żmigród Castle|Shuvalov Palace|Sakakini Palace|Palau del Baró de Quadras|
  Villa Maxentii|Baabda Palace|Kamenny Island Palace|Monplaisir Palace|Palacio de los Capitanes Generales|
  Palazzo Giustinian Persico|Palácio da Bemposta|Sheremetiev Palace|Schoenborn Palace|Palacio de Buenavista|
  Episcopal Palace, Braga|Brutti Palace|Casa de l'Ardiaca|Guanabara Palace|Palazzo Patriarcale|Primăveri Palace|
  Domus Municipalis|Neermahal|Dar Hussein|Hôtel de Soissons|Ficquelmont Palace|Raduškevičius Palace|
  Palace of Seyid Mirbabayev|Cooch Behar Palace|Torre de la Parada|Padmanabhapuram Palace|Palazzo Baldassini|
  Palazzo dei Convertendi|Melik Haykaz Palace|Bey's Palace|Casa dei Tre Oci|Zofin Palace|Ca' Sagredo|
  Ješua D. Salom Mansion|Hajigulular Palace|Sokolac Castle|Sooneck Castle|Oberhofen Castle|Doorwerth Castle|
  Duntrune Castle|Savoy Castle|Trieste City Hall|Yverdon-les-Bains Castle|Novo Brdo Fortress|Baynard's Castle|
  Hohenklingen Castle|Gliwice Castle|Schloss Straßburg|Schloss Lembeck|Nürburg Castle|Falkenstein Castle|
  Burg Wittelsbach|Gutenfels Castle|Château de Montgilbert|Château de Bussy-Rabutin|Château de Guirbaden|
  Hollenfels Castle|Karatsu Castle|Castello dell'Imperatore|Hochburg|Castle of Jindřichův Hradec|Schönburg|
  Château de Saint-Ulrich|Schloss Borbeck|Hazmburk|Govone Castle|Telč château|Culcreuch Castle|Château de Chambéry|
  Maltesholm Castle|Kliczków Castle|Werdenberg Castle|Sizergh Castle|Molina de Aragón Castle|Metternich Castle|
  Castelli di Cannero|Castello Orsini-Odescalchi|Kingswear Castle|Capdepera Castle|Peralada Castle|Rio Castle|Bzovík|
  Plankenstein Castle|Nyborg Castle|Runkelstein Castle|Drisht Castle|Alcazaba, Salobreña|Duns Castle|
  Rockingham Castle|Patras Castle|Blackrock Castle|Castello Eurialo|Château de Montaigne|Teleborg Castle|
  Castle of Füzér|Lucera Castle|Dachau Palace|Castillo Monumento Colomares|Grobiņa Castle|Vyshnivets Palace|
  Howth Castle|Trachselwald Castle|Sausenburg Castle|Ruperra Castle|Dundrum Castle|Kellie Castle|Château de Meillant|
  Saltwood Castle|Sargans Castle|Třeboňský zámek|Edlingham Castle|Newcastle Emlyn Castle|Castle of Leiria|
  Saint-Pierre Castle|Abergavenny Castle|Affeton Castle|Spiez Castle|Calatrava la Nueva|Castillo de San Miguel|
  Tønsberg Fortress|Alūksne Castle|Khadjibey|Château d'Anjony|Kasteel Huize Ruurlo|Libohovë Fortress|Melgund Castle|
  Château de Montaner|Montebello Castle|Château d'Ancenis|Castle of Alcalá de los Gazules|Bråborg Castle|
  Sasso Corbaro Castle|Castelo de Tomar|Bridgnorth Castle|Berezhany Castle|Fort Apollonia|Aizkraukle Castle|
  Servantikar|Rouen Castle|Penrith Castle|Castle of Kars|Carn Brea Castle|Corgarff Castle|Castle of Bragança|
  Durrës Castle|Neratzia|Vezio Castle|Cefnllys Castle|Methven Castle|Castle of Tarifa|Castillo de Trebujena|
  Dobele Castle|Gardiki Castle, Corfu|Castle of Pouancé|Qahqaheh Castle|Koznik|Zrin Castle|Fortress of Doboj|
  Branik Castle|Castillo de Lerés|Penrhyn Castle|Ruthin Castle|Solidor Tower|Château fort de Lourdes|Jalali Castle|
  Maymun-Diz|Pomoriany Castle|Loughor Castle|Lydford Castle|Schoenfels Castle|Drummond Castle|Gwydir Castle|
  Dryslwyn Castle|Kieselstein Castle|Castle of Sigüenza|Sycharth Castle|Morpeth Castle|Tuczno Castle|Spofforth Castle|
  Castillo de Matrera|Tykocin Castle|Bužim Castle|Rocca Paolina|Broughton Castle|Requesens Castle|Tonbridge Castle|
  Dundaga Castle|Castillo de San Cristóbal|Neath Castle|Newport Castle|Linköping Castle|Gorzanów Castle|Jawor Castle|
  Naworth Castle|Kayan Berd|Penningby Castle|Penrice Castle|Anvaing Castle|Worcester Castle|Markree Castle|
  Ripley Castle|Rougemont Castle|Rēzekne Castle|Olsztyn Castle|Thirlestane Castle|Pickering Castle|Picton Castle|
  Paide Castle|Kwidzyn Castle|Gulustan Castle|Gosford Castle|Castle of the Calatravos|Old Castle in Żywiec|
  Krimulda Castle|Sib Castle|Castle of Paderne|Lierna Castle|Talmberk Castle|Louvre Castle|Castle of Santa Catalina|
  Garden Tower|Messe Torhaus|Shell Centre|Liberty Tower|White Swan Hotel|MiMA|McKesson Plaza|Wells Fargo Center|
  Hancock Whitney Center|Colonia-Haus|City Investing Building|Japan Center|Shinjuku Nomura Building|Dominion Building|
  120 Wall Street|Édifice Marie-Guyart|Fortune Plaza Office Building 1|Capital Towers|Shin-Marunouchi Building|
  Prime Tower|Gallileo|Babillon Tower|Hon Kwok City Center|Wynn Palace|Rio Sul Center|Ilham Tower|One Avighna Park|
  King Tower|44 Montgomery|Panglin Plaza|200 Public Square|Mohammed VI Tower|610 Lexington Avenue|
  Shangri-La Hotel Singapore|Torre BBVA Mexico|Marriott's Grand Chateau|Merchandise Mart|Fallturm Bremen|
  Waldorf Astoria Chicago|Standard Bank Centre|Shenzhen Center|Aurora Plaza|Torre Realia BCN|801 Grand|
  Empire Building|Prima Pearl|Gauss Tower|Federal Reserve Bank Building|Schreierstoren|World Trade Center Building|
  Hermitage Plaza|One Blackfriars|River East Center|Comcentre|17 State Street|Akhmat Tower|32 Avenue of the Americas|
  Four Embarcadero Center|Burj Azizi|JR Tower|Gate of Spalen|The Scalpel|Nihonbashi Mitsui Tower|The Belcher's|
  Tour Perret`,
 aliases: {
  'Home': 'House',
  'Jhopdi': 'Hut',
  'Jhopri': 'Hut',
  'Jhonpdi': 'Hut',
  'Kutia': 'Hut',
  'Mandir': 'Temple',
  'Kovil': 'Temple',
  'Koil': 'Temple',
  'Masjid': 'Mosque',
  'Gurudwara': 'Gurdwara',
  'Vidyalaya': 'School',
  'Schoolhouse': 'School',
  'Aspatal': 'Hospital',
  'Qila': 'Fort',
  'Kila': 'Fort',
  'Killa': 'Fort',
  'Fortress': 'Fort',
  'Stronghold': 'Fort',
  'Flat': 'Apartment',
  'Apartment building': 'Apartment',
  'Apartment block': 'Apartment',
  'Block of flats': 'Apartment',
  'Society': 'Apartment',
  'Shopping mall': 'Mall',
  'Office building': 'Office',
  'Plant': 'Factory',
  'Thana': 'Police station',
  'Police chowki': 'Police station',
  'Fire brigade': 'Fire station',
  'Train station': 'Railway station',
  'Station': 'Railway station',
  'Airfield': 'Airport',
  'Aerodrome': 'Airport',
  'Movie theatre': 'Cinema',
  'Movie theater': 'Cinema',
  'Cinema hall': 'Cinema',
  'Picture hall': 'Cinema',
  'Theater': 'Theatre',
  'Playhouse': 'Theatre',
  'Gaol': 'Prison',
  'Jail': 'Prison',
  'Penitentiary': 'Prison',
  'Central jail': 'Prison',
  'Marketplace': 'Market',
  'Tree house': 'Treehouse',
  'Tool shed': 'Shed',
  'Garden shed': 'Shed',
  'Youth hostel': 'Hostel',
  'Gymnasium': 'Gym',
  'Fitness centre': 'Gym',
  'Bus shelter': 'Bus stop',
  'Gas station': 'Petrol pump',
  'Petrol station': 'Petrol pump',
  'Filling station': 'Petrol pump',
  'Service station': 'Petrol pump',
  'Fuel station': 'Petrol pump',
  'Girja': 'Church',
  'Girjaghar': 'Church',
  'Dagoba': 'Stupa',
  'Chorten': 'Stupa',
  'Maqbara': 'Mausoleum',
  'Samadhi': 'Memorial',
  'War memorial': 'Memorial',
  'Archway': 'Arch',
  'Gate': 'Gateway',
  'Darwaza': 'Gateway',
  'Water mill': 'Watermill',
  'Glasshouse': 'Greenhouse',
  'Hothouse': 'Greenhouse',
  'Polyhouse': 'Greenhouse',
  'Amphitheater': 'Amphitheatre',
  'City hall': 'Town hall',
  'Municipal building': 'Town hall',
  'Parliament house': 'Parliament',
  'Sansad': 'Parliament',
  'Legislature': 'Parliament',
  'Court': 'Courthouse',
  'Law court': 'Courthouse',
  'Kachehri': 'Courthouse',
  'Cantonment': 'Barracks',
  'Air raid shelter': 'Bunker',
  'Bomb shelter': 'Bunker',
  'Highrise': 'High-rise',
  'Multi-storey building': 'High-rise',
  'Condo': 'Condominium',
  'Terraced house': 'Row house',
  'Terrace house': 'Row house',
  'Town house': 'Townhouse',
  'Kothi': 'Bungalow',
  'Log house': 'Log cabin',
  'Hunting lodge': 'Lodge',
  'Guesthouse': 'Guest house',
  'Dharmshala': 'Dharamshala',
  'Dharmasala': 'Dharamshala',
  'Nunnery': 'Convent',
  'Belfry': 'Bell tower',
  'Campanile': 'Bell tower',
  'Ghanta ghar': 'Clock tower',
  'Ghantaghar': 'Clock tower',
  'Lookout': 'Watchtower',
  'Lookout tower': 'Watchtower',
  'Fire lookout': 'Watchtower',
  'ATC tower': 'Control tower',
  'Mobile tower': 'Radio tower',
  'Cell tower': 'Radio tower',
  'TV tower': 'Radio tower',
  'Telecom tower': 'Radio tower',
  'Pylon': 'Transmission tower',
  'Electricity pylon': 'Transmission tower',
  'Power line tower': 'Transmission tower',
  'Harbor': 'Harbour',
  'Port': 'Harbour',
  'Overbridge': 'Flyover',
  'Overpass': 'Flyover',
  'Subway': 'Underpass',
  'Foot over bridge': 'Footbridge',
  'Pedestrian bridge': 'Footbridge',
  'Toll booth': 'Toll plaza',
  'Tollbooth': 'Toll plaza',
  'Toll gate': 'Toll plaza',
  'Subway station': 'Metro station',
  'Tube station': 'Metro station',
  'Bus stand': 'Bus station',
  'Bus terminal': 'Bus station',
  'Parking lot': 'Car park',
  'Parking garage': 'Car park',
  'Multi-storey car park': 'Car park',
  'Multilevel parking': 'Car park',
  'Shopping centre': 'Mall',
  'Shopping center': 'Mall',
  'Shopping complex': 'Mall',
  'Godown': 'Warehouse',
  'Wharf': 'Quay',
  'Office tower': 'Office block',
  'Tech park': 'IT park',
  'Software park': 'IT park',
  'Data center': 'Data centre',
  'Server farm': 'Data centre',
  'Power plant': 'Power station',
  'Powerhouse': 'Power station',
  'Nuclear plant': 'Nuclear power plant',
  'Nuclear reactor': 'Nuclear power plant',
  'Oil refinery': 'Refinery',
  'Steel mill': 'Steel plant',
  'Steelworks': 'Steel plant',
  'Stables': 'Stable',
  'Gaushala': 'Cowshed',
  'Cow shed': 'Cowshed',
  'Byre': 'Cowshed',
  'Hen house': 'Chicken coop',
  'Henhouse': 'Chicken coop',
  'Doghouse': 'Kennel',
  'Dog house': 'Kennel',
  'Bird house': 'Birdhouse',
  'Nest box': 'Birdhouse',
  'Grain store': 'Granary',
  'Storehouse': 'Warehouse',
  'Cold store': 'Cold storage',
  'Tanki': 'Water tank',
  'Overhead tank': 'Water tower',
  'Kuan': 'Well',
  'Baoli': 'Stepwell',
  'Baori': 'Stepwell',
  'Vav': 'Stepwell',
  'Summer house': 'Gazebo',
  'Band stand': 'Bandstand',
  'Booth': 'Kiosk',
  'Hovel': 'Shack',
  'Shanty': 'Shack',
  'Tipi': 'Teepee',
  'Tepee': 'Teepee',
  'Wickiup': 'Wigwam',
  'Manor house': 'Manor',
  'Chateau': 'Château',
  'Ranch house': 'Ranch',
  'Health centre': 'Clinic',
  'Polyclinic': 'Clinic',
  'Care home': 'Nursing home',
  'Orphan home': 'Orphanage',
  'Retirement home': 'Old age home',
  'Vridhashram': 'Old age home',
  'Dorm': 'Dormitory',
  'Madrassa': 'Madrasa',
  'Madrasah': 'Madrasa',
  'Lab': 'Laboratory',
  'Gallery': 'Art gallery',
  'Leisure centre': 'Sports complex',
  'Sports centre': 'Sports complex',
  'Pool': 'Swimming pool',
  'Skating rink': 'Ice rink',
  'Club': 'Nightclub',
  'Disco': 'Nightclub',
  'Discotheque': 'Nightclub',
  'Tavern': 'Pub',
  'Bar': 'Pub',
  'Cafe': 'Café',
  'Coffee shop': 'Café',
  'Mess': 'Canteen',
  'Cafeteria': 'Canteen',
  'Motor inn': 'Motel',
  'Atash behram': 'Fire temple',
  'Agiary': 'Fire temple',
  'Fire temple agiary': 'Fire temple',
  'Derasar': 'Jain temple',
  'Basadi': 'Jain temple',
  'Basti': 'Jain temple',
  'Jinalaya': 'Jain temple',
  'Car showroom': 'Showroom',
  'Grocery store': 'Supermarket',
  'Shamshan': 'Crematorium',
  'Shamshan ghat': 'Crematorium',
  'Electric crematorium': 'Crematorium',
  'Helicopter pad': 'Helipad',
  'Rocket launch pad': 'Launch pad',
  'Launchpad': 'Launch pad',
  'Oil platform': 'Oil rig',
  'Drilling rig': 'Oil rig',
  'Smokestack': 'Chimney',
  'Bhatta': 'Brick kiln',
  'Brick factory': 'Brick kiln',
  'Carwash': 'Car wash',
  'Recording studio': 'Studio',
  'Film studio': 'Studio',
  'Column': 'Pillar',
  'Stambh': 'Pillar',
  'Stambha': 'Pillar',
  'Step pyramid': 'Ziggurat',
  'Victory arch': 'Triumphal arch',
  'Gopura': 'Gopuram',
  'Mantapa': 'Mandapa',
  'Mandap': 'Mandapa',
  'Toran': 'Torana',
  'Donjon': 'Keep',
  'Armory': 'Armoury',
  'Mortuary': 'Morgue',
  'Funeral parlour': 'Funeral home',
  'Funeral parlor': 'Funeral home',
  'Boat house': 'Boathouse',
  'Dike': 'Dyke',
  'Levee': 'Dyke',
  'Bund': 'Embankment',
  'Sea wall': 'Seawall',
  'Mole': 'Breakwater',
  'Canal lock': 'Lock',
  'Waterworks': 'Water treatment plant',
  'Sewage plant': 'Sewage treatment plant',
  'STP': 'Sewage treatment plant',
  'Electrical substation': 'Substation',
  'Blacksmith shop': 'Smithy',
  'Forge': 'Smithy',
  'Dovecot': 'Dovecote',
  'Pigeon house': 'Dovecote',
  'Apiary': 'Beehive',
  'Pig sty': 'Pigsty',
  'Pigpen': 'Pigsty',
  'Kachcha house': 'Kutcha house',
  'Kaccha house': 'Kutcha house',
  'Pakka house': 'Pucca house',
  'Adobe': 'Adobe house',
  'Sanitarium': 'Sanatorium',
  'Homeless shelter': 'Shelter',
  'Racetrack': 'Racecourse',
  'Race course': 'Racecourse',
  'Drive-in cinema': 'Drive-in',
  'Serai': 'Sarai',
  'Caravansary': 'Caravanserai',
  'Gonpa': 'Gompa',
  'Eidgah': 'Idgah',
  'Imambargah': 'Imambara',
  'Motte and bailey': 'Motte-and-bailey',
  'Orangerie': 'Orangery',
  'Baptistry': 'Baptistery',
  'Lychgate': 'Lych gate',
  'Rectory': 'Vicarage',
  'Parsonage': 'Vicarage',
  'Manse': 'Vicarage',
  'Outbuilding': 'Outhouse',
  'Annex': 'Annexe',
  'Granny annexe': 'Granny flat',
  'Bed-sit': 'Bedsit',
  'Studio flat': 'Studio apartment',
  '1RK': 'Studio apartment',
  'Semi-detached': 'Semi-detached house',
  'Independent house': 'Detached house',
  'Tenement building': 'Tenement',
  'Prefabricated building': 'Prefab',
  'Portakabin': 'Prefab',
  'Quonset hut': 'Nissen hut',
  'Round house': 'Roundhouse',
  'Standing stone': 'Menhir',
  'Stone ring': 'Stone circle',
  'Tumulus': 'Barrow',
  'Burial mound': 'Barrow',
  'ISS': 'Space station',
  'Signal cabin': 'Signal box',
  'Highway interchange': 'Interchange',
  'Cloverleaf interchange': 'Interchange',
  'Sky walk': 'Skywalk',
  'Root bridge': 'Living root bridge',
  'Rail platform': 'Platform',
  'Airport terminal': 'Terminal',
  'Drydock': 'Dry dock',
  'Dockyard': 'Shipyard',
  'Boatyard': 'Shipyard',
  'Slaughterhouse': 'Abattoir',
  'Cotton gin': 'Ginnery',
  'Gasometer': 'Gas holder',
  'Wind park': 'Wind farm',
  'Solar park': 'Solar farm',
  'Solar plant': 'Solar farm',
  'Hydro plant': 'Hydroelectric plant',
  'Hydropower plant': 'Hydroelectric plant',
  'Thermal plant': 'Thermal power plant',
  'Coal power plant': 'Thermal power plant',
  'Phone exchange': 'Telephone exchange',
  'Math': 'Matha',
  'Mutt': 'Matha',
  'Naalukettu': 'Nalukettu',
  'Bunga': 'Bhunga',
  'Torii gate': 'Torii',
  'Jinja': 'Shinto shrine',
  'Alcazar': 'Alcázar',
  'Rondawel': 'Rondavel',
  'Mongolian yurt': 'Ger',
  'Soddy': 'Sod house',
  'Cave house': 'Cave dwelling',
  'Crannóg': 'Crannog',
  'Nipa hut': 'Bahay kubo',
  'Machaan': 'Machan',
  'Turkish bath': 'Hammam',
  'Hamam': 'Hammam',
  'Bath house': 'Bathhouse',
  'Roman baths': 'Thermae',
  'Kalyani': 'Temple tank',
  'Pushkarini': 'Temple tank',
  'Pushkarni': 'Temple tank',
  'Temple pond': 'Temple tank',
  'Chatram': 'Choultry',
  'Chathram': 'Choultry',
  'Sufi lodge': 'Khanqah',
  'Zaouia': 'Zawiya',
  'Fondouk': 'Funduq',
  'Covered bazaar': 'Covered market',
  'Suq': 'Souk',
  'Souq': 'Souk',
  'Sabzi mandi': 'Mandi',
  'Grain market': 'Mandi',
  'Weekly market': 'Haat',
  'Entrepot': 'Entrepôt',
  'Hill fort': 'Hillfort',
  'Pele tower': 'Peel tower',
  'Gate house': 'Gatehouse',
  'Beacon': 'Beacon tower'
 }
};
