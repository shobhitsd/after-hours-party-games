export default {
 id: 'painter',
 title: 'Name a painter or visual artist',
 icon: '🎨',
 note: 'Any era: painters, sculptors, illustrators.',
 people: true,
 common: `Leonardo da Vinci|Vincent van Gogh|Pablo Picasso|Michelangelo|Claude Monet|Salvador Dalí|Rembrandt|Raphael|
  Frida Kahlo|Andy Warhol|Johannes Vermeer|Edvard Munch|Henri Matisse|Pierre-Auguste Renoir|Paul Cézanne|
  Sandro Botticelli|Edgar Degas|Raja Ravi Varma|M. F. Husain|Amrita Sher-Gil|Gustav Klimt|Jackson Pollock|Banksy|
  Paul Gauguin|Caravaggio|Donatello|Auguste Rodin|Bob Ross|Georgia O'Keeffe|Wassily Kandinsky|René Magritte|
  Piet Mondrian|Marc Chagall|Jean-Michel Basquiat|Roy Lichtenstein|Keith Haring|Titian|Peter Paul Rubens|
  Francisco Goya|Diego Velázquez|J. M. W. Turner|Hieronymus Bosch|Édouard Manet`,
 uncommon: `Abanindranath Tagore|Rabindranath Tagore|Yayoi Kusama|Katsushika Hokusai|Albrecht Dürer|Jan van Eyck|El Greco|
  David Hockney|Norman Rockwell|Edward Hopper|John Constable|Joan Miró|Paul Klee|Henri de Toulouse-Lautrec|
  Georges Seurat|Camille Pissarro|Alfred Sisley|Berthe Morisot|Mary Cassatt|Giotto|Jacques-Louis David|
  Eugène Delacroix|Jean-Auguste-Dominique Ingres|Gustave Courbet|Jean-François Millet|Pieter Bruegel the Elder|
  Hans Holbein the Younger|Anthony van Dyck|Frans Hals|Tintoretto|Paolo Veronese|Gian Lorenzo Bernini|Canaletto|
  Artemisia Gentileschi|William Blake|Thomas Gainsborough|Joshua Reynolds|William Hogarth|Dante Gabriel Rossetti|
  John Everett Millais|John William Waterhouse|Francis Bacon|Lucian Freud|Henry Moore|Damien Hirst|Tracey Emin|
  L. S. Lowry|Beatrix Potter|Mark Rothko|Willem de Kooning|Grant Wood|Andrew Wyeth|James McNeill Whistler|
  John Singer Sargent|Winslow Homer|Jasper Johns|Robert Rauschenberg|Jeff Koons|Alexander Calder|Diego Rivera|
  Fernando Botero|Egon Schiele|Caspar David Friedrich|Kazimir Malevich|Ilya Repin|Ivan Aivazovsky|Alphonse Mucha|
  Marcel Duchamp|Georges Braque|Henri Rousseau|Amedeo Modigliani|Constantin Brâncuși|Alberto Giacometti|
  Antonio Canova|Ai Weiwei|Takashi Murakami|Utagawa Hiroshige|Gustave Doré|Aubrey Beardsley|Jamini Roy|Nandalal Bose|
  S. H. Raza|F. N. Souza|Tyeb Mehta|V. S. Gaitonde|Anjolie Ela Menon|Satish Gujral|R. K. Laxman|Anish Kapoor|
  Nek Chand|Sudarsan Pattnaik|Dr. Seuss|Charles Schulz|Hergé|Quentin Blake|Eric Carle|Maurice Sendak|Paul Signac|
  Fra Angelico|Antoine Watteau|Jean-Honoré Fragonard|Bartolomé Esteban Murillo|Andrei Rublev|Grandma Moses|
  Samuel Finley Breese Morse|Zaha Hadid|Henry Miller|E. T. A. Hoffmann|Théophile Gautier|Giorgio Vasari|M. C. Escher|
  Rudolf Steiner|George Gershwin|Tristan Tzara|Arnold Schoenberg|Tove Jansson|Friedrich Dürrenmatt|Stephen Hillenburg|
  Viggo Mortensen|Anthony Quinn|Louis Daguerre|Michelangelo Antonioni|Dennis Hopper|Aleister Crowley|Jean Marais|
  William S. Burroughs|Donato Bramante|Jean-Baptiste Camille Corot|Yves Saint Laurent|John Cage|Antonin Artaud|
  Fritz Lang|Gustavo Adolfo Bécquer|Harold Lloyd|Joni Mitchell|Maria Sibylla Merian|Abbas Kiarostami|Robert Fulton|
  Giovanni Antonio Canal|Samuel Butler|Serge Gainsbourg|Jean-Antoine Watteau|Boris Vian|
  Élisabeth Louise Vigée Le Brun|Karl Friedrich Schinkel|Tony Bennett|Wilhelm Busch|Duccio di Buoninsegna|
  Henri Cartier-Bresson|Pietro Perugino|Brian Eno|Alexandra of Denmark|E. E. Cummings|Robert Bresson|
  Theo van Doesburg|Marcel Marceau|Sergei Parajanov|Alejandro Jodorowsky|Edward Lear|Dino Buzzati|Sylvia Kristel|
  Bruno Schulz|Patricia Highsmith|Antonio da Correggio|Vasily Vereshchagin|Angelica Kauffmann|Paula Modersohn-Becker|
  Johan Huizinga|William Hazlitt|William Hanna`,
 rare: `Masaccio|Piero della Francesca|Paolo Uccello|Andrea Mantegna|Giovanni Bellini|Filippo Lippi|Domenico Ghirlandaio|
  Perugino|Lorenzo Ghiberti|Filippo Brunelleschi|Andrea del Verrocchio|Benvenuto Cellini|Giorgione|Correggio|
  Parmigianino|Bronzino|Andrea del Sarto|Sofonisba Anguissola|Annibale Carracci|Guido Reni|Giovanni Battista Tiepolo|
  Giuseppe Arcimboldo|Cimabue|Duccio|Simone Martini|Giorgio de Chirico|Umberto Boccioni|Giacomo Balla|Giorgio Morandi|
  Lucio Fontana|Rogier van der Weyden|Hans Memling|Lucas Cranach the Elder|Matthias Grünewald|Jan Steen|
  Pieter de Hooch|Jacob van Ruisdael|Judith Leyster|Jacob Jordaens|Nicolas Poussin|Claude Lorrain|Georges de La Tour|
  François Boucher|Jean-Baptiste-Siméon Chardin|Théodore Géricault|Camille Corot|Honoré Daumier|Gustave Caillebotte|
  Odilon Redon|Gustave Moreau|Pierre Bonnard|Édouard Vuillard|André Derain|Maurice de Vlaminck|Raoul Dufy|
  Fernand Léger|Robert Delaunay|Sonia Delaunay|Jean Arp|Yves Klein|Jean Dubuffet|Camille Claudel|
  Élisabeth Vigée Le Brun|Rosa Bonheur|William-Adolphe Bouguereau|Frédéric Auguste Bartholdi|Louise Bourgeois|
  Niki de Saint Phalle|Victor Vasarely|Maurice Utrillo|Tamara de Lempicka|Joaquín Sorolla|Juan Gris|
  Francisco de Zurbarán|Jusepe de Ribera|George Stubbs|Edward Burne-Jones|William Holman Hunt|William Morris|
  Stanley Spencer|Barbara Hepworth|Bridget Riley|Antony Gormley|Peter Blake|Gwen John|Lawrence Alma-Tadema|
  Frederic Leighton|Joseph Wright of Derby|John Tenniel|Arthur Rackham|E. H. Shepard|Raymond Briggs|Gilbert Stuart|
  Thomas Cole|Frederic Edwin Church|Albert Bierstadt|Thomas Eakins|N. C. Wyeth|Barnett Newman|Helen Frankenthaler|
  Lee Krasner|Cy Twombly|Claes Oldenburg|Chuck Close|Kara Walker|Kehinde Wiley|Jacob Lawrence|Shepard Fairey|
  Louise Nevelson|Richard Serra|Frank Stella|Thomas Kinkade|John James Audubon|Man Ray|Nam June Paik|Franz Marc|
  Ernst Ludwig Kirchner|Emil Nolde|Max Beckmann|Otto Dix|Käthe Kollwitz|Max Ernst|Oskar Kokoschka|Gerhard Richter|
  Anselm Kiefer|Joseph Beuys|Friedensreich Hundertwasser|Hilma af Klint|Carl Larsson|Anders Zorn|Ivan Shishkin|
  Isaac Levitan|Natalia Goncharova|Marina Abramović|José Clemente Orozco|David Alfaro Siqueiros|Rufino Tamayo|
  Remedios Varo|Leonora Carrington|Tarsila do Amaral|Kitagawa Utamaro|Sesshū Tōyō|Yoshitomo Nara|Qi Baishi|Xu Beihong|
  Zhang Daqian|Ram Kinkar Baij|Akbar Padamsee|Krishen Khanna|Ram Kumar|Manjit Bawa|Bhupen Khakhar|Arpita Singh|
  Subodh Gupta|K. G. Subramanyan|Benode Behari Mukherjee|Gaganendranath Tagore|Nicholas Roerich|Jehangir Sabavala|
  Mario Miranda|Bharti Kher|Jitish Kallat|Ram V. Sutar|Albert Uderzo|Osamu Tezuka|Jack Kirby|Bill Watterson|Moebius|
  Kate Greenaway|Edward Gorey|Daniel Chester French|Gutzon Borglum|Isamu Noguchi|Jacob Epstein|Phidias|Praxiteles|
  Bertel Thorvaldsen|Jean-Antoine Houdon|Albert Namatjira|Sidney Nolan|Abdur Rahman Chughtai|Sadequain|Zainul Abedin|
  Raden Saleh|Juan Luna|William Kentridge|El Anatsui|Ben Enwonwu|Behzad|Dale Chihuly|Robert Indiana|Alex Katz|
  Ed Ruscha|Josef Čapek|Eugène Louis Boudin|Victoria, Princess Royal|Max Jacob|Peter Behrens|Stuart Sutcliffe|
  Alexander Archipenko|Charles Le Brun|Émile Bernard|Johann Kaspar Lavater|Charles Rennie Mackintosh|Vasily Perov|
  Francesco Hayez|Marie Bashkirtseva|James Ensor|Carl Spitzweg|Michel Eugène Chevreul|Maria Prymachenko|Alma Mahler|
  Armin Mueller-Stahl|Carl Barks|Lovis Corinth|Arkhip Kuindzhi|Anton Raphael Mengs|Sebastião Salgado|
  Charles-François Daubigny|Niko Pirosmani|Henry van de Velde|Jean Fouquet|Kees van Dongen|Peter Weiss|Wilhelm Raabe|
  John Berger|Stanisław Ignacy Witkiewicz|Violeta Parra|Stanisław Wyspiański|Léon Bakst|Giulio Romano|
  Théodore Rousseau|István Sándorfi|Peter Greenaway|Anna Pavlovna of Russia|Ernst Barlach|Karel Appel|Wäinö Aaltonen|
  Ferdinand II of Portugal|Henry Fuseli|John Bauer|Giovanni Battista Piranesi|Fra Bartolomeo|
  Pieter Brueghel the Younger|Pietro da Cortona|Domenico Fontana|Louis Kahn|Alphonse Allais|Boris Kustodiev|
  Magdalena Abakanowicz|Piero di Cosimo|Henri Michaux|Shitao|Grace Slick|Alexander Ivanov|Pisanello|Domenichino|
  Hendrick Avercamp|Mikhail Nesterov|Aldo Rossi|Adalbert Stifter|Marcel Breuer|Arnolfo di Cambio|
  Philippe II, Duke of Orléans|Captain Beefheart|Ivan Bilibin|Ulisse Aldrovandi|Marie Laurencin|Lavinia Fontana|
  Georges Moustaki|Albert Edelfelt|Ludovico Carracci|H. R. Giger|Gerard van Honthorst|Philippe de Champaigne|
  Alexandre Benois|Gentile da Fabriano|Fernando Arrabal|Nadežda Petrović|Alfred Brehm|Elke Sommer|Pieter Aertsen|
  Nicolai Abildgaard|Agostino Carracci|Hugo Claus|Simon Vouet|Godfrey Kneller|Philipp Otto Runge|Adolph von Menzel|
  Karl Schmidt-Rottluff|Il Sodoma|Johann Balthasar Neumann|Jan van Goyen|Vincent Gallo|Alexei Savrasov|
  Aleksandra Ekster|Theo Van Gogh|Jacopo Bellini|Federico Barocci|John Gould|Helene Schjerfbeck|Gabriele Münter|
  Quinten Massijs|Thomas Couture|James Rosenquist|Thomas Lawrence|Anna Maria van Schurman|Cosimo Rosselli|
  Paulus Potter|Franz Xaver Winterhalter|Zurab Tsereteli|Maximilian Voloshin|Paul Delvaux|Hans von Aachen|
  Dieric Bouts|Max Beerbohm|Giovanni Boldini|Émile Friant|Jacopo Bassano|Breyten Breytenbach|Erich Heckel|
  Vasily Polenov|Maria Helena Vieira da Silva|Andrea del Castagno|Horace Vernet|Nikolai Ge|Oskar Schlemmer|
  Antoine-Jean Gros|Charles Bell|Josef Hoffmann|Princess Margaret of Connaught|Baldassare Peruzzi|Konstantin Korovin|
  Santiago Rusiñol i Prats|Maurice Quentin de La Tour|Louise of Hesse-Kassel|Yann Arthus-Bertrand|
  Zinaida Serebryakova|Cristofano Allori|Joseph Vernet|Edwin Austin Abbey|Alessandro Allori|Cosimo Tura|Anna Ancher|
  Armand Guillaumin|Adélaïde Labille-Guiard|Michael Lonsdale|Hannah Höch|Princess Louise, Duchess of Argyll|
  André Masson|Dora Maar|Pierre Soulages|Françoise Gilot|Rosalba Carriera|Julian Schnabel|Enki Bilal|William Etty|
  Antonio del Pollaiuolo|Cyprian Norwid|Judy Chicago|Zdeněk Miler|Jan Švankmajer|Enrique Simonet|Catherine of Bologna|
  Francesco Filippini|Lorenzo di Credi|Gerard David|Petrus Christus|Will Eisner|Rosso Fiorentino|Carlo Carrà|
  Paul Sérusier|Pierre Mignard I|Karel van Mander the Elder|Léon Bonnat|Kuzma Petrov-Vodkin|Marlene Dumas|
  Sebastiano del Piombo|Paulo Mendes da Rocha|Marianne von Werefkin|Christian Krohg|Emily Carr|Eva Hesse|Andrea Pozzo|
  Johann Bernhard Fischer von Erlach|Johan Christian Dahl|Francesco Albani|Josefa de Óbidos|Gabriel Metsu|
  George Bellows|Christoffer Wilhelm Eckersberg|Dosso Dossi|John Nash|Elisabetta Sirani|François Clouet|
  Hans Holbein the Elder|Louis Comfort Tiffany|Edward Steichen|Max Pechstein|Giovanni Pisano|Giovanni Paolo Panini|
  Luigi Russolo|Louise Abbéma|Lorenzo Costa|Carl Andre|Jules Breton|Masolino da Panicale|Margaret Keane|
  Gloria Vanderbilt|Gertrude Jekyll|Jörg Immendorff|Jeroen Krabbé|Anselm Feuerbach|Anton Mauve|Francesco Primaticcio|
  Lucas van Leyden|Andreas Achenbach|Niccolò dell'Abbate|Pieter Claesz|Michael Ancher|Jean Tinguely|Jacques Callot|
  Palma Vecchio|Martin Kippenberger|Jan Brueghel the Younger|Pierre Alechinsky|Martin Schongauer|Richard Estes|
  David Burliuk|Ferdinand Bol|Wolf Vostell|Alonso Cano|Cecil Beaton|Salomon Gessner|Anne-Louis Girodet|Jules Lefebvre|
  Leo von Klenze|Benjamin West|Jean-Baptiste Carpeaux|Han van Meegeren|Bernardino Luini|Etel Adnan|Eugène Fromentin|
  Matthäus Merian|Kurt Westergaard|Lyubov Popova|Veit Stoss|Max Klinger|Utagawa Kuniyoshi|Alasdair Gray|
  Anton von Werner|John Ross|Taddeo Gaddi|Anton Graff|Domenico Beccafumi|Sophie Taeuber-Arp|Pompeo Batoni|Anna Boch|
  Yaacov Agam|Jan Gossaert|Joseph Kosuth|Jean-Marc Nattier|Roger Fry|Albert Marquet|Evelyn De Morgan|Thomas Nast|
  Leonid Pasternak|Thomas Rowlandson|Giovanni Segantini|Richard Parkes Bonington|John Collier|
  Johann Friedrich Overbeck|Sebastiano Serlio|Henryk Siemiradzki|Maria Antonia Walpurgis of Bavaria|Félicien Rops|
  Giovanni Battista Moroni|Federico Zuccari|Hugo Simberg|Charles Addams|Bettina Heinen-Ayech|Pierre Puget|
  Washington Allston|Domenico Veneziano|Oswald Achenbach|George Cruikshank|Edmund Blair Leighton|Albert Gleizes|
  Baccio Bandinelli|Paula Rego|Olga Rozanova|Jozef Israëls|Johann Gottfried Schadow|Jacopo Amigoni|Lars Vilks|
  Fede Galizia|Josef Lada|Konstantin Makovsky|Henri-Edmond Cross|Joseph Maria Olbrich|Isaak Brodsky|Pietro Cavallini|
  Genco Gülan|Adriaen van Ostade|Meret Oppenheim|Nikolaos Gyzis|Amadeo de Souza Cardoso|Jean Metzinger|Claude Cahun|
  Jacek Malczewski|Jan Toorop|Peter Lely|André Lhote|William Steig|Orcagna|Ilon Wikland|Philips Wouwerman|
  Prince Charles, Count of Flanders|Naji al-Ali|Xavier de Maistre|Altichiero|Willem Claesz. Heda|Victor Brauner|
  Marcello Bacciarelli|Marianne North|Willem van Aelst|Joachim Patinir|Giuseppe Maria Crespi|Pietro Longhi|
  Mariotto Albertinelli|Jules Bastien-Lepage|Sophie Gengembre Anderson|Otto Mueller|Christy Brown|Stefan Lochner|
  Hans Gude|Julius von Payer|Alexander Roslin|George Romney|Konstantin Somov|Joseph Karl Stieler|
  Prince Eugen, Duke of Närke|Eva Gonzalès|Jean-Étienne Liotard|Wenceslaus Hollar|Adrien Manglard|Elsa Beskow|
  Julie Wilhelmine Hagen-Schwarz|Giannino Castiglioni|Princess Patricia of Connaught|Ivana Kobilca|
  Paloma Ruiz Picasso|George Frederic Watts|Branwell Brontë|Eugène Carrière|Peter Nicolai Arbo|A. R. Penck|
  Pierre-Narcisse Guérin|Hendrik Goltzius|Carl Bloch|Catarina van Hemessen|Fritz Reuter|Abraham Bloemaert|
  John William Godward|Hendrik Petrus Berlage|Francesco di Giorgio|Nuno Gonçalves|Charles Gleyre|
  Théo van Rysselberghe|Albert Anker|Fernand Cormon|Frans Snyders|Alesso Baldovinetti|Dirck van Baburen|
  Tivadar Csontváry Kosztka|Brassaï|Pieter Lastman|Robert Wilson|David Teniers the Younger|John Heartfield|
  Adam Elsheimer|Théodore Chassériau|Milena Pavlović-Barili|Ilya Glazunov|Wilhelm Lehmbruck|Astrid Kirchherr|
  Johann Zoffany|Hubert Robert|Paul Virilio|Roland Topor|Vasily Andreevich Tropinin|Franz von Lenbach|Jiří Trnka|
  Anton Ažbe|Thomas Bewick|Pierre-Joseph Redouté|Alan Lee|Peter Doig|Mattia Preti|Pavel Chistyakov|Alice Prin|
  Jeanne Hébuterne|Jean-Paul Laurens|Arthur Hughes|Rudolf von Alt|Lorenzo Monaco|Anna Bilińska-Bohdanowicz|
  Ary Scheffer|Léon Cogniet|Jules Chéret|Cecilia Beaux|Jean Béraud|Mary Beale|Melozzo da Forlì|Carolus-Duran|
  Cornelis van Haarlem|Yannis Kounellis|Hendrick ter Brugghen|Pan Yuliang|Vlaho Bukovac|Harriet Backer|
  Marie Spartali Stillman|Jens Juel|Ambrosius Bosschaert|Theodor Kittelsen|Bartholomeus van der Helst|Hubert van Eyck|
  Jacques Lipchitz|John Trumbull|Derek Jarman|Igor Grabar|Fernand Khnopff|Ferdinand Georg Waldmüller|Eric Gill|
  Narcisse Virgilio Díaz|Abram Arkhipov|Sidney Paget|Carl Gustav Carus|Wyndham Lewis|Roberto Ferruzzi|
  Giambattista Pittoni|Nicholas Hilliard|Willem van de Velde the Younger|Giovanni Lanfranco|Michael Graves|
  Edith Durham|Nicolaes Maes|Emanuel Leutze|Georg Wenzeslaus von Knobelsdorff|Konstantin Savitsky|Mihály Munkácsy|
  Daniel Johnston|Francesco Solimena|Carl Ludvig Engel|Jan van Scorel|Arnold Houbraken|Arman|Jules Dupré|
  Friedrich von Amerling|Hans Thoma|George William Russell|Mikoláš Aleš|Marie Bracquemond|Joachim Ringelnatz|
  Jean-Baptiste Regnault|Antoine-Louis Barye|Louis Anquetin|Mariano Fortuny Marsal|John Flaxman Jr.|Eugene de Blaas|
  Daniele da Volterra|Antonis Mor|Moritz von Schwind|Mervyn Peake|Romaine Brooks|Luigi Vanvitelli|Kenneth Noland|
  Asher Brown Durand|Vanessa Bell|Nicolas de Largillière|William Orpen|Felix Timmermans|Mathilde Bonaparte|
  Tadeusz Kantor|Aristarkh Lentulov|Giovanni Fattori|Carlo Dolci|William Kent|Maximilien Luce|Wilhelm Marstrand|
  Louis-Michel van Loo|Ian Dury|Wilhelm Leibl|Elizabeth Siddal|Paul Gachet|Sassetta|Rosa Liksom|Jan Wolkers|
  Arthur Coleman Danto|Jost Amman|Govert Flinck|Erwin Bowien|Pavel Filonov|Helen Allingham|Theo Jansen|
  Ludolf Bakhuizen|Ernest Howard Shepard|Léon-Paul Fargue|Jacopo de' Barbari|Balthasar van der Ast|
  Louis-Léopold Boilly|Peter von Cornelius|Hans Burgkmair the Elder|Asger Jorn|Elizabeth Thompson|Aleksandr Deyneka|
  Alonso Berruguete|Henry Raeburn|Ramon Casas|Juan Carreño de Miranda|Pierre-Paul Prud'hon|Childe Hassam|
  Giulio Clovio|Francesco Squarcione|Edward Gordon Craig|Mariam Aslamazian|Raoul Hausmann|Pierre Auguste Cot|
  Jean-Baptiste Oudry|Théophile Steinlen|Johan Jongkind|Giuseppe Castiglione|Maarten van Heemskerck|Howard Pyle|
  Tina Blau|César Baldaccini|Jan Lievens|Alexey Venetsianov|Herbert Achternbusch|Antonio Rotta|Richard Long|
  Clara Peeters|Olja Ivanjicki|Odd Nerdrum|Constant Troyon|David Roberts|Salomon van Ruysdael|Ludwig Richter|
  François-Édouard Picot|Séraphine Louis|Stepan Erzya|Sharaku|Olga Nikolaevna of Russia|Jacob van Campen|
  Arent de Gelder|Herbert Bayer|Raymond Duchamp-Villon|Marcel Janco|Lippo Memmi|Giovanni Baglione|Sébastien Bourdon|
  Otto Freundlich|George Hendrik Breitner|Mary Moser|Jean-Jacques Henner|Konrad Witz|Henri Gervex|Louis Paul Boon|
  Leon Wyczółkowski|Cennino Cennini|Jan Davidsz. de Heem|Louis Wain|Otto van Veen|Igor Mitoraj|Gustave Boulanger|
  Pieter Jansz. Saenredam|Constantin Meunier|Hans Richter|Karl von Piloty|Jan van Huysum|Amédée Ozenfant|
  Joseph Glasco|William Klein|Boris Yefimov|Paul Gavarni|Jean Clouet|Bernardo Daddi|Michael Sittow|Rolf Harris|
  James Montgomery Flagg|Robert Henri|Albert Oehlen|Giacomo Quarenghi|Anni Albers|Roelant Savery|Yoshitaka Amano|
  Paul Andreu|Francisco Pacheco|Jack Butler Yeats|Maria Lassnig|Carlo Maratta|Elsa von Freytag-Loringhoven|
  Marcantonio Raimondi|Hakuin Ekaku|Giovanni Pietro Bellori|Marianne Brandt|Thomas Schütte|Han Gan|Oskar Fischinger|
  Józef Czapski|Johann Heinrich Wilhelm Tischbein|Aleksander Gierymski|Abraham van Beijeren|
  Guillaume Cornelis van Beverloo|Orest Kiprensky|Constant Permeke|Richard Wilson|Abraham Brueghel|Adolph Tidemand|
  Eugène Grasset|Gio Ponti|Joos van Cleve|Marino Marini|Julio González|Francesco Francia|Pieter Coecke van Aelst|
  Ettore Sottsass|Nicolae Grigorescu|Marie-Guillemine Benoist|Jacques Villon|Dora Carrington|Jan Matsys|
  Dmitry Levitzky|Michael Wolgemut|Jan van der Heyden|John Frederick Kensett|Vladimir Makovsky|Edward Poynter|
  Kiki Smith|Achille Devéria|Philip de László|Jan Saudek|Giovanni Battista Gaulli|Thomas Moran|Palma il Giovane|
  Félix Ziem|Effie Gray|Konstantin Melnikov|Pavel Fedotov|Agnolo Gaddi|Willem Kalf|Sarah Goodridge|Clive Bell|
  Tony Cragg|Francesco Melzi|François-André Vincent|Adriaen van de Velde|Hendrik Willem Mesdag|Wojciech Gerson|
  Mykola Pymonenko|Joanni Maurice Perronnet|Bernardo Strozzi|Oleksandr Murashko|Allan Ramsay|Tim Krabbé|
  Heinrich Füger|Ghada Amer|Stanisław Witkiewicz|Emanuel de Witte|Julius Schnorr von Carolsfeld|Albert Mol|John Lurie|
  Valie Export|Princess Marie of France|Karoline Luise of Hesse-Darmstadt|Anna Mahler|Stephen Wiltshire|
  Peter Lindbergh|Yoshitoshi|Vilmos Aba-Novák|André Charles Boulle|Charles Dana Gibson|Christen Købke|
  Alexey Bogolyubov|Joseph-Siffred Duplessis|Marie-Gabrielle Capet|Paul Kane|Anne Vallayer-Coster|
  Jacques-Laurent Agasse|Christian Boltanski|Heinrich Aldegrever|Constantin Hansen|Charlotte Salomon|
  Geertgen tot Sint Jans|Uroš Predić|Henri Callot|Józef Brandt|Vladimir Borovikovsky|Antoine Wiertz|Theodor Aman|
  Eero Järnefelt|Alice Pike Barney|Ercole de' Roberti|Daniel Nikolaus Chodowiecki|Elizabeth Catlett|
  Francesco Clemente|Jan Fyt|Utagawa Kunisada|Jean-Louis Forain|Jean-Baptiste Isabey|Giovanni Battista Piazzetta|
  Paris Bordone|Joachim von Sandrart the Elder|Samuel van Hoogstraten|Emmanuel Frémiet|Karel Dujardin|Mark Catesby|
  Francisco Herrera the Elder|Giovanni Domenico Tiepolo|Herbert James Draper|Jan Asselijn|William Merritt Chase|
  Tetiana Yablonska|John Atkinson Grimshaw|Jacques-Henri Lartigue|Georges Mathieu|George Inness|Max Aub|Hans Poelzig|
  Joseph Victor von Scheffel|Willy Puchner|Francesco Zuccarelli|Bartholomeus Spranger|Michael Pacher|
  Lilla Cabot Perry|Andrea Solari|Peter Fendi|Emil Orlík|Aleksander Orłowski|Édouard Detaille|Louise Rayner|
  Milo Manara|Frits Thaulow|Moïse Kisling|Friedrich Wilhelm Schadow|Bernard van Orley|Sebastiano Ricci|
  Sergey Dmitriyevich Merkurov|Andrea Sacchi|Barbara Longhi|Paolo Salvati|Amélie Lundahl|Larry Clark|Kanō Eitoku|
  Károly Kisfaludy|Rihard Jakopič|Ernst Fuchs|Hans Hartung|Jean-Baptiste van Loo|Tonke Dragt|Bada Shanren|
  Alexandre-Gabriel Decamps|Mór Than|Maurycy Gottlieb|Margaret MacDonald|Ferrer Bassa|Amalia Lindegren|
  Maria van Oosterwijck|Nicolaes Pieterszoon Berchem|Andrea Appiani|Bruno Liljefors|Francesco del Cossa|
  Willem van de Velde the Elder|Mark Tobey|Ambrosius Holbein|Giuseppe Cesari|Richard F. Outcault|Arthur Dove|
  Giuseppe De Nittis|Pieter van Laer|Nicolas Lancret|Melchior d'Hondecoeter|James Nasmyth|Andrey Voronikhin|
  Esaias van de Velde|Carle Vernet|Laura Theresa Alma-Tadema|Justus van Gent|Gyula Benczúr|Benjamin Henry Latrobe|
  Teodor Axentowicz|Verner Panton|Robert Morris|David Wilkie|Max Weber|Ivan Grohar|Laurits Tuxen|Alessandro Magnasco|
  Giovanna Garzoni|Allaert van Everdingen|Joseph Ducreux|Aleksandr Gerasimov|Bartolomeo Vivarini|María Blanchard|
  Adolph Gottlieb|Guido of Siena|William Beechey|Saul Steinberg|Josef Mánes|Hercules Seghers|Francesco Salviati|
  George Dawe|January Suchodolski|Sam Francis|Giovanni Antonio Boltraffio|Roman Opałka|Karin Larsson|Marisol Escobar|
  Gerard de Lairesse|John La Farge|Antonio López García|Walter De Maria|Johann Friedrich Naumann|John Michael Wright|
  Petrus Camper|Ana Mendieta|Wen Zhengming|Jenny Nyström|Pacita Abad|José de Madrazo y Agudo|Edward Adrian Wilson|
  Hasegawa Tōhaku|Gianfranco Ferré|Frank Frazetta|Fritz von Uhde|Vilhelms Purvītis|Hiroshi Teshigahara|Cass Gilbert|
  Mary Delany|Fyodor Alekseyev|Walter Ruttmann|Lothar-Günther Buchheim|David Allan|Hermann Nitsch|Ferdinand Bauer|
  Tadeusz Ajdukiewicz|Antonio Vivarini|Il Pordenone|Jean Fautrier|Frank Bernard Dicksee|Jacques Blanchard|Oda Krohg|
  Virginie Demont-Breton|Nicodemus Tessin the Younger|Ignazio Danti|Marguerite Gérard|Cassandra Austen|Jan Kupecký|
  Cigoli|Charles Laval|Abraham Bosse|Eugène Jansson|François-Auguste Biard|Columbano Bordalo Pinheiro|
  Gerbrand van den Eeckhout|Elisabeth Baumann|Karl Friedrich Lessing|Thomas Girtin|Antoine Pevsner|J. C. Leyendecker|
  Edward Hicks|Ridolfo del Ghirlandaio|Hippolyte Flandrin|Albert Chmielowski|Richard Gerstl|Antonio Palomino|
  Charley Toorop|Laura Knight|Władysław Strzemiński|Cornelis de Bruijn|Nikolay Kasatkin|Eugène Boch|Kenyon Cox|
  Jan Both|Adriaen van der Werff|Wilhelm von Kaulbach|John Butler Yeats|Constance Mayer|Jacob Maris|Sigrid Hjertén|
  Kitty Lange Kielland|Richard Bergh|Bartolomé Bermejo|Isaac Israëls|John Hoppner|Juliusz Kossak|Paul Ranson|
  Hans Vredeman de Vries|William John Burchell|Philipp Veit|Joseph Cornell|Thomas de Keyser|Denys Calvaert|
  William Dobson|Alberto Savinio|Apollinary Vasnetsov|François Lemoyne|Julian Fałat|Joseph Anton Koch|Bruno Munari|
  Pellegrini Tiballdi|Hermann Zapf|Alvise Vivarini|Rebecca Horn|Torii Kiyonaga|Paja Jovanović|Erik Werenskiold|
  Henry Salt|Varvara Stepanova|Bramantino|Christian Rohlfs|Jóhannes Sveinsson Kjarval|Anna Palm de Rosa|
  Mstislav Dobuzhinsky|Katarina Ivanović|Camillo Sitte|Katarzyna Kobro|Charles Piazzi Smyth|Louis Majorelle|
  Gerald Scarfe|Alexandre Calame|Bernardo Buontalenti|Melchior Broederlam|Jacob Philipp Hackert|Coppo di Marcovaldo|
  Paul Fischer|Alvan Clark|José Ferraz de Almeida Júnior|Elaine de Kooning|Cornelis Engebrechtsz.|Duncan Grant|
  Charles Sheeler|Hans Bellmer|Wojciech Kossak|Frederick Sandys|John Opie|Nasreddine Dinet|George Clausen|
  Raimundo de Madrazo y Garreta|Philips Koninck|Virginie Ancelot|Eugene Lanceray|Petr Brandl|Juan de Flandes|
  Henri Harpignies|Domenico Fetti|Bartolomeo Manfredi|Corneliu Baba|Hans Sebald Beham|Luis de Morales|Luca Cambiaso|
  Frank Brangwyn|Vija Celmins|Francesco Botticini|Carlo Cignani|Eugène Isabey|Simon Hollósy|Georg Kolbe|
  William Powell Frith|Josef Kriehuber|Giovanni Benedetto Castiglione|Fyodor Bruni|Dan Graham|Felix Nussbaum|
  Pau Gargallo|John Sloan|James Sowerby|Franz Roubaud|Cornelis de Vos|Henry Darger|Marianne Stokes|Spinello Aretino|
  Jan de Bray|Frederick Rolfe|Charles Alexandre Lesueur|Maerten de Vos|Willi Baumeister|Olga Wisinger-Florian|
  Valentin de Boulogne|Tony Garnier|Anna Elizabeth Klumpke|Perino del Vaga|Viktor Hartmann|Hans Erni|
  William Nicholson|John Peter Russell|Margaret Mee|László Mednyánszky|Martin Johnson Heade|François-Xavier Fabre|
  Nikolay Bogdanov-Belsky|Simon de Vlieger|Moretto da Brescia|Eduard Wiiralt|Heinrich Vogeler|Eilif Peterssen|
  Roger Dean|Bertha Wegmann|Claude Gillot|Carolee Schneemann|Ignacio Zuloaga|Aert van der Neer|Elin Danielson-Gambogi|
  Willem Roelofs|César Manrique|Charles Marion Russell|Jan Porcellis|Nadezhda Udaltsova|Theodoric of Prague|
  Tom Thomson|Michaël Dudok de Wit|Anita Rée|Fuad Abdurahmanov|Max Slevogt|Janis Rozentāls|Justus Sustermans|
  Allan Kaprow|Fritz Bleyl|Elena Guro|Chang Ta-chien|Zofia Stryjeńska|Jacques-Émile Blanche|Hans von Marées|
  Francis Legatt Chantrey|Lucien Simon|Fred Uhlman|Frederick William Beechey|Jorge Oteiza|Władysław Podkowiński|
  Hans Baluschek|Albrecht Adam|Eugène Emmanuel Amaury Duval|Sofia Adlersparre|John Baldessari|
  Jan van Kessel the Elder|Louise Moillon|Henry Ossawa Tanner|Henry Scott Tuke|Cornelis Cort|Jean-François de Troy|
  Nikifor Krynicki|Václav Brožík|Sanford Robinson Gifford|Jan Fabre|Benedetto Luti|Daniel Buren|Prospero Fontana|
  Marco Basaiti|Elizabeth Jane Gardner|Alexandre Falguière|Simon Ushakov|Ștefan Luchian|Paul Émile Chabas|
  Gerhard von Kügelgen|Isaac van Ostade|Marietta Robusti|Carl Blechen|Thomas Doughty|Constant Nieuwenhuys|
  Georg Dionysius Ehret|Tommaso da Modena|Vincenzo Catena|Rosa Mayreder|Henri Laurens|Antonio Ciseri|Rembrandt Peale|
  Gerrit Adriaenszoon Berckheyde|Edmond Aman-Jean|Abraham Janssens I|Grigoriy Myasoyedov|Jean Malouel|
  Élisabeth Sophie Chéron|Francis Davis Millet|Willem Bilderdijk|Rosemarie Trockel|Charles-Amédée-Philippe van Loo|
  Willem Drost|Juan de Valdés Leal|Joachim Beuckelaer|George Turner|Archduchess Gabriela of Austria|Lorenz Frølich|
  Władysław Hasior|Louise Catherine Breslau|Max Dauthendey|Heorhii Narbut|Austin Osman Spare|
  Adam Frans van der Meulen|Leonaert Bramer|Salomon de Bray|Hanna Hirsch-Pauli|Gaspard Dughet|Alonso Sánchez Coello|
  Eustache Le Sueur|John Marin|Samuel Colman|Lado Gudiashvili|Paul-Jacques-Aimé Baudry|Pieter Post|Antonio Berni|
  Johann Baptist Zimmermann|József Rippl-Rónai|Albert Pinkham Ryder|Per Kirkeby|Titian Peale|Maria Wiik|
  Félix Bracquemond|Pirro Ligorio|Johann Köler|George Maciunas|Utagawa Toyokuni I|Luis Ricardo Falero|
  Frans van Mieris the Elder|Marie Vassilieff|Wolf Huber|William Michael Rossetti|Isaac Oliver|Jan Miense Molenaer|
  Toyen|Eastman Johnson|Jean Jouvenet|Luke Fildes|Robert Seldon Duncanson|Christo|Pieter de Molijn|Ellen Thesleff|
  Pierre-François-Léonard Fontaine|Charles Robert Knight|Albert van Ouwater|Enzo Mari|Erró|Jan Luyken|
  Sebastiaen Vrancx|Károly Lotz|Étienne Carjat|Charles-Joseph Natoire|Benjamin Wilson|Taddeo Zuccari|
  Thérèse Schwartze|Boris Grigoriev|Anna Ostroumova-Lebedeva|Vanessa Beecroft|Dmitri Vrubel|Elfriede Lohse-Wächtler|
  Juan O'Gormann|Anthon van Rappard|Mikayil Abdullayev|Richard Anuszkiewicz|Gillis van Coninxloo|
  Albert Paris Gütersloh|Lemuel Francis Abbott|Niccolò Antonio Colantonio|Nadir Afonso|Tom Wesselmann|Max Švabinský|
  Paulus Moreelse|Alexandre Alexeieff|Jean-Jules-Antoine Lecomte du Nouÿ|Jan van Bijlert|Norbertine Bresslern-Roth|
  Józef Pankiewicz|Mario Merz|Alphonse Legros|Adolf Wölfli|Paul Bril|Pedro Berruguete|Thomas Hudson|Theodor Philipsen|
  Karl Hofer|Lucia Anguissola|Clara Westhoff|Gerhard Marcks|Thomas Baines|William James Glackens|Artur Grottger|
  Peter Klashorst|Caspar Netscher|Anna Dorothea Therbusch|Abbott Handerson Thayer|Cassius Marcellus Coolidge|
  Unica Zürn|Bartolomeo Montagna|Jan Wildens|Jankel Adler|Ion Andreescu|Pietro Bernini|James Collinson|Albert Robida|
  Aleksandr Golovin|Henri Le Fauconnier|Maggie Laubser|Michiel Coxie|Frank Weston Benson|Thomas Phillips|
  Franz Anton Maulbertsch|Jakob Bogdani|Nicolas de Staël|Jan Mostaert|Lorenzo Lippi|Jean-Joseph Benjamin-Constant|
  Heinrich Campendonk|Christoph Amberger|Victor Borisov-Musatov|Gertrude Abercrombie|Gabriel von Max|Joachim Wtewael|
  Ludwig Bemelmans|Joos de Momper the Younger|Suzanne Duchamp|Giovanni Santi|Fortunato Depero|Norah Borges|
  Tarō Okamoto|Piero del Pollaiuolo|Miroslav Tichý|Jean-François Raffaëlli|Pekka Halonen|Meijer de Haan|
  Katherine Sophie Dreier|Pascal Dagnan-Bouveret|Morris Louis|Jean-Baptiste Debret|Caesar van Everdingen|
  Abraham Mignon|Claudio Coello|Paul Poiret|Alex van Warmerdam|Nicolas-Jacques Conté|Vladimir Baranov-Rossiné|
  László Paál|Jasper Francis Cropsey|Bart van der Leck|Raoul Servais|Paolo Troubetzkoy|Henriëtte Ronner-Knip|
  Edward Mitchell Bannister|Matthew Barney|Ilka Gedő|Julie Mehretu|Alfred Hrdlicka|Paul Sandby|
  Francisco Pradilla y Ortiz|Alexander Brullov|Plautilla Nelli|Auguste Herbin|Harald Sohlberg|Karel Teige|
  Louis Marcoussis|Arthur Wesley Dow|Frederick Catherwood|Antoine Coypel|Lambert Lombard|Gian Paolo Lomazzo|
  Carl-Henning Pedersen|Konstantin Yuon|Peter Blume|Laurent de La Hyre|Maurice Boitel|Medardo Rosso|John Sell Cotman|
  Willard Metcalf|Josep Maria Subirachs|Ilya Kabakov|Christian Albrecht Jensen|Agnes Block|Barthélemy d'Eyck|
  Vicente López Portaña|Ernst Josephson|Viktor Madarász|Thalia Flora-Karavia|Beatrice Wood|Grete Stern|
  Zdenka Braunerová|Bernt Notke|Dmitri Prigov|Robert Lewis Reid|Adolf Born|Carmen Herrera|
  Adolphe Joseph Thomas Monticelli|Isaac Rosenberg|Silvestro Lega|Sydney Parkinson|Alphonse de Neuville|Julia Beck|
  Kay Sage|Ephraim Moses Lilien|Gustave Le Gray|Zacharie Astruc|Dani Karavan|Keisai Eisen|Tania Bruguera|Lev Kerbel|
  Jan Santini Aichel|Peter Snayers|Gunta Stölzl|Andrei Petrovich Ryabushkin|Wolfgang Hildesheimer|
  Consuelo de Saint Exupéry|Zdeněk Burian`,
 deep: `Pinturicchio|Luca Signorelli|Benozzo Gozzoli|Giambologna|Guercino|Salvator Rosa|Luca Giordano|Francesco Guardi|
  Bernardo Bellotto|Gentile Bellini|Filippino Lippi|Luca della Robbia|Pontormo|Orazio Gentileschi|Pietro Lorenzetti|
  Ambrogio Lorenzetti|Antonello da Messina|Carlo Crivelli|Vittore Carpaccio|Lorenzo Lotto|Gino Severini|Alberto Burri|
  Piero Manzoni|Michelangelo Pistoletto|Maurizio Cattelan|Pieter Bruegel the Younger|Jan Brueghel the Elder|
  Robert Campin|Hugo van der Goes|Albrecht Altdorfer|Quentin Matsys|Meindert Hobbema|Aelbert Cuyp|Gerard ter Borch|
  Carel Fabritius|Rachel Ruysch|Adriaen Brouwer|Gerrit Dou|Jean-Baptiste Greuze|Hyacinthe Rigaud|Paul Delaroche|
  Eugène Boudin|Frédéric Bazille|Henri Fantin-Latour|James Tissot|Pierre Puvis de Chavannes|Maurice Denis|
  Alexandre Cabanel|Jean-Léon Gérôme|Suzanne Valadon|Chaïm Soutine|Bernard Buffet|Aristide Maillol|Ossip Zadkine|
  Antoni Tàpies|Eduardo Chillida|Richard Dadd|John Martin|Samuel Palmer|Ford Madox Brown|Edwin Landseer|
  Atkinson Grimshaw|Walter Crane|Randolph Caldecott|Walter Sickert|Augustus John|Paul Nash|Ben Nicholson|
  Graham Sutherland|John Piper|Patrick Heron|Frank Auerbach|Leon Kossoff|Howard Hodgkin|Rachel Whiteread|Chris Ofili|
  Grayson Perry|Richard Hamilton|Eduardo Paolozzi|Lynette Yiadom-Boakye|Jenny Saville|Andy Goldsworthy|Anthony Caro|
  Ron Mueck|John Singleton Copley|Robert Motherwell|Franz Kline|Clyfford Still|Joan Mitchell|Agnes Martin|Jim Dine|
  Kerry James Marshall|Romare Bearden|Donald Judd|Dan Flavin|Sol LeWitt|Ellsworth Kelly|Wayne Thiebaud|LeRoy Neiman|
  Charles M. Russell|Frederic Remington|Maxfield Parrish|Jenny Holzer|Barbara Kruger|Bruce Nauman|James Turrell|
  Faith Ringgold|Alma Thomas|Richard Diebenkorn|Philip Guston|Arshile Gorky|Hans Hofmann|Stuart Davis|Marsden Hartley|
  Thomas Hart Benton|Ben Shahn|George Catlin|Rockwell Kent|Alice Neel|Robert Smithson|Augustus Saint-Gaudens|
  Amy Sherald|KAWS|August Macke|George Grosz|Kurt Schwitters|Sigmar Polke|Georg Baselitz|Neo Rauch|Ferdinand Hodler|
  Johannes Itten|Josef Albers|László Moholy-Nagy|Lyonel Feininger|Max Liebermann|Franz von Stuck|Arnold Böcklin|
  Adolph Menzel|Hans Makart|Koloman Moser|Tilman Riemenschneider|Hans Baldung|Peder Severin Krøyer|Vilhelm Hammershøi|
  Akseli Gallen-Kallela|Olafur Eliasson|Alexander Rodchenko|El Lissitzky|Vladimir Tatlin|Mikhail Larionov|
  Viktor Vasnetsov|Mikhail Vrubel|Valentin Serov|Karl Bryullov|Vasily Surikov|Ivan Kramskoi|Alexej von Jawlensky|
  František Kupka|Zdzisław Beksiński|Jan Matejko|Naum Gabo|Wifredo Lam|Roberto Matta|Joaquín Torres-García|
  Cândido Portinari|Oswaldo Guayasamín|Francisco Toledo|Doris Salcedo|Lygia Clark|Hélio Oiticica|Ogata Kōrin|
  Itō Jakuchū|Tawaraya Sōtatsu|Kawanabe Kyōsai|Tsuguharu Foujita|Gu Kaizhi|Wu Daozi|Fan Kuan|Zhang Zeduan|
  Wu Guanzhong|Zao Wou-Ki|Cai Guo-Qiang|Yue Minjun|Zeng Fanzhi|Lee Ufan|Kim Hong-do|Fernando Amorsolo|Gulgee|
  S. M. Sultan|Reza Abbasi|Mir Sayyid Ali|Ustad Mansur|Basawan|Nainsukh|Jangarh Singh Shyam|Bhajju Shyam|Sakti Burman|
  Jogen Chowdhury|Bikash Bhattacharjee|Thota Vaikuntam|Laxma Goud|Paresh Maity|Shilpa Gupta|Nalini Malani|
  Sheela Gowda|Zarina Hashmi|Nasreen Mohamedi|Himmat Shah|Mrinalini Mukherjee|Somnath Hore|Ganesh Pyne|K. K. Hebbar|
  Laxman Pai|Paritosh Sen|Sailoz Mookherjea|Sudhir Patwardhan|Atul Dodiya|Abu Abraham|Chintamoni Kar|
  Ibrahim El-Salahi|Mahmoud Said|Irma Stern|Gerard Sekoto|Esther Mahlangu|Chéri Samba|Mona Hatoum|Shirin Neshat|
  Monir Farmanfarmaian|Arthur Streeton|Tom Roberts|Frederick McCubbin|Brett Whiteley|Emily Kame Kngwarreye|
  Colin McCahon|Apelles|Zeuxis|Myron|Lysippos|Polykleitos|Antoine Bourdelle|Giuseppe Abbati|Otto Marseus van Schrieck|
  Andrea Schiavone|André Gill|Emile Claus|Jan van de Cappelle|Fyodor Vasilyev|Richard Prince|Cassandre|
  Giovanni da Udine|Else Alfelt|Michiel Jansz. van Mierevelt|Carlo Saraceni|Bohumil Kubišta|John White Alexander|
  Cuno Amiet|Miquel Barceló|Jan Frans van Bloemen|Georg von Rosen|Franz Bauer|Marcel Broodthaers|
  Giovanni Battista Crespi|Joseph Aved|André Beauneveu|Magnus Enckell|Peter Johann Nepomuk Geiger|Alfred Manessier|
  Miklós Barabás|John Gerrard Keulemans|Giuseppe Pellizza da Volpedo|Willem Maris|Domenico di Bartolo|Herman Brood|
  Davide Ghirlandaio|Johannes Bosboom|Nathan Altman|Nicolas Mignard|Isidore Pils|Sisto Badalocchio|Othon Friesz|
  Dirck Hals|Alvin Langdon Coburn|Hablot Knight Browne|Francisco Bayeu|Jean Carzou|Nicolas Froment|On Kawara|
  Frederick Arthur Bridgman|Simeon Solomon|Pieter Pourbus|Martin Benka|Óscar Domínguez|Henri-Jean Guillaume Martin|
  Marc Quinn|Mariano Fortuny|Lawrence Weiner|Leslie Marr|Markus Lüpertz|Giulia Lama|Francesco Pesellino|
  Yinka Shonibare|Günter Brus|Wilhelm Bendz|Albert Eckhout|Roger de La Fresnaye|Girolamo Romanino|Simon Hantaï|
  Ferdynand Ruszczyc|Nikolai Tomsky|Hubert von Herkomer|Cornelis Norbertus Gijsbrechts|Paul-Albert Besnard|
  Ad Reinhardt|Theodore Robinson|Serge Poliakoff|David Vinckboons|Franz Theodor Kugler|Eugen Dücker|
  Giovanni Giacometti|Gustaaf Wappers|Frans Pourbus the Younger|Antoine Pesne|Joseph Stella|Jacoba van Heemskerck|
  Gerhard Munthe|Charles Allston Collins|Yannis Tsarouchis|Władysław Ślewiński|John Henry Twachtman|
  Tony Robert-Fleury|Thomas Dewing|Federico Zandomeneghi|Marie-Suzanne Giroust|Jaroslav Čermák|Gaspar de Crayer|
  Otto Sinding|Julius Hübner|Adriaen van de Venne|Jan Sanders van Hemessen|Cornelius van Poelenburgh|Hasui Kawase|
  Lucebert|Christian August Lorentzen|Louis-Jean-François Lagrenée|Larry Rivers|Martin van Meytens|Vik Muniz|
  Simon Marmion|Charles Yriarte|Claes Janszoon Visscher II|Viggo Johansen|Edward Robert Hughes|Stanisław Szukalski|
  Juan Sánchez Cotán|Gustavs Klucis|Edmund Dulac|Kate Perugini|Vassily Maximov|Johann Liss|Willy Vandersteen|
  Maríe Izquierdo|Antonin Mercié|Stradanus|Kazimierz Alchimowicz|Annette Messager|Amandus Adamson|Frans Post|
  Helene Kröller-Müller|Paolo Veneziano|Lucien Pissarro|Levina Teerlinc|Broncia Koller-Pinell|Giampietrino|
  Ulrika Pasch|Christian Schad|Peter Winnen|Katsukawa Shunshō|Nikolai Triik|Hans von Kulmbach|Dóra Maurer|
  Lorenzo Mattotti|Fanny Brate|Isabelle Collin Dufresne|El Kazovsky|Eugène Disdéri|Al Hirschfeld|Plautilla Bricci|
  François Bonvin|Rodolfo Amoedo|Bernard Accama|Corneille de Lyon|Thomas Pollock Anshutz|Cosmas Damian Asam|
  Josef Abel|Charles Joshua Chaplin|Valerio Adami|Bas Jan Ader|Peter von Hess|Carl Moll|Robert Jacobsen|
  Julio Romero de Torres|Jacques Ochs|Georg Schrimpf|Bonaventura Berlinghieri|Jean Paul Riopelle|Arthur Fry|
  Giacomo Ceruti|Dirck Barendsz.|Pauline Auzou|Édouard Riou|Evert van Aelst|Bartolomeo Veneto|Antoine Denis Chaudet|
  Louis Gallait|Moshe Castel|Wanda Gág|David Smith|Enrico Baj|Giuseppe Amisani|Karl Madsen|Jacob Gerritsz. Cuyp|
  Maria Graham|Eileen Agar|Michał Elwiro Andriolli|Albín Brunovský|Antoine Vollon|Ascanio Condivi|Constantine Andreou|
  Luc Tuymans|José Malhoa|Asmus Jacob Carstens|Ilia Zdanevich|Charles-Antoine Coypel|Arnulf Rainer|Edwin Lord Weeks|
  Olaf Gulbransson|Taddeo di Bartolo|George Back|Marie Ellenrieder|Gabriel François Doyen|
  Hermenegildo Anglada Camarasa|Francesc Ribalta|Leandro Bassano|Ivan Argunov|Anna Lea Merritt|Ásgrímur Jónsson|
  Walter Leistikow|Fanny Churberg|Benjamin Haydon|Adriaen Coorte|Cornelis Pietersz Bega|Henri Gaudier-Brzeska|
  Henry Cranke Andrews|Siri Derkert|Bartholomeus Breenbergh|Charles Hamilton Smith|Daniel Maclise|Georges Rochegrosse|
  Carl Joseph Begas|Agostino Tassi|George Peter Alexander Healy|Jacob Adriaensz Backer|Jijé|Yervand Kochar|
  William Bell Scott|Guariento di Arpo|Jacob Cornelisz van Oostsanen|Harry Clarke|Thomas Sully|Lynda Benglis|
  Hieronymus Cock|John André|Johan Hendrik Weissenbruch|Nils von Dardel|Gustaf Cederström|Leo Nardus|
  David Octavius Hill|Antoine Caron|Antonio de Pereda|Käthe Kruse|Allen Jones|Benjamin Creme|Grigory Gagarin|
  Joseph von Führich|Eugène Flandin|Herwarth Walden|Roland Penrose|Zoran Mušič|Mirosław Bałka|Rebecca Solomon|
  Thomas Hill|Paulus Bor|Giovanni Antonio Pellegrini|Adriaen van Utrecht|Amélie Beaury-Saurel|Massimo Stanzione|
  Paul McCarthy|Laurits Andersen Ring|Peter Perez Burdett|Jean Henri Jaume Saint-Hilaire|Rik Wouters|
  Peter Clodt von Jürgensburg|Santi di Tito|Paul César Helleu|Kanō Motonobu|Luc-Olivier Merson|Erasmus Quellinus II|
  Bartolomeo Carducci|Gonzales Coques|Giovanni d'Alemagna|August Malmström|Bernard Picart|Herri met de Bles|Peter Max|
  Daniele Crespi|Joris Hoefnagel|Sina Mesdag-van Houten|David McKee|Szymon Czechowicz|Ugolino di Nerio|
  Miroslav Kraljević|Ottilia Adelborg|Francesco Granacci|Javier Mariscal|Matthias Stom|Carlos Schwabe|Charles Conder|
  Sir Richard Hoare, 2nd Baronet|Franciszek Smuglewicz|Annie Swynnerton|Jean-Baptiste Pater|Carl Fredrik Hill|
  Jiří Kolář|Gaddo Gaddi|Leon Botha|Louise Jopling|Wangechi Mutu|Julie Manet|Ludwig Emil Grimm|Charles Lock Eastlake|
  Ellen Day Hale|Jessie Willcox Smith|Emil Filla|Daniel Gran|Gaudenzio Ferrari|Frans Francken the Younger|
  Džemma Skulme|Georgina de Albuquerque|Mikuláš Galanda|Charles Jacque|Georg Muche|Konrad Kujau|Maso di Banco|
  Nicolae Tonitza|Karel Škréta|John William Casilear|Jan Weenix|Hans Rottenhammer|Hiroshi Yoshida|Kristian Zahrtmann|
  David Cox|Charles de La Fosse|Mikhail Matyushin|J. Alden Weir|George Minne|Monir Shahroudy Farmanfarmaian|
  Ker-Xavier Roussel|Dušan Džamonja|Emilio Vedova|Gaspar van Wittel|Daniel Seghers|Guillaume Guillon-Lethière|
  Friedrich Weinbrenner|Christian Wilhelm Allers|Jack Vettriano|Giovanni Ambrogio de Predis|Christiane Kubrick|
  Jan Provoost|Maja Berezowska|Vladimír Vašíček|Chiara Varotari|Teresa Feoderovna Ries|Adrian Vandenberg|Jeanna Bauck|
  Ornela Vorpsi|Franz Antoine|José de Almada Negreiros|Louis Boulanger|Hans Asper|Carl Frederik von Breda|
  Nikolai Astrup|Ivar Arosenius|Cornelis Ketel|Charles Angrand|Jacques d'Arthois|Antoniazzo Romano|Reinhold Begas|
  Domenico di Michelino|Karl von Blaas|François de Troy|Frits Van den Berghe|Yigal Tumarkin|Nélie Jacquemart|
  Ottavio Leoni|Andrea di Bonaiuto|Renée Sintenis|Leo Lionni|Jean Effel|Ambrosius Benson|Giulio Aristide Sartorio|
  Reinier Nooms|Philip James de Loutherbourg|Charles Cottet|Yoram Kaniuk|Mario Minniti|Pieter Boel|
  Hendrick van Balen the Elder|Jan Rustem|Eleanor Fortescue-Brickdale|Adriaen Hanneman|Paul Huet|Günther Förg|
  Gaspar Becerra|Auguste Clésinger|John Crome|Marie-Geneviève Bouliard|Aniello Falcone|Beverly Pepper|
  Maksymilian Gierymski|Valentine Hugo|Ludwig Meidner|Alfred Stevens|Job Adriaenszoon Berckheyde|
  Charlotte Berend-Corinth|Lazzaro Bastiani|François-Hubert Drouais|François Marius Granet|
  Constance Marie Charpentier|Maria Röhl|Jan Baptist Weenix|Gesina ter Borch|Lucas van Valckenborch|
  Clémentine Hélène Dufau|Joseph-Nicolas Robert-Fleury|Leon Chwistek|Vincenzo Camuccini|Nicolas Toussaint Charlet|
  Květa Pacovská|Juan Fernández Navarrete|Lajos Tihanyi|Alexander Litovchenko|Lars Hertervig|Maurice Prendergast|
  David Bomberg|Leo Gestel|Jan Styka|Christoph Ludwig Agricola|Boccaccio Boccaccino|Bernard Leach|Luca Carlevarijs|
  Michel Martin Drolling|Octav Băncilă|Jean Broc|Henri Lebasque|Bartolo di Fredi|Barent Fabritius|Karl Bodmer|
  Oscar Gustave Rejlander|Jan Gerritsz van Bronckhorst|Gustaf Lundberg|Julien Dupré|John Lavery|Simon Bening|
  Rosalie Filleul|Ditlev Blunck|Antonio Tempesta|Eugène Devéria|Cornelis Bloemaert|Elizabeth Nourse|Georg Flegel|
  Luis Egidio Meléndez|Hendrick Cornelisz Vroom|Jacob Ochtervelt|Ľudovít Fulla|Abraham van Diepenbeeck|Vincenzo Foppa|
  Mike Kelley|Colin Campbell Cooper|Bernardino Campi|Mikhail Clodt von Jürgensburg|Jan van Ravesteyn|
  Marie-Louise von Motesiczky|Adelsteen Normann|Giusto de' Menabuoi|Juan Bautista Martínez del Mazo|
  Betzy Akersloot-Berg|Adam van Noort|Isidor Kaufmann|Otto Modersohn|Francisco Rizi|Karl Schorn|Laura Muntz Lyall|
  Hans Eworth|Christen Dalsgaard|Alfred Roller|Guy Bourdin|Juan Martínez Montañés|Bartholomaeus Bruyn the Elder|
  Anna Rajecka|Albert Engström|Étienne-Jean Delécluze|Otto Muehl|Jean Hey|Jacob de Gheyn II|Georges Lacombe|
  Robert Ryman|Vassili Vladimirovich Pukiryov|Michael Heizer|Frances MacDonald|Louis Hersent|Qiu Ying|Salaì|
  Matthijs Maris|Alexander Bogomazov|Vitale da Bologna|Henri Le Sidaner|Wilhelm Camphausen|Jerzy Nowosielski|
  Godfried Schalcken|Audrey Flack|Walter William Winans|Jörg Breu the Elder|Jan Mandijn|Bartolomeo della Gatta|
  Duane Hanson|Hanne Darboven|Louis Meijer|Johann Wilhelm Schirmer|Charlotte Wahlström|Titus van Rijn|
  Karl Ferdinand Sohn|Claude Mellan|Boris Mikhailov|Lucas van Uden|Albin Egger-Lienz|Giovanni Girolamo Savoldo|
  Andreas Schelfhout|Burhan Doğançay|Vladimir Tretchikoff|Francesco Furini|Mel Ramos|George Washington Lambert|
  Joseph Noel Paton|Juan de Juanes|Anne Barnard|Simone Peterzano|Jemima Blackburn|Pier Francesco Mola|Joseph DeCamp|
  Ferdinand Keller|Henri Regnault|Carl Gustaf Pilo|F. Holland Day|Ivan Trush|Émile Wegelin|Émile Schuffenecker|
  Albert Küchler|Fyodor Rokotov|George Roux|Janwillem van de Wetering|Emily Kngwarreye|Georg Jensen|Auguste Couder|
  Betye Saar|Joanna Mary Boyce|Cornelis Saftleven|Johannes Lingelbach|Bill Reid|František Drtikol|Pyotr Konchalovsky|
  Franz Pforr|Elmyr de Hory|John Hunter|Bertha Valerius|Lucien Lévy-Dhurmer|Nicolas Schöffer|Johan Lundbye|
  William Wharton|Cecilia Vicuña|William Hodges|Ibrahim Kodra|Virgil Solis|Antoni Piotrowski|Heinrich Hofmann|
  Sokari Douglas Camp|Henri-Paul Motte|Helena Almeida|Emma Lampert Cooper|Martinus Rørbye|Pere Borrell del Caso|
  Sengai|Lotte Laserstein|Vincenzo Petrocelli|Emily Jacir|Paul Raud|Saul Leiter|Herman van Veen|
  Johann Baptist von Lampi the Elder|Isidore Isou|Pierre Antoine Poiteau|Master Francke|Mario Sironi|Janko Alexy|
  Anna Alma-Tadema|Dirk van der Aa|Robert Demachy|William Morris Hunt|Milton Avery|Alexander Nasmyth|David Beck|
  David Payne|Else Berg|Wladimir Burliuk|Samuel Rayner|Erik Pevernagie|Gordon Matta-Clark|Antonio Veneziano|
  Rebeca Matte Bello|Edgar Ende|Edgar Chahine|Jan Sluijters|Andrea Sabbatini|Émile Bayard|Werner Tübke|
  Thomas Cooper Gotch|Augustin Hirschvogel|Pietro Torrigiano|Jaume Huguet|Albertus Pictor|William Hart|
  Cristiano Banti|Michaelina Wautier|Anthonie Palamedesz.|Jan Cornelisz Vermeyen|Daniël Mijtens|Leslie Ward|
  Cicely Mary Barker|Leonetto Cappiello|Chesley Bonestell|Patricia Piccinini|Édouard Debat-Ponsan|Heinrich von Angeli|
  Tadeusz Makowski|Michiel Sweerts|Nikolay Nikanorovich Dubovskoy|C. R. W. Nevinson|Aelbrecht Bouts|Ron Kitaj|
  Jean Colombe|Josef Danhauser|Barnaba da Modena|Jean-Baptiste Audebert|Arturo Michelena|Polidoro da Caravaggio|
  Bonifazio Veronese|Isabel Bishop|Moritz Daniel Oppenheim|Hans Multscher|Isa Genzken|Juan Manuel Blanes|
  Adriaen Isenbrandt|Alfred Edward Chalon|Willem Pieterszoon Buytewech|Edmund Charles Tarbell|Ludmilla Tchérina|
  Chris Burden|José Jiménez Aranda|Mordecai Ardon|Peter Michal Bohúň|Jean-Baptiste Descamps|John Steuart Curry|
  Claude Vignon|Daniel Spoerri|Dora Hitz|Ludwig Bohnstedt|Ulrike Ottinger|Alessandro Varotari|Edward Kienholz|
  Carl Locher|Norbert Goeneutte|Antoni Brodowski|Hortense Haudebourt-Lescot|Franz Eybl|Robert Reinick|
  Bracha L. Ettinger|Philipp Foltz|Henri Lehmann|Cesare da Sesto|Bernardino Poccetti|Fritz Erler|
  Jean-François Portaels|Ilya Mashkov|Aston Webb|Tilly Losch|Augustin Théodule Ribot|Emma Löwstädt-Chadwick|
  Édouard Joseph Dantan|Barbara Krafft|Alfred East|Jean Bourdichon|Jean-Baptiste Perronneau|
  Princess Louise of Orange-Nassau|Louis Carrogis Carmontelle|Pierre-Henri de Valenciennes|Alex Colville|Enzo Cucchi|
  William Thornton|Hannah Wilke|Pieter Codde|Louis Agassiz Fuertes|Constantin Daniel Rosenthal|Franz Hanfstaengl|
  Johann Michael Rottmayr|Marcus Gheeraerts the Elder|Salomon Koninck|Anna Maria Ehrenstrahl|Joos van Craesbeeck|
  Sabine Lepsius|Arthur Bowen Davies|Girolamo Genga|Lady Ottoline Morrell|David Klöcker Ehrenstrahl|
  Charles Robert Leslie|Jesús Rafael Soto|Lucas Samaras|Yury Annenkov|Peder Balke|Gottfried Honegger|Walter Russell|
  Georg Pauli|Worthington Whittredge|Vecchietta|Domenico Passignano|Lilly Martin Spencer|Antonio González Velázquez|
  Zahari Zograf|Jorge Manuel Theocupulus|Hermann Ottomar Herzog|Jakob Alt|Julie Wolfthorn|Jørgen Roed|
  Michelangelo Cerquozzi|Hendrik Voogd|Ernest Townsend|Jacques Arago|Abraham Storck|Pieter de Grebber|Adolf Hölzel|
  Erich Ohser|Louisa Anne Meredith|William Stanley Haseltine|Alexandre Lenoir|Cornelis Janssens van Ceulen|
  Frans Hogenberg|Ivan Puni|Lasar Segall|David Wojnarowicz|Aegidius Sadeler|Carl Rahl|Charles Bargue|
  Guillaume Coustou the Elder|Henri Manguin|Elisabeth Frink|Francesco Bassano the Younger|Willy Stöwer|Alfred Rethel|
  Vojtěch Hynais|Michel de Klerk|Hans Dahl|Marta Colvin|Moritz Michael Daffinger|Antonio María Esquivel|Adolf Erbslöh|
  Marguerite Zorach|Balthasar Denner|Robert Falk|George Ault|Dorothy Tennant|Robert Lefèvre|Juan de Juni|
  Domenico Tintoretto|Grace Hartigan|Cornelis Schut|Johann Elias Ridinger|Georges Vantongerloo|Heinrich Knirr|
  Roger Raveel|Robert Longo|Hans Bol|Pieter Neefs the Elder|Daniel Hopfer|Hans Leonhard Schäufelein|Abel de Pujol|
  Gaetano Previati|Jan Boeckhorst|Frederick John Kiesler|John Linnell|Wim Delvoye|Frans Pourbus the Elder|
  Nikos Engonopoulos|Sascha Schneider|Antônio Parreiras|Ernest Hébert|Theodoor Rombouts|Theodor Pallady|
  Cornelis Vroom|Girolamo da Carpi|Károly Ferenczy|Cesare Maccari|Robert Peake the elder|Sergio Tofano|
  David Teniers the Elder|Affandi|Max Kurzweil|Jacob Duck|Marco Ricci|Tomma Abts|Koloman Sokol|Marcin Zaleski|
  Tracey Rose|Otto Piene|Anastas Jovanović|Christian Dotremont|Jan Wijnants|Emma Sandys|Judith Mason|Betty Parsons|
  Hans Pleydenwurff|Edward Henry Potthast|Johanna Helena Herolt|Morten Müller|Miriam Cahn|Nikolai Samokysh|
  Douglas Gordon|Albert Henry Munsell|Ester Šimerová-Martinčeková|Vladimir Dimitrov|A. Y. Jackson|Alida Withoos|
  Amalie Mánesová|Viking Eggeling|Eligiusz Niewiadomski|Franciszek Żmurko|Otobong Nkanga|Hans Heyerdahl|
  Nicolaas Pieneman|Giovanni di Paolo|Mariano Benlliure|Ardengo Soffici|Frederik Vermehren|Fausto Zonaro|
  Giulio Cesare Procaccini|Hendrik Martenszoon Sorgh|John Vanderlyn|Kyriak Kostandi|Thomas Hope|Emma Stebbins|
  Everett Shinn|Anna Waser|George Luks|Ludvig Karsten|Vladimir Favorsky|Tony Conrad|Charles Alston|Arnold Bode|
  Mark Ryden|Howardena Pindell|Félix González-Torres|Josefine Swoboda|Anna Stainer-Knittel|Vincenzo Gemito|
  Aloïse Corbaz|Ismael Nery|Barbara Chase-Riboud|Karl Wilhelm Diefenbach|Telemaco Signorini|Dayanita Singh|
  Nicholas of Verdun|Jakub Schikaneder|Alva Noto|Adolph de Meyer|Vera Molnár|David von Krafft|Johann Sebastian Bach|
  Carl Frederik Aagaard|Louis de Boullogne|Jean Alaux|Yokoyama Taikan|Simone Cantarini|Friedrich August von Kaulbach|
  Evert Collier|Rudolf Bauer|William Dyce|Jacqueline Marval|Egbert van der Poel|Evaristo Baschenis|John Gibson|
  Giuseppe Bonito|Rudolf Koller|Edward Dodwell|Francisco de Holanda|George Frampton|Lita Cabellut|James Stuart|
  Nicolas Régnier|Giuseppe Bertini|Juan Bautista Maíno|Lucas Achtschellinck|Bartolomeo Altomonte|Samuel Rabin|
  Juan de Pareja|Ivan Albright|Jo Baer|Alan Aldridge|Domenico Campagnola|Adolf Hirémy-Hirschl|François Perrier|
  Joannis Avramidis|Georgette Agutte|Ferdinando Galli-Bibiena|Arkady Plastov|Louise De Hem|Vincenzo Campi|
  Lucy Madox Brown|Jēkabs Kazaks|Henry Wallis|François Flameng|Alexandre-François Desportes|Guy Rose|
  Nicaise de Keyser|Frederick Carl Frieseke|James Barry|Dirck van Delen|Jehan Bellegambe|Carlos Cruz-Diez|
  Jean-Charles Cazin|Hans Muelich|Jacob Matham|Mateo Cerezo|Léon Frédéric|Franz Krüger|Felix de Weldon|
  Felice Casorati|Matteo Rosselli|Jessie M. King|Lynn Chadwick|Joseph Highmore|Jaume Plensa|Victor Gilbert|
  Giuliano Bugiardini|Sándor Bortnyik|Giuseppe Penone|Altobello Melone|Jan van de Velde|Gigo Gabashvili|
  Jean René Bazaine|August Friedrich Albert Schenck|Arturo Martini|Antonietta Brandeis|Osias Beert|Jean-Victor Bertin|
  Gerard Horenbout|Bartholomeus van Bassen|Alexandre Bida|Arthur Segal|Ho-Kan|Étienne Dupérac|Alexander von Wagner|
  Barend Cornelis Koekkoek|Juan Soriano|Thomas Theodor Heine|Nils Blommér|Otto Bache|William Sidney Mount|
  Timoteo Viti|Jean Bérain the Elder|Raphaelle Peale|Charles Alphonse du Fresnoy|Arik Brauer|Jacopo Zucchi|
  Franciabigio|Hedda Sterne|Norah Neilson Gray|Julio Le Parc|Jules-Élie Delaunay|Auguste Toulmouche|
  Franklin Carmichael|Henry Holiday|Jan Joest|Jean Delville|Louis Dupré|Anne Pratt|Anna Rosina de Gasc|
  Conrad von Soest|Francesco Trevisani|Giacomo Di Chirico|Stanisław Chlebowski|Albert Lynch|Ippolito Caffi|
  Richard Cosway|Johann Ender|Jean-Baptiste Lemoyne|Jacquemart de Hesdin|Henricus Hondius II|Richard Westmacott|
  Jean-Pierre Norblin de La Gourdaine|Noël Coypel|B. Prabha|August Cappelen|Ivan Kliun|Marinus van Reymerswaele|
  Eglon van der Neer|Petar Lubarda|Piotr Michałowski|Bernat Martorell|James McDougal Hart|Jan Cremer|Harold Gilman|
  Dmitri Zhilinsky|Jacques Daret|Quirijn van Brekelenkam|Philip Hermogenes Calderon|Jean Denis Attiret|
  François Barraud|Robert Wilhelm Ekman|Gavin Hamilton|František Bílek|Francesco Bacchiacca|Daniel Schultz|
  Nicolaes Eliaszoon Pickenoy|Marco d'Oggiono|Valentine de Saint-Point|Andreas Feininger|Frans Ykens|
  Vittorio Matteo Corcos|Sofie Ribbing|Carl Röchling|Floris van Dyck|Florence Henri|Prilidiano Pueyrredón|
  Sarah Miriam Peale|Lucas Moser|William Harnett|Herman van Swanevelt|Leopold Kupelwieser|José Guadalupe Posada|
  Bartolomeo Pinelli|John Frederick Lewis|Filipp Malyavin|Frances Hodgkins|Constantin Guys|
  Pierre Jean François Turpin|Constantino Brumidi|Oscar Björck|Auguste de Forbin|Hans Scherfig|Gianfrancesco Penni|
  Jan Thorn Prikker|Juan Pantoja de la Cruz|Peter Candid|Sergey Ivanov|Eric Powell|Paul Joseph Constantin Gabriël|
  Anna Boberg|Pedro de Campaña|Berlinghiero Berlinghieri|Lionel Royer|Wilhelm Hensel|Christian Wilhelm Ernst Dietrich|
  Goyō Hashiguchi|Joan Carlile|Paul Troger|Brion Gysin|Antonio de La Gandara|Adolphe-Félix Cals|Corrado Giaquinto|
  Gustave De Smet|Giovanni da Milano|Rowena Morrill|Jack Levine|Gustav Metzger|Charles de Steuben|
  Friedl Dicker-Brandeis|James Northcote|Johann Friedrich August Tischbein|Colijn de Coter|Paul Peel|Georges Lemmen|
  Madeleine Lemaire|Ilia Beshkov|Leopold Carl Müller|Wilhelm Morgner|Kobayashi Kiyochika|Li Keran|Heinrich Harder|
  Eugeniusz Zak|Walter Deverell|Diana Scultori|Madeleine Françoise Basseporte|Bert Haanstra|Nikolaus Knüpfer|
  Jacob van Loo|Amico Aspertini|Charles Allan Gilbert|Miloš Alexander Bazovský|Wenceslas Cobergher|Gherardo Starnina|
  Ivan Generalić|Adèle Kindt|Alexandre Charpentier|Valentine Cameron Prinsep|Hilda Rix Nicholas|Bernhard Keil|
  Lorenzo Veneziano|Henri Rivière|David Johnson|Maxime Maufra|Jacques Courtois|Joana Vasconcelos|Michel Kikoine|
  Thomas Fearnley|Niccolò di Liberatore|Júlio Pomar|Árpád Feszty|Johann Heinrich Tischbein|Nicolas Bernard Lépicié|
  Edgar Seligman|Alphaeus Philemon Cole|Gerard van Spaendonck|Jerzy Siemiginowski-Eleuter|Master Bertram|
  Guillaume Seignac|Ohara Koson|Thomas Crawford|George Morland|François Joseph Bosio|Fujishima Takeji|Osmar Schindler|
  Louise Seidler|Aaron Douglas|Pierre Subleyras|Willem Arondeus|Suze Robertson|James Carroll Beckwith|
  Alessandro Turchi|Wallerant Vaillant|Greta Knutson|Léon Augustin Lhermitte|Tuulikki Pietilä|
  Sergey Timofeyevich Konyonkov|Tobias Verhaecht|Ottilie Roederstein|Albert Guillaume|Frank Eugene|Elihu Vedder|
  Eduardo Rosales|Johann Moritz Rugendas|Fikret Mualla Saygı|Đorđe Andrejević-Kun|Peter Malkin|James Ward|
  Fritz Melbye|Giuseppe Molteni|Karl Schmid|Wilhelm Freddie|Clementine Hunter|Georges Ribemont-Dessaignes|Lesser Ury|
  Birgit Jürgenssen|Marina Karella|Edwin Scharff|Marisa Merz|Amedeo Preziosi|Agnes Slott-Møller|Miss Van|Hans Leip|
  Anatol Petrytsky|Pavel Korin|Ellis Rowan|Ouka Leele|Paula Scher|Bartlomiej Strobel|Maruja Mallo|Ludvík Kuba|
  Vann Nath|James Gill|Jens Adolf Jerichau|Benno Adam|Henri-Georges Adam|Justus van Egmont|Ralph Albert Blakelock|
  John Byam Liston Shaw|Henryk Tomaszewski|Louis Buvelot|Max Ackermann|Jacques d'Agar|Eduardo Arroyo|
  Guido Ubaldo Abbatini|Neri di Bicci|Jonathan Richardson|Francesco Bianchi|David Bailly|Richard Ansdell|
  Marcel Gromaire|Diana Beauclerk|Isoda Koryūsai|Theophanes the Cretan|Stanisław Samostrzelnik|Georges Clairin|
  Gunnar Berg|George Gower|Alighiero Boetti|Edouard Louis Dubufe|Pomponio Amalteo|Bonifacio Bembo|Francis Alexander|
  Andrea di Bartolo|Germaine Richier|Bernard Blommers|Michaël Borremans|Witold Wojtkiewicz|Antonio Campi|
  Albert Lebourg|Frank Duveneck|Theodor Hildebrandt|Friedrich Kaulbach|Carel Visser|William Baziotes|
  Harmen Steenwijck|Wilhelm Wagenfeld|Fernando Gallego|Maurice Galbraith Cullen|Nils Kreuger|Vladimir Veličković|
  Willem van Mieris|Henri Bellechose|Hans am Ende|Charles Paul Landon|Antoine-François Callet|Dina Babbitt|
  Hippolyte Boulenger|Albert von Keller|Carl Gustaf Hellqvist|Lluís Borrassà|Juste-Aurèle Meissonnier|Tony Smith|
  S. I. Vasyl'kovs'ky|Melchior Lorck|Ernst Wilhelm Nay|Vilma Lwoff-Parlaghy|Paul Baum|Charles Jervas|Isaac Grünewald|
  Liberale da Verona|Georges de Feure|Nancy Spero|Claude Aubriet|Jan Abrahamsz Beerstraaten|John Wesley Jarvis|
  Jacopo Ligozzi|Louis Welden Hawkins|Lodewijk de Vadder|Jehan Cousin the Younger|Julius Mařák|Domenico Puligo|
  Johann Carl Loth|José Aparicio|William Allan|Martial Raysse|Cornelis Kruseman|Jean Cousin|Jacques Majorelle|
  Giovanni Battista Cipriani|Gioacchino Assereto|José Benlliure y Gil|Viviano Codazzi|Jacob van Swanenburgh|
  Maurice Sand|Władysław Czachórski|Edward Wadsworth|Jean-Baptiste Jacques Augustin|Xawery Dunikowski|
  Solomon Joseph Solomon|Leander Engström|Jean Lurçat|Léopold Robert|Marco Boschini|Louis Valtat|
  Jean-Robert Ipoustéguy|Johann Peter Krafft|Sebastiano Conca|Marg Moll|Harold Gresley|Pieter van Bloemen|
  Jan Willem Pieneman|Luděk Marold|Budd Hopkins|Battistello Caracciolo|Georgios Jakobides|Corita Kent|
  John Callcott Horsley|Emil Doepler|Richard Caton Woodville Jr.|Nicolaes van Verendael|Cornelis Dusart|
  Eduard von Gebhardt|Leon Dabo|Anders Askevold|Kazimierz Sichulski|Carl Rottmann|Hélène de Beauvoir|Pol Bury|
  Rutilio di Lorenzo Manetti|Henry Moret|Bernardo Cavallino|Jean-Michel Atlan|Johannes Flintoe|
  Neroccio di Bartolomeo de' Landi|Ramon Pichot|Joseph Kutter|Paul Cadmus|James Peale|Matej Sternen|Anton Faistauer|
  Adriana Varejão|Adam Willaerts|Caroline Bardua|Stefano Ussi|Alice Bailly|Lida Abdul|Ambrogio Bergognone|
  Frederic George Stephens|Charles-Nicolas Cochin|Pietro Rotari|Willem Cornelisz Duyster|Cythna Letty|Jacob de Wit|
  David Young Cameron|Jan Wellens de Cock|Fanny Geefs|Toko Shinoda|Elizabeth Shoumatoff|Luis de Madrazo|
  Battista Franco Veneziano|Jan Miel|Giulio Campi|Roger Bissière|Théodore Gudin|Aleksandr Shevchenko|
  Hendrick Bloemaert|Antonio Mancini|Eugène Lami|Carl Grossberg|Christian Jank|Sylvia Sleigh|Zygmunt Vogel|
  Miguel Ortiz Berrocal|Maggi Hambling|Alexander von Kotzebue|Jan Veth|Charles Camoin|Wouter Crabeth II|
  Alberto Magnelli|Domenico Quaglio the Younger|Henryk Rodakowski|Edward Moran|Abraham Begeyn|Herbert Gustave Schmalz|
  Joseph-Benoît Suvée|Krsto Hegedušić|Pauline Boty|Anton Melbye|Lambert Sustris|Josse Lieferinxe|Gregorio Lazzarini|
  Franz Skarbina|Pavel Brullov|Hendrik Gerritsz Pot|Fyodor Petrovich Tolstoy|Alicia Penalba|Maria Vos|
  Adam Friedrich Oeser|P. C. Skovgaard|Alice Halicka|Jakob Emanuel Handmann|Jutta Hipp|Johan Fabricius|
  Amalia von Helvig|Frederik de Moucheron|Hubert-François Gravelot|Carlos de Haes|Horace Pippin|Emilie Mundt|
  Rastko Petrović|William Trost Richards|Margaret Sarah Carpenter|Alma del Banco|Luigi Bartolini|Juan van der Hamen|
  Günther Uecker|Alfred Philippe Roll|Jehan Georges Vibert|Benjamin Vautier|Enrico Accatino|David Jones|
  Léon Spilliaert|Kōshirō Onchi|Hermen Rode|Miriam Schapiro|Tadanori Yokoo|Granville Redmond|Marten Toonder|
  Mimmo Paladino|William Henry Jackson|Otto Eckmann|Carl Timoleon von Neff|Marcellin Desboutin|
  Charles Courtney Curran|Michael Dahl|Léon Comerre|Aleksander Lesser|Bartholomäus Zeitblom|Johannes Siberechts|
  Maria Bilders-van Bosse|José Manuel Rodrigues|Theresa Concordia Mengs|Josef Navrátil|John Varley|Jan Preisler|
  William Simpson|Francesco Bonsignori|Avigdor Arikha|Kiyoshi Yamashita|Serge Sudeikin|Johann Caspar Füssli|Erté|
  Alfred Maurer|Gheorghe Tattarescu|Karl Nordström|Gustave Van de Woestijne|Jan Lenica|Théodore Frère|
  Gustav Friedrich Hetsch|Franz Wilhelm Seiwert|Pier Leone Ghezzi|Alice Boughton|Hermann Kaulbach|Max Fleischer|
  Hilla von Rebay|Pieter Soutman|Sadik Kaceli|Giovanni Costa|Peter Sís|Carel Willink|Mayken Verhulst|Lalla Essaydi|
  Vilhelm Pedersen|Elias Gottlob Haussmann|Stanford White|Lin Fengmian|Mersad Berber|Rose-Adélaïde Ducreux|
  Josep Maria Sert|Frans Krajcberg|Rudolf Levy|Carl Steffeck|Alexander Kucharsky|Adolf Ulrik Wertmüller|
  Aleksey Antropov|François-Guillaume Ménageot|Luis Tristán|Francesco Vanni|Theodor Hagen|David Ryckaert III|
  Richard Doyle|Teofil Kwiatkowski|Charles Hermans|Carl Huns|Genaro Pérez Villaamil|Adolfo Hohenstein|Hans Purrmann|
  Anne Killigrew|Giuseppe Vasi|Jovan Bijelić|Bartolomeo Passarotti|Vincenzo Brenna|Giovanni Battista Zelotti|
  Gina Pane|Zoltán Kemény|Girolamo da Treviso the Younger|Mario Bardi|Shiba Kōkan|Filippo De Pisis|Ida Applebroog|
  Karl Philipp Fohr|Nanni Balestrini|Margit Anna|Christian Griepenkerl|Ludwig von Löfftz|Eduard von Steinle|
  Henri Bouchard|Arnold Lobel|Pieter Huys|Elizabeth MacNicol|Sean Scully|Bronisław Chromy|Sophie Fremiet|
  Nikolai Nevrev|Dorothea Maria Graff|John Webber|Charles Bird King|Romuald Hazoumè|Heinrich Nauen|Enguerrand Quarton|
  Luis Candido Lopez|Oscar Wergeland|Georg Bleibtreu|Adam Pynacker|Tomioka Tessai|Florine Stettheimer|
  Olga Della-Vos-Kardovskaya|Sofia Laskaridou|Oskar Moll|Charles William Mitchell|Mauricio de Sousa|Safet Zec|
  Scipione Pulzone|Knud Bergslien|Ray Johnson|Dan Perjovschi|Lech Majewski|Johannes Ruysch|Roger de Piles|
  Henrietta Rae|Karl Arnold|Christina Robertson|Violet Oakley|Henri Leopold Levy|Antonio Ligabue|Tosia Malamud|
  Youri Messen-Jaschin|René Iché|Fayga Ostrower|Xul Solar|Guillaume Bottazzi|Aimé Millet|Sava Šumanović|Dmitry Moor|
  Johannes Cornelisz Verspronck|Marian Zazeela|Wolfgang Beltracchi|Anne Marie Carl-Nielsen|Margit Sielska-Reich|
  Alison Knowles|Victor Westerholm|David Koloane|Harriet Löwenhjelm`,
 aliases: {
  'Da Vinci': 'Leonardo da Vinci',
  'Leonardo': 'Leonardo da Vinci',
  'Van Gogh': 'Vincent van Gogh',
  'Vincent': 'Vincent van Gogh',
  'Michelangelo Buonarroti': 'Michelangelo',
  'Buonarroti': 'Michelangelo',
  'Rembrandt van Rijn': 'Rembrandt',
  'Raffaello Sanzio': 'Raphael',
  'Raffaello': 'Raphael',
  'Raphael Sanzio': 'Raphael',
  'Jan Vermeer': 'Johannes Vermeer',
  'Auguste Renoir': 'Pierre-Auguste Renoir',
  'Ravi Varma': 'Raja Ravi Varma',
  'Raja Ravi Verma': 'Raja Ravi Varma',
  'MF Hussain': 'M. F. Husain',
  'Maqbool Fida Husain': 'M. F. Husain',
  'Hussain': 'M. F. Husain',
  'Michelangelo Merisi da Caravaggio': 'Caravaggio',
  'Tiziano': 'Titian',
  'Tiziano Vecellio': 'Titian',
  'Francisco de Goya': 'Francisco Goya',
  'Diego Velasquez': 'Diego Velázquez',
  'Velasquez': 'Diego Velázquez',
  'William Turner': 'J. M. W. Turner',
  'Joseph Mallord William Turner': 'J. M. W. Turner',
  'Vasily Kandinsky': 'Wassily Kandinsky',
  'Piet Mondriaan': 'Piet Mondrian',
  'Tagore': 'Abanindranath Tagore',
  'Albrecht Duerer': 'Albrecht Dürer',
  'Duerer': 'Albrecht Dürer',
  'Van Eyck': 'Jan van Eyck',
  'Domenikos Theotokopoulos': 'El Greco',
  'Lautrec': 'Henri de Toulouse-Lautrec',
  'Bruegel': 'Pieter Bruegel the Elder',
  'Brueghel': 'Pieter Bruegel the Elder',
  'Breughel': 'Pieter Bruegel the Elder',
  'Pieter Bruegel': 'Pieter Bruegel the Elder',
  'Pieter Brueghel': 'Pieter Bruegel the Elder',
  'Jan Brueghel': 'Jan Brueghel the Elder',
  'Holbein': 'Hans Holbein the Younger',
  'Hans Holbein': 'Hans Holbein the Younger',
  'Van Dyck': 'Anthony van Dyck',
  'Vandyke': 'Anthony van Dyck',
  'Anthony Vandyke': 'Anthony van Dyck',
  'Gentileschi': 'Artemisia Gentileschi',
  'Bellini': 'Giovanni Bellini',
  'Lippi': 'Filippo Lippi',
  'Fra Filippo Lippi': 'Filippo Lippi',
  'Lorenzetti': 'Ambrogio Lorenzetti',
  'Delaunay': 'Robert Delaunay',
  'Wyeth': 'Andrew Wyeth',
  'Blake': 'William Blake',
  'Gupta': 'Subodh Gupta',
  'Mukherjee': 'Benode Behari Mukherjee',
  'Lawrence': 'Jacob Lawrence',
  'Bernini': 'Gian Lorenzo Bernini',
  'de Kooning': 'Willem de Kooning',
  'de La Tour': 'Georges de La Tour',
  'La Tour': 'Georges de La Tour',
  'de Chirico': 'Giorgio de Chirico',
  'Puvis': 'Pierre Puvis de Chavannes',
  'Vigee Lebrun': 'Élisabeth Vigée Le Brun',
  'Vigee Le Brun': 'Élisabeth Vigée Le Brun',
  'Wright of Derby': 'Joseph Wright of Derby',
  'Cranach': 'Lucas Cranach the Elder',
  'Lucas Cranach': 'Lucas Cranach the Elder',
  'Van der Weyden': 'Rogier van der Weyden',
  'Van der Goes': 'Hugo van der Goes',
  'Ruysdael': 'Jacob van Ruisdael',
  'Jacob van Ruysdael': 'Jacob van Ruisdael',
  'del Sarto': 'Andrea del Sarto',
  'della Robbia': 'Luca della Robbia',
  'Antonello': 'Antonello da Messina',
  'Piero': 'Piero della Francesca',
  'Ghirlandajo': 'Domenico Ghirlandaio',
  'Hans Arp': 'Jean Arp',
  'Arp': 'Jean Arp',
  'Sesshu': 'Sesshū Tōyō',
  'Ando Hiroshige': 'Utagawa Hiroshige',
  'Kamal ud-Din Behzad': 'Behzad',
  'Bihzad': 'Behzad',
  'Ram Sutar': 'Ram V. Sutar',
  'Ramkinkar': 'Ram Kinkar Baij',
  'Ramkinkar Baij': 'Ram Kinkar Baij',
  'Sudarshan Patnaik': 'Sudarsan Pattnaik',
  'Sudarsan Patnaik': 'Sudarsan Pattnaik',
  'Zarina': 'Zarina Hashmi',
  'Georges Remi': 'Hergé',
  'Theodor Geisel': 'Dr. Seuss',
  'Theodor Seuss Geisel': 'Dr. Seuss',
  'Jean Giraud': 'Moebius',
  'Charles M. Schulz': 'Charles Schulz',
  'Pheidias': 'Phidias',
  'Lysippus': 'Lysippos',
  'Polyclitus': 'Polykleitos',
  'Polycleitus': 'Polykleitos',
  'Ismail Gulgee': 'Gulgee',
  'Syed Sadequain': 'Sadequain',
  'Anna Mary Robertson Moses': 'Grandma Moses',
  'Andrei Rublyov': 'Andrei Rublev',
  'Rublyov': 'Andrei Rublev',
  'Aivazovski': 'Ivan Aivazovsky',
  'Zdzislaw Beksinski': 'Zdzisław Beksiński',
  'Kroyer': 'Peder Severin Krøyer',
  'P. S. Kroyer': 'Peder Severin Krøyer',
  'Peder Severin Kroyer': 'Peder Severin Krøyer',
  'Hammershoi': 'Vilhelm Hammershøi',
  'Vilhelm Hammershoi': 'Vilhelm Hammershøi',
  'Laszlo Moholy-Nagy': 'László Moholy-Nagy',
  'Moholy Nagy': 'László Moholy-Nagy',
  'Hans Baldung Grien': 'Hans Baldung',
  'Quinten Massys': 'Quentin Matsys',
  'Quentin Massys': 'Quentin Matsys',
  'Brancusi': 'Constantin Brâncuși',
  'Kandinski': 'Wassily Kandinsky',
  'Sher-Gil': 'Amrita Sher-Gil',
  'Shergill': 'Amrita Sher-Gil',
  'Amrita Shergill': 'Amrita Sher-Gil',
  'Rossetti': 'Dante Gabriel Rossetti',
  'Doré': 'Gustave Doré',
  'Jacopo Tintoretto': 'Tintoretto',
  'Veronese': 'Paolo Veronese',
  'Sanzio': 'Raphael',
  'Merisi': 'Caravaggio'
 }
};
