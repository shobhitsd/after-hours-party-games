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
  Stephan El Shaarawy|Noussair Mazraoui|Ismaël Bennacer|Essam El Hadary|José Mourinho|Joachim Löw|Louis van Gaal|
  Álvaro Arbeloa|Raúl Albiol|Alan Dzagoev|Takashi Inui|Alberto Gilardino|Aleksandr Kerzhakov|Sergio Romero|
  Leighton Baines|Denis Cheryshev|Nicklas Bendtner|Hiroshi Kiyotake|Bobby Robson|Marcello Lippi|Hajime Moriyasu|
  Eiji Kawashima|Thiago Motta|Gōtoku Sakai|Gaku Shibasaki|Yoshinori Muto|Ibrahim Afellay|Marcus Tulio Tanaka|
  Yuji Nakazawa|Takuma Asano|Raul Meireles|Takayuki Morimoto|Vedran Ćorluka|Yasuyuki Konno|Yoshito Okubo|
  Roman Pavlyuchenko|Sergi Roberto|Seigō Narazaki|Fernando Gago|Ryan Babel|Ivica Vastić|Yuri Zhirkov|William Gallas|
  Martín Demichelis|Douglas Costa|Artem Dzyuba|Keiji Tamada|David Moyes|Masato Morishige|Alessandro Santos|
  Daisuke Matsui|Genki Haraguchi|Javier Saviola|Thomas Tuchel|Masashi Nakayama|Steve Mandanda|Shūichi Gonda|
  Tadanari Lee|Kensuke Nagai|Maarten Stekelenburg|Marko Marin|Łukasz Fabiański|Ryoichi Maeda|Shusaku Nishikawa|
  Giovanni Trapattoni|Hotaru Yamaguchi|Peter Bosz|Ezequiel Garay|Lionel Scaloni|Koji Nakata|Naoki Matsuda|
  Arkadiusz Milik|Holger Badstuber|Fabio Quagliarella|Ivica Osim|John Heitinga|Masashi Oguro|Giovani dos Santos|
  Giorgos Karagounis|Joan Capdevila|Atsushi Yanagisawa|Kisho Yano|Philippe Mexès|Osvaldo Ardiles|Thomas Meunier|
  Ignazio Abate|Stephan Lichtsteiner|Bryan Ruiz|Masahiko Inoha|Phil Jagielka|Domagoj Vida|Julian Nagelsmann|
  Daniele Massaro`,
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
  Mana Iwabuchi|Hinata Miyazawa|Wang Shuang|Linda Caicedo|Christine Endler|Kailen Sheridan|Robert Enke|Niko Kovač|
  Hiroshi Nanami|Hamit Altıntop|Martín Cáceres|Gerald Vanenburg|Takayuki Suzuki|Mitsuo Ogasawara|Javier Pastore|
  Yohei Toyoda|Masayuki Okano|Marcelo Bielsa|Jérémy Toulalan|Hernanes|Giorgos Samaras|Medhi Benatia|Tomoaki Makino|
  Yakubu|Matthias Ginter|Michihiro Yasuda|Daiki Iwamasa|Seiichiro Maki|Tsuneyasu Miyamoto|Takashi Fukunishi|
  Ryo Miyaichi|Yuhei Tokunaga|Danijel Subašić|Arne Friedrich|Atsuhiro Miura|Carlos Marchena|Shū Kurata|Javier Aguirre|
  Hélder Postiga|Kosuke Ota|Julio Salinas|Takuya Takagi|Jérémy Ménez|Álvaro Negredo|Toshihiro Hattori|Akira Kaji|
  Ernesto Valverde|İlhan Mansız|Takahiro Ogihara|Nobuyuki Kojima|Jonás Gutiérrez|Naohiro Takahara|Yōichi Doi|
  Kazuyuki Toda|Tomasz Kuszczak|Masakiyo Maezono|Teruyuki Moniwa|Jungo Fujimoto|Guido Buchwald|Vahid Halilhodžić|
  Yūki Mutō|Ruy Ramos|Mike Havenaar|Daijiro Takakuwa|Sergei Ignashevich|Fabian Schär|Philippe Senderos|Yerry Mina|
  Aliaksandr Hleb|Anatolii Tymoshchuk|Yuki Otsu|Alberto Aquilani|Makoto Tanaka|Eduardo da Silva|Uwe Bein|Keita Suzuki|
  Joey Barton|Paulo Wanchope|Keisuke Tsuboi|Koki Mizuno|Konstantin Zyryanov|Toshiya Fujita|Akira Narahashi|
  Saburo Kawabuchi|Rodrigo Palacio|Paulo Roberto Falcão|Daigo Nishi|Dante|Avraam Papadopoulos|Mario Pašalić|
  Manuel Almunia|Lucas Biglia|Gerardo Martino|Kamil Glik|Kota Yoshihara|Gojko Kačar|Nikola Kalinić|Hideo Hashimoto|
  Pablo Sarabia|Mathieu Debuchy|Shigetatsu Matsunaga|Sōta Hirayama|Tatsuya Tanaka|Zinho|Masao Uchino|
  Daniel González Güiza|Ivan Strinić|Jon Andoni Goikoetxea|Davide Astori|Akinori Nishizawa|André-Pierre Gignac|
  Milivoje Novaković|Aggelos Charisteas|Takuya Honda|Takuji Yonemoto|Marcell Jansen|Stevan Jovetić|Louis Saha|
  Ken Naganuma|Kenichi Shimokawa|Vedad Ibišević|Vincenzo Iaquinta|Luiz Gustavo|Hideto Suzuki|Masashi Motoyama|
  Norihiro Nishi|Yohan Cabaye|Tatsuhiko Kubo|Hideaki Kitajima|Hiroki Yamada|Christian Abbiati|Ryota Moriwaki|
  Khalid Boulahrouz|Luciano Spalletti|Hiroshige Yanagimoto|Thomas Lemar|Takayuki Chano|Masashi Watanabe|Robert Green|
  Kurt Zouma|Keiji Kaimoto|Koji Yamase|Juanfran Torres|Nacer Chadli|Takeshi Kamo|José Callejón|Artur Boruc|
  Nicolás Burdisso|Joshua Kennedy|Luizão|Richard Witschge|Wynton Rufer|Piotr Świerczewski|Sebastian Larsson|
  Joseph Yobo|Kazuhiko Chiba|Naohiro Ishikawa|Niko Kranjčar|Stipe Pletikosa|Miloš Krasić|Daiki Niwa|Shogo Kamo|
  Daisuke Sakata|Oleksandr Shovkovskyi|Christian Karembeu|Daiki Takamatsu|Abou Diaby|Daisuke Ichikawa|Nobuhisa Yamada|
  Eren Derdiyok|Mitsuru Nagata|George Yonashiro|Lars Bender|Marcel Schmelzer|Mirko Vučinić|Yuzo Kurihara|
  Andrés Escobar|Leonardo Spinazzola|Tony Popovic|Volkan Demirel|Scott Parker|Vasilis Torosidis|Shuhei Terada|
  Nicolás Tagliafico|Koki Yonekura|Naoya Kikuchi|Esteban Granero|Fabian Delph|Vasili Berezutski|Marco Borriello|
  Igor Tudor|Francesco Toldo|Asmir Begović|Kazuma Watanabe|Kazumichi Takagi|Savo Milošević|Andoni Iraola|Simone Pepe|
  Hiromitsu Isogai|Renato Augusto|Grzegorz Krychowiak|Cesare Maldini|Cláudio Taffarel|Morgan De Sanctis|Valon Behrami|
  Mitchell Duke|Harry Redknapp|Junya Tanaka|Hiromi Hara|Takahiro Futagawa|Mário Fernandes|Jaroslav Plašil|
  Wissam Ben Yedder|Gerónimo Rulli|Yūto Satō|Mauricio Isla|Yasuhiro Hato|Sebastian Kehl|Pauleta|Theofanis Gekas|
  Nuno Gomes|Yoshiharu Ueno|Mateja Kežman|Lorik Cana|David James|Marcus Berg|Katsuyoshi Shinto|Bernd Schuster|
  Yuzo Tashiro|Stevica Ristić|Kazuo Saito|Valeriy Lobanovskyi|Edílson|Masaaki Sawanobori|Chikara Fujimoto|
  Rogério Ceni|Massimo Oddo|Giampaolo Pazzini|Jean Beausejour|Dudu Cearense|Tiago Mendes|Taishi Taguchi|Hayuma Tanaka|
  Oleg Pashinin|Igor Denisov|Tetsuya Asano|Kazushi Kimura|Andriy Pyatov|Marco Amelia|Takafumi Ogura|Cédric Soares|
  José Manuel Pinto|Atsushi Yoneyama|Djalminha|Vladimir Stojković|Christoph Kramer|Eduardo Carvalho|Oribe Peralta|
  Teruo Iwamoto|Naoki Yamada|Nikola Žigić|Naoyuki Fujita|Joselu|Michael McGlinchey|Yoshinobu Minowa|Gabriel Milito|
  Mamadou Sakho|Teruaki Kurobe|Kentaro Hayashi|Tomislav Marić|elpisha|Yuriy Nikiforov|Nejc Pečnik|Ľubomír Moravčík|
  Loïc Rémy|Fiodor Smolov|Steve Corica|Toru Yoshikawa|Willy Caballero|Thiago Neves|Ivan Klasnić|Suso|
  Federico Balzaretti|Miranda|Matthew Upson|Maxi Pereira|Tomislav Erceg|Goce Sedloski|Yevhen Konoplyanka|Takeshi Aoki|
  Winston Reid|Stephen Laybutt|Adriano Correia Claro|Andreas Köpke|Antônio Carlos Zago|Mousa Dembélé|José Altafini|
  Aleksei Berezutski|Aiden McGeady|Ryuji Bando|Roger Machado|Andreas Granqvist|Alex Rodrigo Dias da Costa|Simone Zaza|
  Juan Fernando Quintero|Emerson Sheik|Diego López|Matthew Spiranovic|Darron Gibson|Paulo Silas|Marek Jankulovski|
  Sidney Govou|Yoshio Kato|Ichiro Hosotani|Yoshiro Moriyama|Diniyar Bilyaletdinov|Marko Pantelić|Cesare Prandelli|
  Chikashi Masuda|Yasuyuki Moriyama|Martin Braithwaite|Nozomi Hiroyama|Daniel Schmidt|Aleksandr Anyukov|Shinji Murai|
  Rodrigo|Ron-Robert Zieler|Benoît Assou-Ekotto|Stefan Kießling|Dmitri Radchenko|Kazuki Ganaha|Ryōta Nagaki|
  Katsuo Kanda|Toshio Takabayashi|Nolito|Yoshiyuki Hasegawa|Naoya Kondo|João Mário|Juan|Christian Poulsen|
  Ola Toivonen|Sebastian Giovinco|Anders Lindegaard|Andreas Isaksson|Tinga|Toninho Cerezo|Nenad Đorđević|
  Hugo Campagnaro|Kenyu Sugimoto|Alberto Acosta|Beto|Enzo Nicolás Pérez|Branko Ilić|Blerim Džemaili|Serhii Rebrov|
  Fabricio Coloccini|Gary Speed|Baltazar|Arne Slot|Vyacheslav Malafeev|Johnny Leoni|Gerard Deulofeu|Erik Durm|
  Antonio Cabrini|Luisão|Johan Djourou|Nikica Jelavić|Carlos Mozer|Sébastien Squillaci|Uwe Rahn|Valeri Karpin|
  Fábio Santos|Washington Stecanela Cerqueira|Cristian Rodríguez|Kevin Mirallas|Stanislav Cherchesov|Birkir Bjarnason|
  Adnan Januzaj|Walter Gargano|Kazuo Echigo|José Leandro Andrade|Jay Bothroyd|Kasper Dolberg|Bogdan Lobonț|
  Moacir Rodrigues Santos|Irfan Bachdim|Márcio Rodrigues|Mario Yepes|Hannes Þór Halldórsson|Hernán Gaviria|
  Cristhian Stuani|Bismarck Barreto Faria|Milan Badelj|Francisco Arce|Vlada Avramov|Michael Dawson|Wim Jansen|
  Enzo Bearzot|Antonio Rukavina|Sigfried Held|Vincent Candela|Sebastián Abreu|Frode Johnsen|Hans-Jörg Butt|
  Alex Brosque|Rudi Vata|Neven Subotić|Andrej Panadić|Ned Zelic|Michael Keane|Rade Bogdanović|Gerald Asamoah|
  Zoran Tošić|John van Loen|Aurelio Vidmar|Hayden Foxe|Aleksandr Kokorin|Kostas Katsouranis|Roman Bürki|
  Joris Mathijsen|Mikaël Silvestre|Adilson Batista|Brian Steen Nielsen|Sérgio Conceição|Héctor Moreno|
  Edivaldo Hermoza|Pavel Horváth|Angelos Basinas|Shane Long|Ashley Williams|Tom Heaton|Antonio Puerta|
  Pavel Pogrebnyak|Mario Haas|Denis Glushakov|Matthew Bingley|Ricardo Costa|Álvaro Pereira|Cristián Zapata|
  Silvestre Varela|Manuel Pellegrini|Valentin Ivanov|Graziano Pellè|Anto Drobnjak|Ricardo Zamora|Ever Palacios|
  Humberlito Borges|Piermario Morosini|Antonio Adán|Leopoldo Luque|Jorge Dely Valdés|Hans Gillhaus|Martín Montoya|
  Simon Rolfes|Robert Kovač|Adem Ljajić|Nelson Valdez|Javi García|Željko Petrović|Mladen Mladenović|Sven Ulreich|
  Martin Petrov|Diego Ribas da Cunha|Robert da Silva Almeida|Éder|Cristian Zaccardo|Jürgen Grabowski|Martin Dúbravka|
  Leroy Fer|Tranquillo Barnetta|Antonio de la Cruz|Danijel Pranjić|Carlos Kameni|Lucho González|Federico Marchetti|
  Santiago Salcedo|Alejandro Sabella|Ilian Stoyanov|Klemen Lavrič|Helmut Schön|Ivo Ulich|Anthony Réveillère|
  David Babunski|Christian Corrêa Dionisio|Marques Batista de Abreu|Joubert Araújo Martins|Otto Rehhagel|
  Danilson Córdoba|Maxwell|Dejan Jakovic|Karl Toko Ekambi|Paolo Di Canio|Eliaquim Mangala|Emre Mor|Antonio Nocerino|
  Michel Vorm|Lasse Schöne|Petr Jiráček|Sebastian Rudy|Abel Hernández|Ryan Bertrand|Edvaldo Oliveira Chaves|
  Gianluca Pagliuca|Birkir Már Sævarsson|Frank Ordenewitz|Emir Spahić|Francisco Ernandi Lima da Silva|
  Besart Abdurahimi|Mattia Perin|Alessandro Cambalhota|Víctor Ibarbo|Semih Şentürk|Felipe Melo|Alessandro Diamanti|
  Eljero Elia|Vágner Love|Jade North|Saúl Martínez|Albert Riera|Gabriel Agbonlahor|Isaac Cuenca|Ľubomír Luhový|
  Hámilton Ricard|Eduardo Aranda|Luiz Adriano|Igor Cvitanović|Martin Harnik|Klaus Augenthaler|Lars Stindl|
  Steve Finnan|José Oscar Bernardi|Tomáš Ujfaluši|Maniche|Marek Špilár|Ron Vlaar|Billy Celeski|Alan Smith|
  Wilfried Sanou|Ricardo|Tomáš Necid|Mirko Hrgović|Clemens Fritz|Andriy Voronin|Serhiy Skachenko|
  Roniéliton Pereira Santos|Victor Anichebe|Oliver Bozanic|René Adler|Carlos Salcido|Zito|Piotr Trochowski|
  Gaël Kakuta|Davit Mujiri|Jérémy Mathieu|Daniele Bonera|Shuto Yamamoto|Ebi Smolarek|Sebastian Rode|
  Françoaldo Sena de Souza|Scott Carson|Luigi Di Biagio|Gilberto Ribeiro Gonçalves|Albin Pelak|Jarrod Bowen|
  Hakan Yakın|Róbert Vittek|Dennis Rommedahl|Jón Daði Böðvarsson|Elseid Hysaj|Diogo Costa|Dragan Mrđa|Guido Alvarenga|
  Viktor Claesson|Marcos Acuña|Aleksandr Samedov|Argel Fuchs|Maynor Figueroa|Celso Borges|Kamil Grosicki|Juan Musso|
  Nino Bule|Óscar Cardozo|Rickie Lambert|José Fonte|Nathan Burns|Martin O'Neill|Nicolas Nkoulou|Albin Ekdal|
  Alex Meret|Mitch Nichols|Edson Braafheid|Michal Kadlec|Peter Pekarík|Michael Baur|Federico Macheda|Kiril Metkov|
  Alen Halilović|Park Chu-young|Baba Rahman|Bruno Martins Indi|Kostas Mitroglou|Luca Zidane|Christian Maggio|
  Ján Mucha|Jackson Martínez|Silvio Spann|Dedryck Boyata|Gabriel Mercado|Bruno Cortez|Martín Palermo|Marc Janko|
  Marc-Vivien Foé|Dmitri Sychev|Craig Gordon|Andreas Ivanschitz|Domenico Criscito|Mame Biram Diouf|Dušan Petković|
  Celestine Babayaro|Christophe Dugarry|Marat Izmailov|José Holebas|Stéphane Sessègnon|Juan Pablo Sorín|Peter Utaka|
  Marko Livaja|Achille Emaná|Javier Clemente|André Ooijer|José Ortigoza|Zdeněk Grygera|Teófilo Gutiérrez|
  Alvin Ceccoli|Željko Milinovič|Andrés Palop|Joel Griffiths|Gökhan İnler|Miklós Fehér|Ademir de Menezes|
  Gustavo Zapata|Heiko Westermann|Marcos Paulo|Gonzalo Castro|Ranko Despotović|Dennis Aogo|Jordi Cruyff|
  Markel Susaeta|Dan Burn|Manuel Fernandes|Sebastian Prödl|Carlos Sánchez|Sérgio Manoel|Michael Fitzgerald|
  Aleksandar Dragović|Tore Pedersen|Héctor Herrera|Andrew Nabbout|Hiroyuki Abe|Heurelho Gomes|Denílson de Oliveira|
  Ádám Szalai|Felipe Anderson|Bruno Petković|John Guidetti|Sergio Vázquez|Ivan Radeljić|Kevin Volland|Bafétimbi Gomis|
  Tomoya Ugajin|Ondrej Duda|Joël Veltman|Oleh Husiev|Kiko Casilla|Diego Walter|Cristian Tello|Alessandro Matri|
  Cheikhou Kouyaté|Ørjan Nyland|Jean Makoun|Roberto Pereyra|Ciaran Clark|Cheick Tioté|Abdeljalil Hadda|Fraser Forster|
  Nádson Rodrigues de Souza|Senad Lulić|Tom Starke|Vieirinha|Gábor Király|Gordon Schildenfeld|Gonzalo Jara|
  Markus Babbel|Jorge Valdivia|Jonjo Shelvey|David Odonkor|Kevin Nolan|Antonios Nikopolidis|Nuno Espírito Santo|
  Germán Pezzella|Wilson Palacios|Bas Dost|André Carrillo|Dmitri Torbinski|Fábio Aurélio|Ubaldo Fillol|
  Mohamed Sissoko|Vito Mannone|Ricky Álvarez|Amancio Amaro|Ralf Rangnick|Hilderaldo Bellini|Mikel San José|
  Maciej Żurawski|Alou Diarra|Radomir Antić|Anthony Lopes|Daniel Jarque|Daniel Wass|Giourkas Seitaridis|Raí|
  Pape Gueye|Gélson Fernandes|Vladimír Weiss|Telmo Zarra|Balázs Dzsudzsák|Nicolas Lombaerts|Besart Berisha|
  Māris Verpakovskis|Antoni Ramallets|Vlad Chiricheș|Nicolás Lodeiro|Moussa Wagué|Nordin Amrabat|Francis Coquelin|
  José Sosa|Neil Taylor|Gianluca Pessotto|Friedrich Koncilia|Calum Chambers|John Paintsil|Kento Hashimoto|
  Tyrone Mings|Aron Gunnarsson|Armando Sadiku|Bernardo Fernandes da Silva|Daryl Janmaat|Ramin Rezaeian|Jan Ceulemans|
  Mubarak Wakaso|Davide Zappacosta|Musashi Suzuki|Émerson Carvalho da Silva|Mariano Andújar|Mikael Lustig|
  Jonas Hofmann|Oguchi Onyewu|Victor Obinna|Maxi López|Thomas Berthold|Jussi Jääskeläinen|Stefan Reuter|Aliou Cissé|
  Rainer Bonhof|Josip Šimunić|Steve Cherundolo|Antolín Alcaraz|Rio Mavuba|Stefan Kuntz|Juan Carlos Valerón|
  Shota Arveladze|Julián Quiñones|Ciro Ferrara|Mickaël Landreau|Hugo Viana|Sejad Salihović|Ahmed Elmohamady|
  Davide Calabria|David Pizarro|Theodor Gebre Selassie|Mariusz Lewandowski|Grégory Coupet|Sam Vokes|Serdar Taşçı|
  Milan Jovanović|Nilmar|Anders Svensson|Dani Osvaldo|Wilfred Bouma|Owusu Benson|Guido Rodríguez|Chris Gunter|
  Rémy Cabella|Anton Shunin|Lovre Kalinić|Tony Hibbert|Jack Cork|Aaron Mokoena|João Pereira|Héctor Cúper|
  Patrick van Aanholt|Justo Villar|Rolando|Zion Suzuki|Marko Dmitrović|Amauri|Bartosz Bereszyński|Cengiz Ünder|
  Viktor Fischer|Jonathan dos Santos|Tite|Lutsharel Geertruida|Vicente Guaita|Almir Turković|Luis Fernandez|
  Josip Drmić|Marcin Wasilewski|Mahmoud Dahoud|Federico Fernández|Mark Noble|Valter Birsa|Mathias Jørgensen|
  Edivaldo Martins Fonseca|Roman Yaremchuk|Carlos Gamarra|Juan Camilo Zúñiga|Roy Smith|Jordi Masip|Gabriel Paletta|
  Ivo Viktor|Thomas Sørensen|Marco Antônio da Silva|Adrián Ramos|Koki Anzai|Stephen Warnock|Olaf Thon|Adam Johnson|
  Johan Elmander|Pierre van Hooijdonk|Moussa Sow|Robert Koren|Julio Ricardo Cruz|Keigo Higashi|Samuel Kuffour|
  Carlos Bocanegra|Artem Milevskyi|Armand Traoré|Andrija Živković|Jan Vennegoor of Hesselink|Sotiris Kyrgiakos|
  Juan Esnáider|Costinha|Jack Rodwell|Vladimir Granat|Manfred Kaltz|Robin Olsen|Zlatko Junuzović|Itumeleng Khune|
  Zoltán Czibor|Ryan Nelsen|Andros Townsend|Andreas Cornelius|Lucas Pérez|Adrián|Miguel Layún|Laurent Ciman|
  Óscar Mingueza|Abel Aguilar|Mário Jardel|Jermaine Pennant|Martín Silva|Faryd Mondragón|Timo Hildebrand|
  Demy de Zeeuw|Freddy Adu|Diego Alves|Fulvio Collovati|Fozil Musaev|Wes Hoolahan|Danny Vukovic|Andreas Schjelderup|
  Sergio García de la Fuente|Danny Ward|Doni|Herbert Wimmer|Matija Nastasić|Aron Winter|Paulo Bento|
  Francesco Graziani|Tomáš Hübschman|Cédric Carrasso|DaMarcus Beasley|John Brooks|Geoffrey Kondogbia|Jakub Kiwior|
  Oliver Baumann|Etrit Berisha|Mladen Petrić|Alessandro Schöpf|Hassan Al Haidos|Marc Pubill|Ludwig Augustinsson|
  Michael Rensing|Danny|Ashkan Dejagah|Miguel Monteiro|Tom Huddlestone|Budimir Vujačić|Shunsuke Ando|Lucas Bergvall|
  Gabriel Paulista|Miguel Pérez Cuesta|Anthony Elanga|Waldemar Anton|Gordon Milne|Rene Krhin|Aïssa Mandi|
  Fraizer Campbell|Blazhe Ilijoski|Ludovic Magnin|Paulo Sousa|Thiago Cionek|Sean Dyche|Victor Ikpeba|Angelo Palombo|
  Mike Hanke|Carlo Cudicini|Ömer Toprak|Traianos Dellas|Ruslan Rotan|Mauro Zárate|Darko Pančev|Marco Di Vaio|
  Henrique Hilário|Boubacar Barry|Kieron Dyer|Bernard Lama|Nicolás Gaitán|Igor Smolnikov|Mauricio Pellegrino|
  Koen Casteels|Igor Netto|Vikash Dhorasoo|Steve Sidwell|Jefferson|Emil Kostadinov|Glenn Whelan|Augusto Fernández|
  Fernando Couto|Roberto Abbondanzieri|Tomás Rincón|José María Basanta|James Collins|Yugo Tatsuta|Ciprian Marica|
  Stijn Schaars|Roberto Gagliardini|Keita Endo|Santiago Solari|Raïs M'Bolhi|Diego Tristán|Robert Jarni|
  Kostas Chalkias|Marcos|Joel Pohjanpalo|Michel Preud'homme|Josip Pivarić|Viktor Onopko|Giuseppe Favalli|
  Sean St Ledger|Róbert Mak|Felice Borel|Ben Halloran|Tomáš Galásek|Mark González|Joe Ledley|Roque Júnior|
  Bogdan Stancu|Brett Holman|Manuel Sanchís Hontiyuelo|Rubén|Pontus Wernbloom|Yohei Kajiyama|Issey Nakajima-Farran|
  Renan Lodi|Robbie Brady|Steven Berghuis|Marco Streller|John Utaka|Neco Williams|Rafa Silva|Martin Olsson|
  Pietro Anastasi|Tyrell Malacia|Houssem Aouar|Lovro Majer|Carl Jenkinson|Andrea Ranocchia|Lewis Holtby|Marcos Senesi|
  Alfréd Hajós|Elías Figueroa|Derek Boateng|Roberto De Zerbi|Paolo Montero|Richard Kingson|Jacek Krzynówek|Brad Jones|
  Miguel Ángel Nadal|Murat Yakin|Sebastian Deisler|Mladen Krstajić|Ralph Hasenhüttl|Ali Al-Habsi|Mart Poom|
  Jermaine Jenas|Sławomir Peszko|Fernando Navarro|Hasan Şaş|Sergio Batista|Marco Storari|Jefferson Lerma|
  Vladimír Coufal|Yevhen Khacheridi|Jesper Grønkjær|Aleksandr Mostovoi|Anele Ngcongca|Serginho|
  Francisco Javier Rodríguez|Dado Pršo|Ciprian Tătărușanu|Bojan Jokić|Kalu Uche|Pierre Webó|Albert Ferrer|
  Christian Träsch|Ramiro Funes Mori|Kevin Doyle|Przemysław Tytoń|Diego Pérez|Emmanuel Frimpong|Shola Ameobi|
  Lisandro López|Arthur Boka|Oleksiy Mykhaylychenko|Walid Regragui|Vladimir Gabulov|Nemanja Gudelj|Leon Osman|
  Marco van Ginkel|Bernard Parker|Tomáš Sivok|Sébastien Frey|Pablo Dorado|Kenedy|Eugen Polanski|
  Stelios Giannakopoulos|Boštjan Cesar|Yusuf Yazıcı|Duško Tošić|Stjepan Bobek|Felipe Caicedo|César Montes|
  Lee Chung-yong|Philippe Troussier|Sani Kaita|Răzvan Raț|Tomáš Vaclík|Luis Advíncula|Vurnon Anita|Rafik Halliche|
  Claudio Suárez|Jonas Wind|James McClean|Bongani Khumalo|Milan Borjan|Christian Kabasele|Filip Đuričić|Erwin Koeman|
  Kaan Ayhan|Paddy McNair|Alex McLeish|Luís Neto|Harry Wilson|Masoud Shojaei|Clemente Rodríguez|Fabrice Muamba|
  Shane Smeltz|Theerathon Bunmathan|Andreas Samaris|Karl-Heinz Schnellinger|Sergi Samper|Carlos Carmona|
  Hans van Breukelen|Brad Guzan|Mark Iuliano|Oleksandr Kucher|Matt Doherty|Xaver Schlager|Henrique|David Jarolím|
  Erik Pieters|Roberto Sensini|Liédson|Ángelo Henríquez|Sergej Barbarez|Agustín Orion|Kyriakos Papadopoulos|
  Iván Campo|Patrik Andersson|Adebayo Akinfenwa|Jimmy Durmaz|Andres Oper|Thomas Kahlenberg|José Kléberson|
  Aaron Hughes|Cobi Jones|Alexandros Tziolis|Emiliano Insúa|Manu Koné|Alan Hutton|Oscar Ustari|Jan Kromkamp|
  Reto Ziegler|Michel Bastos|Andrew Johnson|Eddie Howe|Gaël Givet|Romaric|Aaron Hunt|Ritchie De Laet|
  Cristiano Lucarelli|Nuno Valente|Antonio Barragán|Dani Aranzubia|Mislav Oršić|Franky Van der Elst|
  Marcel Halstenberg|Zeljko Kalac|Sol Bamba|Sander Boschker|Shaun Maloney|Oleg Shatov|Phil Bardsley|Mensur Mujdža|
  Danko Lazović|Dong Fangzhuo|Marcus Allbäck|Eric Gerets|Dan Gosling|Valeri Bojinov|Alexander Büttner|Timmy Simons|
  Halil Altıntop|Slaviša Jokanović|Chris Baird|Tarik Elyounoussi|Chris Eagles|Sam Morsy|Gareth McAuley|Léo Dubois|
  John Mensah|Charlie Austin|Paweł Brożek|José Luis Brown|Martin Jol|Raf Vallone|Pedro Geromel|Niclas Alexandersson|
  Luka Vušković|Quinten Timber|Zdravko Kuzmanović|Abel Xavier|Simone Barone|René Houseman|Sandro Wagner|
  Julian Baumgartlinger|Youssouf Sabaly|Christian Wilhelmsson|Leo Franco|Hansi Müller|Curtis Davies|Ozan Kabak|
  Yannick Bolasie|Jorge Fucile|Joel Obi|Peregrino Anselmo|Ricardo Bochini|Marco Friedl|Sotiris Ninis|Marek Suchý|
  Vicente Iborra|Jonathan Mensah|Lorenzo Fernández|Nery Pumpido|Karim El Ahmadi|Guillaume Hoarau|Andrey Lunyov|
  Walter Mazzarri|Pablo Hernández Domínguez|Kevin Wimmer|Emiliano Buendía|Alejandro Remiro|Aleksandar Prijović|
  Borja Valero|Sébastien Bassong|Stephen Ward|Lee Woon-jae|Hörður Björgvin Magnússon|Steven Defour|Taulant Xhaka|
  Ji Yun-nam|Ben Amos|Arouna Koné|Jacek Bąk|Juan Antonio Pizzi|Andreas Beck|Cha Du-ri|Pascal Zuberbühler|
  Klaus Fischer|Vratislav Lokvenc|Martin Dahlin|Scott Brown|Frederik Rønnow|Jermaine Jones|Emanuel Pogatetz|
  Radoslav Kováč|Quinton Fortune|Petar Zhekov|Aitor Karanka|Aleix García|Jonas|Sergio Asenjo|Jens Stryger Larsen|
  Dariusz Dudka|Mario Stanić|Cristiano Doni|Ștefan Radu|Shuto Machino|Lee Keun-ho|Rodrigo Taddei|David Rozehnal|
  Albert Luque|Nenad Milijaš|Matías Almeyda|Denys Harmash|Bebé|Martin Jørgensen|Jonathan Walters|Mido|Édison Méndez|
  Ludovic Obraniak|Rick Karsdorp|Enrico Chiesa|Karlheinz Förster|Stephen Keshi|Jorge Sánchez Ramos|David Vaughan|
  Jason Culina|Carlton Cole|Václav Svěrkoš|Sergei Semak|Vladimir Bystrov|Thomas Schaaf|Henning Berg|Daniel Caligiuri|
  Maciej Rybus|Adlène Guedioura|Okan Buruk|Michał Żewłakow|Wim Kieft|David Bentley|Simon Davies|Danny Simpson|
  Libor Sionko|Nicolai Jørgensen|Andreas Weimann|Fernando Reges|Aly Cissokho|Markus Rosenberg|Abelardo Fernández|
  Taras Stepanenko|Gernot Trauner|Charles Itandje|Łukasz Skorupski|Ildefons Lima|Sadiq Umar|Mohammed Salisu|
  Jonathan Castro Otto|Majed Abdullah|Kirill Nababkin|Pascal Chimbonda|Nabil Dirar|Angelo Di Livio|Eray Cömert|
  Aleksandar Luković|Malang Sarr|Andrea Poli|Lars Jacobsen|Volker Finke|Fahad Al-Muwallad|Koji Morisaki|
  Ermin Bičakčić|Taisuke Muramatsu|Yannis Maniatis|Heinz Lindner|David Lafata|Miguel Ángel Lotina|Yura Movsisyan|
  Richard Møller Nielsen|Henri Michel|Roque Máspoli|Filip Helander|Jeffrey Schlupp|Sammir|Franco Di Santo|
  Álvaro Rafael González|Ross Turnbull|Yūji Hironaga|Kagisho Dikgacoi|Camilo Vargas|Nicolas Seiwald|Cucho Hernández|
  Mathías Olivera|Jørgen Strand Larsen|Alberto Paloschi|Salvatore Bocchetti|Georgios Tzavellas|Guillermo Franco|
  Mario Bolatti|Akihiro Endō|Amir Abrashi|Viktor Kovalenko|Alfredito Olivas|Zoltán Stieber|Otto Addo|Roberto Acuña|
  Ronny Johnsen|Emilio Nsue|Frank Baumann|Andreas Herzog|Gary McAllister|Zvonimir Soldo|Johan Vonlanthen|
  Stefano Mauri|Luca Antonini|Aldo Serena|Marco Bode|Jens Jeremies|Sergi Barjuan|Paolo De Ceglie|Francesco Coco|
  Miodrag Božović|Olivier Boumal|Mauricio Pinilla|Roger Byrne|Saša Ilić|Denny Landzaat|Aruna Dindane|
  João Vieira Pinto|Aílton Gonçalves da Silva|Bobby Zamora|Rani Khedira|Andreas Hinkel|Marko Rog|Bakary Koné|
  Benoît Trémoulinas|Jorge Andrade|Diego Cavalieri|Wesley Sonck|Rafael Martín Vázquez|Igor Semshov|Jung Sung-ryong|
  Steven Naismith|Paul Lambert|Jonas Lössl|Archie Thompson|Vitolo|Orestis Karnezis|Lukas Lerager|Michał Skóraś|
  Cristian Riveros|Alberto Tarantini|Hedwiges Maduro|Édgar Barreto|Alain Boghossian|Siboniso Gaxa|Maksim Shatskikh|
  Abel Balbo|Jean Seri|Kim Seung-gyu|Thomas Doll|Miralem Sulejmani|Jack Colback|Jay Spearing|Germán Lux|Ramazan Özcan|
  Hólmar Örn Eyjólfsson|Sabri Lamouchi|Stéphane Guivarc'h|Michalis Sifakis|Steve Clarke|Paul Verhaegh|Saman Ghoddos|
  Gerardo Torrado|François Clerc|Alfredo Anderson|Park Joo-ho|Ansi Agolli|Andrés Scotti|Tomáš Skuhravý|Attila Fiola|
  Mapou Yanga-Mbiwa|Joan Oumari|Fagner|Mert Günok|Marcelo Díaz|Dani Pacheco|Toni Turek|Michal Sadílek|Jan Wouters|
  Luke Young|David Limberský|Davy Pröpper|Dávid Hancko|Malik Tillman|Aron Jóhannsson|Arijanet Muric|Ricardo Osorio|
  Wilmar Barrios|Florian Grillitsch|Carlos Cuéllar|Shigeru Morioka|Matteo Ferrari|Danny Gabbidon|Mitchell Weiser|
  Alassane Pléa|Adel Taarabt|György Garics|Anthony Annan|Ivan Tričkovski|Chuba Akpom|Charles Kaboré|Reinildo Mandava|
  Alen Stevanović|Lacina Traoré|Miki Yamane|Benjamin Stambouli|Tomáš Pekhart|Oussama Assaidi|Al-Saadi Gaddafi|
  Angus Gunn|Nélson Oliveira|Fabián Balbuena|Kossi Agassa|Amedeo Amadei|Thorsten Fink|Clinton Njie|Yıldıray Baştürk|
  Gorka Iraizoz|Nikos Liberopoulos|Roman Hubník|Kieran Richardson|Moeneeb Josephs|Tobias Linderoth|Florin Răducioiu|
  Paolo Cannavaro|Luís Boa Morte|Calvin Jong-a-Pin|Nathan Delfouneso|Jakob Poulsen|Andrés D'Alessandro|Marek Heinz|
  Manuel Friedrich|Anton Ferdinand|Dickson Etuhu|Hans Sarpei|Dorinel Munteanu|Angelo Stiller|Sota Nakazawa|
  Marwin Hitz|Cristian Daniel Ledesma|Thomas Strunz|Haris Medunjanin|Eliseu|Pierino Prati|Ivica Dragutinović|
  Danny Murphy|Adam Matuszczyk|Mounir El Hamdaoui|Liam Rosenior|Rory Delap|Mevlüt Erdinç|Simone Padoin|Izet Hajrović|
  Selçuk İnan|Bruma|Ignacio Camacho|Iván de la Peña|Kim Bo-kyung|Phil Younghusband|Stephan Andersen|Vince Grella|
  Germán Burgos|Pirmin Schwegler|Denis Kolodin|Claudio Reyna|Nicola Berti|Cristian Brocchi|Andreas Ottl|Migjen Basha|
  Rui Silva|Niklas Moisander|Ádám Bogdán|Mërgim Mavraj|Eusebio Sacristán|Pablo Piatti|Luca Antonelli|
  Volodymyr Bezsonov|Saeid Ezzatollahi|Tyler Blackett|Milot Rashica|Boško Balaman|César Sánchez|Gabriel Tamaș|
  Jores Okore|Alexis Ruano Delgado|Jonas Knudsen|Sebastián Fernández|Daniel Jensen|Gabri García|Madjid Bougherra|
  Radoslav Zabavník|Tim de Cler|Juan Manuel Iturbe|Morteza Pouraliganji|Kenneth Omeruo|Juan Pablo Ángel|
  Marcus Holmgren Pedersen|Simão Mate Junior|David Marshall|Maxim De Cuyper|Carlos Ruiz|Abdul Kader Keïta|
  Stefano Fiore|Scott Sinclair|Sam Hutchinson|Remko Pasveer|Pavel Kadeřábek|Nikola Moro|Edin Terzić|Norberto Alonso|
  Przemysław Frankowski|Ryan Christie|Zergio Roquet|Cristian Roldan|Gabriel Obertan|Jaroslav Drobný|Diego Buonanotte|
  Mateo Musacchio|Hong Yong-jo|Juan Pablo Carrizo|Yunus Akgün|Aleksandr Yerokhin|Lazaros Christodoulopoulos|
  Marcelo Zalayeta|Moustapha Salifou|Dirceu|Aymen Abdennour|Marc Planus|Sávio|Liam Cooper|Lee Cattermole|Moses Simon|
  Tal Ben Haim|Jonathan Soriano|Darren Randolph|Enes Ünal|Roony Bardghji|Charles N'Zogbia|Simon Poulsen|
  Amarildo Tavares da Silveira|Jacob Bruun Larsen|Faouzi Ghoulam|Oliver Glasner|Abdoulaye Faye|Stéphane Henchoz|
  Steve von Bergen|Sylvain Distin|Yann M'Vila|Sebastián Eguren|Martin Jiránek|Aurélien Chedjou|Mauro Bellugi|Helton|
  Nabil El Zhar|Eike Immel|Berat Djimsiti|Steve Coppell|Jussiê Ferreira Vieira|Egidio Arévalo Rios|Damien Perquis|
  Adri van Tiggelen|Walter Centeno|Bojan Šaranov|Philipp Degen|Younes Kaboul|Jupp Derwall|Patrick Roberts|
  Okay Yokuşlu|Duje Čop|Steven Fletcher|Marcelo Gallardo|Orbelín Pineda|Antonee Robinson|Tom Rogic|Oier Olazábal|
  Bořek Dočkal|Emil Krafth|Ezzaki Badou|Trevor Brooking|Kenji Fukuda|Marco Fabián|Cléo|Carlos Zambrano|
  Éric Djemba-Djemba|Junior Hoilett|Søren Lerby|Roy Carroll|Manucho|Ivan Vicelich|Iván Kaviedes Toaquiza|Alexi Lalas|
  Carsten Ramelow|Nedum Onuoha|Marcel Schäfer|Virginio Rosetta|Santiago Ezquerro|Keith Andrews|Túlio de Melo|
  Siyabonga Nomvethe|Paulo Sérgio|José Chamot|Alejandro Bedoya|Mauricio Victorino|Christian Wörns|Paul Le Guen|
  Leandro Cufré|Chris Führich|Bonaventure Kalou|Emmanuel Agyemang-Badu|Timothy Chandler|Gus Poyet|Ricardo Giusti|
  Benoît Cheyrou|José de Jesús Corona|Fabian Johnson|Gustav Svensson|Tim Sparv|Guy Demel|Esteban Paredes|
  Konstantin Vassiljev|Ante Ćorić|Jan Polák|André Almeida|Ricardinho|Rabiu Afolabi|Fabrizio Miccoli|Ryan Shawcross|
  Hatem Trabelsi|Cuco Martina|Cris|Henryk Kasperczak|Alberto Botía|Igor Dobrovolski|Alberico Evani|Thitipan Puangchan|
  Johan Mojica|Mbark Boussoufa|Benjamin Huggel|Wim Jonk|Carlo Costly|Michael Lang|Jesper Lindstrøm|Petri Pasanen|
  Moritz Leitner|Pablo Contreras|Moreno Torricelli|Mario Frick|Lucas Silva|Branko Zebec|Gary Caldwell|Jan Kirchhoff|
  Pablo Edson Barrera|Radosav Petrović|Steve Staunton|Bernard Genghini|Angelo Anquilletti|Stefan Ilsanker|
  Marvin Martin|Patrick Müller|Nico Schulz|Roberto Trashorras|Adrian Mierzejewski|Andi Lila|Brede Hangeland|
  Habib Beye|Slobodan Rajković|Mišo Brečko|Colin Kâzım-Richards|Jefferson Montero|Ergys Kaçe|Yoshiaki Ōta|
  Julien Faubert|Cameron Borthwick-Jackson|Christoph Spycher|José Cardozo|Georgi Shchennikov|Chris Hughton|
  Alessio Tacchinardi|Nicola Legrottaglie|Ashley Barnes|Rafael Cabral|Barry Bannan|Yutaro Abe|Connor Wickham|
  Dzhano Ananidze|Stephen Kelly|Garba Lawal|Stefan Lainer|Shin Tae-yong|Andrea Conti|Christian Fassnacht|
  Artem Fedetskiy|Atomu Tanaka|Hernán Galíndez|Oswaldo Sánchez|Jimmy Briand|Norbert Gyömbér|Ogenyi Onazi|
  Artur Sobiech|Leandro Castán|André Santos|Manuel Pablo|Anatoliy Byshovets|Mohammed Abdellaoue|Senzo Meyiwa|
  Omar Bravo|Zlatko Čajkovski|Tim Matavž|Naser Aliji|Paulo da Silva|Kew Jaliens|Koldo Álvarez|Ádám Lang|
  Fabián Orellana|Edmund Conen|Patrick Battiston|Gonzalo Rodríguez|Luc Nilis|Patrick Herrmann|Oscar Pérez Rojas|
  Saša Lukić|Ricardo Horta|David O'Leary|Benik Afobe|Jean-Charles Castelletto|Gonçalo Paciência|
  Márcio Roberto dos Santos|Gökhan Zan|Salif Sané|Kerlon Moura Souza|Diego Demme|Christian Benítez|Efraín Juárez|
  Troy Deeney|Dame N'Doye|Uğurcan Çakır|Leon Balogun|Alexánder Domínguez|Maximilian Wöber|Dylan Bronn|
  Norman Whiteside|Miguel Ángel Angulo|Amedeo Carboni|Tony Cascarino|Toni Šunjić|Marco Rose|Antonio López|
  Thomas Brdarić|Jurica Vranješ|Jan Jongbloed|Luis Cubilla|Thomas Linke|Rubin Okotie|Kevin Davies|Andrea Dossena|
  Nicolai Boilesen|Seiji Honda|Stefan Schwarz|Juan Arango|Duda|Ivan Leko|Magnus Hedman|Florent Sinama Pongolle|
  Diego Placente|Nick Barmby|Zlatko Kranjčar|Steve Harper|Bruno Bellone|Olivier Dacourt|Mikael Antonsson|
  Klas Ingesson|Adam Larsen Kwarasey|Sebastian Mila|Austin Ejide|Ümit Davala|Roberto Pruzzo|Scott Chipperfield|
  Timo Horn|Maxime Bossis|Lee Chun-soo|Dmitri Bulykin|Lucas Severino|Andrea Bertolacci|Dimitris Papadopoulos|
  Lajos Tichy|Raúl de Tomás|Jakob Jantscher|Steed Malbranque|Segundo Castillo De Barberan|Deividas Šemberas|
  Antonio Mirante|Avdija Vršajević|Marcus Hahnemann|Raúl Bravo|Benny Feilhaber|Mariano Pernía|Vampeta|Viorel Moldovan|
  Krisztián Németh|Mick McCarthy|Matt Jarvis|Roman Sharonov|Tijani Babangida|Oleksandr Aliyev|Bartosz Bosacki|
  Kurban Berdyev|Servet Çetin|Rogelio Funes Mori|Luis Artime|Tony Woodcock|Stephen Hunt|Jádson|Daniel Ayala|
  Tomas Danilevičius|Lewis Baker|Ghislain Konan|Mahdi Torabi|Rafael Alkorta|Pedro Mosquera|Winston Bogarde|
  Miloš Ninković|Robert Snodgrass|Sepp Piontek|Raffaele Palladino|Marco Donadel|Gregg Berhalter|Jürgen Sparwasser|Edu|
  Mario Eggimann|Ben Mee|Craig Gardner|Steve Gohouri|Cesare Bovo|Eduardo Gonçalves de Oliveira|Claudio Borghi|
  Andraž Šporar|Felipe Santana|Antonio Benarrivo|Tommy Smith|Robert de Pinho de Souza|MacBeth Sibaya|Jaromír Blažek|
  Takahiro Yamanishi|Stéphane Grichting|Pablo Cavallero|Riccardo Ferri|Andy van der Meyde|Arijan Ademi|
  Quincy Owusu-Abeyie|Jeremy Toljan|Emmanuel Mayuka|Raúl Tamudo|Henk Timmer|Jérémie Aliadière|Diego Capel|Antar Yahia|
  Omar Gaber|Richard Wright|Levin Öztunalı|Fernando Gomes|Orlando Peçanha|Shigenori Hagimura|Estanislau Basora|
  Matthew Amoah|Tatsuya Masushima|Gökdeniz Karadeniz|Jorge Costa|Julio Olarticoechea|Orlando Engelaar|Jérôme Rothen|
  Benjamin Moukandjo|Walter Pandiani|Pablo Gabriel García|Pablo Ibáñez|Mordechai Spiegler|Attila Szalai|Willy Boly|
  Tamás Kádár|Niki Zimling|Tommaso Rocchi|Jesper Olsen|Mineiro|Kazushige Kirihata|Liam Ridgewell|Martin Laursen|
  Júnior Díaz|Vangelis Pavlidis|Chris Wondolowski|Sotaro Yasunaga|Patrick Pentz|Abdelmoumene Djabou|
  Christopher Trimmel|Phillipp Mwene|Nicolás Pareja|Jordi Gómez|Rafał Murawski|Maksym Kalynychenko|Adam Buksa|
  Stig Inge Bjørnebye|Rune Bratseth|Rajko Mitić|Will Keane|Ralf Edström|Danny Shittu|Leonardo Bittencourt|Roy Krishna|
  Ahmed Reda Tagnaouti|Eyong Enoh|Carlos Pavón|Youssef El-Arabi|Odise Roshi|Bibras Natcho|Sidney Sam|Mix Diskerud|
  Hokuto Nakamura|Henri Saivet|Vitālijs Astafjevs|Alfred Gomis|Ilija Petković|Oleg Ivanov|Albert Jorquera|
  Matthew Taylor|Rubén Galván|Stuart Baxter|Boško Janković|Cameron Jerome|Iago Falque|Aleksandrs Cauņa|Cléber Santana|
  Jerko Leko|Ahmed Fathy|Willian José|Nicola Sansone|Johann Vogel|Angel Gomes|Pedro Miguel|Salvador Cabañas|
  Mehdi Abeid|Brais Méndez|Karim Ziani|Alfred Pfaff|Khalid Boutaïb|Paulo Fonseca|Giorgi Loria|Romeo Benetti|
  Sammy Bossut|Jörg Böhme|Raphaël Wicky|Gary O'Neil|Robson Ponte|Erik Edman|Sergio González Soriano|
  Edgaras Jankauskas|Eldin Jakupović|Fabian Ernst|Matt Besler|Curro Torres|Dragoslav Jevrić|Modeste Mbami|
  José Emilio Amavisca|Thomas Christiansen|Giannis Amanatidis|Ismael Urzaiz|Daniel Fernandes|Prince Tagoe|
  Niall McGinn|Kazuhiro Suzuki|Bernard Diomède|Paul Stalteri|Marek Saganowski|Robert Almer|Luke Wilkshire|Digão|
  Nacer Barazite|Hassan Yebda|Daniel Majstorović|Danijel Ljuboja|Kawin Thamsatchanan|Alejandro Scopelli|
  Marians Pahars|Marcelo Antônio Guedes Filho|Pedro Mendes|Aymen Mathlouthi|Philippe Christanval|Kiko Femenía|
  Salif Diao|Jesse Marsch|Krunoslav Lovrek|Shingo Akamine|Andraž Kirm|Júnior Baiano|Miodrag Belodedici|Teddy Lučić|
  Román Torres|Luis Marín|Albert Celades|Emerse Faé|Roland Linz|Nikola Maksimović|David Meyler|Yasushi Endō|
  Duncan Ferguson|Bülent Korkmaz|Andriy Vorobey|Dieter Eilts|James Vaughan|Gerard López|Kiyomitsu Kobari|
  Tyias Browning|Kyle Naughton|Nikos Machlas|Michael Mancienne|Stefano Tacconi|Goran Vlaović|Patrick Helmes|
  Zisis Vryzas|Miguel Borja|Mark Paston|Miguel Torres Gómez|Kyle Beckerman|Radhi Jaïdi|Jesper Blomqvist|Héctor Rial|
  Jhon Córdoba|Matthew Etherington|Pizzi|Guram Kashia|Sergi Gómez|Reinaldo|Asier del Horno|Alejandro Domínguez|
  Pavel Mamayev|Susumu Oki|William Thiego de Jesus|Akihiro Hayashi|Titus Bramble|Frank Rost|Sebastian Jung|
  Claudio Morel|Koni De Winter|Facundo Roncaglia|José Manuel Jurado|Ignacio María González|Marius Stankevičius|
  Roberto Hilbert|Marco Simone|Kazuki Teshima|Bill Nicholson|Aziz Bouhaddouz|Leandro Domingues|Ulrich Ramé|
  Enrique Vera|Nadir Belhadj|Srđan Baljak|Jonas Olsson|Ali Al Bulaihi|Dean Ashton|Abdelkader Ghezzal|Mikel Balenziaga|
  Erjon Bogdani|Hwang Sun-hong|Aster Vranckx|Marko Šuler|Adrian Ilie|Timm Klose|Miiko Albornoz|Martin Reim|
  Mikael Forssell|Ricky van Wolfswinkel|Kamil Kopúnek|Oscar Wendt|Loïc Perrin|Ángel Javier Arizmendi|Lee Carsley|
  Naoki Matsuyo|Alexander Merkel|Gerhard Hanappi|Luc Castaignos|Carl Medjani|Lucas Mendes|John van 't Schip|
  Filip Đorđević|Kenji Haneda|Tatsuya Ishikawa|Milan Rapaić|Jan Heintze|Yosuke Fujigaya|Rolando Fonseca|Sinha|
  Glenn Hysén|Suguru Ito|Nobuyuki Zaizen|Gabriel|Marco Andreolli|Benoît Pedretti|Silvio Marzolini|John Boye|
  Milan Škoda|Jorge Andújar Moreno|Alex Freeman|Joe Jordan|Isidro Lángara|Ján Popluhár|Andrii Rusol|Chidi Odiah|
  Afonso Alves|Marc Bernal|Bakari Koné|David Healy|Ádám Pintér|Omari Tetradze|Takuma Nishimura|
  Maicon Pereira de Oliveira|Aleksei Ionov|Emmanuel Dennis|Kazuki Hiramoto|Panagiotis Kone|Terry Butcher|
  Alex Teixeira|Ridle Baku|Guilherme Marinato|Kévin Constant|Dušan Kuciak|Samir Ujkani|Shinji Otsuka|Neil Etheridge|
  Néstor Araujo|Haukur Heiðar Hauksson|Valon Berisha|Matthew Booth|Paul Aguilar|Tonny Vilhena|Ramy Rabia|
  Takayuki Seto|Abdul Majeed Waris|Dele Aiyenugba|Armin Gigović|Gustavo Adrián López|Ilie Poenaru|
  Theódór Elmar Bjarnason|Petter Hansson|Michael O'Neill|Francisco Calvo|Néstor Lorenzo|Derrick Luckassen|Jesús Gámez|
  Javier Garrido|David Edwards|Sammy Adjei|Theo Bongonda|Joaquín Larrivey|François Moubandje|Daniel Podence|
  Florian Kainz|Rúben Micael|Frederik Sørensen|Rubén Castro|Barnabás Varga|Diomansy Kamara|Frederik Schram|
  Richmond Boakye|Pavel Sulc|Wilson Isidor|Julio César Pinheiro|John Sivebæk|Ilie Dumitrescu|Robert Cullen|
  Ali Adnan Kadhim|Marcus Rohdén|Alyaksandr Martynovich|Raimond Aumann|Server Djeparov|Jaba Kankava|Ciriaco Sforza|
  Morgan Amalfitano|Pál Dárdai|Luis Hernández|Ólafur Ingi Skúlason|Kjetil Rekdal|Flávio Amado|James McFadden|
  Phil O'Donnell|Marko Babić|Custódio Castro|Altin Lala|Demis Nikolaidis|Martín Campana|Oh Beom-seok|Vangelis Moras|
  Yasunori Takada|Fernando Cavenaghi|Danny Guthrie|Eric Addo|Valentin Stocker|Abdullah Al-Mayouf|Valery Voronin|
  Miodrag Anđelković|Kris Boyd|Tommy Taylor|Ibrahim Maza|Darius Vassell|Lomana LuaLua|Adam Federici|Diego Barreto|
  Cristian Molinaro|Ricardo Sá Pinto|Leandro Montera da Silva|Solomon Kvirkvelia|Blaise Nkufo|František Rajtoral|
  Vladimir Beschastnykh|Erwin Vandenbergh|Yohan Benalouane|Peguy Luyindula|Hendry Thomas|Danny Higginbotham|
  Roman Kienast|Teemu Tainio|Wayne Routledge|Jonathan Calleri|Wolfgang Rolff|Romario Ibarra|Garry Monk|Aldo Duscher|
  Scott Arfield|Lamine Gassama|Igor Sergeev|Joachim Björklund|Mehmet Aurélio|Wilson Oruma|Constant Djakpa|
  Julius Aghahowa|Nicolas Raskin|Juan Miranda|Sabri Sarıoğlu|Stefan Reinartz|Boaz Myhill|Émerson Luiz Firmino|
  Jonathan Biabiany|Fabian Frei|Dmitri Kharine|Santi Denia|Takuya Nozawa|Mario Melchiot|Arthur Numan|Kota Aoki|
  Philippe Clement|Alessandro Birindelli|Patrick Owomoyela|Marco Marchionni|Javier Balboa|Shohei Ikeda|
  Ryohei Yamazaki|Matthias Jaissle|Nigel Martyn|James Beattie|Romeo Castelen|Aleksei Bugayev|Daniel Farke|Efe Ambrose|
  Yuzo Kobayashi|Ricardo Gardner|Julian de Guzman|Dudu Aouate|Roberto Jiménez Gago|Henri Bedimo|Rémy Vercoutre|Marlos|
  Robbie Rogers|Ivo Grbić|Carlos Adriano de Jesus Soares|Bruno Quadros|Grzegorz Sandomierski|Ed de Goey|Josip Skoko|
  Jonathan Zebina|Delio Rossi|Márcio Nobre|Sander Westerveld|Thomas Myhre|Paul Konchesky|Emiliano Moretti|André Bahia|
  Adolfo Zumelzú|Marc Crosas|Joel Lindpere|Manuel Pasqual|Quim|José Luis Caminero|Keisuke Funatani|Gaëtan Bong|
  Lance Davids|Víctor Sánchez Mata|Cléber Arado|Nathan Baker|Fábio de Jesus|Toru Araiba|Matthew Lowton|Yoan Gouffran|
  Ronald Matarrita|Luca Marchegiani|Rafael Sóbis|Jorge Wagner|Mattia Cassani|Marco Wölfli|Darío Cvitanich|Sho Naruoka|
  Marc Roca Junqué|Deroy Duarte|Sérgio Oliveira|Lukas Hinterseer|Grant Holt|Bruno Pezzey|Adam Nemec|Maurice Edu|
  Rémi Garde|Iván Piris|Václav Černý|Ueslei Raimundo Pereira da Silva|Kota Yamada|Ákos Elek|Jean-François Gillet|
  Dmitri Loskov|Guido Pizarro|Rodrigo Ely|Jenílson Ângelo de Souza|Thomas Enevoldsen|Olivier Kapo|Aleksandre Chivadze|
  Tobias Hysén|Shō Itō|Miguel Pardeza|Michal Ďuriš|Kosta Barbarouses|Ray Kennedy|Solly March|Kevin Diks|
  Nemanja Nikolić|Joey O'Brien|Alaixys Romao|Makoto Kakuda|Bernard Voorhoof|Ryo Hatsuse|Kenny McLean|Mattias Jonson|
  Rubén Sosa|Víctor Aristizábal|Zdeněk Nehoda|Mikael Nilsson|César Rodríguez Álvarez|Ahmed Faras|Rafael Bastos|
  Daniele Padelli|Ivan Franjic|Mariusz Jop|Ado Onaiwu|Mikheil Meskhi|Uche Okechukwu|Jeroen Zoet|Gabriel Gómez|
  Sean Longstaff|Rodrigo Tello|Igor Štimac|Ognjen Koroman|Nikola Pokrivač|Rod Fanni|Carlos Gurpegui|
  Éder Álvarez Balanta|José Fábio Alves Azevedo|Yun Suk-young|Andrejs Rubins|Will Robson Emilio Andrade|Jérémy Morel|
  Srđan Babić|Shingo Hyodo|Mihai Pintilii|Isacio Calleja|Sepp van den Berg|Dario Vidošić|Ovidiu Hoban|John Wark|
  Jean Carlo Witte|Andriy Nesmachniy|Jakub Wawrzyniak|Tando Velaphi|Nevio Scala|Takuya Kokeguchi|Kenan Karaman|
  Imanol Agirretxe|David Cotterill|Adriano Ferreira Martins|David Ngog|Bailey Wright|Masahiro Okamoto|Joe Fagan|
  Pantelis Kafes|Rodrigo Muñoz|Marlon Harewood|José Ángel Valdés|Kosuke Yamamoto|Joel Ward|Satoru Asari|Xisco|
  Denis Alibec|Rubén Iván Martínez|Sergei Yuran|Mehdi Carcela-González|Leon Britton|Ben Sahar|Renato Dirnei Florêncio|
  Yuta Minami|Danny Graham|Santiago Bueno|Johan Bakayoko|Miguel Trauco|Johan Wiland|Dayne St. Clair|Nikola Vasilj|
  Guéla Doué|Simon Francis|Cata Díaz|Agustín Marchesín|Facundo Ferreyra|Óscar Córdoba|Ondřej Čelůstka|John Hartson|
  Adhemar Ferreira de Camargo Neto|Pavel Kuka|Mitsuyuki Yoshihiro|Thomas Lam|Mohamed Kader|Zat Knight|Stern John|
  Predrag Đorđević|Brad Davis|Severino Reija|Stuart Taylor|Mohamed Kallon|Igor Bišćan|Artem Kravets|Filip Hološko|
  Rónald Gómez|Yuji Unozawa|Flávio Conceição|Ricardo Clark|Vahid Hashemian|Lee Bowyer|Bryan Roy|Ricardo Cabanas|
  Serey Dié|Robbie Savage|Gustavo Puerta|Emerson Thome|Jeff Agoos|Christian Pander|Paolo Pulici|Pierre Womé|
  Stephen Carr|Éder Aleixo|Fellype Gabriel|David Mateos|Franco Tancredi|Grigoris Makos|Jurica Buljat|Walter Ayoví|
  Thomas Dooley|Danny Mills|Lopes Tigrão|Jesper Christiansen|Souleymane Diawara|Foued Kadir|Fabio Coltorti|
  Tetsuya Enomoto|Mohammadou Idrissou|Siyabonga Sangweni|Eusebio Di Francesco|Marcos Alberto Skavinski|
  Óscar García Junyent|Ümit Özat|Rami Shaaban|Peter Withe|José Ramón Alexanko|Manuel da Costa|Bernardo Corradi|
  Cheick Diabaté|Georges Grün|Federico Peluso|Daniel Braaten|Dele Adeleye|Daniel Gygax|Francisco Pavón|
  Taisir Al-Jassim|Kevin Muscat|Martin Stranzl|Isao Homma|Takahito Soma|Geílson de Carvalho Soares|Pablo Orbaiz|
  Hayato Hashimoto|Felipe Mattioni|José Francisco Molina|Thomas Helveg|Kehriba nene|Erkan Zengin|Bart Goor|
  Kim Shin-wook|Valère Germain|Benjamin Angoua|Nikolay Mihaylov|Hayato Sasaki|Cosmin Moți|Jun Marques Davidson|
  Maksym Koval|Luca Castellazzi|Mads Hermansen|Rüdiger Abramczik|Dušan Švento|Carlos Diogo|Oli McBurnie|Héctor Baley|
  Frank Stapleton|Pape Thiaw|Kei Yamaguchi|Oliver Kirch|Nobuo Kawaguchi|Takanobu Komiyama|Serhiy Kryvtsov|
  Stephen Darby|Gert Engels|Rudi Skácel|Michael Mifsud|Yazid Mansouri|Ricardo Rocha|Edwin Uehara|
  Leandro Lessa Azevedo|Abdoulay Konko|Viktor Fayzulin|Johan Mjällby|Pat Rice|Chris Kirkland|Fabio Liverani|
  Mihael Mikić|Víctor Bernárdez|Branko Oblak|Rashad Sadygov|Harald Nielsen|Peter Løvenkrands|Abdallah El Said|
  David Nugent|Viola|Stjepan Tomas|László Fazekas|Abdulaziz Hatem|Renato Gaúcho|Kazuhiro Murakami|Miguel Britos|
  Martin Terrier|Marek Mintál|Patrick Ebert|Matt Lam|Nicolas Douchez|Mista|John Bosman|Domingos da Guia|Erik Nilsson|
  David Datro Fofana|Rui Komatsu|Andreas Bjelland|Ali Maâloul|Lorenzo De Silvestri|Fernando De Napoli|Ricardo Gareca|
  Roland Nilsson|Per Krøldrup|Diego Mariño Villar|Jonas Omlin|Rodrigo Lacerda Ramos|David Carney|Alberto Costa|
  Jonathas de Jesus|Fredrik Stenman|Paulo César Caju|Dwight Lodeweges|Ervin Zukanović|Galimzyan Khusainov|Simon Sluga|
  Jean-Ricner Bellegarde|Stefan Ristovski|Zack Steffen|Søren Larsen|Karim Haggui|Timothée Kolodziejczak|Raffael|
  Alexander Kačaniklić|Marco Etcheverry|Ariel Ibagaza|Raúl Bobadilla|Badr El Kaddouri|Oscar Lewicki|
  Mamadou Niang Babacar Ndiaye|Néstor Clausen|Karl Mai|Ânderson Polga|Hiroki Ito|Gonzalo Fierro|
  Carlos Alberto de Oliveira|Ermin Mahmić|Nolberto Solano|Edi Carlos Dias Marçal|Diego Alonso|Jonathan Santana|
  Timothée Atouba|Luis Islas|Andrés Cubas|Jun Aoyama|Ken Matsubara|Jesper Karlström|Tom Lawrence|Gunnar Nielsen|
  Vincenzo Grifo|Elderson Echiéjilé|Fujio Yamamoto|Álvaro Saborío|Carlos Bonet|Yan Couto|Mohamed Amoura|
  Ögmundur Kristinsson|Ricardo Gallego|Serhiy Nazarenko|Javier Urruticoechea|Arkadiusz Głowacki|Martin Hoffmann|
  Luca Marrone|Matías Silvestre|Alex McCarthy|Suat Serdar|José Pedro Fuenzalida|José Campaña|Soslan Dzhanayev|
  Yutaka Tahara|Luca de la Torre|Sylvan Ebanks-Blake|Yusuke Igawa|Barry Ferguson|Kaspars Gorkšs|
  Clemerson de Araújo Soares|Léo Silva|Isaac Vorsah|Bruno Ecuele Manga|Migueli|Zurab Khizanishvili|Roberto Mussi|
  Ronnie Hellström|Josuha Guilavogui|Alexander Tettey|Oleksandr Zavarov|Christian Schulz|Shohei Abe|Glen De Boeck|
  Takumi Shimohira|David Dunn|Jürgen Macho|Pedro Munitis|Genki Omae|Jakub Brabec|Dedimar Souza Lima|Liassine Cadamuro|
  Ricardo Vaz Tê|Hitoshi Shiota|Georges Mandjeck|Tony Dunne|Hideo Oshima|Ivica Kralj|Óscar Sonejee|Roman Shishkin|
  Björn Bergmann Sigurðarson|Marcos Gomes de Araujo|Youssef Aït Bennasser|Thulani Serero|Shunta Nagai|
  Márcio Richardes|Magnum|Beñat Etxebarria|Stanislav Manolev|Adriano Pimenta|Takahiro Kawamura|Cameron Carter-Vickers|
  Amr Warda|Iván Marcano|Taras Mykhalyk|George Baldock|Milan Rodić|Hiroto Mogi|Dido Havenaar|Ariajasuru Hasegawa|
  Brian RodríguezF|Yohei Fukumoto|Jalal Hosseini|Masaki Yanagawa|Ron Flowers|Edmílson dos Santos Silva|Felix Kroos|
  Klaus Fichtel|Yusuke Tasaka|Markus Suttner|Rodney Strasser|Breno Borges|Gilberto Martínez|Abdullah Otayf|
  Simon Church|Promise David|Tadaaki Hirakawa|Agustín Aranzábal|Vitālijs Maksimenko|Ian Harte|Michael Tarnat|
  Josh Magennis|Valerică Găman|Olaf Marschall|Justin Hoyte|Anthony Le Tallec|Tomasz Wałdoch|Richard Keogh|
  Francileudo Santos|Paul Bosvelt|Goran Gavrančić|Gláucio de Jesus Carvalho|Sascha Riether|Øyvind Leonhardsen|
  Ousmane Dabo|Steven Reid|Sébastien Pocognoli|Björn Nordqvist|Fatau Dauda|Stig Tøfting|Heiðar Helguson|
  Andreas Görlitz|Tamás Hajnal|Behrang Safari|Marco Caneira|Packie Bonner|Peter Whittingham|Olivier Ntcham|
  Luis Amaranto Perea|Luciano Galletti|Tomislav Dujmović|Ruud Hesp|Fernandão|Gergő Lovrencsics|Franco Foda|
  Eddie Lewis|Bruno Labbadia|Mateus Fernandes|Tomoya Uchida|Zlatan Muslimović|Daryl Murphy|Ricki Herbert|
  Yannis Goumas|Néstor Ortigoza|Miroslav Karhan|Dion Dublin|Erik Mykland|Francisco Yeste|Lawrence Shankland|
  Jérémie Bréchet|Taisei Miyashiro|Miguel Ángel González Suárez|Peter Rufai|Marco Rojas|Harrison Reed|
  Jean-Paul Boëtius|Javier García Portillo|Martin Hiden|Gökhan Töre|Nicky Shorey|Flavio Roma|Pierre-Michel Lasogga|
  Shaun Bartlett|Fritz Laband|Szabolcs Huszti|Tom Ince|Paco Jémez|José Ángel Crespo|Takuya Aoki|Martin Fenin|
  Arnold Mühren|Ishak Belfodil|Nikos Dabizas|Angel Mena Pedroza|Pantelis Kapetanos|Bjørn Helge Riise|
  Fábio Camilo de Brito|Daniel Rossi|Kim Jin-hyeon|Roland Sandberg|Vedran Runje|Herculez Gomez|Berry van Aerle|
  Tom De Mul|Ted Drake|Grzegorz Rasiak|Javier de Pedro|Fabián Carini|Christian Lell|Carl Valeri|William Pottker|
  Antonín Kinský|Josh Acheampong|Kentaro Oi|Denis Drăguș|Walace|Michael Johnson|Patrick Mtiliga|José Águas|
  Edson Buddle|Cristopher Toselli|André Cruz|Tony Lochhead|Jean-Luc Ettori|Márton Fülöp|Roger Espinoza|Afriyie Acquah|
  Ángel López|Michael Barrantes|Otman Bakkal|Steven Vitória|Éric Deflandre|Craig Moore|Gökhan Gönül|Juan Rodríguez|
  Artur Rimovich Yusupov|Andre Wisdom|Adrian Mariappa|Matty James|Luiz Carlos Pereira|Dejan Ljubičić|
  Per Ciljan Skjelbred|Allan McGregor|Mariano Ferreira Filho|Albert Nađ|Dmitri Khokhlov|Tengiz Sulakvelidze|
  Alex Wilkinson|Luke Moore|Daniel Bachmann|Anthony Šerić|Rodney Wallace|Sergio Álvarez Conde|Daniel Andersson|
  Caner Erkin|Hamer Bouazza|Andrej Komac|Wim Suurbier|Masataka Sakamoto|David Pavelka|Wilson Rodrigues Fonseca|
  Jiří Pavlenka|Mostafa Mohamed|Shehu Abdullahi|Jørn Andersen|Toru Oniki|Marcus Forss|Matthew Jurman|Änis Ben-Hatira|
  Daniel Carriço|Gai Assulin|Emmanuel Olisadebe|Matt McKay|Matteo Brighi|Ibrahim Ba|Thomas Allofs|Darío Silva|
  Adi Rocha|Christos Patsatzoglou|Andriy Husin|Benjani Mwaruwari|Richard Herrmann|Anthony Knockaert|Nikos Spyropoulos|
  Borislav Mihaylov|Oleksandr Karavayev|Jupp Kapellmann|Rodolfo Rodríguez|Dean Saunders|Michel Babatunde|
  Abdoulaye Méïté|David Batty|Houssine Kharja|Giandomenico Mesto|Daniel Killer|Daniel Schwaab|Ayrton Preciado|
  Michael Ngadeu-Ngadjui|Youssouf Mulumbu|Minori Sato|Kostas Stafylidis|Daniel Didavi|Omar El Kaddouri|
  Guilherme Siqueira|Sacha Kljestan|Marcelo Lipatín|Zvonimir Vukić|Mike Williamson|Manuel Bento|Ibrahim Touré|
  Mohammed Rabiu|Sylvain Gbohouo|Mikael Ishak|Alan Mullery|Keijiro Ogawa|Taishi Brandon Nozawa|Sammy Lee|
  Andrzej Kubica|Dario Knežević|Simon Terodde|David Navarro|Mika Väyrynen|Gaizka Toquero|Rubén Pérez del Mármol|
  Claudio Beauvue|Roy Beerens|Hernán Medford|Giles Barnes|Mathis Bolly|Juan Guillermo Castillo|James Holland|
  Semih Kaya|Yuzo Funakoshi|Alex Miller|Alexei Eremenko|Joey Didulica|Yosuke Nozawa|Pierre Bengtsson|Darren O'Dea|
  Kevin Vogt|Owen Coyle|Robert Bauer|Luciano Figueroa|Jacques Songo'o|Stefano Okaka|Germán Denis|Giorgi Chakvetadze|
  Omar Mascarell|Diego Tardelli|Yvon Douis|Bruno Henrique|Anthony Modeste|Carlos Alberto Peña|Diego Pozo|Floyd Ayité|
  Fyodor Cherenkov|Vitor Júnior|Arminas Narbekovas|Anthony Ralston|Wesley|Lautaro Acosta|Enar Jääger|Alexander Mejía|
  Taikai Uemoto|Dejan Petković|Paulinho McLaren|Bogdan Stelea|Albert Bunjaku|Édgar Benítez|Senijad Ibričić|Caboré|
  Lorenzo Minotti|Wolfgang Kleff|David Degen|Rafał Kurzawa|Abdelhak Nouri|Fuad Muzurović|Kozo Yuki|James McArthur|
  Ryang Yong-gi|Jörg Heinrich|Julian Schuster|Denis Odoi|José Jadílson dos Santos Silva|Marko Rehmer|Ivan Kelava|
  Florian Kringe|Britt Assombalonga|Tümer Metin|David Barral|Javi Navarro|Frode Grodås|Nenad Bjelica|Boris Živković|
  Tomasz Radzinski|Tomonori Tateishi|Kazuyuki Kyoya|Aírton Graciliano dos Santos|Max Tonetto|Mark Bosnich|
  Jeff Strasser|Nebojša Krupniković|Jonathan Greening|Radek Bejbl|Steffen Freund|Ditmar Jakobs|Heinz Kwiatkowski|
  Lucian Sănmărtean|Marco Cassetti|Jymmy França|João Victor Gomes da Silva|Elpídio Silva|Ramón Grosso|
  Bartosz Białkowski|Karl Del'Haye|Ángel Lafita|Geert De Vlieger|Ismael Fuentes|Andrius Skerla|Norihiro Yamagishi|
  Łukasz Garguła|Ederson Honorato Campos|Fábio Rochemback|Jere Uronen|Gavin McCann|Mario Regueiro|Vidar Riseth|
  Richard Garcia|Fábio|Eduardo Berizzo|Martin Max|Jan Morávek|Waldo Ponce|Ruslan Niğmätullin|Julio Hernán Rossi|
  İsmail Köybaşı|Xavier Margairaz|Grétar Steinsson|Owain Fôn Williams|Ljubomir Fejsa|Oleksiy Byelik|Chris Killen|
  Razak Omotoyossi|Fabián Estoyanoff|Ri Kwang-chon|Dorian Babunski|Max Lorenz|Hideki Nagai|Guillermo Barros Schelotto|
  Yusuke Tanaka|Jason McAteer|Júnior Alonso|Danny Boffin|Patrick Ekeng|Zlatan Alomerović|Djimi Traoré|Sebastián Leto|
  Bakary Sako|Aras Özbiliz|Lincoln|Seiji Kaneko|Marcus Danielson|Kenneth Zohore|Sebastiano Nela|Arif Erdem|
  Philippe Bergerôo|Marko Baša|Lee Grant|Miloš Milutinović|Jun Suzuki|Ryuji Kawai|Sebastián Sosa|Kosei Shibasaki|
  Marius Niculae|Darío Verón|Jukka Raitala|Des Walker|Koji Ezumi|Daigo Watanabe|Júnior Moraes|Aureliano Torres|
  Luiz Felipe Ramos Marchi|Shinichi Muto|Alex Antônio de Melo Santos|Florentin Pogba|Robin Lod|Michalis Kapsis|
  Magnus Wolff Eikrem|Oleh Luzhnyi|Shūhei Akasaki|Rafael Marques|Mathieu Bodmer|Winfried Schäfer|Masaki Chugo|
  Stephan Schröck|Nozomu Kato|Ariel Garcé|Cha Jong-hyok|Gonzalo Castro Irizábal|Håkan Mild|Kim Young-kwang|Mbo Mpenza|
  Igor Korneev|Michael Silberbauer|Thiago Quirino|Rubén Olivera|Ángel Luis Rodríguez Díaz|Alexander Geynrikh|
  Simon Elliott|Tim Sherwood|Clarence Goodson|Alexander Baumjohann|Iago Herrerín|Tony Meola|Olcay Şahan|Andre Gray|
  Djakaridja Koné|Faiq Bolkiah|Túlio Lustosa Seixas Pinheiro|Mile Sterjovski|Darío Rodríguez|Giampiero Pinzi|
  Hawar Mulla Mohammed|Marcelo Delgado|André Hahn|Adalto Batista da Silva|Pedro Pasculli|
  Hugo Henrique Assis do Nascimento|Josip Radošević|Seiji Koga|Nelson Vivas|Daniël de Ridder|Gert Verheyen|
  Mikael Dorsin|Harry Arter|Miroslav Kadlec|Takashi Kanai|Zé Castro|Shoki Hirai|Erich Probst|Dorin Goian|
  Alessio Cragno|Henrique Pacheco Lima|Kenichi Kaga|Neil Warnock|Alberto Lopo|Radek Černý|Carlos Roa|
  Hitoshi Morishita|Anders Christiansen|Jo Kanazawa|Erwin Hoffer|Aleksandr Filimonov|Shingo Tomita|Tolga Zengin|
  Hamdi Salihi|Kazuhiro Murata|Jonathan Bornstein|Jay DeMerit|Kunio Nagayama|Karl Hohmann|Takuma Koga|Gaston Taument|
  Giuseppe Dossena|Henok Goitom|Enock Mwepu|Ivan Pelizzoli|Andriy Bal|Ramon Lopes|Patrick Pemberton|Aníbal Paz|
  Sibusiso Zuma|Oliver Sorg|Hans Pflügler|José Juan Vázquez|Marcelo Estigarribia|Andrija Delibašić|Ilija Nestorovski|
  Alan Kennedy|José Daniel Valencia|Gallego|Jerzy Brzęczek|Frickson Erazo|Giorgos Fotakis|Randall Azofeifa|Max Merkel|
  Daniel Akpeyi|Mohamed Abdel-Shafy|Kenneth Vermeer|don panini|Masaya Nishitani|Shigeru Yokotani|Ryan Bennett|
  Vladislav Radimov|Tomonobu Yokoyama|Milutin Šoškić|Pavel Vrba|Burim Kukeli|Pejman Montazeri|Roger Schmidt|
  Nelson Cuevas|Christoph Leitgeb|Georg Niedermeier|Marvin Ogunjimi|Miki Roqué|Matt Derbyshire|José Eulogio Gárate|
  Dean Whitehead|Jiří Jarošík|Michele Canini|Sergei Kornilenko|Alfred N'Diaye|Pavel Srniček|Khadim N'Diaye|
  Ryan McGowan|Takashi Kitano|Pavel Řehák|Jean-Jacques Marcel|Ricardo Ávila|Milan Smiljanić|Ramón Núñez|
  Francesco Antonioli|Róbert Boženík|Kenta Kano|Vitorino Antunes|Adekanmi Olufadé|Gary Stevens|Jalal Hasan|
  Antonio Puchades|Naoki Ishikawa|Robert Earnshaw|Moïse Bombito|Marcus Bent|Kirill Kombarov|Vladyslav Vashchuk|
  Fran González|Masato Yamazaki|Edgar Manucharyan|Alan Carvalho|Kamil Kosowski|Karol Mets|Toshiyuki Takagi|
  Jean-Marc Ferreri|Peter Stöger|Christian Streich|Orri Óskarsson|Erwin Sánchez|Fernando Ricksen|Xabier Etxeita|
  Helmut Kremers|Diego Souza|Mario Genta|Fabian Lustenberger|Zoumana Camara|Charly Musonda|Vitali Kutuzov|
  Carlos Carbonero|Gianluca Curci|Yohei Takaoka|Claudio Úbeda|David Stockdale|Francisco Sandaza|Peter Niemeyer|
  Walker Zimmerman|Stefan Strandberg|Bubista|Masatoshi Mihara|Gakuto Kondo|Michael McGovern|Éldis Fernando Damasio|
  Mohamed Hany|Giovanni Sio|Hideki Sahara|Éderson Alves Ribeiro Silva|Bakaye Traoré|Alexandru Cicâldău|Pär Hansson|
  Michael Agazzi|Chris Woods|Dmitri Barinov|Surprise Moriri|Jamie Ward|Jahmir Hyka|Tamás Priskin|Mehrdad Minavand|
  Stephen Quinn|József Zakariás|Kevin Akpoguma|Shinnosuke Nakatani|Khouma Babacar|Boubacar Sanogo|Michael Skibbe|
  Igor Shalimov|Miguel Pinto|Viðar Örn Kjartansson|Kenji Oshiba|Shusuke Tsubouchi|Alan Mannus|Adolfo Valencia|
  Heiko Herrlich|Roberto Bonano|Hiroyuki Komoto|José Rojas|Ján Kozák|Joseph-Désiré Job|Jason Steele|Vasilis Lakis|
  Brandão|David Abraham|Jiří Štajner|Alessandro Nunes|Arata Sugiyama|José Fernando Fumagalli|Meho Kodro|Rob Page|
  Shao Jiayi|Alexander Zickler|Toshiya Ishii|Rob Edwards|Haruki Seto|Martin Taylor|Roman Bezus|
  Leandro Costa Miranda Moraes|Almen Abdi|Kentaro Seki|Marc Oliver Kempf|Naoki Hatta|Thomas Buffel|David Martin|
  Ernesto Javier Chevantón|Andreas Thom|Hasse Jeppson|Mohammed Noor|Caspar Memering|Eddy Bosnar|Valerio Fiori|
  Miran Pavlin|Ricardo Alves Pereira|Sylvain Marveaux|José Mari|Mikel González Martínez|Josemi|Trevor Sinclair|
  Guglielmo Stendardo|Raoul Lambert|Shingo Suzuki|Luís Fernando Martinez|Andrei Girotto|Daniel Borimirov|Igor Duljaj|
  Uli Stein|Oliver Reck|Luca Bucci|Guilherme Santos|Jamal Blackman|Corentin Martins|Welliton|Richárd Guzmics|
  Tetsuya Yamazaki|Vasyl Rats|Roar Strand|Hugo Alcântara|Bartholomew Ogbeche|Genki Nakayama|
  Giovanni Silva de Oliveira|Rubén Gracia|Rodolfo Arruabarrena|Igor Budan|Masahiro Ohashi|Kim Chang-soo|
  Francesc Arnau|Jason Roberts|Keirrison|Gérard Janvion|Lamine Diatta|Luis García Fernández|Václav Kadlec|Frank Fabra|
  Besnik Hasi|Takuya Matsuura|Takeshi Kanamori|Milan Petržela|Keisuke Iwashita|Fidel Martínez|Takuya Takei|
  Nico Van Kerckhoven|Maksim Kanunnikov|Masato Saito|Goran Rubil|Emmerson Boyce|Shogo Nishikawa|Anthony Stokes|
  Laros Duarte|Kotaro Omori|Andy O'Brien|Roman Adamov|Adi Hütter|Mikel Rico Moreno|Masato Fukui|Anselmo Ramon|
  Takeshi Hamada|Karl-Heinz Körbel|Konrad de la Fuente|Tino-Sven Sušić|Marcel Augusto Ortolan|Yota Akimoto|
  Miguel Ángel Ponce|Jonjoe Kenny|Robert Gadocha|Joachim Standfest|César Martín|Filip De Wilde|Markel Bergara|
  Manabu Komatsubara|Luis Oliveira|Nicolás Domínguez|Regillio Simons|Albert Rusnák|Frédéric Veseli|Koji Yoshimura|
  Kevin Lasagna|Otar Kakabadze|Boban Nikolov|Khalid Eisa|Víctor Sánchez|Tomi Shimomura|Jelle Van Damme|Eraldo Pecci|
  Paolo Negro|Amdy Faye|Alain Roche|Erik Nevland|Jens Hegeler|Ovidiu Burcă|Collin Benjamin|Mauro Boselli|
  Oleh Kuznetsov|Teruaki Kobayashi|Paul Mebus|Alexandru Gațcan|Alberto Bueno|Glen Moss|Borja Oubiña|Akihiro Hyodo|
  Takumi Miyayoshi|Rodrigo Gral|Shoma Kamata|Szymon Żurkowski|Cristian Mora|Jerry Palacios|Aleksander Šeliga|
  Hao Junmin|Mehdi Nafti|Kurt Jara|Martí Ventolrà|Takuro Yajima|Tatsunori Yamagata|John Collins|Masayuki Nakagomi|
  Frank Lobos|Motohiro Yoshida|Katsuya Nagato|Arata Kodama|Kim Myong-won|Giuseppe Biava|Johnny Placide|
  Aurelio González|José Pastoriza|Zlatko Vujović|Ricardo Fuller|Tony Barton|Tetsuhiro Kina|Aristide Bancé|
  Shunsuke Tsutsumi|Carlos Alexandre Souza Silva|Mahmoud Hamdy|Salva Ballesta|Makoto Kakegawa|Onur Kıvrak|
  Martin Petráš|Yutaka Takahashi|Ivan Saenko|Grzegorz Wojtkowiak|Kohei Kawata|José Manuel Rey|Lévy Madinda|
  Renan Brito Soares|Genar Andrinúa|Daisuke Sudo|Steve Sumner|Rabbi Matondo|Keisuke Kurihara|Gerard Gumbau|
  Pablo Mastroeni|Moisés Ramírez|Rodrigo Souto|Ivan Santini|Ernie Brandts|Antonio Donnarumma|Colin Dagba|Nolan Roux|
  Jonathan Moreira|Johnny Ekström|Matthias Herget|Paulo Antonio de Oliveira|Eric Wynalda|Miguel Pallardó|
  Jimmy Bullard|Vagiz Khidiyatullin|Miguel Oviedo|Wim Rijsbergen|Nigel Clough|Daniel Niculae|Adrián González|
  Paul Scharner|Eduardo Francisco de Silva Neto|Luca Cigarini|Jorge Guagua|Beram Kayal|Daisuke Tomita|Minoru Suganuma|
  Dezső Novák|Yu Hasegawa|Kensaku Abe|Mitsuhiro Toda|Josh Onomah|Jostein Flo|Milton Casco|Farid Díaz|János Göröcs|
  Aldo Bobadilla|Cyrille Regis|Ante Tomić|Leo Bertos|Susumu Watanabe|Koji Nakajima|Keisuke Hada|Andrea Consigli|
  Graeme Sharp|Andrey Yeshchenko|Marcelo Mabilia|Máximo Banguera|Kazunori Yoshimoto|Luton Shelton|Laurent Robert|
  Matt Holland|Guélor Kanga|Abel Resino|Jaime Moreno|Noriyuki Sakemoto|Fashion Sakala|Ryuji Tabuchi|Rolando Bianchi|
  Martin Linnes|Delio Onnis|Ante Covic|João Ricardo|Yoshiaki Takagi|Takahiro Masukawa|Tomonori Hirayama|
  Tetsuya Okayama|Renato Ribeiro Calixto|Billy Sharp|José Basualdo|Marcos Aurélio|Shunsuke Iwanuma|Masaki Iida|
  Srđan Mijailović|Keiji Yoshimura|Tor Hogne Aarøy|Mauricio Lemos|Hugo Ibarra|Rory Fallon|Didier Ovono|Graham Dorrans|
  Tomohiko Ikeuchi|Karl Allgöwer|Umut burugudut bulut|Shun Nagasawa|Mauro Rosales|Seweryn Gancarczyk|Yevhen Makarenko|
  Volkan Babacan|Guido Burgstaller|Antonio Maceda|Tomohiro Wanami|Arnold Scholten|Dany Nounkeu|Stuart McCall|
  Takayuki Nakahara|José Rodríguez Martínez|Hennadiy Lytovchenko|Marcelo Ramos|Masayuki Omori|Adaílson Pereira Coelho|
  Gabriel Torres|Håvard Flo|Willy Aubameyang|Cho Young-cheol|Michael Frontzeck|Volodymyr Lyutyi|Jonathan Reis|
  José Manuel Flores|Peter McParland|José Miguel Cubero|Ivan Vargić|Don Goodman|Erik Thorstvedt|Lei Clijsters|
  Shogo Kobara|Panagiotis Glikos|Juan Antonio Señor|Albert Shesternyov|Kenichiro Tokura|Tatsuya Mochizuki|
  Luis Rubiales|James Morrison|José Luis Sierra|Miroslav Votava|Stanley Menzo|Jan Schlaudraff|Naohito Hirai|
  Gilmar Silva|Yuichi Nemoto|Adolfo Bautista|Rubén Sobrino|Matúš Kozáčik|Glenn Murray|Akimi Barada|Tobias Mikkelsen|
  Simon Cox|Bastian Oczipka|Kunihiko Takizawa|Carlos Aguilera|Kunie Kitamoto|Ryu Okada|Kazuki Fukai|Haitam Aleesami|
  Jerry Bengtson|Davi Rodrigues de Jesus|Seiichiro Okuno|Naoto Sakurai|Ümit Korkmaz|Yoshiaki Fujita|Ingvar Jónsson|
  Michael Boxall|Yoshizumi Ogawa|Klaus Gjasula|Tony Sylva|Iwao Yamane|Yusuke Nakatani|Javi Fuego|Yuki Saneto|
  Sergei Zenjov|Takashi Yamahashi|Nicklas Helenius|Jesús Garay|Kohei Hattanda|Leopold Kielholz|Ola John|Ivan Nielsen|
  Levan Mchedlidze|Henning Jensen|Ricardo Faty|Anel Hadžić|Pedro Júnior|Luca Waldschmidt|Almamy Touré|Henri Anier|
  Alan Minda|Derlis González|Pak Nam-chol|Cristian Álvarez|Yōhei Ōtake|Igli Tare|Zoran Mamić|Michael Preetz|
  Kohei Tokita|Choi Tae-uk|Sylvain Armand|Rui Marques|Takis Fyssas|Antonio Luna Rodríguez|Aleksandar Ignjovski|
  David Forde|Yoshinori Sembiki|Giuseppe Savoldi|Ronald Gërçaliu|Juan Carlos Arce|Louis Schaub|Mahmoud Saber|
  Marama Vahirua|Niclas Jensen|Giannis Okkas|Adel Chedli|Stelios Venetidis|José Antônio Martins Galvão|Issiaga Sylla|
  Erik Berg|Günter Hermann|Rikihiro Sugiyama|Džoni Novak|Pedro Manfredini|Diego Gavilán|Dave Kitson|Andy Polo|
  Jorrit Hendrix|Antônio Carlos Santos|Qazim Laçi|Kevin Schade|Kalle Svensson|Piotr Giza|Miguel Ángel Russo|
  Terukazu Tanaka|Bruno Peres|Roberto César|Sebastián Soria|Shintaro Harada|Ali Boumnijel|Oka Nikolov|Bernard Mendy|
  Stan Lazaridis|Takuro Nishimura|Ali Alipour|Jasmin Fejzić|Fatih Akyel|Alfréd Schaffer|Bruno Suzuki|Yuki Maki|
  Denni Rocha dos Santos|Shota Matsuhashi|Nastja Čeh|Pär Zetterberg|Frédéric Piquionne|Michael Chopra|Günter Bernard|
  Mark Hateley|Birger Meling|Yasuhiro Hiraoka|Gary Kelly|Jiří Němec|Djamel Belmadi|Yasuo Manaka|Edino Nazareth Filho|
  Attilio Giovannini|Hrvoje Milić|Givi Chokheli|Muteba Kidiaba|Ibrahim Šehić|Tim Flowers|Yoshiyuki Kobayashi|
  Roda Antar|Geovanni Deiberson Maurício|Niklas Dorsch|Gao Lin|Kjell Scherpen|David Weir|Konstantinos Charalambidis|
  Sergei Pareiko|Katsuya Ishihara|Taisuke Nakamura|Josef Hügi|Lajos Szűcs|Jorge Bermúdez|Nemanja Vučićević|
  Edgar Salli|Brayan Perea|Apoula Edel|Ronald Waterreus|Luiz Diallisson de Souza Alves|Leandro Simioni|William Ayache|
  Fernando Cáceres|El Fardou Ben Nabouhane|Takashi Hirajima|Yohei Sato|Dave Beasant|Conor Hourihane|Ian Walker|
  Mërgim Berisha|Bryan Gunn|Zoran Filipović|Lutz Pfannenstiel|Shosuke Katayama|David Connolly|Shu-Aib Walters|
  Bruno Saltor|Manfred Burgsmüller|José Ilson dos Santos|Cristiano Piccini|Brice Dja Djédjé|Koji Nishimura|
  Earnie Stewart|José Luis Palomino|Adama Traoré|Gabriel Badilla|Mehmet Ekici|Hideo Tanaka|Roger Ljung|Ergün Penbe|
  Rob Lee|Lukas Rupp|Alexander Djiku|Atsushi Kimura|Renato Carlos Martins Júnior|Shinya Tomita|Mark Bunn|
  Yahya Jabrane|Andy Delort|Claudio Yacob|Isaac Okoronkwo|Juris Laizāns|Jlloyd Samuel|Dieter Burdenski|
  Mágico González|Michael Uchebo|Levan Kenia|Rui Jorge|Karim Konaté|Rodion Cămătaru|Filip Daems|Justice Christopher|
  Emre Aşık|Yoshihito Fujita|Albano Bizzarri|Patrick Ochs|Sherif Ekramy|Moussa Djenepo|Habib Bellaïd|Ervin Skela|
  Alexandre Finazzi|David Wagner|Jesús María Zamora|Oliver Kovačević|Khodadad Azizi|Ante Žanetić|Youssouf Hadji|
  Julio Manzur|Yusaku Ueno|Claudecir Aparecido de Aguiar|Umut Meraş|Kosuke Kikuchi|Schwenck|Jovane Cabral|
  Dirk Lehmann|Sonny Kittel|Ki-Jana Hoever|Daisuke Saito|Salvatore Bagni|Faruk Hadžibegić|Marco Engelhardt|
  Lothar Kurbjuweit|Ivica Horvat|Leonel Álvarez|Walter Schachner|Mauro Lustrinelli|Chérif Touré Mamam|Edson Puch|
  Djamel Zidane|Sergio Omar Almirón|Jaime Gavilán|Atsushi Katagiri|Oh Ban-suk|Josimar Rodrigues Souza Roberto|
  Ryo Kushino|Vitaly Daraselia|Paulo Assunção|Ikechukwu Ezenwa|Khosro Heydari|Peter Dubovský|Keita Sugimoto|
  Hamad Al-Montashari|Jun Iwashita|Jakob Johansson|Pedro Mamerto Silva Botelho|Jonathan Hogg|Takahito Chiba|
  Gustavo Cuéllar|Samuel Piette|Mateus Galiano da Costa|Aaron Clapham|Asier Villalibre|Ryan Donk|Álex Aguinaga|
  Marc Wilson|Dênis Marques|Pedro Contreras|Donis Escober|Yasuhide Ihara|Jordy Buijs|José Canas Ruiz-Herrera|
  Saulius Mikoliūnas|Steve Hodge|Giorgos Georgiadis|Masashi Miyazawa|Tornike Okriashvili|Mohammed Abu|Mick Mills|
  Alberto Luiz de Souza|Choi Sung-yong|Emmanuel Sanon|Jair da Rosa Pinto|Masaru Kato|Javi Varas|Viktor Elm|
  Noriyoshi Sakai|Charlie Davies|Cho Jae-jin|Tatsuya Morita|Michael Krmenčík|Yuki Nakashima|Jawhar Mnari|
  André Schembri|Yūta Mikado|André Macanga|Marek Matějovský|Sergio Sánchez Ortega|Jamba|Souleymane Camara|Jin Sato|
  Alejandro Arribas|Takuya Sonoda|Kenta Mukuhara|José Reinaldo de Lima|Reinaldo Vicente Simão|
  Leonardo Henriques da Silva|Luigi De Agostini|Daré Nibombé|Katsuyuki Miyazawa|Diego Rico|Joseba Llorente|Uğur Boral|
  Weligton Oliveira|Dražen Ladić|Shunya Suganuma|Dennis Lawrence|Takahiro Kunimoto|Randall Brenes|Ahmed Aboul Fotouh|
  Dentinho|Boubakary Soumaré|Leonardo da Silva Souza|Luis Antonio Jiménez|Pietro Paolo Virdis|Johnny Palacios|Riki|
  Dimitri Foulquier|Luka Peruzović|Taisuke Akiyoshi|Alain Sutter|Kenta Togawa|Sammy Ndjock|Taro Hasegawa|
  Dimitris Diamantakos|Pedro Monzón|João Domingos Pinto|Björn Engels|Sargis Hovsepyan|Philippe Vercruysse|
  Mustapha Yatabaré|Cauê Cecilio da Silva|Leonel Moreira|Junior Adamu|Hiroki Akino|Miguel Araujo|Keiji Watanabe|
  Makoto Sunakawa|Taku Akahoshi|Ryohei Michibuchi|Yehvann Diouf|Aaron Long|Robert Vancea|Davide Lanzafame|Ben Sigmund|
  Bohdan Shust|David Zurutuza|Jurgen Ekkelenkamp|Eric Smith|Rico Henry|Viktor Pasulko|George Boyd|Yukio Tsuchiya|
  Marcelino Júnior Lopes Arruda|Dmitri Kuznetsov|Marco Carnesecchi|Roy Miller|Kazuya Miyahara|Taijo Teniste|Sidnei|
  Nabil Maâloul|Héctor Zelada|Juan Carreño|Masatoshi Matsuda|Takashi Umeda|Fahrudin Jusufi|Paul Steiner|Keko|
  Carlos Martínez|Dušan Perniš|Rodrigo Tiuí|Sergi Canós|Dorlan Pabón|Tomoyasu Ando|Elias|Valyantsin Byalkevich|
  Janusz Kupcewicz|Norbert Nigbur|Sophus Nielsen|Viktor Vasin|Fernando Belluschi|Jerry St. Juste|
  Manuel Sanchís Martínez|Robbie Earle|Marc Emmers|Torbjörn Nilsson|Jon Pacheco|Seigo Shimokawa|Joe Mercer|
  Shinichiro Kuwada|Robert Jonquet|Roberto Rojas|Mato Jajalo|Tomoyoshi Ono|José Francisco Torres|Dominik Kaiser|
  Marco Sau|Atsutaka Nakamura|Nery Castillo|Ali Ashfaq|Tatsuya Furuhashi|Shinya Kawashima|Marcos Rocha|
  Marcus Vinicius de Morais|Gilsinho|Mirlan Murzaev|Tomonobu Hayakawa|Kensuke Fukuda|Nicolai Müller|Joe Bizera|
  Chris Birchall|Akito Fukuta|Gorka Guruzeta|Jefferson Tabinas|Samuel Armenteros|Takefumi Toma|Matej Delač|
  Dennis Diekmeier|Yushi Soda|Park Jong-woo|Mircea Rednic|Masato Kurogi|Bruno Giordano|Artur Jorge|Jo Inge Berget|
  Matt Freese|Yan Valery|Yuki Okubo|Sinan Kurt|Kazunari Ono|Fabiano Cezar Viegas|Michaël Ciani|Roberto Miranda|
  Klaus Toppmöller|Celso Ayala|Orvar Bergmark|Marcos Alonso Peña|Kazunari Okayama|Ha Dae-sung|Hans Bauer|
  Albert Brülls|Rubén Miño|Clément Chantôme|Emiliano Velázquez|Adílson Ferreira de Souza|Joel Ordóñez|Regis Pitbull|
  Ben Olsen|Hany Ramzy|Donato Gama da Silveira|Alison Barros Moraes|Zoran Mirković|Alceu Rodrigues Simoni Filho|
  Rodrigo Batata|Nikos Karelis|Maurizio Gaudino|Iñigo Pérez|Song Chong-gug|Marcelinho Paraíba|Vegard Heggem|
  Aleksandre Iashvili|Aleksandar Pešić|Alcides Araújo Alves|Vyacheslav Hleb|Yusuke Shimada|Andreas Jakobsson|
  Michael Ball|Patxi Puñal|Andrzej Juskowiak|Jonathan Joubert|Brek Shea|Giuseppe Zappella|Mariano González|
  Markus Heikkinen|Tsuyoshi Shimamura|Serginho Baiano|Wolfram Löwe|Fernando Tissone|Makoto Okazaki|Riadh Bouazizi|
  Don Howe|Beb Bakhuijs|Johan Walem|Ike Shorunmu|Igor de Camargo|Eric Akoto|Toshio Shimakawa|Kim Sang-sik|
  Luís Eduardo Schmidt|Kasper Bøgelund|Pierre Issa|Dario Dainelli|Enrique Sola|Ronny Rosenthal|Gerhard Tremmel|
  Yasuki Kimoto|Marnick Vermijl|Juan Agudelo|Stephy Mavididi|Nobuhito Toriizuka|Luís Maimona João|Ferdinand Coly|
  Carlos Eduardo Soares|Hidenori Ishii|Sebastián Battaglia|Marek Koźmiński|Paddy Kenny|Takuo Okubo|Fernando Moner|
  Michał Probierz|Marco Ballotta|Mario Tokić|Hirotaka Mita|Patrice Loko|Zé Maria|Oleh Shelayev|Carlos Paredes|
  Gorka Elustondo|Kennedy Mweene|Facundo Torres|Mathieu Choinière|Antônio Bento dos Santos|Miquel Soler|
  Kevin Campbell|Matheus Leite Nascimento|Kevin Moran|Daishi Kato|Ben Alnwick|Edu Dracena|Hakan Ünsal|Tommaso Berni|
  Harison da Silva Nery|Rodolph Austin|José Fernando Cuadrado|Eric Van Meir|Tayfur Havutçu|Veli Kavlak|
  Magnus Svensson|Andranik Eskandarian|Gustavo Munúa|Aarón Ñíguez|Luis García Postigo|Jason Puncheon|
  Jean-Jacques Gosso|Moussa Maâzou|Markus Weinzierl|Adama Guira|Nawaf Al-Temyat|Adam Idah|Aitor Ocio|Jozef Chovanec|
  Chris Herd|Vladica Popović|Koloman Gögh|Marcos Pizzelli|Leonardo Ponzio|Luis Gabelo Conejo|Vital Borkelmans|
  David Aganzo|John Fleck|Mark Randall|Kaio Felipe Gonçalves|Anthony Gardner|Gaetano D'Agostino|Jorge Ribeiro|
  David Fuster|Daniel Yeboah|Fabricio Agosto|Cédric Zesiger|Dmitri Tarasov|Shimpei Fukuoka|Daniel Abalo Paulos|
  Borja Viguera|Masayuki Ochiai|Harald Konopka|Marcus Coco|Rasmus Schüller|Alex Chandre de Oliveira|Petr Kouba|Derlei|
  Dave Mulligan|Edno|Aleksandr Ryazantsev|Daniel Cambronero|Cyril Domoraud|Pity Martínez|Kuami Agboh|Peter Madsen|
  Matías Aguirregaray|Jeremy Brockie|Andrew Surman|Karl Rappan|Aleksandrs Koliņko|Narita Takaki|Koray Günter|
  Shikabala|Patrick Suffo|Ibrahim Amadou|Yoshitaka Fujisaki|Masahiro Kazuma|Yukihiko Sato|Hiroki Miyazawa|
  André Lerond|Guillaume Gillet|Hristo Bonev|Markus Feulner|Enrique Romero|Hamidou|Lee Martin|Víctor Vázquez Solsona|
  Michalis Konstantinou|Stanislav Vlček|Ayhan Akman|Željko Brkić|Sebastián Viera|Emmanuel Pappoe|Tommy Svensson|
  Felipe Félix|Boy Waterman|Mantorras|Moumouni Dagano|Timur Kapadze|Tadayo Fukuō|Antonio Chimenti|Akihiro Sakata|
  Wolfram Wuttke|Ömer Çatkıç|Javier Pinola|Lima|Mark Rudan|Koji Hachisuka|Yukihiro Yamase|Simon Banza|Ruslan Baltiev|
  Sandro Chaves de Assis Rosa|Zoltán Varga|Lars Lukas Mai|Sergei Kiriakov|Sigurd Rushfeldt|Steven Lustü|Serge Gakpé|
  Yasumasa Nishino|Graham Alexander|Darío Figueroa|José Vicente Sánchez|Matt Phillips|Michel De Wolf|Kanga Akalé|
  Viktor Pečovský|Fabrício dos Santos Messias|Lucas El Oso Pratto|Igor Gabilondo|Alberto Zapater|Ryota Isomura|
  Jung Seung-hyun|Santiago Urquiaga|Leon Best|Danilo Avelar|Maksim Romaschenko|Gaëtan Englebert|Troels Rasmussen|
  Alex Silva|Morten Wieghorst|Kaoru Takayama|Arthur Albiston|Robbie Findley|Gonzalo Bergessio|Ricardo Souza Silva|
  Yusuke Chajima|Dimitar Rangelov|Paul Green|Marco Padalino|Ryan Taylor|Emir Kujović|Mounir Obbadi|Hiroyuki Takasaki|
  Rodrigo Carbone|Jerome Sinclair|Domilson Cordeiro dos Santos|Jaume Costa|Ian Smith|Valdeci Basílio da Silva|
  Ivan Šaponjić|Kelvin Mateus de Oliveira|William Henrique|Redouane Halhal|Arkadiusz Radomski|Jackie McNamara|
  Júlio Sérgio Bertagnoli|Luis Hernández Rodríguez|Everton Luiz|Magnus Erlingmark|Uche Nwofor|Ippey Shinozuka|
  Arnoldo Iguarán|Jervis Drummond|Kosuke Yatsuda|Semi Ajayi|Carlos Jorge Neto Martins|Adaílton dos Santos da Silva|
  Adam Le Fondre|Scott McDonald|Carlos Eduardo Marques|Lounès Gaouaoui|Matija Sarkic|Daniel Carvalho|Nenad Krstičić|
  Chigozie Agbim|Hiroki Aratani|Mattias Johansson|Pavel Mareš|Shota Kawanishi|Marcin Baszczyński|Ruslan Mingazov|
  Wesley Smith Alves Feitosa|Samukele Kabini|Yoshito Terakawa|Edson Aparecido de Souza|Toshiaki Haji|Esteban Andrada|
  Steve Marlet|Bertrand Crasson|Ahmad Alenemeh|Onyekachi Apam|Karl Henry|José Ricardo dos Santos Oliveira|Taku Harada|
  Akira Takeuchi|Yuya Nakamura|John Aston, Sr.|Danilo Gomes|José Luis Morales Nogales|Harold Lozano|René Henriksen|
  Krunoslav Jurčić|Liam Fraser|Garath McCleary|Júnior Maranhão|Cliff Jones|Hiroyoshi Kuwabara|Víctor Núñez|
  Israel Jiménez|David Jones|Yeom Ki-hun|Kang Min-soo|Oleksandr Horyainov|Adolfo Machado|Tatsuya Hasegawa|
  Masahiko Ichikawa|Vitali Rodionov|Kenta Hoshihara|Rodrigo Pimpão`,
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
