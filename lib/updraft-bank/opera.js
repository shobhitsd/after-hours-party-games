export default {
 id: 'opera',
 title: 'Name an opera or classical stage work',
 icon: '🎭',
 note: 'Famous operas, operettas or classical ballets.',
 common: `Carmen|The Magic Flute|La Traviata|La Bohème|Madama Butterfly|The Marriage of Figaro|Don Giovanni|
  The Barber of Seville|Tosca|Turandot|Rigoletto|Aida|Swan Lake|The Nutcracker|Sleeping Beauty|Giselle|
  Romeo and Juliet|Orpheus in the Underworld|The Phantom of the Opera|William Tell|Othello|Falstaff|Carmen Bizet|
  Die Zauberflöte|Figaro|Pagliacci|Cavalleria Rusticana|Die Fledermaus|The Valkyrie|Tristan und Isolde`,
 uncommon: `Il Trovatore|Così fan tutte|Don Carlo|Nabucco|Macbeth|La Forza del Destino|Un Ballo in Maschera|Simon Boccanegra|
  La Cenerentola|L'Italiana in Algeri|Semiramide|La Gazza Ladra|L'Elisir d'Amore|Lucia di Lammermoor|Don Pasquale|
  La Fille du Régiment|Norma|I Puritani|La Sonnambula|Manon|Manon Lescaut|Gianni Schicchi|Suor Angelica|Il Tabarro|
  La Rondine|Fanciulla del West|Faust|Roméo et Juliette|Samson et Dalila|Lakmé|Les Contes d'Hoffmann|
  The Tales of Hoffmann|Werther|Pelléas et Mélisande|Les Troyens|Béatrice et Bénédict|Carmen Jones|Porgy and Bess|
  The Mikado|The Pirates of Penzance|H.M.S. Pinafore|Iolanthe|The Gondoliers|Ruddigore|The Merry Widow|
  Der Rosenkavalier|Salome|Elektra|Ariadne auf Naxos|Die Frau ohne Schatten|Der Freischütz|Fidelio|Lohengrin|
  Tannhäuser|Der Fliegende Holländer|The Flying Dutchman|Das Rheingold|Siegfried|Götterdämmerung|
  Der Ring des Nibelungen|Parsifal|Die Meistersinger|Hansel and Gretel|Hänsel und Gretel|Wozzeck|Lulu|
  Bluebeard's Castle|Jenůfa|Katya Kabanova|The Cunning Little Vixen|Rusalka|The Bartered Bride|Eugene Onegin|
  The Queen of Spades|Boris Godunov|Prince Igor|Khovanshchina|Lady Macbeth of Mtsensk|The Golden Cockerel|
  The Firebird|Petrushka|The Rite of Spring|Coppélia|La Sylphide|Don Quixote|La Bayadère|Raymonda|Le Corsaire|
  Spartacus|Cinderella|Ondine|Sylvia|Daphnis et Chloé|Boléro`,
 rare: `L'Orfeo|The Coronation of Poppea|Il Ritorno d'Ulisse|Dido and Aeneas|King Arthur|The Fairy-Queen|Giulio Cesare|
  Rinaldo|Alcina|Ariodante|Serse|Xerxes|Orlando|Rodelinda|Tamerlano|Agrippina|Acis and Galatea|Semele|
  Orfeo ed Euridice|Alceste|Iphigénie en Tauride|Idomeneo|La Clemenza di Tito|Die Entführung aus dem Serail|Mitridate|
  Il Re Pastore|Armida|Moïse et Pharaon|Le Comte Ory|La Donna del Lago|Tancredi|Otello|Anna Bolena|Maria Stuarda|
  Roberto Devereux|Lucrezia Borgia|La Favorite|I Capuleti e i Montecchi|Il Pirata|Beatrice di Tenda|
  Adriana Lecouvreur|Andrea Chénier|Fedora|La Wally|Mefistofele|La Gioconda|Iris|L'Amico Fritz|Zazà|
  Il Segreto di Susanna|I Vespri Siciliani|Luisa Miller|Stiffelio|Ernani|Attila|I Lombardi|I Due Foscari|
  Giovanna d'Arco|Alzira|Il Corsaro|La Battaglia di Legnano|Les Pêcheurs de Perles|The Pearl Fishers|
  La Jolie Fille de Perth|Djamileh|Thaïs|Hérodiade|Cendrillon|Le Cid|Esclarmonde|Don Quichotte|Louise|Mignon|Hamlet|
  Dinorah|Les Huguenots|Le Prophète|L'Africaine|Robert le Diable|La Juive|Guillaume Tell|Orphée aux Enfers|
  La Belle Hélène|La Périchole|La Vie Parisienne|La Grande-Duchesse|Fra Diavolo|La Muette de Portici|
  Les Indes Galantes|Hippolyte et Aricie|Castor et Pollux|Platée|Dardanus|Medée|Medea|La Vestale|Alceste Gluck|
  Iphigénie en Aulide|Armide|Rienzi|Die Feen|Das Liebesverbot|Arabella|Capriccio|Die Schweigsame Frau|Daphne|
  Die Liebe der Danae|Intermezzo|Friedenstag|Die Tote Stadt|Der Zwerg|Eine Florentinische Tragödie|Der Ferne Klang|
  Der Schatzgräber|Doktor Faust|Palestrina|Mathis der Maler|Cardillac|Moses und Aron|Erwartung|Die Jakobsleiter|
  The Bassarids|Elegy for Young Lovers|The Soldiers|Die Soldaten|Der Kaiser von Atlantis|Brundibár|Dalibor|Libuše|
  The Kiss|The Two Widows|Šárka|Makropulos Affair|From the House of the Dead|Osud|A Life for the Tsar|
  Ruslan and Ludmila|The Snow Maiden|Sadko|The Tsar's Bride|Legend of Kitezh|The Demon|Aleko|Francesca da Rimini|
  The Miserly Knight|Iolanta|The Maid of Orleans|Mazeppa|Cherevichki|The Enchantress|War and Peace|
  The Love for Three Oranges|The Fiery Angel|Semyon Kotko|Betrothal in a Monastery|The Gambler|The Nose|
  The Limpid Stream|The Bolt|Bright Stream|Peter Grimes|Billy Budd|The Turn of the Screw|A Midsummer Night's Dream|
  Death in Venice|Albert Herring|The Rape of Lucretia|Gloriana|Owen Wingrave|The Beggar's Opera|Polly|
  Riders to the Sea|The Pilgrim's Progress|Savitar|Savitri|King Priam|The Midsummer Marriage|The Knot Garden|
  The Ice Break|Punch and Judy|The Minotaur|Written on Skin|The Tempest|Powder Her Face|The Exterminating Angel|
  Nixon in China|Doctor Atomic|SatyaGraha|Akhnaten|Einstein on the Beach|Hydrogen Jukebox|Klinghoffer|
  The Death of Klinghoffer|El Niño|A Flowering Tree|Girls of the Golden West|Dead Man Walking|Moby-Dick|Little Women|
  A Streetcar Named Desire|Susannah|Vanessa|Antony and Cleopatra|The Ghosts of Versailles|The Crucible|
  The Ballad of Baby Doe|Regina|Trouble in Tahiti|Candide|A Quiet Place|Street Scene|Lost in the Stars|
  Lady in the Dark|Down in the Valley|The Consul|The Medium|Amahl and the Night Visitors|The Telephone|
  The Saint of Bleecker Street`,
 deep: `Euridice|La Dafne|L'Arianna|Il Combattimento|La Calisto|Giasone|L'Egisto|L'Ormindo|Il Pomo d'Oro|Ercole Amante|
  Cadmus et Hermione|Atys|Alceste Lully|Armide Lully|Phaéton|Amadis|Persée|Roland|Acis et Galatée|Les Fêtes d'Hébé|
  Zoroastre|Les Boréades|Les Paladins|Pigmalion|Anacréon|La Serva Padrona|Il Matrimonio Segreto|La Molinaro|Nina|
  Il Mondo della Luna|La Vera Costanza|Armida Haydn|Orlando Paladino|L'Infedeltà Delusa|Il Viaggio a Reims|
  Mosè in Egitto|Maometto II|Zelmira|Ricciardo e Zoraide|Bianca e Falliero|Matilde di Shabran|Eduardo e Cristina|
  La Pietra del Paragone|Il Turco in Italia|Il Signor Bruschino|La Scala di Seta|L'Occasione fa il Ladro|
  Il Barbiere di Siviglia|Guglielmo Tell|Marin Faliero|Parisina|Gemma di Vergy|Belisario|Pia de' Tolomei|Poliuto|
  La Fille|Linda di Chamounix|Maria di Rohan|Caterina Cornaro|Dom Sébastien|Rita|Il Campanello|Il Giuramento|
  La Vestale Mercadante|Saffo|Il Bravo|Elena da Feltre|Orazi e Curiazi|La Straniera|Zaira|Bianca e Fernando|
  Il Crociato in Egitto|Margherita d'Anjou|L'Étoile du Nord|Le Pardon de Ploërmel|Benvenuto Cellini|
  La Damnation de Faust|L'Enfance du Christ|Les Dragons de Villars|Mireille|Philémon et Baucis|La Reine de Saba|
  Le Roi d'Ys|Le Roi Malgré Lui|L'Étoile|Gwendoline|Fervaal|Ariane et Barbe-Bleue|L'Heure Espagnole|
  L'Enfant et les Sortilèges|Les Mamelles de Tirésias|Dialogues of the Carmelites|La Voix Humaine|
  Saint François d'Assise|L'Amour de Loin|Adriana Mater|Émilie|Only the Sound Remains|Innocence|La Clemenza|Zaide|
  Der Schauspieldirektor|The Impresario|Bastien und Bastienne|Apollo et Hyacinthus|La Finta Semplice|
  La Finta Giardiniera|Lucio Silla|Ascanio in Alba|Il Sogno di Scipione|Undine|Hans Heiling|Der Vampyr|
  Zar und Zimmermann|Der Wildschütz|Undine Lortzing|Der Waffenschmied|Martha|Alessandro Stradella|Die Lustigen Weiber|
  Merry Wives of Windsor|Der Barbier von Bagdad|Die Königin von Saba|Der Trompeter von Säckingen|Königskinder|
  Der Evangelimann|Tiefland|Mona Lisa|Violanta|Die Gezeichneten|Der Schatzgräber Schreker|Irrelohe|Jonny Spielt Auf|
  Aufstieg und Fall|Mahagonny|The Threepenny Opera|Dreigroschenoper|Der Silbersee|Happy End|Das Berliner Requiem|
  La Cubana|Der Jasager|Cardillac 1926|Neues vom Tage|Von Heute auf Morgen|Der Protagonist|
  Der Zar Lässt Sich Photographieren|Silbersee|Die Bürgschaft|Schwanda the Bagpiper|Švanda Dudák|Julietta|
  The Greek Passion|Ariane|Mirandolina|Comedy on the Bridge|The Three Wishes|The Secret|The Devil's Wall|Dimitrij|
  The Jacobin|Kate and the Devil|Armida Dvořák|Vanda|King and Charcoal Burner|Šárka Fibich|Hedy|The Bride of Messina|
  Eva|J.B. Foerster|Debora|The Storm|A Night at Karlštejn|The Lantern|Halka|The Haunted Manor|Straszny Dwór|
  King Roger|Król Roger|The Devils of Loudun|Paradise Lost Penderecki|Ubu Rex|Die Schwarze Maske|Bánk Bán|
  Hunyadi László|Spinning Room|Háry János|Le Grand Macabre|A Quiet Place Bernstein|Trouble in Tahiti 1952|
  The Mighty Casey|The Tender Land|Susannah Floyd|Wuthering Heights Floyd|Of Mice and Men|The Crucible Ward|
  The Ballad|A View from the Bridge|The Great Gatsby|An American Tragedy|Little Women Adamo|Lysistrata|
  Dead Man Walking 2000|It's a Wonderful Life|Everest|Silent Night|The Shining Moravec|Fellow Travelers|Champion|
  Fire Shut Up in My Bones|Omar|The Hours|Eurydice Aucoin|Crossing|Awakenings|The (R)evolution of Steve Jobs|
  Steve Jobs Opera|X: The Life and Times|The Central Park Five|Blue|Marnie|Two Boys|The Exterminating Angel Adès|
  Powder Her Face Adès|The Tempest Adès|Written on Skin Benjamin|Lessons in Love and Violence|Picture a Day Like This|
  Gawain|The Mask of Orpheus|Punch and Judy Birtwistle|The Minotaur Birtwistle|Noye's Fludde|Curlew River|
  The Burning Fiery Furnace|The Prodigal Son|Owen|Gloriana Britten|Paul Bunyan|The Poisoned Kiss|Sir John in Love|
  Hugh the Drover|Savitri Holst|The Perfect Fool|At the Boar's Head|The Wandering Scholar|Koanga|
  A Village Romeo and Juliet|Fennimore and Gerda|The Boatswain's Mate|The Wreckers|The Immortal Hour|Bethlehem|
  Boughton|Troilus and Cressida|The Bear|Maddalena|The Duenna|Betrothal|A Life|Ruslan|Prince Igor Borodin|
  The Demon Rubinstein|Mozart and Salieri|The Stone Guest|Rusalka Dargomyzhsky|Judith|Rogneda|Hostile Power|
  The Maid of Pskov|May Night|Christmas Eve|Mozart|Kashchey the Immortal|The Invisible City of Kitezh|
  Cherevichki 1887|Undina|The Oprichnik|Vakula the Smith|Yolanta|Aleko Rachmaninoff|Francesca|Miserly Knight|Mavra|
  Oedipus Rex|The Rake's Progress|Renard|The Nightingale|Le Rossignol|The Flood|Les Noces|Agon|Apollo|Pulcinella|
  The Fairy's Kiss|Jeu de Cartes|The Cage|Swan Lake Tchaikovsky|Sleeping Beauty 1890|Raymonda Glazunov|Seasons|
  The Seasons|Paquita|Le Pavillon d'Armide|Les Sylphides|Chopiniana|Spectre de la Rose|Scheherazade|Polovtsian Dances|
  La Péri|Giselle Adam|Le Corsaire Adam|La Fille Mal Gardée|Napoli|A Folk Tale|Kermesse in Bruges|
  Flower Festival in Genzano|Etudes|The Moor's Pavane|Appalachian Spring|Billy the Kid|Rodeo|Fancy Free|Interplay|
  Age of Anxiety|The Cage Jerome Robbins|Dances at a Gathering|Jewels|Serenade|Concerto Barocco|The Four Temperaments|
  Symphony in C|Theme and Variations|Western Symphony|Stars and Stripes|Who Cares?|Vienna Waltzes|Union Jack|
  Manon MacMillan|Mayerling|Anastasia|L'Histoire de Manon|Romeo and Juliet Prokofiev|Cinderella Prokofiev|
  Stone Flower|Spartacus Khachaturian|Gayane|Legend of Love|The Fountain of Bakhchisarai|Flames of Paris|Laurencia|
  Anyuta|A Month in the Country|The Dream|Enigma Variations|Marguerite and Armand|The Two Pigeons|Pineapple Poll|
  Lady and the Fool|Checkmate|Miracle in the Gorbals|The Rake's Progress Ninette|Job|Facade|A Wedding Cake|
  Checkmate Bliss|Ondine Ashton|Sylvia Ashton|Scènes de Ballet|Symphonic Variations|Les Patineurs|Horoscope|
  Dante Sonata|The Quest|Tiresias|Homage to the Queen|Birthday Offering|The Tales of Beatrix Potter|Onegin|
  The Taming of the Shrew|Kameliendame|The Lady of the Camellias|Peer Gynt|Aschenbrödel|Bambi|
  Alice's Adventures in Wonderland|The Winter's Tale|Woolf Works|Like Water for Chocolate|Infra|Chroma|Raven Girl|
  The Dante Project|Corybantic Games|The Cellist|Flight Pattern|Crystal Pite|Betroffenheit|Revisor|Body and Soul|
  Semblance|Figures in Extinction|Cacti|Minus 16|Decadance|Secus|Three|Bella Figura|Petite Mort|Sechs Tänze|
  Sinfonietta|Soldiers' Mass|Forgotten Land|Stepping Stones|Stamping Ground|Black and White|Falling Angels|
  No More Play|Sweet Dreams|Sarabande|Arcimboldo|In the Middle, Somewhat Elevated|Artifact|The Vertiginous Thrill|
  Steptext|Herman Schmerman|One Flat Thing|Blake Works|Playlist|Passomezzo|Push Comes to Shove|Deuce Coupe|
  In the Upper Room|Nine Sinatra Songs|Baker's Dozen|The Catherine Wheel|Esplanade|Aureole|Promethean Fire|
  Cloven Kingdom|Company B|Piazzolla Caldera|Arden Court|Mercuric Tidings|Air for the G String|Lamentation|
  Appalachian|Night Journey|Cave of the Heart|Errand into the Maze|Clytemnestra|Seraphic Dialogue|Diversion of Angels|
  Maples Leaf Rag|Maple Leaf Rag|Dark Meadow|Frontier|Primitive Mysteries|Judith Graham|Phaedra Graham|
  Deaths and Entrances|Letter to the World|El Penitente|Every Soul Is a Circus|Punch and the Judy|Chronicle|
  Steps in the Street|Celebration|Acts of Light|The Rite of Spring Bausch|Café Müller|Kontakthof|Nelken|Viktor|
  Palermo Palermo|Masurca Fogo|Agua|Ten Chi|Nefés|Vollmond|Bamboo Blues|Sweet Mambo|Like Moss on a Stone|Green Table|
  The Green Table|Big City|Pavane on the Death|The Moor's|Day on Earth|New Dance|The Shakers|With My Red Fires|
  Passacaglia|Ritual|Revelations|Blues Suite|Night Creature|The River|Memoria|For 'Bird' - With Love|Stack-Up`,
 aliases: {
  'Magic Flute': 'The Magic Flute',
  'Zauberflote': 'Die Zauberflöte',
  'Boheme': 'La Bohème',
  'La Boheme': 'La Bohème',
  'Madame Butterfly': 'Madama Butterfly',
  'Marriage of Figaro': 'The Marriage of Figaro',
  'Le Nozze di Figaro': 'The Marriage of Figaro',
  'Barber of Seville': 'The Barber of Seville',
  'Il Barbiere': 'Il Barbiere di Siviglia',
  'Traviata': 'La Traviata',
  'Nutcracker': 'The Nutcracker',
  'Ring Cycle': 'Der Ring des Nibelungen',
  'Der Ring': 'Der Ring des Nibelungen',
  'Die Walkure': 'The Valkyrie',
  'Walkure': 'The Valkyrie',
  'Valkyrie': 'The Valkyrie',
  'Ride of the Valkyries': 'The Valkyrie',
  'Rite of Spring': 'The Rite of Spring',
  'Firebird': 'The Firebird',
  'Phantom of the Opera': 'The Phantom of the Opera',
  'Pirates of Penzance': 'The Pirates of Penzance',
  'HMS Pinafore': 'H.M.S. Pinafore',
  'Mikado': 'The Mikado',
  'Cosi fan tutte': 'Così fan tutte',
  'Pagliacci Leoncavallo': 'Pagliacci',
  'I Pagliacci': 'Pagliacci',
  'Flying Dutchman': 'The Flying Dutchman',
  'Orpheus': 'Orpheus in the Underworld',
  'Tales of Hoffmann': 'The Tales of Hoffmann',
  'Pearl Fishers': 'The Pearl Fishers',
  'Porgy & Bess': 'Porgy and Bess',
  'Bartered Bride': 'The Bartered Bride',
  'Queen of Spades': 'The Queen of Spades',
  'Fledermaus': 'Die Fledermaus',
  'Rosenkavalier': 'Der Rosenkavalier',
  'Samson and Delilah': 'Samson et Dalila',
  'William Tell Overture': 'William Tell'
 }
};
