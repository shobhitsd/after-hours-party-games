export default {
 id: 'footballer',
 title: 'Name a footballer (soccer player)',
 icon: '⚽',
 note: 'Legends or current stars. Men or women.',
 people: true,
 common: `Lionel Messi|Cristiano Ronaldo|Neymar|Kylian Mbappé|Pelé|Diego Maradona|David Beckham|Zinedine Zidane|Ronaldinho|
  Ronaldo Nazário|Erling Haaland|Mohamed Salah|Wayne Rooney|Thierry Henry|Kaká|Zlatan Ibrahimović|Robert Lewandowski|
  Luka Modrić|Kevin De Bruyne|Harry Kane|Sunil Chhetri|Johan Cruyff|Franz Beckenbauer|Steven Gerrard|Frank Lampard|
  Andrés Iniesta|Xavi|Sergio Ramos|Gareth Bale|Karim Benzema|Luis Suárez|Paul Pogba|Antoine Griezmann|Vinícius Júnior|
  Jude Bellingham|Lamine Yamal|Manuel Neuer|Gianluigi Buffon|Iker Casillas|Paolo Maldini|Roberto Baggio|
  Marcus Rashford|Bukayo Saka|Phil Foden|Son Heung-min|Virgil van Dijk|Sadio Mané|Didier Drogba|Eden Hazard|
  Alan Shearer|Ryan Giggs|Paul Scholes|Bruno Fernandes|Raheem Sterling|Romelu Lukaku|Megan Rapinoe|Alex Morgan`,
 uncommon: `Eusébio|Alfredo Di Stéfano|Ferenc Puskás|George Best|Bobby Charlton|Bobby Moore|Gerd Müller|Michel Platini|
  Marco van Basten|Ruud Gullit|Lothar Matthäus|Romário|Rivaldo|Roberto Carlos|Cafu|Dennis Bergkamp|Patrick Vieira|
  Robert Pires|Fabien Barthez|Lilian Thuram|Marcel Desailly|Didier Deschamps|Claude Makélélé|Franck Ribéry|
  Arjen Robben|Wesley Sneijder|Robin van Persie|Ruud van Nistelrooy|Clarence Seedorf|Edgar Davids|Patrick Kluivert|
  Michael Ballack|Miroslav Klose|Bastian Schweinsteiger|Philipp Lahm|Thomas Müller|Toni Kroos|Mesut Özil|Oliver Kahn|
  Jürgen Klinsmann|Andrea Pirlo|Francesco Totti|Alessandro Del Piero|Fabio Cannavaro|Alessandro Nesta|Gennaro Gattuso|
  Christian Vieri|Filippo Inzaghi|Andriy Shevchenko|Hristo Stoichkov|Luís Figo|Rui Costa|Deco|Pepe|Raúl|
  Fernando Torres|David Villa|Carles Puyol|Gerard Piqué|Sergio Busquets|Cesc Fàbregas|Xabi Alonso|David Silva|
  Juan Mata|Diego Forlán|Edinson Cavani|Sergio Agüero|Ángel Di María|Gabriel Batistuta|Juan Román Riquelme|
  Carlos Tevez|Javier Mascherano|Javier Zanetti|Hernán Crespo|Paulo Dybala|Lautaro Martínez|Julián Álvarez|
  Emiliano Martínez|Enzo Fernández|Alexis Sánchez|Arturo Vidal|James Rodríguez|Radamel Falcao|Carlos Valderrama|
  René Higuita|Hugo Sánchez|Javier Hernández|Rafael Márquez|Landon Donovan|Clint Dempsey|Christian Pulisic|Tim Howard|
  Samuel Eto'o|George Weah|Yaya Touré|Michael Essien|Jay-Jay Okocha|Nwankwo Kanu|Riyad Mahrez|Achraf Hakimi|
  Victor Osimhen|Pierre-Emerick Aubameyang|Mohamed Aboutrika|Peter Schmeichel|Michael Laudrup|Brian Laudrup|
  Henrik Larsson|Freddie Ljungberg|Ole Gunnar Solskjær|Martin Ødegaard|Kevin Keegan|Gary Lineker|Michael Owen|
  Paul Gascoigne|Ian Wright|John Terry|Rio Ferdinand|Ashley Cole|Sol Campbell|Jamie Carragher|Gary Neville|Roy Keane|
  Eric Cantona|Peter Crouch|Jamie Vardy|Jordan Henderson|Declan Rice|Trent Alexander-Arnold|Kyle Walker|Jack Grealish|
  Mason Mount|Cole Palmer|Harry Maguire|John Stones|Jordan Pickford|Petr Čech|David de Gea|Thibaut Courtois|
  Alisson Becker|Ederson|Jan Oblak|Edwin van der Sar|Lev Yashin|Gordon Banks|Peter Shilton|Dino Zoff|Iker Muniain|
  Pedri|Gavi|Rodri|Dani Carvajal|Dani Alves|Marcelo|Casemiro|Thiago Silva|Fabinho|Firmino|Gabriel Jesus|Richarlison|
  Rodrygo|Raphinha|Philippe Coutinho|Hulk|Oscar|Willian|David Luiz|Lucas Moura|N'Golo Kanté|Ousmane Dembélé|
  Olivier Giroud|Hugo Lloris|Raphaël Varane|Kingsley Coman|Aurélien Tchouaméni|Eduardo Camavinga|Dimitri Payet|
  Karim Adeyemi|Jamal Musiala|Florian Wirtz|Leroy Sané|Serge Gnabry|Marco Reus|Mats Hummels|İlkay Gündoğan|
  Kai Havertz|Joshua Kimmich|Leon Goretzka|Mario Götze|Jérôme Boateng|Antonio Rüdiger|Marc-André ter Stegen|
  Federico Chiesa|Gianluigi Donnarumma|Leonardo Bonucci|Giorgio Chiellini|Ciro Immobile|Mario Balotelli|
  Daniele De Rossi|Marco Verratti|Nicolò Barella|Christian Eriksen|Rasmus Højlund|Bernardo Silva|João Félix|
  Rúben Dias|Rafael Leão|João Cancelo|Diogo Jota|Nani|Ricardo Quaresma|Bebeto|Zico|Sócrates|Garrincha|Jairzinho|
  Rivellino|Mario Kempes|Daniel Passarella|Gonzalo Higuaín|Mauro Icardi|Alexis Mac Allister|Rodrigo De Paul|
  Federico Valverde|Darwin Núñez|Ronald Araújo|Diego Godín|Luis Díaz|Khvicha Kvaratskhelia|Dušan Vlahović|
  Nemanja Vidić|Branislav Ivanović|Aleksandar Mitrović|Ivan Rakitić|Davor Šuker|Mario Mandžukić|Ivan Perišić|
  Joško Gvardiol|Marcelo Brozović|Mateo Kovačić|Hakan Şükür|Arda Güler|Hakan Çalhanoğlu|Kim Min-jae|Park Ji-sung|
  Takumi Minamino|Kaoru Mitoma|Takefusa Kubo|Hidetoshi Nakata|Shinji Kagawa|Keisuke Honda|Mehdi Taremi|Ali Daei|
  Sardar Azmoun|Tim Cahill|Harry Kewell|Mark Viduka|Sam Kerr|Marta|Abby Wambach|Mia Hamm|Carli Lloyd|Alexia Putellas|
  Aitana Bonmatí|Ada Hegerberg|Lucy Bronze|Leah Williamson|Beth Mead|Alessia Russo|Chloe Kelly|Mary Earps|
  Christine Sinclair|Birgit Prinz|Hope Solo|Trinity Rodman|Sophia Smith|Bhaichung Bhutia|I. M. Vijayan|
  Gurpreet Singh Sandhu|Sandesh Jhingan|Udanta Singh|Anirudh Thapa|Lallianzuala Chhangte|Sahal Abdul Samad|
  Subrata Pal|Climax Lawrence|Syed Abdul Rahim|Chuni Goswami|P. K. Banerjee|Shabbir Ali|Bala Devi|Aditi Chauhan|
  Manisha Kalyan|James Maddison|Kelechi Iheanacho|Alexandre Lacazette|Jack Wilshere|Anthony Martial|Diogo Dalot|
  Diego Costa|César Azpilicueta|Marcos Alonso|Henrikh Mkhitaryan|Ansu Fati|Keylor Navas|Thiago Alcântara|
  Víctor Valdés|Andrea Barzagli|Claudio Marchisio|Antonio Conte|Carlo Ancelotti|Diego Simeone|Jürgen Klopp|
  Diego Milito|Maicon|Radja Nainggolan|Stefan Effenberg|Julian Draxler|André Schürrle|Kevin Kurányi|Demba Ba|
  Victor Moses|Jordan Ayew|Franck Kessié|Nicolas Pépé|Sébastien Haller|Shunsuke Nakamura|Ali Karimi|Sami Al-Jaber|
  Amad Diallo|Christen Press|Phil Neville|Alan Hansen|Ossie Ardiles|David Ginola|Dominic Solanke|Mikel Merino|
  Noni Madueke|Marc Cucurella|Iago Aspas|Iñaki Williams|Moise Kean|Federico Bernardeschi|Lorenzo Pellegrini|
  Stephan El Shaarawy|Noussair Mazraoui|Ismaël Bennacer|Essam El Hadary|Albert Camus|Niels Bohr|Sean Connery|
  Viktor Orbán|Alex Ferguson|José Mourinho|Elie Wiesel|Jason Statham|Julio Iglesias|Ahmad ibn Billah|Joachim Löw|
  Louis van Gaal|Boyko Borissov|Edvard Beneš|Álvaro Arbeloa|Charles Scott Sherrington|Raúl Albiol|Veronica Guerin|
  Alan Dzagoev|Takashi Inui|Bill Shankly|Oleh Blokhin|Guus Hiddink|Alberto Gilardino|Aleksandr Kerzhakov|Yuya Osako|
  Claudio Ranieri|Sergio Romero|Fábio Coentrão|Leighton Baines|Denis Cheryshev|Luiz Felipe Scolari|Nicklas Bendtner|
  Leonardo Araújo|Terry Crews|Marcello Lippi|O. J. Simpson|Jo Nesbø|Bobby Robson|Eiji Kawashima|Atsuto Uchida|
  Thiago Motta|Rafa Benítez|Rivelino|Gōtoku Sakai|Adil Rami|Fabio Capello|Yuji Nakazawa|Marcus Tulio Tanaka|
  Ibrahim Afellay|Takashi Usami|Vedran Ćorluka|Roman Pavlyuchenko|Yasuyuki Konno|Raul Meireles|Tito Vilanova|
  Takayuki Morimoto|Yoshito Okubo|William Gallas|David Moyes|Martín Demichelis|Ivica Vastić|Unai Emery|Keiji Tamada|
  Seigō Narazaki|Ryan Babel|Yuri Zhirkov|Masaaki Higashiguchi|Sven-Göran Eriksson|Fernando Gago|Masato Morishige|
  Douglas Costa|Artem Dzyuba|Steve Mandanda|Lucas Digne|Daisuke Matsui|Takeshi Okada|Yuki Abe|Javier Saviola|
  Yochanan Vollach|Yūichi Komano|Massimiliano Allegri|Alessandro Santos|Masashi Nakayama|Shūichi Gonda|
  Łukasz Fabiański|Giovanni Trapattoni|Ezequiel Garay|Marko Marin|Holger Badstuber|Mark Milligan|Fabio Quagliarella|
  Oleh Protasov|Maarten Stekelenburg|Arkadiusz Milik|Lionel Scaloni|Santiago Bernabéu Yeste|Ramón Díaz|Koji Nakata|
  Naoki Matsuda|Tadanari Lee|Masami Ihara|Ryoichi Maeda|Shusaku Nishikawa|Kensuke Nagai|Philippe Mexès|Joan Capdevila|
  Giorgos Karagounis|Ignazio Abate|Julen Lopetegui|Ross Barkley|Kengo Nakamura|Stephan Lichtsteiner|Phil Jagielka|
  Yoichiro Kakitani|Hajime Hosogai|Osvaldo Ardiles|Roberto Martínez|Daniele Massaro|Domagoj Vida|Bryan Ruiz|
  Ivica Osim|Masashi Oguro|Kisho Yano|Atsushi Yanagisawa|Mattia De Sciglio|Masahiko Inoha|Hiroaki Morishima|
  Yutaka Akita|Toshihiro Aoyama|Giovani dos Santos`,
 rare: `Stanley Matthews|Tom Finney|Jimmy Greaves|Geoff Hurst|Nobby Stiles|Denis Law|Kenny Dalglish|Ian Rush|Graeme Souness|
  John Barnes|Bryan Robson|Glenn Hoddle|Chris Waddle|Stuart Pearce|Tony Adams|David Seaman|Teddy Sheringham|Andy Cole|
  Dwight Yorke|Robbie Fowler|Steve McManaman|Matt Le Tissier|Paul Ince|David Platt|Les Ferdinand|Gianfranco Zola|
  Jimmy Floyd Hasselbaink|Emile Heskey|Joe Cole|Owen Hargreaves|Michael Carrick|Darren Fletcher|Wes Brown|
  Nemanja Matić|Ledley King|Gareth Barry|Theo Walcott|Danny Welbeck|Daniel Sturridge|Andy Carroll|Joleon Lescott|
  Gary Cahill|Phil Jones|Chris Smalling|Luke Shaw|Dele Alli|Eric Dier|Kieran Trippier|Jesse Lingard|Jadon Sancho|
  Kalvin Phillips|Ben White|Reece James|Ollie Watkins|Ivan Toney|Conor Gallagher|Kobbie Mainoo|Eberechi Eze|
  Morgan Gibbs-White|Anthony Gordon|Marc Guéhi|Dominic Calvert-Lewin|Aaron Ramsdale|Nick Pope|Tammy Abraham|
  Callum Hudson-Odoi|Mason Greenwood|Adam Lallana|James Milner|Wilfried Zaha|Gabriel Martinelli|Gabriel Magalhães|
  William Saliba|Thomas Partey|Granit Xhaka|Ben Chilwell|Mykhailo Mudryk|Moisés Caicedo|Nicolas Jackson|
  Alexander Isak|Bruno Guimarães|Kieran Tierney|Andrew Robertson|Scott McTominay|John McGinn|Kenny Miller|
  Gareth Southgate|Paul Merson|Mark Hughes|Neville Southall|Aaron Ramsey|Craig Bellamy|Damien Duff|Robbie Keane|
  Shay Given|Seamus Coleman|Pat Jennings|Jürgen Kohler|Andreas Brehme|Rudi Völler|Karl-Heinz Rummenigge|Uwe Seeler|
  Sepp Maier|Paul Breitner|Berti Vogts|Matthias Sammer|Oliver Bierhoff|Jens Lehmann|Per Mertesacker|Lukas Podolski|
  Sami Khedira|Mario Gómez|Bernd Leno|Kevin Trapp|Timo Werner|Niclas Füllkrug|Julian Brandt|Toni Schumacher|
  Gianni Rivera|Giacinto Facchetti|Franco Baresi|Giuseppe Bergomi|Gaetano Scirea|Paolo Rossi|Roberto Mancini|
  Gianluca Vialli|Giuseppe Signori|Demetrio Albertini|Angelo Peruzzi|Walter Zenga|Marco Materazzi|Luca Toni|
  Gianluca Zambrotta|Mauro Camoranesi|Simone Inzaghi|Antonio Cassano|Alessandro Florenzi|Lorenzo Insigne|Jorginho|
  Federico Dimarco|Alessandro Bastoni|Sandro Tonali|Gianluca Scamacca|Riccardo Calafiori|Just Fontaine|Raymond Kopa|
  Jean-Pierre Papin|Laurent Blanc|Bixente Lizarazu|Youri Djorkaeff|Emmanuel Petit|David Trezeguet|Nicolas Anelka|
  Sylvain Wiltord|Samir Nasri|Florent Malouda|Patrice Evra|Éric Abidal|Mathieu Flamini|Hatem Ben Arfa|Yoann Gourcuff|
  Blaise Matuidi|Moussa Sissoko|Benjamin Pavard|Lucas Hernández|Theo Hernández|Jules Koundé|Dayot Upamecano|
  Mike Maignan|Randal Kolo Muani|Marcus Thuram|Bradley Barcola|Michael Olise|Adrien Rabiot|Johan Neeskens|Ruud Krol|
  Johnny Rep|Frank Rijkaard|Ronald Koeman|Frank de Boer|Marc Overmars|Jaap Stam|Phillip Cocu|Giovanni van Bronckhorst|
  Rafael van der Vaart|Dirk Kuyt|Nigel de Jong|Mark van Bommel|Memphis Depay|Frenkie de Jong|Matthijs de Ligt|
  Georginio Wijnaldum|Denzel Dumfries|Cody Gakpo|Xavi Simons|Jan Vertonghen|Toby Alderweireld|Vincent Kompany|
  Axel Witsel|Dries Mertens|Marouane Fellaini|Yannick Carrasco|Leandro Trossard|Jérémy Doku|Youri Tielemans|
  Enzo Scifo|Jean-Marie Pfaff|Emilio Butragueño|Fernando Hierro|Míchel Salgado|Luis Enrique|Josep Guardiola|
  Gaizka Mendieta|Fernando Morientes|Joaquín|Marcos Senna|Santi Cazorla|Jesús Navas|Jordi Alba|Isco|Koke|
  Álvaro Morata|Marco Asensio|Mikel Oyarzabal|Nico Williams|Dani Olmo|Fabián Ruiz|Martín Zubimendi|Unai Simón|
  Ferran Torres|Fernando Llorente|Pau Cubarsí|Paulo Futre|Vítor Baía|Simão|Ricardo Carvalho|João Moutinho|Bruno Alves|
  Rui Patrício|João Palhinha|Gonçalo Ramos|Vitinha|Nuno Mendes|Pedro Neto|Didier Zokora|Salomon Kalou|Gervinho|
  Wilfried Bony|Kolo Touré|Emmanuel Adebayor|Abedi Pelé|Asamoah Gyan|Sulley Muntari|André Ayew|Mohammed Kudus|
  Rashidi Yekini|Mikel John Obi|Obafemi Martins|Ahmed Musa|Wilfred Ndidi|Alex Iwobi|Ademola Lookman|Kalidou Koulibaly|
  El Hadji Diouf|Papiss Cissé|Idrissa Gueye|Édouard Mendy|Roger Milla|Rigobert Song|Alex Song|André Onana|
  Vincent Aboubakar|Bryan Mbeumo|Frédéric Kanouté|Seydou Keita|Mahamadou Diarra|Yacine Brahimi|Islam Slimani|
  Hakim Ziyech|Sofiane Boufal|Youssef En-Nesyri|Yassine Bounou|Sofyan Amrabat|Brahim Díaz|Mohamed Elneny|
  Omar Marmoush|Mohamed Zidan|Hossam Hassan|Benni McCarthy|Lucas Radebe|Steven Pienaar|Percy Tau|Emmanuel Amunike|
  Taribo West|Sunday Oliseh|Finidi George|Daniel Amokachi|Stephen Appiah|Tony Yeboah|Juan Sebastián Verón|
  Ariel Ortega|Pablo Aimar|Claudio Caniggia|Jorge Valdano|Jorge Burruchaga|Esteban Cambiasso|Walter Samuel|
  Roberto Ayala|Gabriel Heinze|Maxi Rodríguez|Ezequiel Lavezzi|Pablo Zabaleta|Nicolás Otamendi|Cristian Romero|
  Lisandro Martínez|Nahuel Molina|Leandro Paredes|Giovani Lo Celso|Alejandro Garnacho|Franco Mastantuono|
  Enzo Francescoli|Álvaro Recoba|Diego Lugano|Fernando Muslera|Rodrigo Bentancur|Iván Zamorano|Marcelo Salas|
  Claudio Bravo|Gary Medel|Charles Aránguiz|Faustino Asprilla|Freddy Rincón|Juan Cuadrado|David Ospina|Jhon Durán|
  Teófilo Cubillas|Paolo Guerrero|Claudio Pizarro|Jefferson Farfán|Antonio Valencia|Enner Valencia|Pervis Estupiñán|
  Piero Hincapié|Miguel Almirón|Roque Santa Cruz|José Luis Chilavert|Salomón Rondón|Jorge Campos|Cuauhtémoc Blanco|
  Andrés Guardado|Guillermo Ochoa|Hirving Lozano|Raúl Jiménez|Santiago Giménez|Edson Álvarez|Brian McBride|
  Kasey Keller|Brad Friedel|Michael Bradley|Jozy Altidore|DeAndre Yedlin|Weston McKennie|Tyler Adams|Gio Reyna|
  Brenden Aaronson|Timothy Weah|Folarin Balogun|Alphonso Davies|Jonathan David|Cyle Larin|Atiba Hutchinson|
  Kevin-Prince Boateng|Leonardo|Juninho Pernambucano|Adriano|Robinho|Alexandre Pato|Ramires|Fernandinho|Paulinho|
  Marquinhos|Éder Militão|Alex Sandro|Danilo|Lucas Paquetá|Antony|Endrick|Estêvão|João Pedro|Carlos Alberto Torres|
  Tostão|Gérson|Careca|Dunga|Taffarel|Júlio César|Dida|Lúcio|Gilberto Silva|Kléberson|Elano|Luís Fabiano|Fred|Grafite|
  Denílson|Emerson|Zé Roberto|Aldair|Mauro Silva|Branco|Josimar|Zagallo|Didi|Vavá|Nílton Santos|Djalma Santos|Formiga|
  Cristiane|Debinha|Julie Ertz|Rose Lavelle|Lindsey Horan|Tobin Heath|Crystal Dunn|Becky Sauerbrunn|Kristine Lilly|
  Michelle Akers|Brandi Chastain|Julie Foudy|Briana Scurry|Mallory Swanson|Naomi Girma|Kelley O'Hara|Ali Krieger|
  Ashlyn Harris|Steph Houghton|Jill Scott|Ellen White|Fara Williams|Kelly Smith|Karen Carney|Millie Bright|
  Georgia Stanway|Keira Walsh|Lauren James|Lauren Hemp|Ella Toone|Rachel Daly|Nikita Parris|Fran Kirby|
  Kadeisha Buchanan|Ashley Lawrence|Jessie Fleming|Vivianne Miedema|Lieke Martens|Daniëlle van de Donk|Sherida Spitse|
  Pernille Harder|Nadine Angerer|Dzsenifer Marozsán|Alexandra Popp|Lena Oberdorf|Wendie Renard|Eugénie Le Sommer|
  Amandine Henry|Kadidiatou Diani|Marie-Antoinette Katoto|Delphine Cascarino|Sakina Karchaoui|Caroline Graham Hansen|
  Fridolina Rolfö|Stina Blackstenius|Kosovare Asllani|Lotta Schelin|Hedvig Lindahl|Jennifer Hermoso|Salma Paralluelo|
  Mariona Caldentey|Irene Paredes|Asisat Oshoala|Barbra Banda|Khadija Shaw|Ellie Carpenter|Caitlin Foord|Mary Fowler|
  Hayley Raso|Steph Catley|Lisa De Vanna|Homare Sawa|Saki Kumagai|Ji So-yun|Sun Wen|Mia Fishel|Renedy Singh|
  Steven Dias|Mahesh Gawli|Jeje Lalpekhlua|Robin Singh|Gouramangi Singh|Syed Nayeemuddin|Peter Thangaraj|Arun Ghosh|
  Jarnail Singh|Tulsidas Balaram|Krishanu Dey|Manvir Singh|Brandon Fernandes|Rahul Bheke|Akash Mishra|Nikhil Poojary|
  Ashique Kuruniyan|Liston Colaco|Vikram Partap Singh|Jeakson Singh|Amrinder Singh|Subhasish Bose|Pritam Kotal|
  Thoiba Singh|Lalengmawia Ralte|Puitea|Dalima Chhibber|Sangita Basfore|Oinam Bembem Devi|Ashalata Devi|Sanju Yadav|
  Dangmei Grace|Pyari Xaxa|Subrata Paul|Syed Rahim Nabi|Mehtab Hossain|Inder Singh|Prasun Banerjee|Carlton Chapman|
  Jo Paul Ancheri|Shanmugam Venkatesh|Anwar Ali|Halicharan Narzary|Rowllin Borges|Glan Martins|Naorem Mahesh Singh|
  Farukh Choudhary|Pronay Halder|Jerry Lalrinzuala|Wes Morgan|Danny Drinkwater|Marc Albrighton|Shinji Okazaki|
  Christian Fuchs|Robert Huth|Ruben Amorim|David Raya|Eddie Nketiah|Lauren|Thomas Vermaelen|Alex Oxlade-Chamberlain|
  Shkodran Mustafi|Jurriën Timber|Victor Lindelöf|Aaron Wan-Bissaka|Ander Herrera|Morgan Schneiderlin|Daley Blind|
  Marcos Rojo|Anderson|Nicky Butt|Steve Bruce|Gary Pallister|Andrei Kanchelskis|Lee Sharpe|Brian McClair|
  Matheus Cunha|Manuel Ugarte|Leny Yoro|Joshua Zirkzee|Wout Weghorst|Odion Ighalo|Paulo Ferreira|José Bosingwa|
  Levi Colwill|Romeo Lavia|Liam Delap|Jamie Gittens|Frank Leboeuf|Dennis Wise|Roberto Di Matteo|Graeme Le Saux|
  Peter Osgood|Kerry Dixon|Danny Rose|Ricardo Villa|Darren Anderton|Micky van de Ven|Pedro Porro|Destiny Udogie|
  Yves Bissouma|Pape Matar Sarr|Guglielmo Vicario|Harry Winks|Davinson Sánchez|Steven Bergwijn|Tanguy Ndombele|
  Erik Lamela|Danny Blanchflower|Dave Mackay|Djibril Cissé|Mark Lawrenson|Bruce Grobbelaar|Ray Clemence|Emlyn Hughes|
  Phil Neal|Ian Callaghan|John Aldridge|Jan Mølby|Jamie Redknapp|Stan Collymore|Patrik Berger|Jeremie Frimpong|
  Milos Kerkez|Joe Gomez|Aleksandar Kolarov|Benjamin Mendy|Aymeric Laporte|Nathan Aké|Savinho|Rayan Cherki|
  Tijjani Reijnders|Rayan Aït-Nouri|Micah Richards|Wayne Bridge|Colin Bell|Francis Lee|Georgi Kinkladze|Fermín López|
  Alejandro Balde|Samuel Umtiti|Clément Lenglet|Jasper Cillessen|Paco Alcácer|Bojan Krkić|Ludovic Giuly|Sylvinho|
  Juliano Belletti|Ronald de Boer|Boudewijn Zenden|Andoni Zubizarreta|Nacho|Lucas Vázquez|Andriy Lunin|Ferland Mendy|
  Dean Huijsen|Álvaro Carreras|Dani Ceballos|Fernando Redondo|Guti|Jonathan Woodgate|Júlio Baptista|
  Klaas-Jan Huntelaar|Lassana Diarra|Royston Drenthe|Paco Gento|Uli Stielike|Günter Netzer|Laurie Cunningham|
  Christian Panucci|Saúl Ñíguez|José Giménez|Filipe Luís|Juanfran|Gabi|Ángel Correa|Marcos Llorente|Giuliano Simeone|
  Juninho Paulista|Aritz Aduriz|Javi Martínez|Carlos Vela|Nabil Fekir|Sergio Canales|William Carvalho|Marc Bartra|
  José Antonio Reyes|Carlos Bacca|Ever Banega|Kevin Gameiro|Lucas Ocampos|Gerard Moreno|Giuseppe Rossi|Dani Parejo|
  Pau Torres|Santiago Cañizares|David Albelda|Claudio López|Roberto Soldado|Domenico Berardi|Giacomo Raspadori|
  Mateo Retegui|Davide Frattesi|Giovanni Di Lorenzo|Fabio Grosso|Roberto Donadoni|Salvatore Schillaci|Gigi Riva|
  Sandro Mazzola|Marco Tardelli|Claudio Gentile|Bruno Conti|Vincenzo Montella|Fabrizio Ravanelli|
  Alessandro Costacurta|Iván Córdoba|Stefan de Vrij|Francesco Acerbi|Fikayo Tomori|Antonio Di Natale|Nicolò Zaniolo|
  Luis Alberto|Stanislav Lobotka|André-Frank Zambo Anguissa|Papu Gómez|Duván Zapata|Charles De Ketelaere|
  Teun Koopmeiners|Niklas Süle|Jonathan Tah|Benedikt Höwedes|Torsten Frings|Mehmet Scholl|Andreas Möller|
  Thomas Häßler|Oliver Neuville|Pierre Littbarski|Fritz Walter|Helmut Rahn|Wolfgang Overath|Jupp Heynckes|
  Felix Magath|Hansi Flick|Deniz Undav|Nick Woltemade|David Raum|Robert Andrich|Aleksandar Pavlović|Youssoufa Moukoko|
  Nuri Şahin|Raphaël Guerreiro|Thorgan Hazard|Donyell Malen|Serhou Guirassy|Corentin Tolisso|Rafinha|Giovane Élber|
  Roy Makaay|Willy Sagnol|Victor Boniface|Alejandro Grimaldo|Moussa Diaby|Christopher Nkunku|Loïs Openda|Ivica Olić|
  Luka Jović|Filip Kostić|Daichi Kamada|Makoto Hasebe|Marko Arnautović|Fredi Bobic|Mehdi Benatia|Noureddine Naybet|
  Mustapha Hadji|Marouane Chamakh|Nayef Aguerd|Azzedine Ounahi|Sofiane Feghouli|Rabah Madjer|Ahmed Hegazi|
  Ahmed Hassan|Amr Zaki|Wahbi Khazri|Hannibal Mejbri|Ismaïla Sarr|Papa Bouba Diop|Khalilou Fadiga|Iliman Ndiaye|
  Patrick Mboma|Geremi|Eric Maxim Choupo-Moting|Emmanuel Eboué|Serge Aurier|Antoine Semenyo|Vincent Enyeama|
  Samuel Chukwueze|Calvin Bassey|Peter Odemwingie|Patson Daka|Kalusha Bwalya|Victor Wanyama|McDonald Mariga|
  Michael Olunga|Tuncay Şanlı|Cenk Tosun|Ferdi Kadıoğlu|Merih Demiral|Çağlar Söyüncü|Orkun Kökçü|Alireza Beiranvand|
  Karim Bagheri|Mehdi Mahdavikia|Javad Nekounam|Alireza Jahanbakhsh|Yasser Al-Qahtani|Salem Al-Dawsari|
  Saleh Al-Shehri|Omar Abdulrahman|Ali Mabkhout|Akram Afif|Almoez Ali|Younis Mahmoud|Lee Kang-in|Hwang Hee-chan|
  Cha Bum-kun|Ki Sung-yueng|Lee Young-pyo|Ahn Jung-hwan|Hong Myung-bo|Yuto Nagatomo|Maya Yoshida|Wataru Endo|
  Ritsu Dōan|Takehiro Tomiyasu|Kazuyoshi Miura|Junichi Inamoto|Yasuhito Endō|Shinji Ono|Kyogo Furuhashi|Sun Jihai|
  Wu Lei|Mark Schwarzer|Lucas Neill|Mark Bresciano|Mile Jedinak|Mathew Ryan|Aaron Mooy|Jackson Irvine|John Aloisi|
  Teerasil Dangda|Chanathip Songkrasin|Alyssa Naeher|Steffi Jones|Olga Carmona|Lydia Williams|Jill Roord|Nadia Nadim|
  Mana Iwabuchi|Hinata Miyazawa|Wang Shuang|Linda Caicedo|Christine Endler|Kailen Sheridan|Dick Advocaat|
  Jérémy Toulalan|Marcelo Bielsa|Hamit Altıntop|Matteo Darmian|Matthias Ginter|Giorgos Samaras|Riccardo Montolivo|
  Yakubu|Rafael Pereira da Silva|Kazuya Yamamura|Michihiro Yasuda|Niko Kovač|Yohei Toyoda|Martín Cáceres|Robert Enke|
  Takayuki Suzuki|Ryo Miyaichi|Javier Pastore|Brendan Rodgers|Takashi Fukunishi|Carlos Queiroz|Hernanes|
  Danijel Subašić|Gerald Vanenburg|Daiki Iwamasa|Mitsuo Ogasawara|Tsuneyasu Miyamoto|Seiichiro Maki|Tomoaki Makino|
  Medhi Benatia|Hitoshi Sogahata|Mathieu Valbuena|Jérémy Ménez|Kieran Gibbs|Uli Hoeneß|Seydou Doumbia|Sead Kolašinac|
  Guido Buchwald|Gunnar Nordahl|Shū Kurata|Álvaro Negredo|Arne Friedrich|Salvatore Sirigu|Julio Salinas|
  Naohiro Takahara|Jonás Gutiérrez|Javier Aguirre|Carlos Marchena|Mike Havenaar|Yōichi Doi|Hélder Postiga|
  Sergei Aleinikov|Luuk de Jong|Ryuichi Sugiyama|İlhan Mansız|Kazuyuki Toda|Ernesto Valverde|Tomasz Kuszczak|
  Akira Kaji|Ruy Ramos|Satoru Yamagishi|Vahid Halilhodžić|Masakiyo Maezono|Toshihiro Hattori|Motohiro Yamaguchi|
  Atsuhiro Miura|Manuel Almunia|Mathieu Debuchy|Emiliano Sala|Alfreð Finnbogason|Anatolii Tymoshchuk|Tom Cleverley|
  Vinnie Jones|Joey Barton|Avraam Papadopoulos|Philippe Senderos|Konstantin Zyryanov|Aliaksandr Hleb|Zinho|
  Alberto Aquilani|Hrant Dink|Eduardo da Silva|Dante|Nobuhiro Takeda|Kamil Glik|Paulo Wanchope|Nikola Kalinić|
  Fatih Terim|Paulo Roberto Falcão|Rodrigo Palacio|Gojko Kačar|César Sampaio|Hisato Sato|Koki Mizuno|
  Sergei Ignashevich|César Luis Menotti|Gerardo Martino|Yuki Otsu|Pablo Sarabia|Šime Vrsaljko|Jô|Uwe Bein|
  Tatsuya Tanaka|Alpay Özalan|Lucas Biglia|Makoto Tanaka|Keisuke Tsuboi|Hideo Hashimoto|Keita Suzuki|Tomokazu Myōjin|
  Fabian Schär|Daniel González Güiza|Yohan Cabaye|André-Pierre Gignac|Ryota Moriwaki|Robert Green|Ottmar Hitzfeld|
  Stevan Jovetić|Takuji Yonemoto|Marcell Jansen|Christian Abbiati|Aggelos Charisteas|Khalid Boulahrouz|
  Vincenzo Iaquinta|Guillermo Stábile|Yosuke Kashiwagi|Juanfran Torres|Kurt Zouma|André Villas-Boas|Vedad Ibišević|
  Masao Uchino|Luiz Gustavo|José Callejón|Luciano Spalletti|Milivoje Novaković|Müller|Jon Andoni Goikoetxea|
  Ivan Strinić|Yuichiro Nagai|Shigeo Yaegashi|Louis Saha|Fernando Santos|Davide Astori|Akihiro Ienaga|Akira Kitaguchi|
  Hiroshige Yanagimoto|Masashi Motoyama|Takuya Honda|Yasuhiko Okudera|Kim Yong-sik|Akinori Nishizawa|Antonio Candreva|
  Abou Diaby|Wynton Rufer|Miloš Krasić|Joseph Yobo|Lars Bender|Carlos Alberto Parreira|Nicolás Burdisso|Pedro Cea|
  Roman Shirokov|Kakha Kaladze|Mirko Vučinić|Andrés Escobar|Luizão|Marcel Schmelzer|Artur Boruc|Stipe Pletikosa|
  Sebastian Larsson|Niko Kranjčar|Joshua Kennedy|Goran Pandev|Oleksandr Shovkovskyi|Christian Karembeu|Mircea Lucescu|
  Eren Derdiyok|Pedro Troglio|Edmundo|Dermot Mulroney|Marcos Alonso Mendoza|Piotr Świerczewski|Hiroshi Katayama|
  Shozo Tsugitani|Naotake Hanyu|Daigo Kobayashi|Yuzo Kurihara|Ryuzo Shimizu|Hiroki Mizumoto|Richard Witschge|
  Boban Babunski|Ivan Hašek|Marco Borriello|Vasilis Torosidis|Cláudio Taffarel|Mauricio Isla|Cesare Maldini|
  Roy Hodgson|Simone Pepe|Raymond Domenech|Jaroslav Plašil|Kentaro Sawada|Ernst Happel|Naoki Sakai|Valon Behrami|
  Volkan Demirel|Morgan De Sanctis|Wissam Ben Yedder|Vasili Berezutski|Francesco Toldo|Savo Milošević|
  Michael Krohn-Dehli|Harry Redknapp|Igor Tudor|Christian Benteke|Fabian Delph|Andoni Iraola|Scott Parker|
  Renato Augusto|Tony Popovic|Esteban Granero|Yūto Satō|Mitsugu Nomura|Asmir Begović|Basile Boli|Sachi Kagawa|
  Takahiro Futagawa|Michiyo Taki|Shuhei Terada|Florian Thauvin|José Manuel Pinto|Gregory van der Wiel|Bernd Schuster|
  David James|Nikola Žigić|Massimo Oddo|Dimitris Salpingidis|Theofanis Gekas|Tim Krul|Oleg Salenko|Mateja Kežman|
  Igor Denisov|Joselu|Gabriel Milito|Nuno Gomes|Oleg Pashinin|Tiago Mendes|Djalminha|Giampiero Boniperti|
  Valeriy Lobanovskyi|Eduardo Carvalho|Karina Maruyama|Teruaki Kurobe|Zlatan Ljubijankič|Brian Clough|Pauleta|
  Giampaolo Pazzini|Sebastian Kehl|Marco Amelia|Marcus Berg|Mamadou Sakho|Stevica Ristić|Lorik Cana|Akhrik Tsveiba|
  Dudu Cearense|Andriy Pyatov|Vladimir Stojković|Jean Beausejour|Yasukazu Tanaka|Michael McGlinchey|Igor Lediakhov|
  Cédric Soares|Masao Ono|Oribe Peralta|Edílson|Lee Yoo-hyung|Katsuyoshi Shinto|Sergio Canales Madrazo|Sidney Govou|
  Andreas Granqvist|Marek Jankulovski|Paulo Silas|Matthew Upson|Federico Balzaretti|elpisha|Winston Reid|
  Kwadwo Asamoah|Ivan Klasnić|José Altafini|Aleksandr Anyukov|Diniyar Bilyaletdinov|Benoît Assou-Ekotto|
  Tomislav Marić|Jaime Rodríguez Jiménez|Suso|Chris Wood|Aleksei Berezutski|Dragiša Binić|Tomislav Erceg|Loïc Rémy|
  Ron-Robert Zieler|Andreas Köpke|Marko Pantelić|Adriano Correia Claro|Aiden McGeady|Cesare Prandelli|Roger Machado|
  Stefan Kießling|Aya Miyama|Darron Gibson|Emerson Sheik|Émerson Leão|Mousa Dembélé|Alf Ramsey|Fábio Simplício|
  Maxi Pereira|Alex Rodrigo Dias da Costa|Carles Rexach|Rodrigo|Marcelinho Carioca|Juraj Kucka|Diego López|
  Willy Caballero|Thiago Neves|Yevhen Konoplyanka|Yoshio Kikugawa|Miranda|Nejc Pečnik|Yuriy Nikiforov|Yoshio Okada|
  Ľubomír Moravčík|Nolito|Nobuo Kawakami|Ryuji Bando|Hiroshi Saeki|Goce Sedloski|Yoshiyuki Hasegawa|Juan Bernat|
  Mbaye Niang|Ola Toivonen|Sébastien Squillaci|Bismarck Barreto Faria|Tomasz Frankowski|Serhii Rebrov|Gary Speed|
  Bert van Marwijk|Davy Klaassen|Vincent Candela|Juan|Sebastián Abreu|Christian Poulsen|Miguel Veloso|
  Anders Lindegaard|Andreas Isaksson|Asier Illarramendi|Vyacheslav Malafeev|Matt Busby|Márcio Rodrigues|
  Hernán Gaviria|Mario Yepes|Luisão|Johnny Leoni|Uwe Rahn|Antonio Cabrini|Gilmar|Carl Weathers|Leo Beenhakker|
  Walter Gargano|Taye Taiwo|Irfan Bachdim|Stanley Rous|Francisco Arce|Sebastián Coates|Antonio Rukavina|
  Nikica Jelavić|Bogdan Lobonț|Blerim Džemaili|Valeri Karpin|Michael Dawson|Paulino Alcántara|Kevin Mirallas|
  Sebastian Giovinco|Washington Stecanela Cerqueira|Fabio|Johan Djourou|Gerard Deulofeu|Fabricio Coloccini|
  Enzo Bearzot|Lassad Nouioui|Sigfried Held|Branko Ilić|Vlada Avramov|Jack Charlton|Beto|Cristian Rodríguez|
  Hugo Campagnaro|Dodô|José Leandro Andrade|Jesé Rodríguez|Magno Alves|Baltazar|Jay Bothroyd|Minoru Kobata|
  Milan Badelj|Wim Jansen|Tatsuya Shiji|Kazuhisa Kono|Toninho Cerezo|Junji Kawano|Koji Miyata|Yutaka Ikeuchi|Tinga|
  Nenad Đorđević|Aleksandr Kokorin|Pavel Horváth|Anto Drobnjak|Mikaël Silvestre|Arrigo Sacchi|Shane Long|
  Ognjen Vukojević|Hans-Jörg Butt|Manuel Pellegrini|Ricardo Zamora|Pavel Pogrebnyak|Joris Mathijsen|Gerald Asamoah|
  Momodu Mutairu|Michael Keane|Ever Palacios|João Paulo|João Carlos dos Santos|Matthew Bingley|Jorge Dely Valdés|
  Paulo Jamelli|Alexandre Lopes|Donizete Oliveira|Kostas Katsouranis|Zoran Tošić|Edu Marangon|Ricardo Costa|
  Kozue Ando|Antonio Puerta|Graziano Pellè|David Bisconti|Emanuele Giaccherini|Oséas Reis dos Santos|Nahomi Kawasumi|
  Valentin Ivanov|Angelos Basinas|Neven Subotić|Silvestre Varela|Oriol Romeu|Piermario Morosini|Sven Bender|
  Cristián Zapata|Raúl García|Nils Liedholm|Angelo Ogbonna|Federico Fazio|Álvaro Pereira|Jack Butland|Héctor Moreno|
  Mehmet Topal|Joel Campbell|Tom Heaton|Bob Paisley|Denis Glushakov|Sérgio Conceição|Vittorio Pozzo|Mario Haas|
  Leopoldo Luque|Aurelio Vidmar|Humberlito Borges|Antonio Adán|Steven Nzonzi|Adilson Batista|Roman Bürki|Alex Brosque|
  Andrej Panadić|Rade Bogdanović|Ashley Williams|Julio César Baldivieso|Mazinho Oliveira|Ned Zelic|Héctor Castro|
  Anthony Réveillère|Klemen Lavrič|Ivo Ulich|Óscar Tabárez|Alessandro Cambalhota|Francisco Varallo|Santiago Salcedo|
  Marques Batista de Abreu|Sven Ulreich|Paolo Di Canio|Martin Harnik|Eljero Elia|Jürgen Grabowski|László Kubala|
  Jean Tigana|Vágner Love|Ryan Bertrand|Felipe Melo|Lucho González|Fabio Borini|Gabriel Agbonlahor|Saúl Martínez|
  Diego Ribas da Cunha|Martin Petrov|Federico Marchetti|Kolbeinn Sigþórsson|Danilson Córdoba|Hámilton Ricard|
  Luiz Adriano|Joubert Araújo Martins|Éder|Ricardo Alexandre dos Santos|Edvaldo Oliveira Chaves|Ramon Menezes|
  Nélson Luís Kerchner|Alessandro Diamanti|Frank Ordenewitz|Francisco Ernandi Lima da Silva|Ľubomír Luhový|
  Oldřich Nejedlý|Yūki Nagasato|Joan Gamper|Cristian Zaccardo|Danijel Pranjić|Robert Kovač|Nelson Valdez|
  Tranquillo Barnetta|Klaus Augenthaler|Michel Vorm|Sam Allardyce|Simon Rolfes|Edin Mujčin|Robert da Silva Almeida|
  Wayne Hennessey|Martín Montoya|Javi García|Isaac Cuenca|Kevin Strootman|Emir Spahić|Vladimír Darida|Sebastian Rudy|
  José Antonio Camacho|Carlos Kameni|Antonio Nocerino|Lasse Schöne|Maxwell|Albert Riera|Petr Jiráček|
  Gianluca Pagliuca|Ramón Medina Bello|Martin Dúbravka|Semih Şentürk|Željko Petrović|Rumi Utsugi|Juan Jesus|
  Fredy Guarín|Pedro Rocha|Abel Hernández|Adem Ljajić|Luis Monti|Otto Rehhagel|Admir Mehmedi|Gabriel Fernández Arena|
  Alejandro Sabella|Eliaquim Mangala|James McCarthy|Mladen Mladenović|Igor Cvitanović|Jade North|Steven Zuber|
  Richart Báez|Michael Rummenigge|Maniche|Bruno Martins Indi|Wilfried Sanou|Hakan Yakın|Ján Mucha|Michal Kadlec|
  Brandon Routh|Scott Carson|Thomas Bickel|Gaël Kakuta|Ebi Smolarek|Antônio Benedito da Silva|Arley Dinas|Zé Sérgio|
  Silvio Spann|Michael Baur|Ziad Tlemçani|Edson Braafheid|Park Chu-young|Ron Vlaar|Jorginho Putinatti|
  Jannik Vestergaard|Elivélton Alves Rufino|Kiril Metkov|Kamil Grosicki|Tomáš Necid|Piotr Trochowski|Lucas Barrios|
  René Adler|Róbert Vittek|Dennis Rommedahl|Federico Macheda|Carlos Salcido|Clemens Fritz|Almir de Souza Fraga|
  Evair Aparecido Paulino|Alen Avdić|Bernard|Euller Elias de Carvalho|Guido Alvarenga|Carlos Alberto Dias|
  Alen Halilović|Maria Mutola|Daniele Bonera|Victor Anichebe|Maynor Figueroa|Alain Giresse|Steve Finnan|
  Dedryck Boyata|Tomáš Ujfaluši|Peter Pekarík|Martin O'Neill|Miho Fukumoto|Martin Kelly|Kostas Mitroglou|
  Christian Maggio|Jérémy Mathieu|Óscar Cardozo|Andriy Voronin|Nicolas Nkoulou|Jackson Martínez|Václav Pilař|
  Alan Smith|Luigi Di Biagio|Oliver Bozanic|Baba Rahman|Bruno Soriano|Albin Ekdal|Billy Celeski|Lucien Laurent|Zito|
  Rickie Lambert|Jonathan de Guzmán|Serhiy Skachenko|Ricardo|Sebastian Rode|Nathan Burns|Dragan Mrđa|Mitch Nichols|
  Mirko Hrgović|Françoaldo Sena de Souza|Mikheil Kavelashvili|José Oscar Bernardi|Mitchell Langerak|Shuto Yamamoto|
  Mato Neretljak|Vitaliy Parakhnevych|Mame Biram Diouf|Andrew Nabbout|Željko Milinovič|Alessandro Matri|
  Gonzalo Castro|Bafétimbi Gomis|Christophe Dugarry|Pavel Badea|Craig Gordon|Heurelho Gomes|Andreas Ivanschitz|
  Kyoko Yano|Manuel Fernandes|Georg Schwarzenbeck|Stéphane Sessègnon|Jordi Cruyff|Gökhan İnler|Dmitri Sychev|
  Javier Clemente|Joël Veltman|Kevin Volland|Nenad Maslovar|Dan Calichman|Michel Pensée|Marvin Plattenhardt|
  Tore Pedersen|Jean-Paul Vonderburg|Marat Izmailov|Donald-Olivier Sié|Valdir Benedito|Nádson Rodrigues de Souza|
  Zdeněk Grygera|Markel Susaeta|Ciaran Clark|Andrés Palop|Ádám Szalai|Jeison Murillo|David Suazo|József Bozsik|
  Gianpiero Combi|Shinobu Ono|Heiko Westermann|Dennis Aogo|Azusa Iwashimizu|Carlos Sánchez|Ademir de Menezes|
  André Ooijer|Roberto Pereyra|Martín Palermo|David Icke|Oleh Husiev|Miklós Fehér|Sérgio Manoel|Rob Rensenbrink|
  Denílson de Oliveira|Achille Emaná|Yukari Kinga|Raimundo Orsi|Celestine Babayaro|Juan Pablo Sorín|Marc-Vivien Foé|
  Cristian Tello|José Holebas|Ayumi Kaihori|Cheick Tioté|Urby Emanuelson|Jean Makoun|Marc Wilmots|Oscar Ruggeri|
  Denílson Pereira Neves|Domenico Criscito|Fraser Forster|Teófilo Gutiérrez|Franco Causio|Gabriel Popescu|Senad Lulić|
  Pablo Armero|Sebastian Prödl|Mario Gavranović|John Guidetti|Marc Janko|Carlos Bilardo|Quini|Alessio Cerci|
  José Ortigoza|Cheikhou Kouyaté|Marko Livaja|Sergio Vázquez|Joel Griffiths|Abdeljalil Hadda|Marcos Paulo|
  Costel Pantilimon|Kiko Casilla|Alou Diarra|Pavel Černý|Francis Coquelin|Kevin Nolan|Bernd Hölzenbein|
  Dmitri Torbinski|William Kvist|Giourkas Seitaridis|Wilson Palacios|Gérard Houllier|Markus Babbel|Horst Köppel|
  Nicolás Lodeiro|Alan Ball Jr.|Maciej Żurawski|Bernardo Fernandes da Silva|Calum Chambers|Leandro Damião|
  Gianluca Pessotto|Vladimír Weiss|Aya Sameshima|Eduardo Chillida|Ricky Álvarez|David Odonkor|Daryl Janmaat|
  Hilderaldo Bellini|Ubaldo Fillol|Mariano Andújar|Tom Starke|Jóhann Berg Guðmundsson|Telmo Zarra|Mikel San José|
  Antonios Nikopolidis|Helenio Herrera|Daniel Jarque|Mizuho Sakaguchi|Asuna Tanaka|Ralf Rangnick|Juande Ramos|
  Dmitri Kombarov|Vito Mannone|Lee Jung-soo|Jan Ceulemans|Daniel Wass|Gélson Fernandes|John Paintsil|Raí|
  Eduardo Salvio|Fábio Aurélio|Mohamed Sissoko|Māris Verpakovskis|Bas Dost|Jorge Valdivia|Gordon Schildenfeld|
  Vieirinha|José Sosa|Balázs Dzsudzsák|Jonjo Shelvey|Amancio Amaro|Muhamed Bešić|Radivoje Manić|Victor Ferreyra|
  Gonzalo Jara|Radomir Antić|Angelo Schiavio|Sergio Goycochea|Nuno Espírito Santo|Slobodan Dubajić|Max Morlock|
  Megumi Kamionobe|Nordin Amrabat|Gábor Király|Stefano Lilipaly|Nicolas Lombaerts|Nozomi Yamagō|Diego Perotti|
  Besart Berisha|Antoni Ramallets|Friedrich Koncilia|Hervé Renard|Jordan Veretout|Vicente Guaita|Grégory Coupet|Tite|
  Bernard Lacombe|Jonathan dos Santos|Jordy Clasie|Megumi Takase|Willy van de Kerkhof|Mickaël Landreau|
  Dmytro Chyhrynskyi|Wilfred Bouma|Hugo Viana|Rainer Bonhof|Josip Šimunić|Miroslav Stoch|Carlos Gamarra|
  Jussi Jääskeläinen|Cosmin Contra|Anders Svensson|Amauri|João Pereira|David Pizarro|Anthony LaPaglia|Tony Hibbert|
  Viktor Fischer|Mathias Jørgensen|Thomas Sørensen|Serdar Taşçı|Valery Gazzaev|Rolando|Theodor Gebre Selassie|
  Diego Contento|Aaron Mokoena|Oguchi Onyewu|Milan Jovanović|Mark Noble|Victor Obinna|Nilmar|Almir Turković|
  Sam Johnstone|Maxi López|Stefan Reuter|Óscar de Marcos|Cicinho|Thomas Berthold|Anton Shunin|Matías Fernandez|
  Marcin Wasilewski|Steve Cherundolo|Mariusz Lewandowski|Juan Carlos Valerón|Valter Birsa|Mikael Lustig|
  Gabriel Paletta|Alfredo Foni|Antolín Alcaraz|Włodzimierz Lubański|Justo Villar|Chris Coleman|Luciano Vietto|
  Pietro Rava|Sejad Salihović|Dani Osvaldo|Patrick van Aanholt|Pedro Petrone|Ciro Ferrara|Adrián López Álvarez|
  Shota Arveladze|Leonel Sánchez|Rio Mavuba|Héctor Cúper|Jean-Alain Boumsong|Adrián Ramos|Enrique Ballestrero|
  Chris Gunter|Luis Fernandez|John Toshack|Miroslav Blažević|Giancarlo Antognoni|Ravshan Irmatov|Ivo Viktor|
  Ahmed Elmohamady|Juan Camilo Zúñiga|Rémy Cabella|Cristian Ansaldi|Julián Estiven Vélez|Stefan Kuntz|Jack Cork|
  Federico Fernández|Lukas Hradecky|Jorge Solari|Cédric Carrasso|Hakan Balta|Srečko Katanec|Jack Rodwell|
  Fraizer Campbell|Julio Ricardo Cruz|Mladen Petrić|René van de Kerkhof|Michael Rensing|Rene Krhin|Miguel Monteiro|
  Oliver Baumann|Johan Elmander|Jermaine Pennant|Juan Esnáider|Adam Johnson|Harald Bohr|Mazinho|Miguel Pérez Cuesta|
  Robert Koren|Faryd Mondragón|Nicky Byrne|Silvan Widmer|Bill Goldberg|Tomáš Hübschman|Roman Zobnin|
  Sebastian Boenisch|Martín Silva|Zlatko Junuzović|Zizinho|Sotiris Kyrgiakos|Ryan Nelsen|Zoltán Czibor|
  Andreas Cornelius|Stephen Warnock|Marten de Roon|Jan Vennegoor of Hesselink|Doni|Freddy Adu|Udo Lattek|
  Armand Traoré|Artem Milevskyi|Timo Hildebrand|Andros Townsend|Jong Tae-se|Dominic Adiyiah|Jeffrén Suárez|
  Aimé Jacquet|Aron Winter|Danny|Costinha|Tom Huddlestone|Carlos Bocanegra|Paulo Bento|Vladimir Granat|
  Pierre van Hooijdonk|DaMarcus Beasley|Demy de Zeeuw|Diego Alves|Francesco Graziani|Sergio García de la Fuente|
  Itumeleng Khune|Piet Keizer|Takuya Iwanami|Herbert Wimmer|Gabriele Oriali|Christian Bolaños|Daniel Bertoni|
  Moussa Sow|Gunnar Gren|Blazhe Ilijoski|Mário Jardel|Abel Aguilar|Ottmar Walter|Kurt Hamrin|Olaf Thon|
  Fulvio Collovati|Ron Atkinson|Manfred Kaltz|Hans Schäfer|Matija Nastasić|Ashkan Dejagah|Jorge Jesus|
  Tarcisio Burgnich|Santos Iriarte|Nicușor Stanciu|Carl Jenkinson|Marco Streller|Ludovic Magnin|Vladimir Petković|
  Sean Dyche|Ruslan Rotan|Roberto Abbondanzieri|John Utaka|Vikash Dhorasoo|Kieron Dyer|Ciprian Marica|Sean St Ledger|
  Jetro Willems|Pietro Anastasi|Mike Hanke|Joel Pohjanpalo|Steven Berghuis|Mauro Zárate|Tomás Rincón|Stijn Schaars|
  Robbie Brady|Leandro Bacuna|Morten Gamst Pedersen|Pietro Vierchowod|Rubén|Manuel Sanchís Hontiyuelo|Igor Netto|
  Felice Borel|Giuseppe Favalli|Patrick Bamford|Lennart Johansson|Sepp Herberger|James Collins|Carlo Cudicini|
  Marco Di Vaio|Terence Kongolo|Andreu Fontàs|Brett Holman|Darko Pančev|Robert Jarni|Raïs M'Bolhi|Viktor Onopko|
  Helmut Haller|Angelo Palombo|Róbert Mak|Steve Sidwell|Tomáš Galásek|Ömer Toprak|Elías Figueroa|Kostas Chalkias|
  Yohei Kajiyama|Steve McClaren|Lewis Holtby|Glenn Whelan|Mark González|Martin Olsson|Pim Verbeek|Pontus Wernbloom|
  Emil Kostadinov|Henrique Hilário|Christian|Marcos|Mauricio Pellegrino|Gian Piero Gasperini|Köbi Kuhn|Alfréd Hajós|
  Fernando Couto|Viv Anderson|Włodzimierz Smolarek|Giovanni Ferrari|Béla Guttmann|Miguel Muñoz|Traianos Dellas|
  Andrea Ranocchia|Jeremain Lens|Bernard Lama|Paulo Sousa|Jefferson|Ståle Solbakken|Safet Sušić|Joe Ledley|
  Gyula Grosics|Bora Milutinović|Dražan Jerković|Santiago Solari|José Pekerman|Michel Preud'homme|Roque Júnior|
  Nicolás Gaitán|Boubacar Barry|Victor Ikpeba|Christophe Jallet|Simen Agdestein|Andy King|Augusto Fernández|
  Gastón Ramírez|Cristian Gamboa|Christian Cueva|Bogdan Stancu|Issey Nakajima-Farran|Clodoaldo|Óscar Míguez|
  Eugen Polanski|Jermaine Jenas|Kevin Doyle|Massimo Moratti|Karl-Heinz Schnellinger|Brad Jones|Étienne Capoue|
  Przemysław Tytoń|Derek Boateng|Mart Poom|Lisandro López|Jesper Grønkjær|Dado Pršo|Chinedu Obasi|Lucas Piazon|
  Tadahiro Akiba|Murat Yakin|Rafael Moreno Aranzadi|Diego Pérez|Mladen Krstajić|Fernando Navarro|Emmanuel Frimpong|
  Duško Tošić|Masoud Shojaei|Jacek Krzynówek|Anele Ngcongca|Felipe Caicedo|Hans van Breukelen|Quique Sánchez Flores|
  Tomáš Sivok|Sebastian Deisler|Lee Chung-yong|Brad Guzan|Oleksiy Mykhaylychenko|Ali Al-Habsi|Serginho|Marco Storari|
  Arthur Boka|Stelios Giannakopoulos|Sani Kaita|Christian Träsch|Clemente Rodríguez|Leon Osman|Sébastien Frey|
  Miguel Ángel Nadal|Daisuke Nasu|Alex McLeish|Albert Ferrer|Vurnon Anita|Paolo Montero|Aleksandr Mostovoi|
  Shola Ameobi|Bernard Parker|Boštjan Cesar|Răzvan Raț|Vladimir Gabulov|Oleksandr Kucher|Francisco Javier Rodríguez|
  Bongani Khumalo|Kalu Uche|Shane Smeltz|Hasan Şaş|Yevhen Seleznyov|Marius Trésor|Henrique|Pablo Dorado|
  Richard Kingson|Şenol Güneş|Yoko Tanaka|Ramiro Funes Mori|Sławomir Peszko|Mark Iuliano|Manuel Amoros|Fabrice Muamba|
  Herbert Chapman|Terry Venables|Miguel Ángel Moyá|Yevhen Khacheridi|James McClean|Filip Đuričić|Rafik Halliche|
  Bojan Jokić|Erwin Koeman|Sergio Batista|Pierre Webó|Horst Eckel|Carlos Carmona|Siem de Jong|Lars Lagerbäck|
  Luís Neto|Roberto Boninsegna|Claudio Suárez|Vujadin Boškov|Stjepan Bobek|Enrico Albertosi|Philippe Troussier|
  Joel Robles|Alberto Suppici|Danny Blind|Nemanja Gudelj|Luis Galván|Mauro Ramos|Filip Mladenović|Marco van Ginkel|
  Shaun Maloney|Reto Ziegler|Viktor Ponedelnik|Abel Xavier|Jorge Fucile|Roger Guerreiro|Oscar Ustari|Sander Boschker|
  Sotiris Ninis|Simone Barone|Jonathan Mensah|Davide Santon|Chris Eagles|Zeljko Kalac|Hansi Müller|Takuya Jinno|
  Karim El Ahmadi|Mensur Mujdža|Phil Bardsley|Christophe Galtier|Robin Quaison|Ritchie De Laet|Cristiano Lucarelli|
  Alan Hutton|Charlie Austin|Sébastien Bassong|Emiliano Insúa|Loukas Vyntra|Leo Franco|Pedro Geromel|Marek Suchý|
  Niclas Alexandersson|Erik Pieters|Gaël Givet|Zdravko Kuzmanović|Aaron Hughes|David Jarolím|Halil Altıntop|Joel Obi|
  Romaric|Aaron Hunt|Benito Floro|Clément Grenier|Yoshika Matsubara|Jeffrey Bruma|Nuno Valente|Gurban Gurbanov|
  Dani Aranzubia|Curtis Davies|Ben Amos|Patrik Andersson|Andres Oper|Yaroslav Rakitskiy|Martin Jol|Marek Čech|
  Jonathan Spector|Kyriakos Papadopoulos|Michel Bastos|John Mensah|Valeri Bojinov|Danko Lazović|
  Pablo Hernández Domínguez|José Kléberson|Andrew Johnson|Daniel Burley Woolfall|Christian Wilhelmsson|
  Franky Van der Elst|Iván Campo|Ji Yun-nam|Paweł Brożek|Thomas Kahlenberg|Liédson|Antonio Barragán|Jan Kromkamp|
  Guillaume Hoarau|Luigi Allemandi|Alexandros Tziolis|Stephen Ward|Roberto Sensini|Chris Baird|Jeff Hendrick|
  Agustín Orion|Paul Van Himst|Marcus Allbäck|Paulo Henrique Ganso|Lorenzo Fernández|Eric Gerets|Mirko Cro Cop|
  Vanderlei Luxemburgo|Lorenzo Buffon|Borja Valero|Juan Antonio Pizzi|Eduard Streltsov|Lee Woon-jae|Walter Mazzarri|
  Dan Gosling|Arie Haan|Arouna Koné|Ricardo Bochini|Stanislav Šesták|Dong Fangzhuo|Sol Bamba|Jacek Bąk|Timmy Simons|
  Emilio Izaguirre|Alexander Büttner|Steven Defour|Sergej Barbarez|Ljupko Petrović|Sandro Wagner|Alan Pardew|
  Jay Rodriguez|Nery Pumpido|Tim Ream|Joshua King|Peregrino Anselmo|Stéphane Ruffier|Victor|Álvaro Gestido|
  René Houseman|José Luis Brown|Cobi Jones|Aly Cissokho|Roman Neustädter|Guillermo Franco|Angelo Di Livio|
  Libor Sionko|Rodrigo Taddei|Mido|David Rozehnal|Václav Svěrkoš|Bebé|Oscar Hiljemark|Charles Itandje|Radoslav Kováč|
  Manolo Gabbiadini|Julian Schieber|Karlheinz Förster|David Vaughan|Ross Turnbull|Markus Rosenberg|Daniel Caligiuri|
  Ermin Bičakčić|Bekim Balaj|Kléber Laube Pinheiro|David Bentley|Yūji Hironaga|Akihiro Endō|Hiroyuki Shirai|Wim Kieft|
  Cristiano Doni|Luis Arconada|Andrea Poli|Abelardo Fernández|Martin Dahlin|Johnny Haynes|Jonathan Walters|
  Ludovic Obraniak|Alberto Paloschi|Artjoms Rudņevs|Ignacio Zoco|Jonas|Taison|Thomas Schaaf|Carlton Cole|Andreas Beck|
  Paulo Gazzaniga|Marco Bizot|Zoltán Stieber|Jens Stryger Larsen|Albert Luque|Juan Manuel Vargas|Helmut Duckadam|
  Alexandros Tzorvas|Yannis Maniatis|Klaus Fischer|Mario Bolatti|Georgios Tzavellas|Ștefan Radu|Jeffrey Schlupp|
  Aleksandar Luković|Mohamed Al-Deayea|Sergei Semak|Martin Jørgensen|Emanuel Pogatetz|Pascal Chimbonda|Simon Davies|
  Jesús Fernández Collado|Cha Du-ri|Djamel Mesbah|Nenad Milijaš|Rodolphe Seeldrayers|Lars Jacobsen|An Yong-hak|Sammir|
  Dariusz Dudka|Kirill Nababkin|Petar Zhekov|Kagisho Dikgacoi|Édison Méndez|Jason Culina|Denys Harmash|
  Quinton Fortune|Maciej Rybus|David Lafata|Tony Pulis|Keiren Westwood|Adlène Guedioura|Miguel Ángel Lotina|
  Thomas Ravelli|Bradley James|Håvard Nordtveit|Nereo Rocco|Majed Abdullah|Jock Stein|Scott Brown|Fernando Amorebieta|
  Sergio Asenjo|Noel Valladares|Yura Movsisyan|Jermaine Jones|Heinz Flohe|Marcelo Martins Moreno|Vladimir Bystrov|
  Mario Suárez|Salvatore Bocchetti|Michał Żewłakow|Pascal Zuberbühler|Franco Di Santo|Leonid Slutsky|Amir Abrashi|
  Danny Simpson|Vratislav Lokvenc|Damiano Tommasi|Henning Berg|Anthony Vanden Borre|Mario Stanić|Ildefons Lima|
  Aitor Karanka|Maxime Gonalons|Peter Bonetti|Enrico Chiesa|Giuseppe Baresi|Matías Almeyda|Trifon Ivanov|
  Bert Trautmann|Okan Buruk|Harry Gregg|James Chester|Andreas Weimann|György Sárosi|Linda Sembrant|Henri Michel|
  Joachim Streich|Aljoša Asanović|Lee Keun-ho|Roberto Dinamite|Bernhard Cullmann|Roque Máspoli|Nikita Simonyan|
  Koji Morisaki|José Ángel Iribar|Volker Finke|Martin Hinteregger|Heinz Lindner|Ernst Wilimowski|František Plánička|
  Nathaniel Chalobah|Benoît Trémoulinas|Sabri Lamouchi|Ayila Yussuf|Graham Zusi|Manuel Jiménez Jiménez|Ryan Fraser|
  Zózimo|Jimmy Armfield|Orestis Karnezis|Carlos Cuéllar|Stéphane Guivarc'h|Jay Spearing|Bobby Zamora|Igor Semshov|
  Luke Young|Cristiane Rozeira|Shkëlzen Gashi|Jack Colback|Benjamin Stambouli|Jüri Lossmann|Paul Lambert|
  Shigeru Morioka|Shunichi Ikenoue|Miralem Sulejmani|Gerardo Torrado|Luca Antonini|Diego Cavalieri|Jens Jeremies|
  Adel Taarabt|Lacina Traoré|Alain Boghossian|Park Joo-ho|João Vieira Pinto|Aron Jóhannsson|Archie Thompson|
  Jean-Marc Bosman|Aad de Mos|Johan Vonlanthen|Bryan Oviedo|Kaj Leo Johannesen|Frank Baumann|Francesco Coco|
  Andreas Herzog|Aílton Gonçalves da Silva|David Limberský|Aruna Dindane|Rani Khedira|Édgar Barreto|François Clerc|
  Dani Pacheco|Lyuboslav Penev|Zvonimir Soldo|Danny Gabbidon|Jared Borgetti|Stuart Holden|Nélson Oliveira|
  Ramazan Özcan|Siboniso Gaxa|Al-Saadi Gaddafi|Andreas Hinkel|Nigel Reo-Coker|Rasmus Elm|Jan Wouters|Michalis Sifakis|
  Paolo De Ceglie|Jorge Andrade|Oussama Assaidi|Stefano Mauri|Saša Ilić|Maksim Shatskikh|Sergi Barjuan|Marc Muniesa|
  Katlego Mphela|Cristian Riveros|Matteo Ferrari|Dragoslav Šekularac|Denny Landzaat|Germán Lux|Hedwiges Maduro|
  Toni Turek|Roman Eremenko|Willem van Hanegem|László Bölöni|Roberto Acuña|Gary McAllister|Kostas Fortounis|
  Tomáš Pekhart|Iván Hurtado|Wesley Sonck|Charles Kaboré|Steven Naismith|Horst-Dieter Höttges|Alberto Tarantini|
  Andrea Stramaccioni|Anthony Annan|Amin Younes|Josip Skoblar|Abel Balbo|Ricardo Osorio|Otto Addo|Samuel Inkoom|
  Tsepo Masilela|Andrés Scotti|Jung Sung-ryong|György Garics|Rafael Martín Vázquez|Norman Hunter|Thomas Doll|
  Roger Byrne|Valeri Nepomniachi|Roberto Rosato|Roberto Cherro|Steve Clarke|Mattia Destro|Giovanni Galli|
  Ivan Tričkovski|Ronny Johnsen|Jozef Vengloš|Tomáš Skuhravý|Caroline Seger|Emilio Nsue|Aldo Serena|
  José Luis Cuciuffo|Vsevolod Bobrov|Abdelaziz Barrada|Marco Bode|Santos Urdinarán|Mapou Yanga-Mbiwa|Bakary Koné|
  Eraldo Monzeglio|Bill Foulkes|Attila Fiola|Mitchell Weiser|Kaito Yamamoto|Enrique Guaita|Hans Tilkowski|
  Miodrag Božović|Marc Planus|Matěj Vydra|Cléo|Jürgen Locadia|Steven Caulker|Yann M'Vila|Ivan Obradović|
  Jussiê Ferreira Vieira|Landry Nguémo|Danny Murphy|Andreas Ottl|Abdul Kader Keïta|Anton Ferdinand|Steven Fletcher|
  Gabriel Obertan|Thomas Strunz|Simon Poulsen|Aymen Abdennour|Stephan Andersen|Óscar Pereiro|Eike Immel|Kossi Agassa|
  John Ruddy|Manuel Friedrich|Yıldıray Baştürk|Niklas Moisander|Charles N'Zogbia|Eliseu|Abdoulaye Faye|
  Sebastián Eguren|Kieran Richardson|Pirmin Schwegler|Satoru Noda|Marco Fabián|Gale Harold|Damien Perquis|
  Mounir El Hamdaoui|Martin Jiránek|Kenneth Omeruo|Simone Padoin|Takeshi Motoyoshi|Ignacio Camacho|Roger Lemerre|
  Luigi Bertolini|Masahiro Sukigara|Pablo Piatti|Umberto Caligaris|Marcelo Gallardo|Brown Ideye|Herbert Prohaska|
  Gorka Iraizoz|Philipp Degen|Nick Powell|Aurélien Chedjou|Norberto Alonso|Sota Nakazawa|Kenji Fukuda|Lee Cattermole|
  Nathan Delfouneso|Cristian Brocchi|Katie Taylor|Paolo Cannavaro|Jordi Codina|Hong Yong-jo|Ezzaki Badou|
  Phil Younghusband|Nikos Liberopoulos|Scott Sinclair|Ivica Dragutinović|Jakob Poulsen|Juan Pablo Ángel|Dickson Etuhu|
  Luis del Sol|Moeneeb Josephs|Vince Grella|Luís Boa Morte|Marcelo Zalayeta|Cristian Daniel Ledesma|Steve von Bergen|
  Hans Sarpei|Adri van Tiggelen|Diego Buonanotte|Nabil El Zhar|Moustapha Salifou|Younes Kaboul|Gilberto da Silva Melo|
  Tal Ben Haim|Rory Delap|Sylvain Distin|Sam Hutchinson|Kenwyne Jones|Iván de la Peña|Marek Heinz|
  Alexis Ruano Delgado|Denis Kolodin|Stéphane Henchoz|Radoslav Zabavník|Kim Nam-il|Tobias Linderoth|Cristiano Zanetti|
  Oier Olazábal|Gabri García|Jores Okore|Kim Bo-kyung|Ove Kindvall|Tim de Cler|Gabriel Tamaș|Bořek Dočkal|
  Junior Hoilett|Juan Pablo Carrizo|Remko Pasveer|Haris Medunjanin|Telê Santana|Ferenc Bene|Boško Balaman|
  Daniel Jensen|Walter Centeno|Fran Mérida|Roman Hubník|Andrés D'Alessandro|Carlos Ruiz|Marko Dević|
  Éric Djemba-Djemba|Mevlüt Erdinç|Carlos Zambrano|Mauro Bellugi|Amarildo Tavares da Silveira|Humberto Suazo|
  Jaroslav Drobný|Pierino Prati|Stefano Fiore|Ji Dong-won|Jonathan Soriano|Ricardo Oliveira|César Sánchez|
  Adam Matuszczyk|Egidio Arévalo Rios|Sebastián Fernández|Volodymyr Bezsonov|Madjid Bougherra|Germán Burgos|
  Ruud Geels|Sávio|Dušan Bajević|Claudio Reyna|Trevor Brooking|Bruce Arena|Florin Răducioiu|Eusebio Sacristán|Helton|
  Bert Patenaude|Jupp Derwall|Dirceu|Jocelyn Angloma|Amedeo Amadei|Nicola Berti|Andreas Ulmer|Sofia Jakobsson|
  Dominique Rocheteau|Dorinel Munteanu|Aleksandr Yerokhin|James Troisi|Everaldo|Luca Antonelli|Steve Coppell|
  Thorsten Fink|Ibrahima Traoré|Aleksandar Trajkovski|Daniel Fonseca|Marwin Hitz|Attilio Ferraris|Jesús María Pereda|
  Diego Reyes|Tomáš Hubočan|Anton Ondruš|Juanmi Jiménez|Izet Hajrović|Rúrik Gíslason|Ádám Bogdán|Troy Deeney|
  Tim Matavž|Marvin Martin|Álvaro González Soberón|Roberto Trashorras|Dieter Hoeneß|Rabiu Afolabi|Oscar Pérez Rojas|
  Cris|Jan Polák|Werner Kohlmeyer|David O'Leary|Bernd Förster|Connor Wickham|Yoshinori Taguchi|Georgi Shchennikov|
  Christoph Daum|Lorenzo Ebecilio|Ryan Shawcross|Erik Jendrišek|Magomed Ozdoyev|Robin Knoche|Ricardinho|
  Christian Wörns|Manucho|Pedro León|Jang Hyun-soo|Takafumi Akahoshi|Alexi Lalas|Don Revie|Tim Sparv|Darko Lazović|
  Chris Hughton|Adrian Mierzejewski|Ri Myong-guk|Timothy Chandler|Raúl Amarilla|Wim Jonk|Marcel Schäfer|Gino Colaussi|
  Gökhan Zan|Edmund Conen|Roy Carroll|Garba Lawal|Ogenyi Onazi|Jakub Słowik|Petri Pasanen|Stephen Kelly|Zlatko Dedić|
  Zlatko Čajkovski|Nils Petersen|Yutaro Abe|Fabrizio Miccoli|Henryk Kasperczak|Nicola Legrottaglie|Yannis Fetfatzidis|
  Santiago Ezquerro|Hatem Trabelsi|Alessandro Gamberini|Iván Kaviedes Toaquiza|Nathan Redmond|Pablo Contreras|
  Paul Le Guen|Emiliano Viviano|Álvaro Vázquez|Pablo Edson Barrera|Ivan Vicelich|Artur Sobiech|
  Josué Anunciado de Oliveira|Nedum Onuoha|André Santos|Sandro Salvadore|Bibiana Steinhaus|Adam Smith|Brede Hangeland|
  Paulo da Silva|Cuco Martina|Radosav Petrović|Omar Bravo|Mišo Brečko|Steve Staunton|Benik Afobe|Keith Andrews|
  Benjamin Huggel|Kew Jaliens|Jimmy Briand|Benoît Cheyrou|Andy Selva|Jake Livermore|Dame N'Doye|Josep Samitier|
  Colin Kâzım-Richards|Alberto Botía|Virginio Rosetta|Agustín Delgado|Fabián Orellana|Miguel Ángel Angulo|
  Christoph Spycher|Gary Caldwell|Víctor Muñoz|Moritz Leitner|Leon Balogun|Alessio Tacchinardi|Luis Milla|Mario Corso|
  Marco Motta|Gus Poyet|Ahmad Radhi|Angelo Anquilletti|Azeglio Vicini|Temur Ketsbaia|Andrzej Szarmach|José Cardozo|
  Oleguer Presas|Oswaldo Sánchez|Igor Dobrovolski|Kerlon Moura Souza|Christian Benítez|Luciano Narsingh|Luc Nilis|
  Giuseppe Giannini|Roland Juhász|Guy Demel|Esteban Paredes|Ryad Boudebouz|Habib Beye|Raymond Goethals|Jon Flanagan|
  Alex de Souza|Nilla Fischer|Anatoliy Byshovets|Ergys Kaçe|Mauricio Victorino|Óliver Torres|Siyabonga Nomvethe|
  Moreno Torricelli|Leandro Cufré|Gonzalo Rodríguez|Jorge Olguín|Patrick Müller|Julien Faubert|Alberico Evani|
  Mario Frick|Efraín Juárez|José Chamot|Mohammed Abdellaoue|Manuel Pablo|Kim Jung-woo|Emmanuel Agyemang-Badu|
  Slobodan Rajković|Paulo Sérgio|Chris Brunt|Mario Gaspar Pérez|Henrik Dalsgaard|Bonaventure Kalou|Bernard Genghini|
  Dzhano Ananidze|Medhi Lacen|Carlos Bianchi|Mohamed Diamé|Koldo Álvarez|Héctor Yazalde|Gabriel Torje|
  Norman Whiteside|Barry Bannan|Josip Kuže|Anghel Iordănescu|Lucien Favre|John Langenus|Vyacheslav Shevchuk|
  Carsten Ramelow|Søren Lerby|Huub Stevens|Patrick Battiston|Sebastião Lazaroni|Werner Liebrich|Túlio de Melo|
  Rune Jarstein|Francisco Buyo|Angelo Domenghini|Max Gradel|Sergio Escudero Palomo|Hisashi Tsuchida|Shin Tae-yong|
  Atomu Tanaka|Fabian Johnson|Diego Demme|José de Jesús Corona|Michael Lang|Ricardo Giusti|Branko Zebec|
  Patrick Herrmann|Konstantin Vassiljev|Henri Saivet|Daniel Pudil|Eniola Aluko|Orlando Engelaar|Sidney Sam|
  Steed Malbranque|Jérôme Rothen|Rafael Alkorta|Abdoulaye Diallo|Maksym Kalynychenko|Ian Holloway|Winston Bogarde|
  Emmanuel Mayuka|Pedro Mosquera|Austin Ejide|Alfred Duncan|Antonio López|Marco Benassi|Daniela Iraschko-Stolz|
  Craig Gardner|Tommaso Rocchi|Nicolai Boilesen|Marcus Hahnemann|Tony Woodcock|Harutaka Ono|Adam Nawałka|
  Masatada Ishii|Thomas Brdarić|Ján Ďurica|Romeo Benetti|Lee Chun-soo|Jérémie Aliadière|Krisztián Németh|
  Scott Chipperfield|Levan Kobiashvili|Miguel Lopes|Duda|Álvaro Domínguez|Zlatko Kranjčar|Matt Jarvis|Liam Ridgewell|
  Matthew Taylor|Boško Janković|Henk Timmer|Shigenori Hagimura|Felipe Gutiérrez|Tamás Kádár|Benny Feilhaber|
  Stig Inge Bjørnebye|Steven Taylor|Steve Harper|Andy van der Meyde|Andrea Dossena|Johann Vogel|Chioma Ajunwa|
  Ümit Davala|Ilija Petković|Nick Barmby|Riccardo Ferri|Josh McEachran|Mix Diskerud|Jürgen Sparwasser|Ralf Edström|
  MacBeth Sibaya|Thomas Linke|Hokuto Nakamura|Tatsuya Masushima|Pablo Cavallero|Pablo Gabriel García|Kevin Davies|
  Marco Donadel|Nenê|Magnus Hedman|Walter Pandiani|Mineiro|Segundo Castillo De Barberan|Paul McShane|Roman Sharonov|
  Mariano Pernía|Raúl Tamudo|Viorel Moldovan|Niki Zimling|Diego Placente|Florent Sinama Pongolle|Antar Yahia|
  Juan Arango|Sepp Piontek|Quincy Owusu-Abeyie|Guillermo Amor|Karim Ziani|Mordechai Spiegler|Servet Çetin|
  Daniel Ayala|Bartosz Bosacki|Martin Laursen|Jaromír Blažek|Rajko Mitić|Cameron Jerome|Mikel Alonso|Oleksandr Aliyev|
  Ivan Leko|Wolfgang Weber|Kurban Berdyev|Nicolás Pareja|Saeed Al-Owairan|Didier Ya Konan|Amado Guevara|
  Gökdeniz Karadeniz|Cristian Săpunaru|Agne Simonsson|Billy Meredith|Almuth Schult|Fernando Gomes|Mikael Antonsson|
  Stephen Hunt|Albert Jorquera|Frank Arnesen|Aleksandrs Cauņa|Vitālijs Astafjevs|Matthew Amoah|Tijani Babangida|
  Diego Capel|Stéphane Grichting|Steve Gohouri|Felipe Santana|Jan Laštůvka|Pablo Ibáñez|Fred Rutten|Raúl Bravo|
  Sammy Bossut|Rune Bratseth|Jesper Olsen|Raffaele Palladino|Ander Iturraspe|Klas Ingesson|Anatoly Banishevsky|
  Cléber Santana|Danny Shittu|Roberto Pruzzo|Shaka Hislop|Marco Rose|Edu|Tony Cascarino|Jerko Leko|
  Julio Olarticoechea|Claudio Borghi|Eyong Enoh|Rafał Murawski|Olivier Dacourt|Miloš Ninković|Craig Cathcart|
  Mario Eggimann|Maxime Bossis|Oleg Ivanov|Adam Larsen Kwarasey|Dmitri Bulykin|Carlos Pavón|Salvador Cabañas|
  Ramaz Shengelia|Viliam Schrojf|Stefan Schwarz|Eduardo Gonçalves de Oliveira|Scott Dann|Joan Verdú|Sebastian Mila|
  Jádson|Cesare Bovo|Jurica Vranješ|Cosmin Olăroiu|Estanislau Basora|Deividas Šemberas|Youssef El-Arabi|
  Richard Wright|Jordi Gómez|Tomas Danilevičius|Kim Jin-su|Didier Six|Nicola Sansone|Edison Flores|Amedeo Biavati|
  Amedeo Carboni|Marius Lăcătuș|Dmitri Alenichev|Chendo|Dimitris Papadopoulos|Stuart Baxter|Jan Jongbloed|
  Oleg Romantsev|Ricardo La Volpe|Arlind Ajeti|Frank Mill|Frank Marshall|Gyula Lóránt|Lajos Tichy|Mick McCarthy|
  Tom Carroll|Alfred Pfaff|Orlando Peçanha|Alf-Inge Haaland|Robert Snodgrass|Jair da Costa|Iago Falque|Tommy Smith|
  Mark Boone Junior|Raúl de Tomás|Antonio Mirante|Rogelio Funes Mori|Kara Mbodji|Slava Metreveli|Christopher Trimmel|
  Antonio Benarrivo|Avdija Vršajević|Ernesto Mascheroni|Aleksandar Tirnanić|Leonardo Bittencourt|Bibras Natcho|
  Danilo Gabriel de Andrade|Jakob Jantscher|Luis Cubilla|Luis Artime|Mikel Balenziaga|Marians Pahars|Ádám Pintér|
  Luke Wilkshire|Libor Kozák|Titus Bramble|Sergi Gómez|Sergio González Soriano|Thomas Kraft|Jean-Christophe Bahebeck|
  Petter Hansson|Rémi Gaillard|Mark Owen|Sinha|David Meyler|Dieter Eilts|Nadine Keßler|Makoto Sugiyama|Lee Baxter|
  Claude Puel|Gerhard Hanappi|Sebastian Jung|Abdelkader Ghezzal|Jia Xiuquan|Kornel Saláta|Kazuki Teshima|
  Leandro Domingues|Jung Woo-young|Jan Jönsson|Reinaldo|Alcindo Sartori|Marinaldo Cícero da Silva|Christie Pearce|
  Julio César Pinheiro|Vivian Woodward|Salif Diao|Suk Hyun-jun|Simone Laudehr|Tonny Vilhena|Andraž Kirm|Adam Taggart|
  Pedro Mendes|Samuel Holmén|Chidi Odiah|Roland Linz|Giannis Amanatidis|Daniel Majstorović|Sotiris Kaiafas|
  Milan Rapaić|Marcin Kamiński|Massimo Bonini|László Budai|Krunoslav Lovrek|Jan Tomaszewski|Sammy Ameobi|Marko Šuler|
  Alexander Merkel|Patrick Helmes|Radhi Jaïdi|Jack Collison|Ivano Bordon|Frank Rost|Daniel Kolář|Jhon Córdoba|
  Yosuke Fujigaya|Fabian Ernst|Omar Elabdellaoui|Seiya Fujita|Naoki Matsuyo|Masanaga Kageyama|Ai Kesen|
  Josef Hickersberger|Sandro Rosell|Matthew Booth|Dele Aiyenugba|Willi Schulz|Curro Torres|Paul Stalteri|
  Asier del Horno|Jonas Olsson|Karim Matmour|Rúben Micael|Claudio Morel|Hassan Yebda|Ángel Bossio|
  Ricky van Wolfswinkel|Dudu Georgescu|Ulrich Ramé|Zisis Vryzas|Roberto Hilbert|Yasushi Endō|Valon Berisha|Dídac Vilà|
  Matt Besler|Enrique Vera|Dragoslav Jevrić|Digão|Afonso Alves|Jesper Blomqvist|Prince Tagoe|Sammy Adjei|Dean Ashton|
  Mikael Forssell|Denis Caniza|Philippe Christanval|Bakari Koné|Isidro Lángara|Benoît Pedretti|Carlos Tenorio|
  Jacques Santini|Lee Carsley|Kyle Naughton|Carl Medjani|Frederik Sørensen|Christopher Samba|Matthew Etherington|
  Marco Andreolli|Eddie Johnson|Lars Olsen|Ángel Javier Arizmendi|Henri Lansbury|Tomislav Ivić|Ștefan Kovács|
  Alejandro Domínguez|Ulises Cruz|Nikos Machlas|James Vaughan|George Graham|David Healy|Javier Garrido|Joe Jordan|
  Jan Heintze|Terry Butcher|Andriy Vorobey|Miguel Torres Gómez|Marco Simone|Kamil Kopúnek|Diomansy Kamara|
  Thomas Christiansen|Dušan Kuciak|Dettmar Cramer|Kawin Thamsatchanan|Oscar Wendt|Júnior Baiano|Bülent Korkmaz|
  Milovan Rajevac|Erjon Bogdani|Yunus Mallı|John Sivebæk|Abdul Majeed Waris|Ismaïl Aissati|Anatoliy Demyanenko|
  Andrii Rusol|Alex Teixeira|Nacer Barazite|Mark Paston|Teddy Lučić|Bernard Diomède|Karel Brückner|Abe Lenstra|
  Ignacio María González|Lee Addy|Erik Edman|Michael Mancienne|Georgi Asparuhov|Albert Celades|Paul Aguilar|
  Eldin Jakupović|Nadir Belhadj|Ilie Dumitrescu|Gustavo Adrián López|José Manuel Jurado|Timm Klose|Facundo Roncaglia|
  Hwang Sun-hong|Héctor Rial|Luc Castaignos|Rolando Fonseca|Sergio Escudero|Raphaël Wicky|Adrian Ilie|Ismael Urzaiz|
  Amadeo Carrizo|Ilie Poenaru|Marek Saganowski|Daniel Fernandes|Ján Popluhár|Lobo Carrasco|Vicente Feola|
  Teodoro Fernández|Marius Stankevičius|Edgaras Jankauskas|Stefano Tacconi|Kévin Constant|Raimond Aumann|
  José Emilio Amavisca|José Antonio Aguirre|Miodrag Belodedici|Modeste Mbami|Gerard López|Glenn Hysén|Luis Marín|
  Goran Vlaović|Anders Limpar|José Luis Mendilibar|Ignasi Miquel|Lennart Skoglund|Ramy Rabia|Ferran Olivella|
  John Boye|Danijel Ljuboja|Mihály Lantos|Joaquín Larrivey|Neil Etheridge|Edin Višća|Rubén Castro|José Sanfilippo|
  Server Djeparov|Giancarlo De Sisti|Bernd Bransch|Samir Ujkani|Renato Ibarra|Yordan Letchkov|William Thiego de Jesus|
  Louisa Necib Cadamuro|Philippe Albert|Pajtim Kasami|Jesús Gámez|Marc Degryse|Bill Nicholson|Alfio Basile|
  Junior Agogo|Harrison Afful|Jonathan Urretaviscaya|Nobuyuki Zaizen|Paul Mariner|Jenő Buzánszky|Kenji Haneda|
  James Forrest|Oğuzhan Özyakup|Jacinto Quincoces|John van 't Schip|Sergio Bertoni|Lucas Mendes|Walter Winterbottom|
  Antonio Juliano|Schubert Gambetta|Marcelo Antônio Guedes Filho|Robert Almer|Lothar Emmerich|Néstor Lorenzo|
  Dušan Basta|Pietro Serantoni|Imre Schlosser|Renato Dirnei Florêncio|Rémi Garde|Rémy Vercoutre|Yoan Gouffran|
  Jader Volnei Spindler|Shannon Boxx|Danny Graham|Yahya Golmohammadi|Zakaria Labyad|Dieter Müller|
  Ólafur Ingi Skúlason|Óscar Córdoba|Marvin Compper|Hiroaki Matsuyama|Quim|Rubén Pardo|Aleksandre Chivadze|
  Shigemitsu Egawa|Will Robson Emilio Andrade|Fatmire Alushi|Frédéric Antonetti|Naohiko Minobe|Gaëtan Bong|
  Wolfgang Rolff|Babett Peter|Mano Menezes|Fábio de Jesus|Manuel Pasqual|Adriano Ferreira Martins|Dieter Hecking|
  Leandro Euzébio|Leandro Montera da Silva|Patrick Owomoyela|Michel Miyazawa|Bruno Quadros|Makoto Yonekura|
  Zdeněk Nehoda|Satoru Asari|Jean Carlo Witte|Masahiro Wada|Yasunori Takada|Adam Nemec|Justin Fashanu|Fernando Rech|
  Rafael Sóbis|James Beattie|Édgar Álvarez|Ákos Elek|Mattias Jonson|Jim Leighton|Hanna Ljungberg|
  Grzegorz Sandomierski|Alessandro Birindelli|Jason Davidson|Xisco|Takayuki Yoshida|Olivier Kapo|Odysseas Vlachodimos|
  Joey O'Brien|Luigi Delneri|Carlos Alberto Santos|Carlos Adriano de Jesus Soares|Takashi Rakuyama|Kosuke Yamamoto|
  Kota Ueda|Takuya Nozawa|Ueslei Raimundo Pereira da Silva|Ryohei Yamazaki|Tommy Taylor|Iván Piris|Aldo Duscher|
  Marlon Harewood|Jakub Wawrzyniak|Julius Aghahowa|Vladimir Beschastnykh|Maurice Edu|Marco Marchionni|Jonathan Zebina|
  Kris Boyd|Mattia Cassani|Josip Skoko|Rodrigo Millar|Ángel Amadeo labruna|Erwin Vandenbergh|Nigel Martyn|
  Sven Hannawald|James McFadden|Émerson Luiz Firmino|Ashley Westwood|Sandro Raniere|Teemu Tainio|Lance Davids|
  Toru Araiba|Víctor Sánchez Mata|Thomas Enevoldsen|Julio César Cáceres|Danny Guthrie|David Ngog|Tobias Hysén|
  Grant Holt|Marco Wölfli|Ireneusz Jeleń|Emir Bajrami|Ben Sahar|Lomana LuaLua|Fernando Cavenaghi|Peguy Luyindula|
  Diego Barreto|Paul Konchesky|Ed de Goey|Sander Westerveld|Javier Balboa|Emiliano Moretti|Sabri Sarıoğlu|
  Rodrigo Tello|Joe Fagan|José Luis Caminero|Oh Beom-seok|César Rodríguez Álvarez|Hendry Thomas|Guido Pizarro|
  Rubén Iván Martínez|Gusztáv Sebes|Rod Fanni|Yevhen Selin|Jonathan Biabiany|Stefan Reinartz|Carlos Gurpegui|
  Marc Crosas|Jean-François Gillet|Ahmed Faras|Dario Vidošić|Mariusz Jop|Mehmet Aurélio|Gyula Zsengellér|Eric Addo|
  Thomas Myhre|Adelardo Rodríguez|Flávio Amado|Alaixys Romao|Blaise Nkufo|Michael Beauchamp|Mario Melchiot|
  Andriy Nesmachniy|Cristian Molinaro|Custódio Castro|Julian de Guzman|Javier Irureta|Nevio Scala|Holger Osieck|
  Luca Marchegiani|Denis Alibec|Ricardo Gomes|Lisa Dahlkvist|Bruno Pezzey|Altin Lala|Yun Suk-young|Mikael Nilsson|
  Víctor Aristizábal|Piet Schrijvers|Nikola Pokrivač|Igor Štimac|Ricardo Gardner|Wayne Routledge|Joel Lindpere|
  Delio Rossi|Rodrigo Muñoz|Abdülkerim Bardakçı|Héctor Enrique|André Bahia|Marko Babić|Víctor Fernández|
  Darius Vassell|Pantelis Kafes|Eddie Pope|Phil O'Donnell|Adam Federici|Darío Cvitanich|Roberto Jiménez Gago|
  Constant Djakpa|Vangelis Moras|Cata Díaz|Arthur Numan|Dudu Aouate|Dmitri Loskov|Jack Robinson|Johan Wiland|
  Ciriaco Sforza|Adolfo Baloncieri|Adolfo Zumelzú|Ricardo Sá Pinto|Kjetil Rekdal|Ognjen Koroman|César Delgado|
  Steve Bloomer|Bruno Metsu|Bernard Voorhoof|Sergei Yuran|Romeo Castelen|Luigi Apolloni|Roman Kienast|Célia Šašić|
  František Rajtoral|Alex Stepney|Preguinho|Faas Wilkes|Andrea Petagna|Joachim Björklund|Tanju Çolak|Miguel Pardeza|
  Josep Maria Fusté|Luis Hernández|Andrejs Rubins|Lamine Gassama|Andy Najar|Mutiu Adepoju|Jérémy Morel|Fabian Frei|
  Mehdi Carcela-González|Dmitri Kharine|Joel Santana|Roberto Rosales|Danny Higginbotham|Mario Evaristo|Vítor Pereira|
  Morgan Amalfitano|Ivan Jurić|Aksel V. Johannesen|Ellyse Perry|Valentin Stocker|Sugao Kambe|Ugo Locatelli|
  Boaz Myhill|Wilson da Silva Piazza|Odil Ahmedov|Jimmy Savile|Terry McDermott|Demis Nikolaidis|Vladimir Maslachenko|
  Cristiano da Silva|Rubén Sosa|Peter Lorimer|Paulo Autuori|Giuseppe Cavanna|Shingo Hyodo|Masahiro Okamoto|
  Modibo Maïga|Ray Kennedy|Marcelo Mattos|Jorge Wagner|Jeroen Zoet|Antonín Puč|Marlos|Matthias Jaissle|Oscar Ortiz|
  Gaël Bigirimana|Oliver Kirch|Mehdi Mostefa|Miguel Gordillo|Patrick Ebert|Cheick Diabaté|Yassine Benzia|
  Edi Carlos Dias Marçal|Fellype Gabriel|Rodrigo Lacerda Ramos|Graham Taylor|Timothée Kolodziejczak|Rodney Strasser|
  Breno Borges|Óscar García Junyent|Zat Knight|Daniel Braaten|Emmanuel Rivière|Sandy Walsh|Marco Etcheverry|
  Takahiro Shimotaira|Takayuki Fujikawa|Yuji Unozawa|Taro Goto|Atsuhiro Iwai|Tomoo Kudaka|Osamu Hirose|Futoshi Ikeda|
  Atsuhiko Ejiri|Kenji Komata|Ippei Watanabe|Nobuo Kawaguchi|Masato Fue|Katsuhiro Minamoto|Shigeo Sawairi|
  Takeshi Mizuuchi|Takao Oishi|Thulani Serero|Hitoshi Tomishima|Hugo Rodallega|Mihael Mikić|Rikarudo Higa|
  Marcos Alberto Skavinski|Shinichiro Takahashi|Edmílson dos Santos Silva|Leandro Lessa Azevedo|Abdoulay Konko|
  Paolo Pulici|Magnum|Yusuke Tasaka|Geílson de Carvalho Soares|Naoki Naito|Atsuhiko Mori|Takahiro Shimada|
  Takumi Shima|Junji Koizumi|Shuta Sonoda|Masaaki Kanno|Hayato Sasaki|Lopes Tigrão|Márcio Richardes|Shunzo Ono|
  Eiji Gaya|Robbie Savage|Flávio Conceição|Anja Mittag|Siaka Tiéné|Jonathan Santana|Søren Larsen|Zurab Khizanishvili|
  Toru Yoshida|Nicolas Douchez|Luca Castellazzi|Hugo Gatti|Kevin Muscat|Carlos Gilberto Nascimento Silva|
  Gunnar Nielsen|Grigoris Makos|Pablo Orbaiz|Sylvan Ebanks-Blake|Michael Mifsud|Foued Kadir|Léo Baptistão|
  Taras Mykhalyk|Frank Stapleton|Ricardo Vaz Tê|James Tavernier|Edwin Uehara|Takumi Shimohira|Dedimar Souza Lima|
  Jun Marques Davidson|Ibai Gómez|Emerson Thome|Ryoichi Kurisawa|Shohei Abe|Takahito Soma|Isao Homma|Michihisa Date|
  Thomas Lam|Adriano Gerlin da Silva|Lena Goeßling|Martin Stranzl|Klaus Fichtel|Marco Pezzaiuoli|Benjamin Angoua|
  Djamel Abdoun|Adam Maher|Filip Hološko|David Dunn|Antonio Carbajal|Barry Ferguson|Bryan Roy|Jesper Christiansen|
  Iván Marcano|Álvaro Saborío|Maksym Koval|Gert Engels|Ángel Romano|Ânderson Polga|Karl Mai|Severino Reija|
  Éder Aleixo|Fredrik Stoor|Ivica Kralj|Amar Osim|Rafik Djebbour|Carlos Vidal|Tomo Sugawara|Tetsuya Enomoto|
  Toshihiro Matsushita|Yusuke Igawa|Rui Komatsu|Hiroki Ito|Hayato Hashimoto|Takanobu Komiyama|Felix Kroos|
  Vahid Hashemian|Serhiy Nazarenko|Norihisa Shimizu|Tadaaki Hirakawa|David Carney|Kazuhiro Murakami|Hideo Oshima|
  Hitoshi Shiota|Stelios Malezas|Carlos Bonet|Christian Pander|Stephen Carr|Per Krøldrup|Raffael|Sydney Leroux|
  Rudi Skácel|Peter Withe|Jürgen Macho|Mamadou Niang Babacar Ndiaye|Isaac Vorsah|Peter Løvenkrands|Kim Dong-jin|
  Adhemar Ferreira de Camargo Neto|John Hartson|Víctor Cáceres|Jurica Buljat|Yazid Mansouri|Andreas Bjelland|
  Erik Hamrén|Sven Tumba|Ricardo Clark|Kaspars Gorkšs|Lukman Haruna|Stephen Darby|Carlos Diogo|Ümit Özat|
  Emerich Jenei|Jack Kemp|Viola|Ondřej Čelůstka|Ikechukwu Uche|Felipe Mattioni|Gilberto Martínez|Eusebio Di Francesco|
  Marco Estrada|Agustín Aranzábal|Nolberto Solano|Daniel Gygax|Mohamed Kader|Stern John|Lee Bowyer|Pavel Kuka|
  Karim Haggui|Bart Goor|Marek Mintál|Stuart Taylor|Siyabonga Sangweni|Chris Kirkland|Jürgen Croy|Ariel Ibagaza|
  Gonzalo Fierro|David Mateos|Christian Schulz|Javier Urruticoechea|Stjepan Tomas|Lorenzo De Silvestri|
  Roberto Soriano|Tetsuo Nakanishi|Mohammadou Idrissou|Beñat Etxebarria|Sarah Bouhaddi|Bohdan Butko|Cosmin Moți|
  Rami Shaaban|Danny Mills|Satoshi Horinouchi|Elderson Echiéjilé|José Manuel Moreno|Dele Adeleye|Bernardo Corradi|
  Attilio Demaría|Juan Manuel Asensi|Fabio Coltorti|Guillermo Subiabre|Johan Mjällby|Migueli|Pedro Munitis|
  Nikolay Mihaylov|Zeki Fryers|Artem Kravets|Samed Yeşil|Pierre Womé|Alberto Costa|Buakaw Banchamek|Ricardo Cabanas|
  Predrag Đorđević|Vivian Campbell|Víctor Ruiz|Manuel del Moral|Oscar Lewicki|Francisco Pavón|José Francisco Molina|
  Óscar Sonejee|Tofiq Bahramov|Timothée Atouba|Salvador Sadurní|Takahiro Kawamura|Souleymane Diawara|Yoo Sang-chul|
  Aleksandr Borodyuk|Arkadiusz Głowacki|Radosław Sobolewski|Kim Shin-wook|Alberto Medina|Mirel Rădoi|
  José Ramón Alexanko|Michal Bílek|Alexey Smertin|Pat Rice|Branko Oblak|Henk ten Cate|Lee Ho|Adriano Pimenta|
  Stanislav Manolev|Fabio Liverani|Akwá|David Nugent|Serey Dié|Arne Brustad|John Robertson|Ricardo Rocha|
  Manuel da Costa|Kim Little|Ricardo Gallego|Genki Omae|John Jensen|Fredrik Stenman|Igor Bišćan|Pia Sundhage|Guy Roux|
  Roman Shishkin|Markus Suttner|Georges Mandjeck|Ronnie Hellström|Paulo César Caju|Héctor Baley|Roberto Mussi|
  Alexander Kačaniklić|Panagiotis Tachtsidis|Franco Selvaggi|Dmitri Kirichenko|Badr El Kaddouri|Raúl Bobadilla|
  Matías Silvestre|Jonas Thern|Viktor Fayzulin|Dennis Viollet|Víctor Bernárdez|Lee Seung-yeoul|
  Sergey Viktorovich Ryzhikov|Daniel Bravo|Domingos da Guia|Giacomo Bulgarelli|Alexander Tettey|Khoren Oganesian|
  José Villalonga|Dušan Švento|Miguel Britos|Armando Castellazzi|Franky Vercauteren|Víctor Rodríguez Andrade|
  Georges Grün|John Bosman|Kim Min-woo|José Iraragorri|Néstor Clausen|Fernando De Napoli|John Alvbåge|Casey Stoney|
  Tom Ince|James Kwesi Appiah|Michael Johnson|Franciszek Smuda|Mariano Ferreira Filho|Fábio Alves Félix|
  Abdoulaye Méïté|Alex Wilkinson|Craig Moore|Heiðar Helguson|Luke Moore|Adrian Mariappa|Maren Lundby|Yosuke Nozawa|
  Jean-Daniel Akpa Akpro|Mohammed Rabiu|Jérémie Bréchet|Jean-Paul Boëtius|Esteban Alvarado|Tomasz Wałdoch|Gökhan Töre|
  Änis Ben-Hatira|Inka Grings|Jupp Kapellmann|Roberto Anzolin|Will Hughes|Marcelo Lipatín|Ryuji Ishizue|
  Fernando Paternoster|Daniel Didavi|Anthony Le Tallec|Andrzej Kubica|Jonathan Schmid|David Kipiani|Éverton Santos|
  Kim Jin-hyeon|José Carlos Ferreira Filho|Paulinho McLaren|Richard Keogh|Kozo Yuki|Zdenko Verdenik|Daniel Schwaab|
  Alexandre da Silva|Eddie Lewis|Houssine Kharja|Javier García Portillo|Pape Souaré|Manuel Preciado Rebolledo|
  Tamás Hajnal|Dario Knežević|Daniel Andersson|Franco Foda|Giancarlo Bercellino|Goran Gavrančić|Ted Drake|
  Justin Hoyte|Gernot Rohr|Per Ciljan Skjelbred|Nigel Pearson|Simon Terodde|Øyvind Leonhardsen|Anthony Knockaert|
  Benjani Mwaruwari|Zlatan Muslimović|Roy Beerens|Christian Lell|Jan Rezek|Vitor Júnior|Raphael Botti|Ânderson Lima|
  André Cruz|Sergei Gorlukovich|Floyd Ayité|Masahiro Fukazawa|Zetti|Michael Tarnat|Anatoly Tarasov|Zvonimir Vukić|
  Pantelis Kapetanos|Andreas Görlitz|Toru Kamikawa|Ousmane Viera|Kenny Sansom|Ángel María Villar|Behrang Safari|
  Silvia Neid|Ángel López|Bruno Labbadia|Flavio Roma|Ivo Iličević|Andre Wisdom|Ryuta Sasaki|Luis Amaranto Perea|
  Reinhard Libuda|Robert Fernández|Stefano Okaka|Sébastien Pocognoli|Ibrahim Ba|Matteo Brighi|Bjørn Helge Riise|
  Tomislav Dujmović|Adi Rocha|Patrick Mtiliga|Marek Sapara|Ricki Herbert|Steven Reid|Tolgay Arslan|Rafał Wolski|
  Panajot Pano|Ousmane Dabo|Gai Assulin|Lautaro Acosta|Ezequiel Schelotto|Nawaf Shukralla|Diego Pozo|
  Nikos Spyropoulos|Roger Espinoza|Carl Valeri|Grzegorz Rasiak|Miroslav Karhan|Francisco Fonseca|Yegor Titov|
  Emmanuel Olisadebe|Luciano Galletti|David Batty|Dmitri Khokhlov|Martin Fenin|Juan Rodríguez|Herculez Gomez|
  Martin Jakubko|Erich Ribbeck|Giandomenico Mesto|Bruno Uvini|Édgar Benítez|Rodney Wallace|Darren O'Dea|Packie Bonner|
  Edson Buddle|James Holland|Luis Carniglia|Wim Suurbier|Dean Saunders|Vitālijs Maksimenko|Sacha Kljestan|David Degen|
  Arminas Narbekovas|Nicky Shorey|Eugene Galekovic|Christos Patsatzoglou|Mika Väyrynen|Otman Bakkal|Ismaël Bangoura|
  Juan Guillermo Castillo|Faouzi Chaouchi|Andrej Komac|Bogdan Stelea|Tom De Mul|Marco Caneira|Fabián Carini|
  David Navarro|Adolfo Pedernera|José Ángel Crespo|Julio dos Santos|Phil Thompson|Francisco Yeste|Francileudo Santos|
  Yannis Goumas|Ian Harte|Joaquín Caparrós|Kim Jin-kyu|Joey Didulica|Charles Gmelin|Germán Denis|Alexei Eremenko|Miku|
  Danny Koevermans|Nam Tae-hee|Sascha Riether|Hamer Bouazza|Darío Silva|Caboré|Albert Nađ|Owen Coyle|Matt McKay|
  Erik Mykland|Herbert Kilpin|Robert Acquafresca|Paul Bosvelt|Walter Martínez|Kim Vilfort|Ruud Hesp|Anthony Šerić|
  Tony Lochhead|Rodolfo Rodríguez|Vedran Runje|Guilherme Siqueira|Miljan Miljanić|Albert Bunjaku|Dick Nanninga|
  Gaëtane Thiney|Fábio Camilo de Brito|Mike Williamson|Jackie Groenen|Jacques Songo'o|Márton Fülöp|Gergő Lovrencsics|
  Senijad Ibričić|Luciano Figueroa|Ravel Morrison|Vasilis Tsiartas|Rubinho|Michael Raymond-James|Martin Hiden|
  Andrew Redmayne Cyclat|Berry van Aerle|Osman Chávez|Peter Whittingham|Ognjen Vranješ|Andriy Husin|Lorenzo Minotti|
  Rubén Pérez del Mármol|Tomer Hemed|Borislav Mihaylov|Ryang Yong-gi|Youssouf Mulumbu|Joe Kinnear|Antonín Kinský|
  Antonio Valentín Angelillo|Howard Kendall|Edgar Ié|Enar Jääger|Kenta Tokushige|Alain Traoré|Murtaz Khurtsilava|
  Gaizka Toquero|Jon Aurtenetxe|José Roberto de Oliveira|Friaça|Eusebio Tejera|Anthony Modeste|Pierre-Michel Lasogga|
  Néstor Ortigoza|Javier de Pedro|Jean-Luc Ettori|Sven Rydell|Neil Webb|Fyodor Cherenkov|Ferdinand Daučík|
  Szabolcs Huszti|Daniel Killer|Arnold Mühren|Olaf Marschall|Naoaki Aoyama|Jozef Adamec|Anfilogino Guarisi|
  Bernhard Klodt|Periko Alonso|Dion Dublin|Sisinio González Martínez|Glenn Strömberg|Marco Cassetti|Karen Bardsley|
  Toni Duggan|Sambou Yatabaré|Ismaël Traoré|Ri Kwang-chon|Henrique Pacheco Lima|Andrés Mazali|Marvin Ogunjimi|
  Kirill Kombarov|Djakaridja Koné|Alan Carvalho|Ricardo van Rhijn|Saber Khelifa|Hennes Weisweiler|John Egan|
  Erwin Hoffer|Daniel Sanchez|Matthieu Delpierre|Christian Streich|Georg Niedermeier|Armin Veh|Oliver Sorg|
  Fabian Lustenberger|Kazuya Igarashi|Hirokazu Sasaki|Kenneth Vermeer|Toshiyuki Kosugi|Zé Castro|Magnus Wolff Eikrem|
  Josip Radošević|Masaki Chugo|Sandro Cardoso dos Santos|Alex Antônio de Melo Santos|Kenji Oba|Yuji Hashimoto|
  Diego Souza|Naoki Chiba|Carlos Valdés|Giorgos Donis|Nozomu Kato|Mark Bosnich|Kenji Yamamoto|Yuji Okuma|
  István Friedrich|Hiroshi Matsuda|Yoshinori Higashikawa|Yoshiyuki Kato|Aldrovani Menon|Karl Del'Haye|István Nyers|
  Julian Schuster|Pavel Řehák|Akinori Mikami|Everton Nogueira|Tetsu Nagasawa|Stephan Schröck|Mathieu Bodmer|
  Mile Sterjovski|Nenad Bjelica|Christian Gross|Heather O'Reilly|Kim Do-hoon|Pál Csernai|Zlatan Alomerović|Hugo Meisl|
  Masakatsu Sawa|Masao Kiba|Túlio Lustosa Seixas Pinheiro|Nicola Leali|Naoki Ishikawa|Edmilson Alves|
  Yoshiaki Maruyama|Shoki Hirai|Kenta Kano|Julio Hernán Rossi|José Jadílson dos Santos Silva|Rubén Olivera|
  Hugo Henrique Assis do Nascimento|Nikos Anastopoulos|Zoumana Camara|Thiago Quirino|Frode Grodås|Nicklas Pedersen|
  Geert De Vlieger|Jukka Raitala|Jamie Ward|Álvaro Fernández|Djimi Traoré|Naoki Maeda|Zoran Vulić|Ivan Kelava|
  Ángel Lafita|Erich Probst|Giorgos Fotakis|Javi Navarro|Tolga Zengin|Daigo Watanabe|Svatopluk Pluskal|Koji Ezumi|
  Masaki Yamamoto|Shin Kanazawa|Yūki Fukaya|Masaru Kurotsu|Sef Vergoossen|Norihiro Yamagishi|Issei Takayanagi|
  Kosei Shibasaki|Grétar Steinsson|Kenichi Kaga|Stéphane Demol|Marcus Bent|Pierre Gemayel|Max Tonetto|Miki Roqué|
  Radek Černý|Mbo Mpenza|Robert Earnshaw|Jonathan Greening|Gianluca Curci|Chris Killen|Jay DeMerit|Huh Jung-moo|
  Gavin McCann|Bakaye Traoré|Ariel Garcé|Ramón Núñez|Fabián Estoyanoff|Guillermo Barros Schelotto|Igor Korneev|
  Hawar Mulla Mohammed|Miguel Pinto|Lucas Thwala|Juan Carlos Paredes|Jiří Sobotka|Matt Derbyshire|Andriy Bal|
  Jörg Heinrich|Fran González|Aureliano Torres|Konstantinos Tsiklitiras|Bakary Sako|Tomasz Radzinski|Jere Uronen|
  Mario Regueiro|Modibo Sidibé|Tümer Metin|André Hahn|Vitali Kutuzov|Michael Silberbauer|Steffen Freund|Kees Kist|
  Mikkel Beckmann|Clarence Goodson|Richard Garcia|Håkan Mild|André Maschinot|Marcelo Delgado|Jan Morávek|Jiří Jarošík|
  Han Berger|Alain Perrin|Jeff Strasser|Bănel Nicoliță|Darío Verón|Masato Yamazaki|Anatoli Maslyonkin|
  Daniël de Ridder|Tom Henning Øvrebø|Danny Boffin|Razak Omotoyossi|Sebastián Leto|Matías González|Edgar Manucharyan|
  Fernando Morena|Gabriel Calderón|Oleksiy Byelik|Boubacar Sanogo|Andrius Skerla|Florian Kringe|Carlos Caszely|
  Lorenzo Ariaudo|Gavril Balint|Surprise Moriri|Gonzalo Castro Irizábal|Rodolfo Orlandini|Cha Jong-hyok|Iñaki Sáez|
  Henok Goitom|Adolf Scherer|Juan José Nogués|Ian Crook|Adolfo Valencia|Ian St John|Frickson Erazo|İsmail Köybaşı|
  Gary Stevens|Lincoln|Domingos Paciência|Łukasz Garguła|Peter Niemeyer|Milan Smiljanić|Ana-Maria Crnogorčević|
  Ramona Bachmann|Alberto Lopo|Sebastiano Rossi|Kwak Tae-hwi|Luis Molowny|Choi Yong-soo|Camille Abily|
  Xavier Margairaz|Paul Anderson|Ilsinho|Dean Whitehead|Andrija Delibašić|Vitorino Antunes|Fábio Rochemback|
  Jonny Magallón|Raio Piiroja|Adekanmi Olufadé|Anders Christiansen|Simon Elliott|Khouma Babacar|Marcelo Estigarribia|
  Mikael Dorsin|Marius Niculae|Kim Young-kwang|Jonathan Bornstein|Nelson Cuevas|Dorin Goian|Michael Agazzi|
  Han Kook-young|Carlos Roa|Hrvoje Ćustić|Xabier Etxeita|Voro|Vladyslav Vashchuk|Ederson Honorato Campos|
  Leonid Buryak|Darío Rodríguez|Ángel Luis Rodríguez Díaz|Juan Evaristo|Aras Özbiliz|Alexander Baumjohann|
  Christoph Leitgeb|Jerzy Brzęczek|Vidar Riseth|Alex Scott|Kamil Kosowski|Karl Hohmann|Steven Beitashour|Loris Benito|
  Boniek García|Hwang Seok-ho|Stefan Strandberg|Marko Rehmer|Nikos Sampson|Sergei Baltacha|Michael Skibbe|Max Lorenz|
  Alexander Geynrikh|Horst Szymaniak|Winfried Schäfer|Hans Pflügler|José Eulogio Gárate|Alberto Rodriguez|
  Michele Canini|Bader Al-Mutawa|Arnold Peralta|Fernando Ricksen|Gakuto Kondo|Igor Shalimov|Marcel Langiller|
  Alexandru Mățel|Cliff Bastin|Max Merkel|Lucien Muller|Pär Hansson|Ruslan Niğmätullin|Ismael Fuentes|Ivan Pelizzoli|
  Gary Bailey|Hamdi Salihi|Domingo Tejera|Radek Bejbl|Giuliano|Jahmir Hyka|Ivan Bek|Ljubomir Fejsa|Jürgen Pommerenke|
  Adalto Batista da Silva|Henrik Larsen|Anatoliy Konkov|Masatoshi Mihara|Jo Kanazawa|Kota Sugiyama|Tamás Priskin|
  Lee Bum-young|Antonio Rattín|Giampiero Pinzi|Ditmar Jakobs|Oscar Garré|Eduardo Berizzo|Titus Buberník|Salih Uçan|
  Gaston Taument|Ronny Heberson Furtado de Araújo|Joan Segarra|Waldo Ponce|Gianni De Biasi|Iago Herrerín|
  José Daniel Valencia|Poul Nielsen|Bernd Storck|Lee Hodson|Almen Abdi|Corentin Martins|Isabell Herlovsen|
  Sylvain Marveaux|Alberto Bueno|Lamine Sané|Marcel Augusto Ortolan|Rob Page|Bartholomew Ogbeche|Ivan Santini|
  Jiří Štajner|Francesc Arnau|Hiroaki Hiraoka|Levan Mchedlidze|Tobias Sana|Zé Kalanga|Mikel González Martínez|
  Karl Allgöwer|Lucas Andersen|Carlos Borges|Tor Hogne Aarøy|Paul Scharner|Luís Fernando Martinez|Cho Young-cheol|
  James Morrison|Carlos Alexandre Souza Silva|Roger Rodrigues da Silva|Zdeno Štrba|Zdeněk Pospěch|Erik Nevland|
  Marc Oliver Kempf|Markus Henriksen|Graeme Sharp|Abel Resino|Hiroshi Saito|Andy O'Brien|Miroslav Mentel|
  Ernesto Javier Chevantón|Phil Brown|Goran Rubil|Hege Riise|Antonio Maceda|Hugo Fernández|Enzo Zidane|Israel Castro|
  Glenn Murray|Brandão|Zlatko Vujović|Rodrigo Souto|Zoilo Saldombide|Wolnei Caio|Tomi Shimomura|
  Eduardo Francisco de Silva Neto|José Fernando Fumagalli|Fabrício de Souza|Raoul Lambert|Joe Bennett|David Martin|
  Eric Lichaj|Eudy Simelane|Emilio Recoba|Rolando Bianchi|Karl-Heinz Körbel|Eddy Bosnar|Rodrigo Possebon|
  Nikita Rukavytsya|Heather Mitts|Fernando Chalana|Tony Dorigo|Eraldo Pecci|Adrian Paul|Thomas Buffel|Hasse Jeppson|
  Luton Shelton|Jelle Van Damme|Mario Pizziolo|Yosuke Kataoka|Li Ke|Takashi Amano|Yohei Nishibe|Valerio Fiori|
  Tobias Mikkelsen|Đorđe Vujadinović|Antonio Alzamendi|Jaime Moreno|Arsenio Erico|Martin Taylor|Jason Roberts|
  Simon Cox|Kim Myong-won|Jimmy Bullard|Giovanni Silva de Oliveira|José Mari|Dan Eggen|José Manuel Rey|Rubén Gracia|
  Ümit Korkmaz|Mohammed Noor|Miguel Oviedo|Kazuki Hara|Josemi|Reneilwe Letsholonyane|Jason Steele|Anderson Carvalho|
  Elin Rubensson|Borja Oubiña|Aleksander Šeliga|Pak Nam-chol|Adrián González|Adaílson Pereira Coelho|Ricardo Faty|
  Ivan Saenko|Adi Hütter|Aldo Bobadilla|Milan Petržela|Ademir da Guia|Keirrison|Branko Ivanković|Willy Aubameyang|
  Luca Cigarini|Rory Fallon|Daisuke Nakaharai|Luciano Fabián Monzón|Dorin Mateuț|Alexander Zickler|
  Luis García Fernández|Ernst Lehner|César Martín|Roman Adamov|Giuseppe Biava|Laurent Robert|Oleh Kuznetsov|
  Emre Güngör|Joseph-Désiré Job|Marcelo Balboa|Renan Brito Soares|Martin Petráš|Luca Bucci|Rodolfo Arruabarrena|
  Dadá Maravilha|Grzegorz Wojtkowiak|Mehmed Baždarević|Miguel Ángel Ponce|Arnfinn Bergmann|Amir Ghalenoei|Welliton|
  Jerry Palacios|Yoshiaki Fujita|Miguel Reina|Jan Schlaudraff|Cindy Parlow Cone|Cristian Mora|Adolfo Bautista|
  Herbert Zimmermann|Hao Junmin|Jonathan Moreira|Cyrille Regis|Shao Jiayi|Igor Duljaj|Guglielmo Stendardo|
  Mauro Rosales|Walter Smith|Adnan Al Talyani|Daniel Niculae|János Farkas|Bo Johansson|Seweryn Gancarczyk|
  Jermaine Beckford|Mehdi Nafti|Leo Bertos|Victor Pițurcă|Nashat Akram|Meho Kodro|Hossam Ghaly|Răzvan Cociș|
  Jonathan Reis|Michael Boxall|Bastian Oczipka|Glen Moss|Igor Budan|Jakub Świerczok|Carolina Morace|Amy Rodriguez|
  Pahiño|Andy Goram|Vasilis Lakis|Ladislav Novák|Mitsutoshi Tsushima|Amdy Faye|Lévy Madinda|Víctor Sánchez|
  Konstantin Beskov|Andrei Zygmantovich|Jun Uchida|Trevor Sinclair|Collin Benjamin|Joachim Standfest|Tiffeny Milbrett|
  Tony Sylva|Melanie Behringer|Aristide Bancé|Eduardo Neto|Andrea Carnevale|Anel Hadžić|Kyle Bartley|
  Guido Burgstaller|José Manuel Flores|Ulrich Biesinger|Philipp Wollscheid|Sammy McIlroy|Heiko Herrlich|
  Michael Frontzeck|Tony Barton|Caspar Memering|Vasyl Rats|Miguel Herrera|Martí Ventolrà|Géza Toldi|Ola John|
  Juan Botasso|Henning Jensen|Ari|Masao Sugimoto|Ricardo Fuller|Graham Dorrans|João Ricardo|Lei Clijsters|Håvard Flo|
  Manuel Rosas|Takahiro Masukawa|Kota Fujimoto|Delio Onnis|John Collins|Ante Covic|Vagiz Khidiyatullin|
  Paraskevas Antzas|John Connelly|Jorge Torres de Marfil|Uli Stein|Ivan Nielsen|Lamine Diatta|Salaheddine Bassir|
  Lido Vieri|Beram Kayal|Václav Kadlec|Julián Speroni|Rubén Pagnanini|Robert Gadocha|Aurelio González|
  Volodymyr Lyutyi|Ratomir Dujković|Hiroyuki Komoto|Kunie Kitamoto|Ken Tokura|Marcos Aurélio|Yoshizumi Ogawa|
  Roberto Júlio de Figueiredo|Antônio Monteiro Dutra|Keiji Yoshimura|Noriyuki Sakemoto|Arata Kodama|Alessandro Nunes|
  Kurt Jara|Karl Koller|Keisuke Iwashita|Shohei Ogura|Kosuke Nakamachi|Mitsuru Chiyotanda|Kim Chang-soo|
  Leopold Kielholz|Takuya Matsuura|Takuma Edamura|Masahiro Ohashi|Aldo Maldera|Fritz Szepan|Anthony Stokes|
  Ovidiu Burcă|Tsubasa Yokotake|Dany Nounkeu|Milan Biševac|Branko Strupar|Armando Picchi|David Abraham|Tarik Oulida|
  Matt Holland|Nílton de Sordi|Juan López Fontana|Yuta Baba|Erik Thorstvedt|José Rodríguez Martínez|Gérard Janvion|
  Nnamdi Oduamadi|Johnny Ekström|Alain Roche|Pak Doo-ik|Nolan Roux|Mauro Boselli|Mixu Paatelainen|
  Luis de Souza Ferreira|Andreas Thom|Paolo Negro|Emmerson Boyce|Norbert Eder|André Biyogo Poko|Jonathan Hogg|
  Anita Asante|Álex Fernández|Bernard Mendy|Dennis Lawrence|Gilsinho|Ziad Jaziri|Justice Christopher|Fabrice Nsakala|
  Giorgos Georgiadis|Isaac Okoronkwo|Oka Nikolov|Ali Ahamada|Brice Dja Djédjé|Mehmet Ekici|Håvard Nielsen|
  Tornike Okriashvili|Rob Friend|Choi Tae-uk|Yoon Jong-hwan|Stephan Engels|Sonny Kittel|Manfred Burgsmüller|
  Hiroyuki Yoshida|Makoto Yamazaki|Luis Antonio Jiménez|Álex Aguinaga|Edoson Silva Martins|Paulo Rodrigues Barc|
  Apoula Edel|Matej Delač|Sergio Brio|Maurice Norman|Gao Lin|Samuel Armenteros|Danny Wilson|Laure Boulleau|
  Armand Penverne|Aaron Clapham|Silvio Cator|Mike Phelan|Nicolas Isimat-Mirin|Hernán Darío Gómez|Juan Bautista Agüero|
  Ernesto Hoost|Vinícius Silva Soares|Claudio Yacob|Marcos Rocha|Adílson Ferreira de Souza|Hany Mukhtar|Dirk Lehmann|
  Anderson Andrade Antunes|Joseba Llorente|Zoltán Halmay|Erwin Mulder|Ruud Vormer|Nastja Čeh|Michael Hester|
  Stefan Bell|Viktor Elm|András Törőcsik|Tommy Lawrence|Zoran Filipović|Zoran Mamić|Geovanni Deiberson Maurício|
  Álvaro Mesén|Ángel Melogno|Javi Varas|Ronald Gërçaliu|Naoki Wako|Takanori Nakajima|Danny Latza|Salva Sevilla|
  Regis Pitbull|Lajos Csordás|Juan Carreño|Paulo Assunção|Steve Hodge|Damien Plessis|Bryan Gunn|Clément Chantôme|
  Co Adriaanse|Tomislav Butina|François Sterchele|Ian Walker|Rubén Miño|Kassim Abdallah|Shu-Aib Walters|
  Anthony Pilkington|Paulo César Carpegiani|Dimitri Foulquier|Mirko Jozić|Sandro Puppo|Elias|Johnny Palacios|
  Agustín Gaínza|Cristian Álvarez|Santiago Acasiete|Adel Chedli|Ali Boumnijel|Dave Kitson|Saskia Bartusiak|
  Filip Daems|Erin McLeod|Rahim Ayew|José Francisco Torres|Juris Laizāns|Milan Dudić|Gaby Mudingayi|Dorlan Pabón|
  Juan Carlos Arce|Bruno Saltor|André Macanga|Bobby Wood|Kim Myong-gil|Sergio Omar Almirón|Jlloyd Samuel|
  Park Jong-woo|Diana Matheson|Fernando Belluschi|Sophie Schmidt|Daniel Agyei|Dave Beasant|Angelo Sormani|
  David Connolly|Klaus Toppmöller|Valyantsin Byalkevich|Dentinho|Ri Jun-il|Mircea Rednic|Francisco José Camarasa|
  Franck Sauzée|Cho Yong-hyung|Jorge Otero|Rodion Cămătaru|Volodymyr Yezerskyi|Mason Ryan|Dražen Ladić|Avi Cohen|
  Igli Tare|Khodadad Azizi|Bohdan Shust|Ferenc Plattkó|Georgi Slavkov|Olubayo Adefemi|Marama Vahirua|
  Aílton de Oliveira Modesto|Emmanuel Sanon|Freddie Sears|Luiz Marcelo Morais dos Reis|Nery Castillo|Dmitri Kuznetsov|
  Kim Jong-hun|Emilie Haavi|Sylvain Armand|Luis Medina Cantalejo|Domènec Balmanya|Riki|Hamad Al-Montashari|
  Bruce Rioch|Robert Vancea|Stan Lazaridis|Tabaré Viudez|Cho Jae-jin|Pedro Mamerto Silva Botelho|Roda Antar|
  Davide Lanzafame|Joe Mercer|Steve Archibald|André Schembri|Charlie Davies|Choi Sung-yong|Denni Rocha dos Santos|
  Shosuke Katayama|Zé Luís|Nabil Maâloul|Derick Ogbu|Peter Dubovský|Piotr Giza|Sergio Sánchez Ortega|Dominik Kaiser|
  Tomás Mejías|Frédéric Piquionne|Gary Kelly|Ronald Waterreus|Hong Jeong-ho|David Forde|Sonia Bompastor|Levan Kenia|
  Habib Bellaïd|Dušan Perniš|Marek Matějovský|Matuzalém|Mauro Lustrinelli|Jaime Gavilán|Yuki Nakashima|Steve Morison|
  Fabián O'Neill|Lutz Pfannenstiel|Faruk Hadžibegić|Michael Chopra|Donis Escober|Leon Andreasen|Artur Jorge|
  Mato Jajalo|Tim Flowers|Darren Campbell|Alain Sutter|Pär Zetterberg|Andy Polo|Maren Mjelde|Hiroki Iikura|
  Weligton Oliveira|Jawhar Mnari|Koji Hashimoto|Michael Preetz|Solomon Okoronkwo|Dênis Marques|Niclas Jensen|
  Jordy Buijs|Salvatore Bagni|Norbert Nigbur|Imoh Ezekiel|Patrick Ochs|Günter Bernard|Nicolai Müller|Hisashi Jogo|
  Antonello Cuccureddu|Hans Bauer|Gunnar Halle|Roberto Rojas|Joy Fawcett|Alexandre Finazzi|Konstantinos Charalambidis|
  Pietro Paolo Virdis|Ann-Katrin Berger|Yosuke Ishibitsu|Michaël Ciani|Leonel Álvarez|Albert Brülls|Takis Fyssas|
  Ramón Muttis|Neto Baiano|Ben Sigmund|Haminu Draman|Uwe Reinders|Ervin Skela|Juan Ramón López Caro|Giannis Okkas|
  Youssouf Hadji|Mohammed Abu|Kevin Sheedy|Diego Gavilán|Jóan Símun Edmundsson|Emre Aşık|Carlos Aguilera|
  Oliver Kovačević|Yuki Maki|Ha Dae-sung|Joe Bizera|Daisuke Takahashi|Yoshinari Takagi|Antônio Carlos Santos|
  Gary Hooper|Davi José Silva do Nascimento|Fahrudin Jusufi|Yasuhiro Yoshida|Günter Hermann|Yoshiyuki Kobayashi|
  Hong Chul|Kazunari Okayama|Josephine Henning|Antonio Roma|Earnie Stewart|Fabio Cudicini|Alfréd Schaffer|
  Orvar Bergmark|Giuseppe Furino|Roy Bentley|Lothar Kurbjuweit|Sherif Ekramy|Francesco Moriero|Roger Ljung|
  Juan Carlos González|Antoine Kombouaré|Albano Bizzarri|Pál Titkos|Ryan Donk|Walter Schachner|Magomedsalam Magomedov|
  Herminio Masantonio|Ivica Horvat|Julio Manzur|Marco Sau|Maicon Pereira Roque|Samuele Longo|Chris Birchall|
  Sergei Pareiko|Mustafa Denizli|Lukas Rupp|David Weir|Dennis Diekmeier|Anssi Jaakkola|Luka Peruzović|Toni Doblas|
  Oleksandr Horyainov|José Luis Panizo|Karl Henry|Alejandro Pozuelo|Boy Waterman|Koray Günter|Iulian Filipescu|
  Markus Weinzierl|Craig Levein|Ike Shorunmu|José Touré|Jorge Claros|Edno|Rudolf Kargus|Gaëtan Englebert|Karl Rappan|
  Willi Koslowski|Dimitar Rangelov|Renat Yanbayev|Papakouli Diop|Mariano García Remón|Ömer Çatkıç|Mounir Obbadi|
  Eric Ejiofor|Mattias Johansson|Kenny Lala|Sami Allagui|Marco Höger|Maurizio Gaudino|István Avar|Ko Jong-soo|
  Knut Nordahl|Óscar Trejo|Carlos Eduardo Soares|Léon Semmeling|Phil Masinga|Harmeet Singh|Zé Elias|Zoltán Varga|
  Adama Guira|Kanga Akalé|Tetsuya Tanaka|Yasutaka Yoshida|Nariyasu Yasuhara|Oleúde José Ribeiro|Hiroshi Ninomiya|
  Anthony Gardner|Yuji Yaso|Sebastián Viera|Edson Rodrigues|František Mysliveček|Maksim Romaschenko|Max Grün|
  Andrej Kvašňák|Igor de Camargo|Aarón Ñíguez|Rogério Miranda Silva|Harald Konopka|Aleksandre Iashvili|
  Nikola Jakimovski|Pablo Bastianini|Guillaume Gillet|Lee Martin|Jody Lukoki|Marcelinho Paraíba|Diego Colotto|
  Franz Roth|Eric Akoto|Troels Rasmussen|Éric Di Meco|Étienne Mattler|Carlos Cáceda|Jenő Dalnoki|Leonardo González|
  Élodie Thomis|Rhayner Santos Nascimento|Oh Jae-suk|Annike Krahn|Gottfried Fuchs|Elvir Bolić|Patrice Loko|
  Adam Le Fondre|Jean-Jacques Gosso|François Van der Elst|Nawaf Al-Temyat|Kazimierz Górski|Daniel Yeboah|
  Željko Perušić|Gaetano D'Agostino|Željko Brkić|Dominik Kohr|Paddy Kenny|Dario Dainelli|Alex Silva|Igor Simutenkov|
  Patxi Puñal|André Lerond|Yeom Ki-hun|Marco Ballotta|Scott McDonald|Moussa Maâzou|Andrew Shue|Andrew Surman|
  Morten Wieghorst|Emma Berglund|Jorge Ribeiro|Kim Sang-sik|Ivan Turina|Andrzej Juskowiak|Michael Ball|
  Luis García Postigo|Andy Gray|Alan Curbishley|Markus Feulner|David Jones|Vyacheslav Hleb|Amir Hossein Sadeghi|
  Arkadiusz Radomski|Gustavo Munúa|Marie-Laure Delie|Veli Kavlak|Roger Johnson|Carlos Eduardo Marques|Stanislav Vlček|
  Rubén Rochina|Wilfried Hannes|Nick Blackman|Ramón Morales|Ayhan Akman|Pavlo Yakovenko|Paolo Orlandoni|
  Carlos Jorge Neto Martins|Saša Ognenovski|Craig Brown|Emmanuel Koné|Esteban Solari|Mariano González|Matej Mavrič|
  Dave Mulligan|Paul Green|Chris Henderson|Jose Baxter|Mark Randall`,
 deep: `Arthur Friedenreich|Leônidas|Valentino Mazzola|Silvio Piola|Giuseppe Meazza|José Nasazzi|Obdulio Varela|
  Juan Alberto Schiaffino|Alcides Ghiggia|Héctor Scarone|Matthias Sindelar|Ernst Ocwirk|Hans Krankl|Toni Polster|
  David Alaba|Marcel Sabitzer|Christoph Baumgartner|Josef Bican|Sándor Kocsis|Nándor Hidegkuti|Flórián Albert|
  Zoltán Gera|Dominik Szoboszlai|Josef Masopust|Antonín Panenka|Pavel Nedvěd|Karel Poborský|Jan Koller|Tomáš Rosický|
  Patrik Schick|Tomáš Souček|Marek Hamšík|Martin Škrtel|Milan Škriniar|Kazimierz Deyna|Grzegorz Lato|Zbigniew Boniek|
  Jerzy Dudek|Jakub Błaszczykowski|Łukasz Piszczek|Wojciech Szczęsny|Piotr Zieliński|Oleg Blokhin|Igor Belanov|
  Rinat Dasayev|Andrei Arshavin|Igor Akinfeev|Aleksandr Golovin|Andriy Yarmolenko|Oleksandr Zinchenko|Artem Dovbyk|
  Dragan Džajić|Dragan Stojković|Dejan Savićević|Siniša Mihajlović|Predrag Mijatović|Vladimir Jugović|Dejan Stanković|
  Sergej Milinković-Savić|Dušan Tadić|Zvonimir Boban|Robert Prosinečki|Alen Bokšić|Slaven Bilić|Dario Šimić|
  Darijo Srna|Andrej Kramarić|Edin Džeko|Miralem Pjanić|Hasan Salihamidžić|Samir Handanović|Josip Iličić|
  Benjamin Šeško|Gheorghe Hagi|Gheorghe Popescu|Adrian Mutu|Cristian Chivu|Dimitar Berbatov|Krasimir Balakov|
  Stiliyan Petrov|Theodoros Zagorakis|Angelos Charisteas|Georgios Karagounis|Sokratis Papastathopoulos|
  Kostas Tsimikas|Anastasios Bakasetas|Rüştü Reçber|Tugay Kerimoğlu|Emre Belözoğlu|Nihat Kahveci|Arda Turan|
  Burak Yılmaz|Kenan Yıldız|Kerem Aktürkoğlu|Ragnar Klavan|Alexander Hleb|Eiður Guðjohnsen|Gylfi Sigurðsson|
  Tore André Flo|Steffen Iversen|John Arne Riise|John Carew|Alexander Sørloth|Tomas Brolin|Kennet Andersson|
  Olof Mellberg|Kim Källström|Emil Forsberg|Viktor Gyökeres|Dejan Kulusevski|Jari Litmanen|Sami Hyypiä|Teemu Pukki|
  Jon Dahl Tomasson|Daniel Agger|Simon Kjær|Kasper Schmeichel|Pierre-Emile Højbjerg|Allan Simonsen|Preben Elkjær|
  Morten Olsen|Stéphane Chapuisat|Alexander Frei|Xherdan Shaqiri|Yann Sommer|Manuel Akanji|Gregor Kobel|
  Ricardo Rodríguez|Haris Seferović|Breel Embolo|Paul McGrath|Liam Brady|Johnny Giles|Niall Quinn|Denis Irwin|
  Kevin Kilbane|Richard Dunne|John O'Shea|Evan Ferguson|Caoimhín Kelleher|Neil Lennon|Steven Davis|Jonny Evans|
  Billy Bremner|Jim Baxter|Jimmy Johnstone|Ally McCoist|Gordon Strachan|Paul McStay|Billy McNeill|John Charles|
  Ivor Allchurch|Joe Allen|Ben Davies|Brennan Johnson|Kieffer Moore|Duncan Edwards|Dixie Dean|Nat Lofthouse|
  Billy Wright|Jackie Charlton|Martin Peters|Alan Ball|Ray Wilson|George Cohen|Roger Hunt|Trevor Francis|
  Peter Beardsley|Chris Sutton|Paul Robinson|Ben Foster|Joe Hart|Stewart Downing|Aaron Lennon|Shaun Wright-Phillips|
  Ashley Young|Jermain Defoe|Darren Bent|Kevin Phillips|Peter Reid|Ray Wilkins|Ray Parlour|Lee Dixon|Nigel Winterburn|
  Martin Keown|Steve Bould|Mikel Arteta|Laurent Koscielny|Bacary Sagna|Gaël Clichy|Hector Bellerín|Nacho Monreal|
  Emile Smith Rowe|Myles Lewis-Skelly|Ethan Nwaneri|Ryan Gravenberch|Ibrahima Konaté|Joël Matip|Dejan Lovren|
  Divock Origi|Naby Keïta|Harvey Elliott|Curtis Jones|Conor Bradley|Hugo Ekitiké|Jarell Quansah|Luis García|
  Dietmar Hamann|Vladimír Šmicer|Milan Baroš|Pepe Reina|Yossi Benayoun|Lucas Leiva|Glen Johnson|José Enrique|
  Charlie Adam|Jordan Ibe|Emre Can|Alberto Moreno|Nathaniel Clyne|Simon Mignolet|Loris Karius|NP Pradeep|Sailen Manna|
  Sudhir Karmakar|Bikash Panji|Amarjit Singh Kiyam|Dheeraj Singh|Mohammed Rafi|Arata Izumi|Suresh Wangjam|Sumit Rathi|
  Narender Gahlot|Keegan Pereira|Seriton Fernandes|Mandar Rao Desai|Leonardo Ulloa|Ron Harris|Bobby Tambling|
  Steve Perryman|Martin Chivers|Clive Allen|Emerson Royal|Sergio Reguilón|Ron Yeats|Billy Liddell|Steve Heighway|
  Ronnie Whelan|Steve Nicol|Matheus Nunes|Abdukodir Khusanov|Nico O'Reilly|Stephen Ireland|Mike Summerbee|Uwe Rösler|
  Shaun Goater|Paul Dickov|Ali Benarbia|Iñaki Peña|Aleix Vidal|André Gomes|Munir El Haddadi|Edmílson|Michael Reiziger|
  Txiki Begiristain|José Mari Bakero|Sonny Anderson|Joan Garcia|Fran García|Jesús Vallejo|Mariano Díaz|Iván Helguera|
  Thomas Gravesen|Míchel|Martín Vázquez|Manolo Sanchís|Santillana|Juanito|José Santamaría|Amancio|Pirri|
  Vicente del Bosque|Bodo Illgner|Stefan Savić|Robin Le Normand|Pablo Barrios|Kiko|Luis Aragonés|Adelardo|
  Oihan Sancet|Yeray Álvarez|Dani Vivian|Julen Guerrero|Joseba Etxeberria|Andoni Goikoetxea|Xabi Prieto|
  Darko Kovačević|Borja Iglesias|Alfonso Pérez|Rafael Gordillo|Julien Escudé|Enzo Maresca|Diego Carlos|Arnaut Danjuma|
  Kily González|Rubén Baraja|Vicente Rodríguez|Miroslav Đukić|Rodrigo Moreno|Carlos Soler|Gonçalo Guedes|
  José Luis Gayà|Valentin Rongier|Simone Perrotta|Pierluigi Casiraghi|Alessandro Altobelli|Dino Baggio|
  Attilio Lombardo|Marco Delvecchio|Massimo Ambrosini|Mauro Tassotti|Omar Sívori|Roberto Bettega|Kostas Manolas|
  Bryan Cristante|Gianluca Mancini|Giorgio Chinaglia|Kevin Großkreutz|Christoph Metzelder|Tim Borowski|
  Bernd Schneider|Christian Ziege|Thomas Helmer|Carsten Jancker|Jens Nowotny|Klaus Allofs|Horst Hrubesch|
  Hans-Peter Briegel|Maximilian Mittelstädt|Pascal Groß|Roman Weidenfeller|Dedê|Lars Ricken|Karl-Heinz Riedle|
  Ewerthon|Márcio Amoroso|Daniel van Buyten|Exequiel Palacios|Edmond Tapsoba|Kerem Demirbay|Lucas Alario|Ulf Kirsten|
  Yussuf Poulsen|Konrad Laimer|Kevin Kampl|Willi Orbán|Peter Gulácsi|Ebbe Sand|Emile Mpenza|Marcelo Bordon|
  Ralf Fährmann|Max Meyer|Naldo|Diego Benaglio|Zvjezdan Misimović|Ante Rebić|Alexander Meier|Mario Basler|
  Johan Micoud|Aílton|Max Kruse|Davie Selke|Valérien Ismaël|Tim Wiese|Hugo Almeida|Cacau|Thomas Hitzlsperger|
  Pavel Pardo|Fernando Meira|Christian Gentner|Bilal El Khannouss|Abde Ezzalzouli|Younès Belhanda|Badou Ezzaki|
  Lakhdar Belloumi|Youssef Msakni|Ellyes Skhiri|Henri Camara|Lamine Camara|Habib Diarra|Thomas N'Kono|Stéphane Mbia|
  Simon Adingra|Doctor Khumalo|Siphiwe Tshabalala|Ronwen Williams|Teboho Mokoena|Mbwana Samatta|Pascal Feindouno|
  Denis Bouanga|Christopher Wreh|Jonathan Pitroipa|Bertrand Traoré|Christopher Katongo|Teko Modise|Shabani Nonda|
  Cédric Bakambu|Chancel Mbemba|Yoane Wissa|Arthur Masuaku|Dieumerci Mbokani|Trésor Mputu|Christian Atsu|
  Dennis Oliech|Barış Alper Yılmaz|Andranik Teymourian|Saeed Ezatolahi|Mohammed Al-Deayea|Mohammed Al-Owais|
  Firas Al-Buraikan|Hassan Al-Haydos|Hussein Saeed|Hwang In-beom|Lee Dong-gook|Seol Ki-hyeon|Koo Ja-cheol|
  Cho Gue-sung|Kim Young-gwon|Hiroki Sakai|Yoshikatsu Kawaguchi|Kunishige Kamamoto|Ayase Ueda|Daizen Maeda|Zheng Zhi|
  Li Tie|Fan Zhiyi|Hao Haidong|Li Weifeng|Brett Emerton|Mathew Leckie|Ajdin Hrustic|Harry Souttar|Craig Johnston|
  Josh Kennedy|Kiatisuk Senamuang|Safawi Rasid|Mokhtar Dahari|Fandi Ahmad|Bambang Pamungkas|Le Cong Vinh|
  Nguyen Quang Hai|Omar Khribin|Ma Xiaoxu|Andressa Alves|Catalina Usme`,
 aliases: {
  'Messi': 'Lionel Messi',
  'Leo Messi': 'Lionel Messi',
  'La Pulga': 'Lionel Messi',
  'CR7': 'Cristiano Ronaldo',
  'Ronaldo': 'Cristiano Ronaldo',
  'Cristiano': 'Cristiano Ronaldo',
  'R9': 'Ronaldo Nazário',
  'Ronaldo Nazario': 'Ronaldo Nazário',
  'Ronaldo Luís Nazário de Lima': 'Ronaldo Nazário',
  'Il Fenomeno': 'Ronaldo Nazário',
  'O Fenomeno': 'Ronaldo Nazário',
  'Brazilian Ronaldo': 'Ronaldo Nazário',
  'Neymar Jr': 'Neymar',
  'Neymar Junior': 'Neymar',
  'Neymar da Silva Santos Junior': 'Neymar',
  'Mbappe': 'Kylian Mbappé',
  'Kylian Mbappe': 'Kylian Mbappé',
  'Kiki': 'Kylian Mbappé',
  'Pele': 'Pelé',
  'Edson Arantes do Nascimento': 'Pelé',
  'Maradona': 'Diego Maradona',
  'Diego Armando Maradona': 'Diego Maradona',
  'Becks': 'David Beckham',
  'Beckham': 'David Beckham',
  'Zizou': 'Zinedine Zidane',
  'Zidane': 'Zinedine Zidane',
  'R10': 'Ronaldinho',
  'Ronaldinho Gaucho': 'Ronaldinho',
  'Ronaldinho Gaúcho': 'Ronaldinho',
  'Haaland': 'Erling Haaland',
  'Erling Braut Haaland': 'Erling Haaland',
  'Salah': 'Mohamed Salah',
  'Mo Salah': 'Mohamed Salah',
  'Egyptian King': 'Mohamed Salah',
  'Mohammed Salah': 'Mohamed Salah',
  'Rooney': 'Wayne Rooney',
  'Wazza': 'Wayne Rooney',
  'Titi': 'Thierry Henry',
  'Henry': 'Thierry Henry',
  'Kaka': 'Kaká',
  'Ricardo Kaka': 'Kaká',
  'Zlatan': 'Zlatan Ibrahimović',
  'Ibrahimovic': 'Zlatan Ibrahimović',
  'Zlatan Ibrahimovic': 'Zlatan Ibrahimović',
  'Ibra': 'Zlatan Ibrahimović',
  'Lewandowski': 'Robert Lewandowski',
  'Lewy': 'Robert Lewandowski',
  'Modric': 'Luka Modrić',
  'Luka Modric': 'Luka Modrić',
  'KDB': 'Kevin De Bruyne',
  'De Bruyne': 'Kevin De Bruyne',
  'Kane': 'Harry Kane',
  'Chhetri': 'Sunil Chhetri',
  'Captain Fantastic': 'Sunil Chhetri',
  'Cruyff': 'Johan Cruyff',
  'Johan Cruijff': 'Johan Cruyff',
  'Der Kaiser': 'Franz Beckenbauer',
  'Beckenbauer': 'Franz Beckenbauer',
  'Kaiser Franz': 'Franz Beckenbauer',
  'Stevie G': 'Steven Gerrard',
  'Gerrard': 'Steven Gerrard',
  'Lamps': 'Frank Lampard',
  'Super Frank': 'Frank Lampard',
  'Iniesta': 'Andrés Iniesta',
  'Andres Iniesta': 'Andrés Iniesta',
  'Don Andres': 'Andrés Iniesta',
  'Xavi Hernandez': 'Xavi',
  'Xavi Hernández': 'Xavi',
  'Sergio Ramos Garcia': 'Sergio Ramos',
  'Ramos': 'Sergio Ramos',
  'Bale': 'Gareth Bale',
  'Benzema': 'Karim Benzema',
  'Benz': 'Karim Benzema',
  'Suarez': 'Luis Suárez',
  'Luis Suarez': 'Luis Suárez',
  'El Pistolero': 'Luis Suárez',
  'Pogba': 'Paul Pogba',
  'Pogboom': 'Paul Pogba',
  'Griezmann': 'Antoine Griezmann',
  'Grizi': 'Antoine Griezmann',
  'Vinicius Junior': 'Vinícius Júnior',
  'Vini Jr': 'Vinícius Júnior',
  'Vinicius': 'Vinícius Júnior',
  'Vini': 'Vinícius Júnior',
  'Vinicius Jr': 'Vinícius Júnior',
  'Bellingham': 'Jude Bellingham',
  'Yamal': 'Lamine Yamal',
  'Neuer': 'Manuel Neuer',
  'Buffon': 'Gianluigi Buffon',
  'Gigi Buffon': 'Gianluigi Buffon',
  'Casillas': 'Iker Casillas',
  'San Iker': 'Iker Casillas',
  'Maldini': 'Paolo Maldini',
  'Baggio': 'Roberto Baggio',
  'Divine Ponytail': 'Roberto Baggio',
  'Rashford': 'Marcus Rashford',
  'Saka': 'Bukayo Saka',
  'Foden': 'Phil Foden',
  'Phillip Foden': 'Phil Foden',
  'Son': 'Son Heung-min',
  'Sonny': 'Son Heung-min',
  'Heung-min Son': 'Son Heung-min',
  'Son Heung Min': 'Son Heung-min',
  'VVD': 'Virgil van Dijk',
  'Van Dijk': 'Virgil van Dijk',
  'Mane': 'Sadio Mané',
  'Sadio Mane': 'Sadio Mané',
  'Drogba': 'Didier Drogba',
  'Hazard': 'Eden Hazard',
  'Shearer': 'Alan Shearer',
  'Giggs': 'Ryan Giggs',
  'Scholes': 'Paul Scholes',
  'Bruno': 'Bruno Fernandes',
  'Sterling': 'Raheem Sterling',
  'Lukaku': 'Romelu Lukaku',
  'Rapinoe': 'Megan Rapinoe',
  'Eusebio': 'Eusébio',
  'Black Panther': 'Eusébio',
  'Di Stefano': 'Alfredo Di Stéfano',
  'Alfredo Di Stefano': 'Alfredo Di Stéfano',
  'Puskas': 'Ferenc Puskás',
  'Ferenc Puskas': 'Ferenc Puskás',
  'Best': 'George Best',
  'Charlton': 'Bobby Charlton',
  'Sir Bobby Charlton': 'Bobby Charlton',
  'Gerd Muller': 'Gerd Müller',
  'Der Bomber': 'Gerd Müller',
  'Platini': 'Michel Platini',
  'Van Basten': 'Marco van Basten',
  'Gullit': 'Ruud Gullit',
  'Matthaus': 'Lothar Matthäus',
  'Lothar Matthaus': 'Lothar Matthäus',
  'Romario': 'Romário',
  'Rivaldo Ferreira': 'Rivaldo',
  'Bergkamp': 'Dennis Bergkamp',
  'Iceman': 'Dennis Bergkamp',
  'Vieira': 'Patrick Vieira',
  'Thuram': 'Lilian Thuram',
  'Makelele': 'Claude Makélélé',
  'Claude Makelele': 'Claude Makélélé',
  'Ribery': 'Franck Ribéry',
  'Franck Ribery': 'Franck Ribéry',
  'Robben': 'Arjen Robben',
  'Sneijder': 'Wesley Sneijder',
  'RVP': 'Robin van Persie',
  'Van Persie': 'Robin van Persie',
  'Van Nistelrooy': 'Ruud van Nistelrooy',
  'Ruud van Nistelrooij': 'Ruud van Nistelrooy',
  'Ballack': 'Michael Ballack',
  'Klose': 'Miroslav Klose',
  'Schweinsteiger': 'Bastian Schweinsteiger',
  'Schweini': 'Bastian Schweinsteiger',
  'Lahm': 'Philipp Lahm',
  'Kroos': 'Toni Kroos',
  'Ozil': 'Mesut Özil',
  'Mesut Ozil': 'Mesut Özil',
  'Kahn': 'Oliver Kahn',
  'Klinsmann': 'Jürgen Klinsmann',
  'Jurgen Klinsmann': 'Jürgen Klinsmann',
  'Pirlo': 'Andrea Pirlo',
  'Totti': 'Francesco Totti',
  'Del Piero': 'Alessandro Del Piero',
  'Alex Del Piero': 'Alessandro Del Piero',
  'Cannavaro': 'Fabio Cannavaro',
  'Gattuso': 'Gennaro Gattuso',
  'Rino Gattuso': 'Gennaro Gattuso',
  'Pippo Inzaghi': 'Filippo Inzaghi',
  'Sheva': 'Andriy Shevchenko',
  'Shevchenko': 'Andriy Shevchenko',
  'Andrei Shevchenko': 'Andriy Shevchenko',
  'Stoichkov': 'Hristo Stoichkov',
  'Figo': 'Luís Figo',
  'Luis Figo': 'Luís Figo',
  'Raul Gonzalez': 'Raúl',
  'Raul': 'Raúl',
  'El Nino': 'Fernando Torres',
  'Puyol': 'Carles Puyol',
  'Pique': 'Gerard Piqué',
  'Gerard Pique': 'Gerard Piqué',
  'Busquets': 'Sergio Busquets',
  'Cesc Fabregas': 'Cesc Fàbregas',
  'Fabregas': 'Cesc Fàbregas',
  'Forlan': 'Diego Forlán',
  'Diego Forlan': 'Diego Forlán',
  'Cavani': 'Edinson Cavani',
  'Aguero': 'Sergio Agüero',
  'Sergio Aguero': 'Sergio Agüero',
  'Kun Aguero': 'Sergio Agüero',
  'Di Maria': 'Ángel Di María',
  'Angel Di Maria': 'Ángel Di María',
  'Batigol': 'Gabriel Batistuta',
  'Batistuta': 'Gabriel Batistuta',
  'Riquelme': 'Juan Román Riquelme',
  'Juan Roman Riquelme': 'Juan Román Riquelme',
  'Tevez': 'Carlos Tevez',
  'Mascherano': 'Javier Mascherano',
  'Zanetti': 'Javier Zanetti',
  'Dybala': 'Paulo Dybala',
  'Lautaro': 'Lautaro Martínez',
  'Lautaro Martinez': 'Lautaro Martínez',
  'Julian Alvarez': 'Julián Álvarez',
  'La Araña': 'Julián Álvarez',
  'Dibu Martinez': 'Emiliano Martínez',
  'Emi Martinez': 'Emiliano Martínez',
  'Emiliano Martinez': 'Emiliano Martínez',
  'Enzo Fernandez': 'Enzo Fernández',
  'Alexis Sanchez': 'Alexis Sánchez',
  'James Rodriguez': 'James Rodríguez',
  'Falcao': 'Radamel Falcao',
  'Valderrama': 'Carlos Valderrama',
  'El Pibe': 'Carlos Valderrama',
  'Higuita': 'René Higuita',
  'Rene Higuita': 'René Higuita',
  'Hugo Sanchez': 'Hugo Sánchez',
  'Chicharito': 'Javier Hernández',
  'Javier Hernandez': 'Javier Hernández',
  'Rafa Marquez': 'Rafael Márquez',
  'Rafael Marquez': 'Rafael Márquez',
  'Pulisic': 'Christian Pulisic',
  'Captain America': 'Christian Pulisic',
  'Eto\'o': 'Samuel Eto\'o',
  'Samuel Etoo': 'Samuel Eto\'o',
  'Weah': 'George Weah',
  'Yaya Toure': 'Yaya Touré',
  'Essien': 'Michael Essien',
  'Okocha': 'Jay-Jay Okocha',
  'Jay Jay Okocha': 'Jay-Jay Okocha',
  'Augustine Okocha': 'Jay-Jay Okocha',
  'Austin Okocha': 'Jay-Jay Okocha',
  'Kanu': 'Nwankwo Kanu',
  'Mahrez': 'Riyad Mahrez',
  'Hakimi': 'Achraf Hakimi',
  'Osimhen': 'Victor Osimhen',
  'Aubameyang': 'Pierre-Emerick Aubameyang',
  'Auba': 'Pierre-Emerick Aubameyang',
  'Aboutrika': 'Mohamed Aboutrika',
  'Schmeichel': 'Peter Schmeichel',
  'Larsson': 'Henrik Larsson',
  'Ole': 'Ole Gunnar Solskjær',
  'Solskjaer': 'Ole Gunnar Solskjær',
  'Ole Gunnar Solskjaer': 'Ole Gunnar Solskjær',
  'Baby-faced Assassin': 'Ole Gunnar Solskjær',
  'Odegaard': 'Martin Ødegaard',
  'Martin Odegaard': 'Martin Ødegaard',
  'Keegan': 'Kevin Keegan',
  'Lineker': 'Gary Lineker',
  'Owen': 'Michael Owen',
  'Gazza': 'Paul Gascoigne',
  'Gascoigne': 'Paul Gascoigne',
  'JT': 'John Terry',
  'Terry': 'John Terry',
  'Rio': 'Rio Ferdinand',
  'Carragher': 'Jamie Carragher',
  'Carra': 'Jamie Carragher',
  'Keane': 'Roy Keane',
  'King Eric': 'Eric Cantona',
  'Cantona': 'Eric Cantona',
  'Crouch': 'Peter Crouch',
  'Vardy': 'Jamie Vardy',
  'Hendo': 'Jordan Henderson',
  'Dec Rice': 'Declan Rice',
  'TAA': 'Trent Alexander-Arnold',
  'Trent': 'Trent Alexander-Arnold',
  'Trent Alexander Arnold': 'Trent Alexander-Arnold',
  'Grealish': 'Jack Grealish',
  'Palmer': 'Cole Palmer',
  'Cold Palmer': 'Cole Palmer',
  'Maguire': 'Harry Maguire',
  'Pickford': 'Jordan Pickford',
  'Petr Cech': 'Petr Čech',
  'Cech': 'Petr Čech',
  'De Gea': 'David de Gea',
  'Courtois': 'Thibaut Courtois',
  'Alisson': 'Alisson Becker',
  'Ederson Moraes': 'Ederson',
  'Oblak': 'Jan Oblak',
  'Van der Sar': 'Edwin van der Sar',
  'Yashin': 'Lev Yashin',
  'Black Spider': 'Lev Yashin',
  'Pedri Gonzalez': 'Pedri',
  'Rodri Hernandez': 'Rodri',
  'Carvajal': 'Dani Carvajal',
  'Daniel Alves': 'Dani Alves',
  'Marcelo Vieira': 'Marcelo',
  'Roberto Firmino': 'Firmino',
  'Bobby Firmino': 'Firmino',
  'Coutinho': 'Philippe Coutinho',
  'Kante': 'N\'Golo Kanté',
  'N\'Golo Kante': 'N\'Golo Kanté',
  'Ngolo Kante': 'N\'Golo Kanté',
  'Dembele': 'Ousmane Dembélé',
  'Ousmane Dembele': 'Ousmane Dembélé',
  'Giroud': 'Olivier Giroud',
  'Lloris': 'Hugo Lloris',
  'Varane': 'Raphaël Varane',
  'Raphael Varane': 'Raphaël Varane',
  'Tchouameni': 'Aurélien Tchouaméni',
  'Camavinga': 'Eduardo Camavinga',
  'Musiala': 'Jamal Musiala',
  'Bambi': 'Jamal Musiala',
  'Wirtz': 'Florian Wirtz',
  'Sane': 'Leroy Sané',
  'Leroy Sane': 'Leroy Sané',
  'Reus': 'Marco Reus',
  'Gundogan': 'İlkay Gündoğan',
  'Ilkay Gundogan': 'İlkay Gündoğan',
  'Havertz': 'Kai Havertz',
  'Kimmich': 'Joshua Kimmich',
  'Gotze': 'Mario Götze',
  'Mario Gotze': 'Mario Götze',
  'Rudiger': 'Antonio Rüdiger',
  'Antonio Rudiger': 'Antonio Rüdiger',
  'Ter Stegen': 'Marc-André ter Stegen',
  'Marc Andre ter Stegen': 'Marc-André ter Stegen',
  'Donnarumma': 'Gianluigi Donnarumma',
  'Gigio Donnarumma': 'Gianluigi Donnarumma',
  'Bonucci': 'Leonardo Bonucci',
  'Chiellini': 'Giorgio Chiellini',
  'Immobile': 'Ciro Immobile',
  'Balotelli': 'Mario Balotelli',
  'Super Mario': 'Mario Balotelli',
  'Barella': 'Nicolò Barella',
  'Nicolo Barella': 'Nicolò Barella',
  'Eriksen': 'Christian Eriksen',
  'Hojlund': 'Rasmus Højlund',
  'Rasmus Hojlund': 'Rasmus Højlund',
  'Joao Felix': 'João Félix',
  'Ruben Dias': 'Rúben Dias',
  'Leao': 'Rafael Leão',
  'Rafael Leao': 'Rafael Leão',
  'Joao Cancelo': 'João Cancelo',
  'Jota': 'Diogo Jota',
  'Socrates': 'Sócrates',
  'Kempes': 'Mario Kempes',
  'Higuain': 'Gonzalo Higuaín',
  'Gonzalo Higuain': 'Gonzalo Higuaín',
  'Pipita': 'Gonzalo Higuaín',
  'Mac Allister': 'Alexis Mac Allister',
  'Macca': 'Alexis Mac Allister',
  'Fede Valverde': 'Federico Valverde',
  'Darwin Nunez': 'Darwin Núñez',
  'Nunez': 'Darwin Núñez',
  'Luis Diaz': 'Luis Díaz',
  'Lucho Diaz': 'Luis Díaz',
  'Kvaratskhelia': 'Khvicha Kvaratskhelia',
  'Kvara': 'Khvicha Kvaratskhelia',
  'Kvaradona': 'Khvicha Kvaratskhelia',
  'Vlahovic': 'Dušan Vlahović',
  'Dusan Vlahovic': 'Dušan Vlahović',
  'Vidic': 'Nemanja Vidić',
  'Nemanja Vidic': 'Nemanja Vidić',
  'Ivanovic': 'Branislav Ivanović',
  'Branislav Ivanovic': 'Branislav Ivanović',
  'Mitrovic': 'Aleksandar Mitrović',
  'Aleksandar Mitrovic': 'Aleksandar Mitrović',
  'Rakitic': 'Ivan Rakitić',
  'Ivan Rakitic': 'Ivan Rakitić',
  'Davor Suker': 'Davor Šuker',
  'Suker': 'Davor Šuker',
  'Mandzukic': 'Mario Mandžukić',
  'Mario Mandzukic': 'Mario Mandžukić',
  'Perisic': 'Ivan Perišić',
  'Ivan Perisic': 'Ivan Perišić',
  'Gvardiol': 'Joško Gvardiol',
  'Josko Gvardiol': 'Joško Gvardiol',
  'Brozovic': 'Marcelo Brozović',
  'Marcelo Brozovic': 'Marcelo Brozović',
  'Kovacic': 'Mateo Kovačić',
  'Mateo Kovacic': 'Mateo Kovačić',
  'Hakan Sukur': 'Hakan Şükür',
  'Arda Guler': 'Arda Güler',
  'Calhanoglu': 'Hakan Çalhanoğlu',
  'Hakan Calhanoglu': 'Hakan Çalhanoğlu',
  'Ji-sung Park': 'Park Ji-sung',
  'Three-Lung Park': 'Park Ji-sung',
  'Nakata': 'Hidetoshi Nakata',
  'Kagawa': 'Shinji Kagawa',
  'Marta Vieira da Silva': 'Marta',
  'Wambach': 'Abby Wambach',
  'Hamm': 'Mia Hamm',
  'Alexia': 'Alexia Putellas',
  'Putellas': 'Alexia Putellas',
  'Aitana': 'Aitana Bonmatí',
  'Aitana Bonmati': 'Aitana Bonmatí',
  'Bonmati': 'Aitana Bonmatí',
  'Hegerberg': 'Ada Hegerberg',
  'Bronze': 'Lucy Bronze',
  'Earps': 'Mary Earps',
  'Sinclair': 'Christine Sinclair',
  'Bhaichung': 'Bhaichung Bhutia',
  'Baichung Bhutia': 'Bhaichung Bhutia',
  'Bhutia': 'Bhaichung Bhutia',
  'Sikkimese Sniper': 'Bhaichung Bhutia',
  'IM Vijayan': 'I. M. Vijayan',
  'Vijayan': 'I. M. Vijayan',
  'Inivalappil Mani Vijayan': 'I. M. Vijayan',
  'Gurpreet Sandhu': 'Gurpreet Singh Sandhu',
  'Gurpreet': 'Gurpreet Singh Sandhu',
  'Jhingan': 'Sandesh Jhingan',
  'Chhangte': 'Lallianzuala Chhangte',
  'Sahal': 'Sahal Abdul Samad',
  'PK Banerjee': 'P. K. Banerjee',
  'Pradip Kumar Banerjee': 'P. K. Banerjee',
  'Chuni': 'Chuni Goswami',
  'Ngangom Bala Devi': 'Bala Devi',
  'Sir Stanley Matthews': 'Stanley Matthews',
  'Greavsie': 'Jimmy Greaves',
  'Kenny': 'Kenny Dalglish',
  'King Kenny': 'Kenny Dalglish',
  'Dalglish': 'Kenny Dalglish',
  'Psycho': 'Stuart Pearce',
  'Le Tissier': 'Matt Le Tissier',
  'Le God': 'Matt Le Tissier',
  'Hasselbaink': 'Jimmy Floyd Hasselbaink',
  'Zola': 'Gianfranco Zola',
  'Dele': 'Dele Alli',
  'Sancho': 'Jadon Sancho',
  'Watkins': 'Ollie Watkins',
  'Mainoo': 'Kobbie Mainoo',
  'Eze': 'Eberechi Eze',
  'Guehi': 'Marc Guéhi',
  'Marc Guehi': 'Marc Guéhi',
  'DCL': 'Dominic Calvert-Lewin',
  'Calvert-Lewin': 'Dominic Calvert-Lewin',
  'Martinelli': 'Gabriel Martinelli',
  'Saliba': 'William Saliba',
  'Partey': 'Thomas Partey',
  'Xhaka': 'Granit Xhaka',
  'Caicedo': 'Moisés Caicedo',
  'Moises Caicedo': 'Moisés Caicedo',
  'Isak': 'Alexander Isak',
  'Bruno Guimaraes': 'Bruno Guimarães',
  'Robbo': 'Andrew Robertson',
  'Andy Robertson': 'Andrew Robertson',
  'McTominay': 'Scott McTominay',
  'Southgate': 'Gareth Southgate',
  'Duff': 'Damien Duff',
  'Rummenigge': 'Karl-Heinz Rummenigge',
  'Karl Heinz Rummenigge': 'Karl-Heinz Rummenigge',
  'Voller': 'Rudi Völler',
  'Rudi Voller': 'Rudi Völler',
  'Mertesacker': 'Per Mertesacker',
  'Podolski': 'Lukas Podolski',
  'Poldi': 'Lukas Podolski',
  'Mario Gomez': 'Mario Gómez',
  'Fullkrug': 'Niclas Füllkrug',
  'Niclas Fullkrug': 'Niclas Füllkrug',
  'Baresi': 'Franco Baresi',
  'Facchetti': 'Giacinto Facchetti',
  'Scirea': 'Gaetano Scirea',
  'Vialli': 'Gianluca Vialli',
  'Materazzi': 'Marco Materazzi',
  'Insigne': 'Lorenzo Insigne',
  'Papin': 'Jean-Pierre Papin',
  'JPP': 'Jean-Pierre Papin',
  'Lizarazu': 'Bixente Lizarazu',
  'Djorkaeff': 'Youri Djorkaeff',
  'Trezeguet': 'David Trezeguet',
  'Trezegol': 'David Trezeguet',
  'Anelka': 'Nicolas Anelka',
  'Evra': 'Patrice Evra',
  'Eric Abidal': 'Éric Abidal',
  'Theo Hernandez': 'Theo Hernández',
  'Lucas Hernandez': 'Lucas Hernández',
  'Kounde': 'Jules Koundé',
  'Jules Kounde': 'Jules Koundé',
  'Maignan': 'Mike Maignan',
  'Olise': 'Michael Olise',
  'Neeskens': 'Johan Neeskens',
  'Rijkaard': 'Frank Rijkaard',
  'Koeman': 'Ronald Koeman',
  'Overmars': 'Marc Overmars',
  'Stam': 'Jaap Stam',
  'Kuyt': 'Dirk Kuyt',
  'Memphis': 'Memphis Depay',
  'Depay': 'Memphis Depay',
  'Frenkie': 'Frenkie de Jong',
  'De Ligt': 'Matthijs de Ligt',
  'Wijnaldum': 'Georginio Wijnaldum',
  'Gini Wijnaldum': 'Georginio Wijnaldum',
  'Gakpo': 'Cody Gakpo',
  'Kompany': 'Vincent Kompany',
  'Vinny Kompany': 'Vincent Kompany',
  'Fellaini': 'Marouane Fellaini',
  'Doku': 'Jérémy Doku',
  'Jeremy Doku': 'Jérémy Doku',
  'Butragueno': 'Emilio Butragueño',
  'Emilio Butragueno': 'Emilio Butragueño',
  'El Buitre': 'Emilio Butragueño',
  'Pep Guardiola': 'Josep Guardiola',
  'Cazorla': 'Santi Cazorla',
  'Jordi Alba Ramos': 'Jordi Alba',
  'Morata': 'Álvaro Morata',
  'Alvaro Morata': 'Álvaro Morata',
  'Olmo': 'Dani Olmo',
  'Fabian Ruiz': 'Fabián Ruiz',
  'Zubimendi': 'Martín Zubimendi',
  'Martin Zubimendi': 'Martín Zubimendi',
  'Cubarsi': 'Pau Cubarsí',
  'Pau Cubarsi': 'Pau Cubarsí',
  'Vitor Baia': 'Vítor Baía',
  'Simao Sabrosa': 'Simão',
  'Simao': 'Simão',
  'Joao Moutinho': 'João Moutinho',
  'Rui Patricio': 'Rui Patrício',
  'Joao Palhinha': 'João Palhinha',
  'Palhinha': 'João Palhinha',
  'Goncalo Ramos': 'Gonçalo Ramos',
  'Kudus': 'Mohammed Kudus',
  'Yekini': 'Rashidi Yekini',
  'John Obi Mikel': 'Mikel John Obi',
  'Mikel': 'Mikel John Obi',
  'Lookman': 'Ademola Lookman',
  'Koulibaly': 'Kalidou Koulibaly',
  'Edouard Mendy': 'Édouard Mendy',
  'Milla': 'Roger Milla',
  'Onana': 'André Onana',
  'Andre Onana': 'André Onana',
  'Mbeumo': 'Bryan Mbeumo',
  'Kanoute': 'Frédéric Kanouté',
  'Freddie Kanoute': 'Frédéric Kanouté',
  'Ziyech': 'Hakim Ziyech',
  'En-Nesyri': 'Youssef En-Nesyri',
  'Bono': 'Yassine Bounou',
  'Amrabat': 'Sofyan Amrabat',
  'Brahim Diaz': 'Brahim Díaz',
  'Marmoush': 'Omar Marmoush',
  'Radebe': 'Lucas Radebe',
  'Veron': 'Juan Sebastián Verón',
  'Juan Sebastian Veron': 'Juan Sebastián Verón',
  'La Brujita': 'Juan Sebastián Verón',
  'Caniggia': 'Claudio Caniggia',
  'Cambiasso': 'Esteban Cambiasso',
  'Otamendi': 'Nicolás Otamendi',
  'Nicolas Otamendi': 'Nicolás Otamendi',
  'Cuti Romero': 'Cristian Romero',
  'Lisandro Martinez': 'Lisandro Martínez',
  'Licha': 'Lisandro Martínez',
  'Garnacho': 'Alejandro Garnacho',
  'Francescoli': 'Enzo Francescoli',
  'Recoba': 'Álvaro Recoba',
  'Alvaro Recoba': 'Álvaro Recoba',
  'Zamorano': 'Iván Zamorano',
  'Ivan Zamorano': 'Iván Zamorano',
  'Asprilla': 'Faustino Asprilla',
  'Tino Asprilla': 'Faustino Asprilla',
  'Cuadrado': 'Juan Cuadrado',
  'Cubillas': 'Teófilo Cubillas',
  'Teofilo Cubillas': 'Teófilo Cubillas',
  'Pizarro': 'Claudio Pizarro',
  'Almiron': 'Miguel Almirón',
  'Miguel Almiron': 'Miguel Almirón',
  'Chilavert': 'José Luis Chilavert',
  'Jose Luis Chilavert': 'José Luis Chilavert',
  'Rondon': 'Salomón Rondón',
  'Salomon Rondon': 'Salomón Rondón',
  'Cuauhtemoc Blanco': 'Cuauhtémoc Blanco',
  'Guardado': 'Andrés Guardado',
  'Andres Guardado': 'Andrés Guardado',
  'Ochoa': 'Guillermo Ochoa',
  'Memo Ochoa': 'Guillermo Ochoa',
  'Chucky Lozano': 'Hirving Lozano',
  'Raul Jimenez': 'Raúl Jiménez',
  'Santiago Gimenez': 'Santiago Giménez',
  'Santi Gimenez': 'Santiago Giménez',
  'Edson Alvarez': 'Edson Álvarez',
  'McKennie': 'Weston McKennie',
  'Alphonso': 'Alphonso Davies',
  'Phonzie': 'Alphonso Davies',
  'Juninho': 'Juninho Pernambucano',
  'Adriano Leite Ribeiro': 'Adriano',
  'The Emperor': 'Adriano',
  'Pato': 'Alexandre Pato',
  'Militao': 'Éder Militão',
  'Eder Militao': 'Éder Militão',
  'Paqueta': 'Lucas Paquetá',
  'Lucas Paqueta': 'Lucas Paquetá',
  'Estevao': 'Estêvão',
  'Estevao Willian': 'Estêvão',
  'Carlos Alberto': 'Carlos Alberto Torres',
  'Tostao': 'Tostão',
  'Gerson': 'Gérson',
  'Julio Cesar': 'Júlio César',
  'Lucio': 'Lúcio',
  'Kleberson': 'Kléberson',
  'Luis Fabiano': 'Luís Fabiano',
  'Denilson': 'Denílson',
  'Ze Roberto': 'Zé Roberto',
  'Mario Zagallo': 'Zagallo',
  'Vava': 'Vavá',
  'Nilton Santos': 'Nílton Santos',
  'Miedema': 'Vivianne Miedema',
  'Van de Donk': 'Daniëlle van de Donk',
  'Danielle van de Donk': 'Daniëlle van de Donk',
  'Marozsan': 'Dzsenifer Marozsán',
  'Dzsenifer Marozsan': 'Dzsenifer Marozsán',
  'Eugenie Le Sommer': 'Eugénie Le Sommer',
  'Rolfo': 'Fridolina Rolfö',
  'Fridolina Rolfo': 'Fridolina Rolfö',
  'Bunny Shaw': 'Khadija Shaw',
  'Jeje': 'Jeje Lalpekhlua',
  'Apuia': 'Lalengmawia Ralte',
  'Bembem Devi': 'Oinam Bembem Devi',
  'Leonidas da Silva': 'Leônidas',
  'Sindelar': 'Matthias Sindelar',
  'Alaba': 'David Alaba',
  'Kocsis': 'Sándor Kocsis',
  'Sandor Kocsis': 'Sándor Kocsis',
  'Nandor Hidegkuti': 'Nándor Hidegkuti',
  'Szoboszlai': 'Dominik Szoboszlai',
  'Panenka': 'Antonín Panenka',
  'Antonin Panenka': 'Antonín Panenka',
  'Nedved': 'Pavel Nedvěd',
  'Pavel Nedved': 'Pavel Nedvěd',
  'Rosicky': 'Tomáš Rosický',
  'Tomas Rosicky': 'Tomáš Rosický',
  'Hamsik': 'Marek Hamšík',
  'Marek Hamsik': 'Marek Hamšík',
  'Boniek': 'Zbigniew Boniek',
  'Szczesny': 'Wojciech Szczęsny',
  'Wojciech Szczesny': 'Wojciech Szczęsny',
  'Blokhin': 'Oleg Blokhin',
  'Arshavin': 'Andrei Arshavin',
  'Zinchenko': 'Oleksandr Zinchenko',
  'Dovbyk': 'Artem Dovbyk',
  'Savicevic': 'Dejan Savićević',
  'Dejan Savicevic': 'Dejan Savićević',
  'Mihajlovic': 'Siniša Mihajlović',
  'Sinisa Mihajlovic': 'Siniša Mihajlović',
  'Milinkovic-Savic': 'Sergej Milinković-Savić',
  'Sergej Milinkovic-Savic': 'Sergej Milinković-Savić',
  'Dusan Tadic': 'Dušan Tadić',
  'Dzeko': 'Edin Džeko',
  'Edin Dzeko': 'Edin Džeko',
  'Pjanic': 'Miralem Pjanić',
  'Miralem Pjanic': 'Miralem Pjanić',
  'Sesko': 'Benjamin Šeško',
  'Benjamin Sesko': 'Benjamin Šeško',
  'Hagi': 'Gheorghe Hagi',
  'Maradona of the Carpathians': 'Gheorghe Hagi',
  'Berbatov': 'Dimitar Berbatov',
  'Rustu Recber': 'Rüştü Reçber',
  'Emre Belozoglu': 'Emre Belözoğlu',
  'Kenan Yildiz': 'Kenan Yıldız',
  'Eidur Gudjohnsen': 'Eiður Guðjohnsen',
  'Gylfi Sigurdsson': 'Gylfi Sigurðsson',
  'Sorloth': 'Alexander Sørloth',
  'Alexander Sorloth': 'Alexander Sørloth',
  'Gyokeres': 'Viktor Gyökeres',
  'Viktor Gyokeres': 'Viktor Gyökeres',
  'Kulusevski': 'Dejan Kulusevski',
  'Hyypia': 'Sami Hyypiä',
  'Sami Hyypia': 'Sami Hyypiä',
  'Kjaer': 'Simon Kjær',
  'Simon Kjaer': 'Simon Kjær',
  'Hojbjerg': 'Pierre-Emile Højbjerg',
  'Pierre-Emile Hojbjerg': 'Pierre-Emile Højbjerg',
  'Shaqiri': 'Xherdan Shaqiri',
  'Konate': 'Ibrahima Konaté',
  'Ibrahima Konate': 'Ibrahima Konaté',
  'Ekitike': 'Hugo Ekitiké',
  'Hugo Ekitike': 'Hugo Ekitiké',
  'Naby Keita': 'Naby Keïta',
  'Hamann': 'Dietmar Hamann',
  'Didi Hamann': 'Dietmar Hamann',
  'Smicer': 'Vladimír Šmicer',
  'Vladimir Smicer': 'Vladimír Šmicer',
  'Milan Baros': 'Milan Baroš',
  'Arteta': 'Mikel Arteta',
  'Koscielny': 'Laurent Koscielny',
  'Gael Clichy': 'Gaël Clichy',
  'Hector Bellerin': 'Hector Bellerín',
  'Lewis-Skelly': 'Myles Lewis-Skelly',
  'Nwaneri': 'Ethan Nwaneri',
  'Morgan': 'Alex Morgan',
  'Carlos': 'Roberto Carlos',
  'Costa': 'Rui Costa',
  'Villa': 'David Villa',
  'Alonso': 'Xabi Alonso',
  'Vidal': 'Arturo Vidal',
  'Neville': 'Gary Neville',
  'Paul': 'Rodrigo De Paul',
  'Banerjee': 'P. K. Banerjee',
  'Hughes': 'Mark Hughes',
  'Gomez': 'Mario Gómez',
  'Mancini': 'Roberto Mancini',
  'Boer': 'Frank de Boer',
  'Navas': 'Jesús Navas',
  'Llorente': 'Fernando Llorente',
  'Carvalho': 'Ricardo Carvalho',
  'Ayew': 'André Ayew',
  'Martins': 'Obafemi Martins',
  'Cisse': 'Papiss Cissé',
  'Mendy': 'Édouard Mendy',
  'Diarra': 'Mahamadou Diarra',
  'Hassan': 'Hossam Hassan',
  'Guerrero': 'Paolo Guerrero',
  'Gimenez': 'Santiago Giménez',
  'Harris': 'Ashlyn Harris',
  'Hansen': 'Caroline Graham Hansen',
  'Mazzola': 'Valentino Mazzola',
  'Yilmaz': 'Burak Yılmaz',
  'Allen': 'Joe Allen',
  'Dixon': 'Lee Dixon',
  'Garcia': 'Luis García',
  'Moreno': 'Alberto Moreno',
  'Giovanni Reyna': 'Gio Reyna',
  'Aleksandr Hleb': 'Alexander Hleb',
  'Krassimir Balakov': 'Krasimir Balakov',
  'Giovanni Elber': 'Giovane Élber',
  'Elber': 'Giovane Élber',
  'Thomas Hassler': 'Thomas Häßler',
  'Icke Hassler': 'Thomas Häßler',
  'Kevin Grosskreutz': 'Kevin Großkreutz',
  'Pascal Gross': 'Pascal Groß',
  'Ralf Fahrmann': 'Ralf Fährmann',
  'Lauren Etame Mayer': 'Lauren',
  'Nacho Fernandez': 'Nacho',
  'Gabi Fernandez': 'Gabi',
  'Saul Niguez': 'Saúl Ñíguez',
  'Saul': 'Saúl Ñíguez',
  'Ox': 'Alex Oxlade-Chamberlain',
  'Oxlade-Chamberlain': 'Alex Oxlade-Chamberlain',
  'Chamberlain': 'Alex Oxlade-Chamberlain',
  'AWB': 'Aaron Wan-Bissaka',
  'Wan-Bissaka': 'Aaron Wan-Bissaka',
  'Azpi': 'César Azpilicueta',
  'Dida Pinto': 'Dida',
  'Toto Schillaci': 'Salvatore Schillaci',
  'Papu': 'Papu Gómez',
  'Alejandro Gomez': 'Papu Gómez',
  'Zambo Anguissa': 'André-Frank Zambo Anguissa',
  'Anguissa': 'André-Frank Zambo Anguissa',
  'CDK': 'Charles De Ketelaere',
  'Choupo-Moting': 'Eric Maxim Choupo-Moting',
  'Thiago': 'Thiago Alcântara',
  'Thiago Alcantara': 'Thiago Alcântara',
  'Valdes': 'Víctor Valdés',
  'Barzagli': 'Andrea Barzagli',
  'El Hadary': 'Essam El Hadary',
  'Kazu': 'Kazuyoshi Miura',
  'King Kazu': 'Kazuyoshi Miura',
  'Abou Treika': 'Mohamed Aboutrika',
  'Mohammed Aboutrika': 'Mohamed Aboutrika',
  'Andrey Arshavin': 'Andrei Arshavin',
  'Jerry': 'Jerry Lalrinzuala',
  'Narzary': 'Halicharan Narzary',
  'Nicolas Pepe': 'Nicolas Pépé',
  'Al-Dawsari': 'Salem Al-Dawsari',
  'Al Jaber': 'Sami Al-Jaber',
  'Afif': 'Akram Afif',
  'Taremi': 'Mehdi Taremi',
  'Klopp': 'Jürgen Klopp',
  'Ancelotti': 'Carlo Ancelotti',
  'Cholo Simeone': 'Diego Simeone'
 }
};
