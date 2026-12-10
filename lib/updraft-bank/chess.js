export default {
 id: 'chess',
 title: 'Name a chess player or chess term',
 icon: '♟️',
 note: 'Champions, openings, pieces and moves.',
 common: `King|Queen|Rook|Bishop|Knight|Pawn|Check|Checkmate|Stalemate|Castling|Magnus Carlsen|Viswanathan Anand|
  Garry Kasparov|Bobby Fischer|Gukesh Dommaraju|Rameshbabu Praggnanandhaa|Grandmaster|Chessboard|Gambit|Opening|
  Endgame|Draw|Queen's Gambit|Hikaru Nakamura|Anatoly Karpov|Sacrifice|Blunder`,
 uncommon: `En passant|Promotion|Fork|Pin|Skewer|Discovered attack|Discovered check|Double check|Zugzwang|Fianchetto|Middlegame|
  Resign|Perpetual check|Threefold repetition|Touch-move|Scholar's mate|Fool's mate|Back-rank mate|Smothered mate|Elo|
  Blitz|Bullet|Rapid|Chess clock|Rank|File|Diagonal|Kingside|Queenside|Passed pawn|Tempo|Exchange|Simul|Stockfish|
  Sicilian Defence|French Defence|Caro-Kann Defence|Ruy Lopez|Italian Game|King's Gambit|King's Indian Defence|
  London System|English Opening|Fried Liver Attack|Bongcloud|Fabiano Caruana|Ding Liren|Arjun Erigaisi|Koneru Humpy|
  Harika Dronavalli|Vidit Gujrathi|Divya Deshmukh|Vaishali Rameshbabu|Judit Polgár|Hou Yifan|Mikhail Tal|
  Mikhail Botvinnik|Boris Spassky|José Raúl Capablanca|Alexander Alekhine|Paul Morphy|Emanuel Lasker|Vladimir Kramnik|
  Ian Nepomniachtchi|Alireza Firouzja|Wesley So|Levon Aronian|Anish Giri|Nihal Sarin|Levy Rozman|Deep Blue|
  International Master|Chess960|Notation|Vladimir Nabokov|Marcel Duchamp|Boris Becker|Aleister Crowley|Bonar Law|
  Demis Hassabis`,
 rare: `Zwischenzug|Underpromotion|Fifty-move rule|Algebraic notation|Doubled pawns|Isolated pawn|Backward pawn|Pawn chain|
  Pawn storm|Outpost|Open file|Battery|Opposition|Desperado|Windmill|Deflection|Decoy|Interference|Overloading|
  Prophylaxis|Initiative|Bishop pair|Minor piece|Major piece|Fortress|Lucena position|Philidor position|
  Anastasia's mate|Arabian mate|Boden's mate|Epaulette mate|Legal's mate|FIDE Master|Candidate Master|
  Woman Grandmaster|Swindle|Patzer|Kibitzer|Time trouble|Flag|Queen's Gambit Declined|Queen's Gambit Accepted|
  Nimzo-Indian Defence|Queen's Indian Defence|Grünfeld Defence|Slav Defence|Semi-Slav Defence|Dutch Defence|
  Réti Opening|Catalan Opening|Scotch Game|Petrov's Defence|Pirc Defence|Modern Defence|Alekhine's Defence|
  Scandinavian Defence|Benoni Defence|Benko Gambit|Evans Gambit|Danish Gambit|Vienna Game|Four Knights Game|
  Two Knights Defence|Philidor Defence|Bird's Opening|King's Indian Attack|Giuoco Piano|Najdorf Variation|
  Dragon Variation|Marshall Attack|Berlin Defence|Trompowsky Attack|Colle System|Stonewall Attack|Smith-Morra Gambit|
  Englund Gambit|Latvian Gambit|Budapest Gambit|Albin Countergambit|Polish Opening|Grob's Attack|Pentala Harikrishna|
  Krishnan Sasikiran|Baskaran Adhiban|Surya Shekhar Ganguly|Dibyendu Barua|Pravin Thipsay|Manuel Aaron|Tania Sachdev|
  Raunak Sadhwani|Aravindh Chithambaram|Nodirbek Abdusattorov|Maxime Vachier-Lagrave|Sergey Karjakin|Veselin Topalov|
  Ruslan Ponomariov|Rustam Kasimdzhanov|Alexander Khalifman|Susan Polgar|Sofia Polgar|Ju Wenjun|Xie Jun|
  Maia Chiburdanidze|Nona Gaprindashvili|Vera Menchik|Alexandra Kosteniuk|Aleksandra Goryachkina|Tan Zhongyi|
  Lei Tingjie|Vasily Smyslov|Tigran Petrosian|Max Euwe|Wilhelm Steinitz|Adolf Anderssen|Howard Staunton|
  François-André Danican Philidor|Viktor Korchnoi|David Bronstein|Paul Keres|Mikhail Chigorin|Aron Nimzowitsch|
  Richard Réti|Siegbert Tarrasch|Akiba Rubinstein|Savielly Tartakower|Bent Larsen|Samuel Reshevsky|Frank Marshall|
  Nigel Short|Michael Adams|Peter Leko|Boris Gelfand|Vassily Ivanchuk|Alexei Shirov|Gata Kamsky|Teimour Radjabov|
  Shakhriyar Mamedyarov|Richard Rapport|Jan-Krzysztof Duda|Vincent Keymer|Hans Niemann|Daniel Naroditsky|
  Yasser Seirawan|Wei Yi|Alexander Grischuk|Peter Svidler|Miguel Najdorf|Gioachino Greco|Ruy López de Segura|
  Aaron Nimzovich|Vasyl Ivanchuk|Viktor Dyk|Vytautas Landsbergis|Henry Thomas Buckle|Efim Bogoljubov|Carmen Kass|
  Kirsan Ilyumzhinov|Anna Ushenina|Johannes Zukertort|Quique Setién|Lyudmila Rudenko|Alexander Morozevich|
  Elisabeth Bykova|Arpad Elo|Xu Yuhua|Natan Sharansky|László Szabó|Olga Rubtsova|Kateryna Lahno|Simen Agdestein|
  Viktorija Čmilytė-Nielsen|E. M. Antoniadi|Svetozar Gligorić|Yuri Averbakh|Carl Schlechter|Robert Hübner|
  Ferenc Erkel|Philip Marlowe|Jean-Christophe Yoccoz|Nana Alexandria|Vugar Hashimov|Milan Vidmar|Salomėja Zaksaitė|
  Pendyala Harikrishna|Mark Taimanov|Wolfgang von Kempelen|Giovanni Girolamo Saccheri|George Atwood|Friðrik Ólafsson|
  Salo Flohr|Andor Lilienthal|Arkady Dvorkovich|Eros Riccio|Étienne Bacrot|Nana Dzagnidze|Leinier Domínguez|
  Pavel Eljanov|Dmitry Yakovenko|Pal Benko|Sam Loyd|Alexander Beliavsky|Elina Danielian|Natalia Pogonina|David Navara|
  Vlastimil Hort|Joseph Henry Blackburne|Dawid Janowski|Lajos Portisch|Janusz Korwin-Mikke|Pedro Damiano|
  Evgeny Tomashevsky|Alisä Ğällämevä|Monika Soćko|Géza Maróczy|Isaac Boleslavsky|Rudolf Spielmann|
  Luis Ramírez de Lucena|Gideon Ståhlberg|László Polgár|Alexander Kotov|Vladimir Akopian|Almira Skripchenko|
  Frans G. Bengtsson|Nino Khurtsidze|Nana Ioseliani|Jacob Aagaard|Isidor Gunsberg|Florencio Campomanes|George Salmon|
  Valentina Gunina|Paolo Boi|Evgeny Alekseev|Sarasadat Khademalsharieh|Ivan Cheparinov|Alexey Dreev|Nikita Vitiugov|
  Wang Yue|Bu Xiangzhi|Lilit Mkrtchian|Tatiana Kosintseva|Natalia Zhukova|Tim Krabbé|Alexandre Deschapelles|
  Semyon Alapin|Ulf Andersson|Alexander Rueb|John Nunn|Arkadij Naiditsch|Jacques Mieses|Helge Ingstad|
  Lionel Kieseritzky|Radosław Wojtaszek|Abu Bakr bin Yahya al-Suli|Oldřich Duras|Joël Lautier|Ottó Bláthy|Henry Bird|
  Gabriel Sargissian|Ashot Nadanian|Borislav Ivkov|Vladislav Artemiev|Sergei Movsesian|Karen Asrian|Jeff Sarwer|
  Zhansaya Abdumalik|Marie Sebag|Artur Yusupov|Irina Levitina|Stuart Conquest|Sonja Graf|Lê Quang Liêm|
  Zurab Azmaiparashvili|Ljubomir Ljubojević|Bela Khotenashvili|Henry Dudeney|Alessandro Salvio|Baadur Jobava|
  Gunay Mammadzada|Lev Alburt|Alexander McDonnell|Giovanni Leonardo Di Bona|Nurgyul Salimova|Friedrich Sämisch|
  Richard Teichmann|Alla Kushnir|Louis Paulsen|Luděk Pachman|Vasja Pirc|Ahmed Adly|Oscar Panno|Johann Löwenthal|
  Rashid Nezhmetdinov|Alina Kashlinskaya|Emil Sutovsky|Zoltán Almási|Phiona Mutesi|Alexander Kazantsev|
  Legall de Kermeur|Ivan Sokolov|Alexander Onischuk|Valery Salov|Szymon Winawer|Dinara Saduakassova|András Adorján|
  Jennifer Shahade|Anna Zatonskih|Ekaterina Kovalevskaya|Ossip Bernstein|Carl Jaenisch|Nadezhda Kosintseva|
  Gennadi Sosonko|Arnold Denker|Nazí Paikidze|George Alan Thomas|Vladimir Malakhov|Mohammed Al-Modiahki|
  Manuel Márquez Sterling|Ilya Smirin|Giuliò Cesarè Poleriò|Ernst Falkbeer|William Davies Evans|
  Ketevan Arakhamia-Grant|Andrey Esipenko|Aryan Tari|Viktor Knorre|Jean Dufresne|Hoang Thanh Trang|Ernst Grünfeld|
  Sergei Rublevsky|Grigory Levenfish|Folke Rogard|Smbat Lputian|Arianne Caoili|Zdenko Kožul|Tony Miles|Pietro Carrera|
  Kira Zvorykina|Miroslav Filip|Jaan Ehlvest|Nino Batsiashvili|Bob Ferguson|Adolf Albin|Lázaro Bruzón|
  Vladimir Bagirov|Kenneth Rogoff|Sergei Tiviakov|Alex Yermolinsky|Anna Rudolf|Kirill Alekseenko|
  Conel Hugh O'Donel Alexander|Alexander Ipatov|Maxim Matlakov|Mark Dvoretsky|Sopiko Guramishvili|Philipp Stamma|
  Yelena Dembo|Dan Harrington|Lucie Delarue-Mardrus|Curt von Bardeleben|Tassilo von Heydebrand und der Lasa|
  Wolfgang Unzicker|Alfred Hrdlicka|Max Lange|Ekaterina Atalık|Karl II, Duke of Brunswick|Daniel Harrwitz|
  Andrei Volokitin|Peng Zhaoqin|Wolfgang Uhlmann|Daniel Fridman|Rafael Vaganian|Anton Korobov|Predrag Nikolić|
  Evgeniy Najer|Zoltán Ribli|Erich Eliskases|Vadim Milov|Peter Romanovsky|Mikhail Gurevich|Laurent Fressinet|
  Aleksej Aleksandrov|Atousa Pourkashiyan|Leonid Volkov|Alexander Moiseenko|Salome Melia|Lubomír Kaválek|Boris Gulko|
  Boris Kostić|Roman Dzindzichashvili|Nijat Abasov|Artashes Minasian|Eva Moser|Igor Bondarevsky|Héctor Rossetto|
  István Bilek|Ashot Anastasian|Robert Byrne|Peter Heine Nielsen|Vladislav Tkachiev|Dana Reizniece-Ozola|
  Eugene Znosko-Borovsky|Harry Golombek|Alexey Troitsky|Liviu-Dieter Nisipeanu|Alexander Petrov|Stuart Milner-Barry|
  Zakhar Yefymenko|Marco Girolamo Vida|Suat Atalık|Ernesto Inarkiev|Li Chao|Shen Yang|Semka Sokolović-Bertok|
  Dorsa Derakhshani|Parham Maghsoodloo`,
 deep: `Zeitnot|Woodpusher|Adjournment|Sealed move|Pawn island|Hanging pawns|Connected passed pawns|Luft|Bad bishop|
  Good bishop|Opposite-coloured bishops|Triangulation|Corresponding squares|Square of the pawn|Rook lift|Seventh rank|
  Exchange sacrifice|Greek gift|Excelsior|Brilliancy|Miniature|Opening repertoire|Transposition|Theory|Novelty|
  Armageddon|Swiss system|Round robin|Candidates Tournament|Olympiad|Tiebreak|Norm|Hippopotamus Defence|Hedgehog|
  Accelerated Dragon|Alapin Variation|Rossolimo Variation|Scheveningen Variation|Taimanov Variation|
  Sveshnikov Variation|Kan Variation|Winawer Variation|Tarrasch Defence|Old Indian Defence|Bogo-Indian Defence|
  Torre Attack|Owen's Defence|Nimzowitsch Defence|Ponziani Opening|Centre Game|Elephant Gambit|Halloween Gambit|
  Staunton Gambit|From's Gambit|Jobava London|Nimzo-Larsen Attack|Blackmar-Diemer Gambit|Max Lange Attack|
  Traxler Counterattack|Wing Gambit|Cozio Defence|Lasker Trap|Noah's Ark Trap|Fishing Pole Trap|Elephant Trap|
  Siberian Trap|Légal Trap|Opera Game|Immortal Game|Evergreen Game|Game of the Century|Yu Yangyi|Wang Hao|
  Javokhir Sindarov|Vladimir Fedoseev|Daniil Dubov|Dmitry Andreikin|Evgeny Bareev|Efim Geller|Lev Polugaevsky|
  Reuben Fine|Harry Nelson Pillsbury|Jan Timman|Isaac Kashdan|Mir Sultan Khan|Abhimanyu Mishra|Leon Mendonca|
  Rahul Srivatshav|Karthikeyan Murali|Abhijeet Gupta|Parimarjan Negi|Sandipan Chanda|Eesha Karavade|Padmini Rout|
  Mary Ann Gomes|Bhakti Kulkarni|Andrea Botez|Alexandra Botez|Anna Cramling|Pia Cramling|Eric Rosen|John Bartholomew|
  Simon Williams|Ben Finegold|Maurice Ashley|Irina Krush|Elisabeth Pähtz|Kateryna Lagno|Anna Muzychuk|Mariya Muzychuk|
  Zhao Xue|Zhu Chen|Antoaneta Stefanova|Bibisara Assaubayeva|Jorden van Foreest|Arjun Kalyan|Subbaraman Vijayalakshmi|
  Tatiana Zatulovskaya|Georg Marco|Johann Baptist Allgaier|Ignatz Kolisch|Leonid Stein|Bassem Amin|Kiril Georgiev|
  Elena Donaldson-Akhmilovskaya|Noam Elkies|Walter Browne|Péter Ács|Sam Shankland|Boško Abramović|Andrei Sokolov|
  Edgard Colle|Henrique Mecking|Oliwia Kiołbasa|Gregory Kaidanov|Ivan Bukavshin|Sergei Shipov|István Csom|
  Alexander Motylev|Cristina Adela Foișor|Fedir Bohatyrchuk|Evgeny Sveshnikov|Gyula Sax|Loek van Wely|Ruan Lufei|
  Mateusz Bartel|Larry Christiansen|Francisco Vallejo Pons|Tigran L. Petrosian|George Koltanowski|Genrikh Kasparyan|
  Gyula Breyer|Rauf Mamedov|Wordsworth Donisthorpe|Meri Arabidze|William Lombardy|Joel Benjamin|Sergei Zhigalko|
  Chantal Chaudé de Silans|Rudolf Charousek|Polina Shuvalova|Karol Irzykowski|Ľubomír Ftáčnik|Bruno Parma|
  Jacobus de Cessolis|Johann Berger|Ivan Šarić|Victor Bologan|Larry Evans|Tatev Abrahamyan|Lela Javakhishvili|
  Viacheslav Ragozin|Ann Matnadze Bujiashvili|Vladimir Tukmakov|Berthold Englisch|Mišo Cebalo|Boris Verlinsky|
  Vladimir Makogonov|Ni Hua|Olga Girya|Roberto Grau|Nick de Firmian|Domenico Lorenzo Ponziani|Jonathan Penrose|
  Leonid Yudasin|Vladas Mikėnas|Rani Hamid|Alexander Shabalov|Aleksander Delchev|Luke McShane|Leo Nardus|
  Nelly Aginian|Carlos Torre Repetto|Deysi Cori|Carolina Luján|Clarice Benini|Oleg Romanishin|Utut Adianto|
  Yury Shulman|Eugenio Torre|Amos Burn|Amin Tabatabaei|David Anton Guijarro|Alexander Areshchenko|
  Paul Rudolf von Bilguer|Irving Chernev|Karl Schorn|Bernhard Horwitz|Gustav Neumann|Herman Pilnik|Alberto David|
  Evgeny Agrest|Rustem Dautov|Erald Dervishi|Levan Pantsulaia|Gadir Guseinov|Constantin Lupulescu|
  Tiger Hillarp Persson|Serafino Dubois|Varuzhan Akobian|Petar Trifunović|Aleksandar Matanović|Lajos Steiner|
  Vladimir Potkin|Csaba Balogh|Ferenc Berkes|Johannes Hendrikus Donner|Chithambaram Aravindh|Zhang Zhong|
  Robert Hovhannisyan|Zoltan Sarosy|Milunka Lazarević|Jackson Showalter|Aloyzas Kveinys|André Bjerke|Josif Dorfman|
  Guo Qi|Israel Albert Horowitz|Markus Ragger|Nicolas Rossolimo|Yuniesky Quesada|Gedeon Barcza|Boris Avrukh|
  Vitaly Tseshkovsky|Lev Psakhis|Arturo Pomar|Alexander Chernin|Igor Kurnosov|James Mason|Iivo Nei|Laura Unuk|
  Larissa Volpert|Aaron Alexandre|Herman Steiner|Maxim Rodshtein|Vasilios Kotronias|Qin Kanying|Florin Gheorghiu|
  Alexei Fedorov|Viktor Kupreichik|Győző Forintos|Yury Dokhoian|Alisa Marić|Elena Sedina|Samuel Sevian|
  Swaminathan Soumya|Jana Bellin|Andrija Fuderer|Carl Mayet|Yuri Balashov|Alexander Graf|Eduardas Rozentalis|
  Konstantin Sakaev|Adolf Schwarz|Carlos Guimard|Sergei Azarov|Julio Granda|Vladimirs Petrovs|Yochanan Afek|
  Leonid Shamkovich|Bartosz Soćko|Albin Planinc|Frederick Yates|Benjamin Blumenfeld|Enrico Paoli|Anatoly Lein|
  Bukhuti Gurgenidze|Thomas Wilson Barnes|Konstantin Landa|Lajos Asztalos|Jānis Klovāns|Ratmir Kholmov|Nisha Mohota|
  Boris Chatalbashev|André Chéron|Yuzvendra Chahal|Sabrina Vega Gutiérrez|Nidjat Mamedov|Fenny Heemskerk|
  Zeinab Mamedyarova|Daniel Cámpora|Evgenij Ermenkov|Ray Robson|Jon Ludvig Hammer|Samuel Boden|Zaven Andriasian|
  Misha Mengelberg|Murray Chandler|Eduard Gufeld|Alexandr Fier|Harold Murray|Bojan Kurajica|Boris Alterman|
  Vadim Zvjaginsev|Giambattista Lolli|Milan Matulović|Dawid Przepiórka|József Szén|Farid Abbasov|Sanan Sjugirov|
  Raymond Keene|Hermanis Matisons|Levente Lengyel|Dragan Šolak|Aynur Sofiyeva|Horatio Caro|Ticia Gara|Igors Rausis|
  Jan Foltys|George Walker|Johan van Hulst|Hans Berliner|Alexey Suetin|Enrique Irazoqui|Eltaj Safarli|Michael Basman|
  Endre Steiner|Jon Speelman|Pavel Tregubov|Regina Pokorná|Maria Kursova|Matthias Blübaum|Ildikó Mádl|Irina Bulmaga|
  Thai Dai Van Nguyen|Nodirbek Yakubboev|Jeffery Xiong|Alexey Sarana|Árpád Vajda|Rusudan Goletiani|Claudia Amura|
  Josef Kling|Marmaduke Wyvill|Alexander Wittek|Emil Schallopp|Lembit Oll|Esteban Canal|Tatjana Lematschko|
  Klaus Junge|Georgi Tringov|Sergey Fedorchuk|Vasil Spasov|Juan Corzo|David Baramidze|Ludwig Bledow|Jan Gustafsson|
  Rubén Felgaer|Johanna Rasmussen|Iván Morovic|George Henry Mackenzie|Jakob Rosanes|Paul Felix Schmidt|Jorge Cori|
  Walter Arencibia|Joshua Waitzkin|Bartłomiej Macieja|Karl Robatsch|Krunoslav Hulak|Juan Manuel Bellón López|
  Ilya Rabinovich|Igor Kovalenko|Yuri Razuvaev|Dimitris Mastrovasilis|Gregory Serper|Illia Nyzhnyk|Miguel Illescas|
  Zoltan Gyimesi|Daniel Abraham Yanofsky|Viktor Gavrikov|Alexei Barsov|Irisberto Herrera|Konstantin Lerner|Olaf Barda|
  Gösta Stoltz|Hans Kmoch|Anita Gara|Sabina-Francesca Foisor|John Owen|Vladimir Savon|Gildardo García|Alexey Sokolsky|
  Algimantas Butnorius|Donald Byrne|Dragoljub Velimirović|Duško Pavasovič|Anna-Maria Botsari|Max Weiss|Bogdan Śliwa|
  Jóhann Hjartarson|Hannes Stefansson|Sergey Dolmatov|Arshak Petrosian|Yoshiharu Habu|Arthur Bisguier|Curt Hansen|
  Ercole del Rio|Michał Krasenkow|Jonathan Mestel|Vasif Durarbayli|Tamir Nabaty|Mitra Hejazipour|Shrook Wafa|
  Eva Repková|Valentina Borisenko|Olga Alexandrova|Emanuel Berg|Thomas Bowdler|Nils Grandelius|Ye Jiangchuan|
  Milko Bobotsov|Zviad Izoria|Květa Eretová|Vladislav Kovalev|Jovana Rapport|Alexander Donchenko|Vera Nebolsina|
  Inna Gaponenko|Jovanka Houska|Lidia Semenova|Elisabeta Polihroniade|Anna Sharevich|Aldo Zadrima|Nataliya Buksa|
  Dina Belenkaya|Werner Hug|William Lewis|Ketino Kachiani|Rudolf Swiderski|Katarina Beskow|Yuriy Kryvoruchko|
  Lothar Schmid|John Cochrane|Yuriy Kuzubov|Joop van Oosterom|Kurt Richter|Tigran Gharamian|Jørn Sloth|
  Paul Saladin Leonhardt|Berthold Lasker|Cecil Valentine De Vere|Carlo Cozio|Charles Henry Stanley|Michael Roiz|
  William Hartston|Amir Bagheri|István Abonyi|Anna Akhsharumova|Adhiban Baskaran|Francesc Vicent|Karen Movsziszian|
  Evgenij Miroshnichenko|David Howell|Diego Flores|Zhou Jianchao|Hristos Banikas|Maritza Arribas Robaina|
  Karel Treybal|Mario Bertok|Miguel Quinteros|Leonid Kubbel|Erik Lundin|Elias Stein|Edvīns Ķeņģis|Anatoly Vaisser|
  Jan Smeets|Sándor Takács|Nigel Davies|Erik Andersen|Hrant Melkumyan|Kornél Havasi|Ivan Ivanišević|María Teresa Mora|
  Aleksander Wojtkiewicz|Lodewijk Prins|Nikolai Grigoriev|Evgeniya Doluhanova|Huang Qian|Irene Kharisma Sukandar|
  Vladimir Antoshin|Gennady Kuzmin|Giovanni Vescovi|Georgy Lisitsin|Zenón Franco Ocampos|Dmitry Svetushkin|
  Albéric O'Kelly de Galway|Antonio Medina|Mary Bain|Alexander Goldin|Paula Wolf-Kalmar|Kurt Hugo Schneider|Eero Böök|
  Eugène Rousseau|Robert Kempiński|Roberto Cifuentes|Henri Grob|Yakov Estrin|Kacper Piorun|Nikola Padevsky|
  Agnieszka Brustman|Hugh Alexander Kennedy|Hichem Hamdouchi|Igor Miladinović|Iulija Osmak|Iván Faragó|
  Augustus Mongredien|Gilberto Milos|Mark Hebden|Eduardo Iturrizaga|Heikki Westerinen|Moshe Czerniak|
  Emanuel Schiffers|Jean Taubenhaus|Alexander Ilyin-Genevsky|Yehuda Gruenfeld|Alexander Zaitsev|Viktor Láznička|
  Mónica Calzetta Ruiz|Ognjen Cvitan|Hans Ree|Kübra Öztürk|Mustafa Yılmaz|Joanna Dworakowska|Mihai Suba|
  Batkhuyagiin Möngöntuul|Mona May Karff|Corina Peptan|Valentina Kozlovskaya|Lenka Ptáčníková|Kamilė Baginskaitė|
  Zhao Jun|Gordey Kolesov|François-Nicolas-Benoît Haxo|Abraham Kupchik|Christopher Lutz|Dragoljub Ćirić|Jonny Hector|
  Alexander Riazantsev|Wilhelm Hanstein|Thomas Luther|Georg Meier|Mark Bluvshtein|Klaus Darga|Romain Édouard|
  Oscar Blumenthal|Emilio Córdova Daza|Ken Whyld|S. Lipschütz|Andrei Kharlov|Barbara Hund|Christian Bauer|Lev Gutman|
  Maxim Dlugy|Tomi Nyback|Vladimir Malaniuk|Ladislav Prokeš|Ibn Ammar|Irina Chelushkina|Vladimir Chuchelov|
  Cecil Purdy|Sandro Mareco|Turkan Mamedyarova|Daniël Noteboom|François Le Lionnais|Normunds Miezis|
  Kjetil Aleksander Lie|Kaido Külaots|Martin Severin From|Jaime Sunye Neto|Mato Damjanović|Raúl Sanguineti|
  Zuzana Hagarová|Julius Perlis|Rafael Leitão|Andrei Istrățescu|Zsuzsa Veroci|Vladimir Burmakin|Bachar Kouatly|
  Atanas Kolev|Vlastimil Babula|Betül Cemre Yıldız|Saidali Iuldachev|Gisela Kahn Gresser|Svetlana Petrenko|
  Vladimir Baklan|Torkil Nielsen|Helgi Ólafsson|Jonathan Rowson|Alexander Baburin|Viorel Iordăchescu|Khosro Harandi|
  Zurab Sturua|Vasily Panov|Sergey Volkov|Yona Kosashvili|Anton Kovalyov|Julio Kaplan|Elshan Moradi|Pablo Ricardi|
  İldar İbrahimof|Margarita Voyska|Awonder Liang|Berge Østenstad|Jonathan Tisdall|Vereslav Eingorn|Dagnė Čiukšytė|
  Martyn Kravtsiv|Mladen Palac|Paulino Frydman|Ehsan Ghaem-Maghami|Ante Brkić|Keith Arkell|Paul Johner|Andrew Soltis|
  Leif Øgaard|Vladimir Alatortsev|Branko Damljanović|Vincent Grimm|Hans Fahrni|Adrian Mikhalchishin|László Bárczay|
  Borislava Borisova|Borki Predojević|Leó Forgács|Yannick Pelletier|Włodzimierz Schmidt|Samuel Rosenthal|
  Adriana Nikolova|Arthur Dake|Oscar Chajes|Georgy Agzamov|Salem Saleh|Šarūnas Šulskis|Jana Jacková|Yuliya Shvayger|
  Nava Starr|Olga Zimina|Igor Zaitsev|Deimantė Daulytė-Cornette|Gawain Jones|Nino Maisuradze|Ivan Radulov|
  Evgeni Vasiukov|Mario Monticelli|Karina Cyfka|Bogdan Lalić|Guillermo Garcia Gonzales|Mihail Marin|Mona Khaled|
  G. S. Carr|Martha Fierro|Arturs Neikšāns|Charles Jaffe|Michele Godena|Timur Gareev|Vasik Rajlich|Xu Jun|
  Semyon Furman|Emre Can|Dariusz Świercz|Jules Arnous de Rivière|Ian Rogers|Erwin l'Ami|David Vincent Hooper|
  Géza Nagy|Gilberto Hernández Guerrero|Vadim Malakhatko|Eugene Delmar|Nino Gurieli|Jacob Sarratt|Henry Ernest Atkins|
  Anton Demchenko|Vladimir Epishin|Melissa Greeff|Sophie Milliet|Xu Yuanyuan|Lisa Lane|Laura Rogule|
  Krystyna Radzikowska|Elena Tairova|Hans Tikkanen|Mai Narva|Maxime Lagarde|Ivan Popov|Grigoriy Oparin|Qiyu Zhou|
  Haik Martirosyan|Teodora Injac|David Paravyan|Edith Keller-Herrmann|Albert Becker|André Diamant|Sebastian Bogner|
  Iweta Rajlich|Hanna Ereńska-Barlo|Wilhelm von Kügelgen|Essam El-Gindy|József Pintér|Harriet Hunt|Theodor von Scheve|
  Mária Ivánka|Tõnu Õim|Robin van Kampen|Pavel Kotsur|Maria Kouvatsou|Aivars Gipslis|Victor Ciocâltea|Carl Carls|
  Karsten Müller|Rafał Antoniewski|Carl August Walbrodt|Ludwig Rellstab|Carl Ahues|Chanda Sandipan|Klaus Bischoff|
  Axel Bachmann|Mircea Pârligras|Johannes Minckwitz|Sébastien Feller|Evgeny Postny|Karolina Fortin|Carlos Bielicki|
  Erich Zepler|Paul van der Sterren|Joaquim Durão|Samvel Ter-Sahakyan|Benjamin Bok|Alexey Selezniev|Julian Hodgson|
  Maia Lomineishvili|Stepan Levitsky|Manuel Golmayo Torriente|Olexandr Bortnyk|Gertrude Baumstark|Antanas Gustaitis|
  Efstratios Grivas|Zhang Pengxiang|Tamaz Gelashvili|Bruce Pandolfini|Igor Glek|Lorentzos Mavilis|Matthew Sadler|
  Ventzislav Inkiov|Elizbar Ubilava|Daniël Stellwagen|Hans Johner|Dražen Marović|Friedrich Amelung|Anatoly Lutikov|
  Ralf Åkesson|Ortvin Sarapu|Slim Bouaziz|Aleksander Miśta|Petar Genov|Rune Djurhuus|Sergio Mariotti|Friso Nijboer|
  Alexander Tolush|Ján Plachetka|Robert Fontaine|Iván Salgado López|Szidonia Vajda|Alfonso Ceron|Wang Lei|
  James Tarjan|Piers Bohl|Margeir Pétursson|S.P. Sethuraman|Karel Opočenský|Gersz Salwe|Mark Tseitlin|
  Leonid Gofshtein|Willard Fiske|Darmen Sadvakasov|Dmitry Gurevich|Vlatko Kovačević|Vladimir Georgiev|
  Vladislav Nevednichy|Ilir Seitaj|Krikor Mekhitarian|César Boutteville|Dragoljub Minić|Catharina Roodzant|
  Dimitri Reinderman|Jeremy Silman|Berna Carrasco|Braslav Rabar|Farrukh Amonatov|Róża Herman|Fedor Duz-Khotimirsky|
  Jolanta Zawadzka|Barış Esen|John W. Collins|Helgi Grétarsson|Johann Hermann Bauer|Sulaiman Al-Fahim|Arman Pashikian|
  Joseph Gallagher|Alexander Ivanov|Artur Kogan|Kevin Spraggett|Edmar Mednis|Stanislav Bogdanovich|
  Aleksandr Rakhmanov|Evgeny Romanov|Aleksandar Inđić|Nikolai Krogius|Wang Pin|Jonathan Hawkins|
  Iva Videnova-Kuljasevic|Jan F. Esser|Ioannis Nikolaidis|Arsen Yegiazarian|Alexandre Dgebuadze|Daniela Nuțu-Gajić|
  Maria Manakova|Shadi Paridar|Kenny Solomon|Valentina Golubenko|Sergey von Freymann|Katarina Blagojević|Viktor Erdős|
  Vitali Golod|Kaarle Ojanen|Gerardo Barbero|Alina l'Ami|Igor Novikov|John Leonard Watson|Karel Skalička|
  Benito Villegas|Eric Hansen|Octavio Trompowsky|Yrjo A. Rantanen|Vlastimil Jansa|Ilaha Kadimova|Marina Brunello|
  John van der Wiel|John Fedorowicz|Nenad Petrović|Alejandro Ramírez|Pablo Zarnicki|Petar Popović|Namig Guliyev|
  Valery Chekhov|Merab Gagunashvili|Marina Makropoulou|Murali Karthikeyan|Kateřina Němcová|Ekaterina Korbut|
  Aleksandr Lenderman|Mikhail Antipov|Marta Litinskaya-Shul|Lara Stock|Paulius Pultinevičius|Rasmus Svane|
  Gaioz Nigalidze|Isaac Rice|Benjámin Gledura|Joaquín Gutiérrez Mangel|Bogdan-Daniel Deac|Bilel Bellahcene|
  Pouya Idani|Kirill Shevchenko|Shamsiddin Vokhidov|Eileen Betsy Tranmer|Mobina Alinasab|Shohreh Bayat|
  Joseph Plachutta|Marcus Kann|Wolfgang Heidenfeld|Mikhail Umansky|Borislav Milić|Jacek Gdański|László Vadász|
  Emil Josef Diemer|Frode Urkedal|Svetlana Prudnikova|Corry Vreeken|Kazimierz Makarczyk|Paul Lipke|Vera Jürgens|
  Alain Campbell White|Stefan Kindermann|Michael Stean|Eric Lobron|Friedrich Baumbach|Carl Göring|Rudolf Teschner|
  Wilhelm Cohn|Igor Khenkin|Jean-Marc Degraeve|Celso Golmayo Zúpide|Helmut Pfleger|Kamil Mitoń|Margareta Teodorescu|
  Roman Prymula|Čeněk Kottnauer|Levan Aroshidze|Pontus Carlsson|Silvio Danailov|Slim Belkhodja|Viesturs Meijers|
  Ján Markoš|Colin McNab|Robert Markuš|Igor Lysyj|Vesna Rožič|Vladimir Belov|Alan Pichot|Jesús Díez del Corral|
  Zbyněk Hráček|Verica Nedeljković|Nikola Karaklajić|Valery Loginov|William Watson|Alon Greenfeld|Jacek Tomczak|
  Adriaan de Groot|Vasily Omeliansky|Guðmundur Sigurjónsson|Murtas Kazhgaleyev|Narmin Kazimova|
  Alberto Mario Giustolisi|Julian Radulski|Ilmārs Starostīts|Zoltán Varga|Zvonko Stanojoski|Andreas Dückstein|
  Andria Dadiani|Maxim Turov|Sulava, Nenad|Leif Erlend Johannessen|George Alcock MacDonnell|Max Judd|Max Pomeranc|
  Robert Zelčić|Tamar Khmiadashvili|Manuel León Hoyos|Valeriy Neverov|Vidmantas Mališauskas|Venka Asenova|Tal Shaked|
  Anjelina Belakovskaia|Tea Lanchava|Olga Menchik|Paweł Czarnota|Andrey Zhigalko|James Plaskett|Jón Loftur Árnason|
  Davor Palo|Edhi Handoko|Medina Warda Aulia|Svetlana Matveeva|Danyyil Dvirnyy|Jens Enevoldsen|Valentí Marín|
  Hovhannes Gabuzyan|Fernando Peralta|Edward Winter|Anastasia Bodnaruk|Grzegorz Gajewski|Gavriil Veresov|
  Gennadi Timoshchenko|Peter Biyiasas|Aldo Haïk|Vitaly Chekhover|Siranush Andriasian|Karel Traxler|Elmārs Zemgalis|
  Péter Prohászka|Boris Grachev|Karel Hromádka|Carl Hamppe|Ye Rongguang|Ilya Shumov|János Flesch|Jeroen Piket|
  Gia Nadareishvili|Yair Kraidman|George H. D. Gossip|Igor Ivanov|Elijah Williams|Artyom Timofeev|Carlo Salvioli|
  Al-Adli|Liu Shilan|Yaniet Marrero Lopez|Tomasz Markowski|Li Shilong|Batchimeg Tuvshintugs|André Muffang|Róbert Ruck|
  Irina Berezina|Maaja Ranniku|Daniele Vocaturo|Maurice Raizman|Anton Filippov|António Fernandes|Anupama Gokhale|
  Sergey Erenburg|Kirill Stupak|Victor Mikhalevski|Rodolfo Tan Cardoso|John Emms|Gil Popilski|Vasily Yemelin|
  Alexander Galkin|Wu Mingqian|M. R. Babu Lalith|Mikhail Kobalia|Max Romih|Jacobo Bolbochán|Georges Renaud|
  Giorgi Gel Giorgadze|Masha Klinova|Edith Holloway|Daniel Gormally|Levon Babujian|Walter Parratt|Petra Papp|
  Klaudia Kulon|Silvia Alexieva|Jesus Nogueiras|Erik Blomqvist|Erika Belle|Liudmila Belavenets|Ivar Bern|
  Kateryna Dolzhykova|Mijo Udovčić|Marsel Efroimski|Jan Smejkal|Giorgi Bagaturov|Emir Dizdarević|Maria Velcheva|
  Dennis Wagner|Rinat Jumabayev|Davit Shengelia|Salo Landau|Dmitry Kokarev|Elvira Berend|Hans Olav Lahlum|Igor Efimov|
  Kamil Dragun|Ziaur Rahman|Fiona Steil-Antoni|Hjörvar Steinn Grétarsson|Maria Gevorgyan|Aryan Chopra|Lilit Galojan|
  Dmitrij Kollars|Guliskhan Nakhbayeva|Johan Salomon|Ramachandran Ramesh|Bernat Fenollar|Rainer Knaak|
  Georgy Borisenko|Marta Michna|Darja Kapš|Rudolf von Gottschall|Gisela Fischdick|Ehrhardt Post|Matthias Wahls|
  Arthur Dunkelblum|Helgi Dam Ziska|Marian Wróbel|Glenn Flear|Dragoljub Janošević|Éva Karakas|Jens Beutel|
  Erik van den Doel|Anatoly Ufimtsev|Oskar Naegeli|Jaan Eslon|Roman Slobodjan|Piotr Bobras|Alexander Fritz|
  Georg Klaus|Vladimir Liberzon|Damian Reca|Carlos Garcia Palermo|Nadig Kruttika|Román Torán Albero|Weaver W. Adams|
  Francisco Santos|Yuri Shabanov|Mikhail Ulibin|Hans-Joachim Hecht|Stellan Brynell|Sergei Makarichev|Daniel King|
  Azer Mirzoev|Hrvoje Stević|Milan Vukić|Cerdas Barus|Hiroe Nakai|Luka Lenič|Albert Kapengut|
  Lisandra Teresa Ordaz Valdés|Stojan Puc|Slavoljub Marjanović|Jens Kristiansen|Valeriy Aveskulov|Thal Abergel|
  Angela Borsuk|Edward Löwe|Michael Wilder|Peter Wells|Ariel Sorin|Povilas Vaitonis|Antonia Ivanova|
  Aryam Abreu Delgado|Luís Galego|Frank Anderson|Gulnar Mammadova|John Shaw|Mihail Saltaev|Zoya Schleining|
  Beniamino Vergani|Mikhail Rychagov|Albert Salomon von Rothschild|Aidyn Guseinov|Yelena Zayats|
  Herman Claudius van Riemsdijk|Homayoon Toufighi|Goran Dizdar|Wang Yu|Anne Haast|Nieves García Vicente|
  Tornike Sanikidze|Isaias Pleci|Denise Frick|Miroslav Katětov|Juzefs Petkēvičs|Yakov Isaevich Neishtadt|
  Ingrid Larsen|Sergey Urusov|Fliura Khasanova|Adam Kuligowski|Suzana Maksimović|Tigran Kotanjian|Wu Shaobin|
  Alexander Lastin|Kıvanç Haznedaroğlu|Frédéric Lazard|Vladimir Zagorovsky|Aleksander Sznapik|Ivana Maria Furtado|
  Spyridon Skembris|Ioannis Papaioannou|Alonso Zapata|Alik Gershon|Nikola Spiridonov|Julia Lebel-Arias|
  Tüdeviin Üitümen|Levente Vajda|Julio Becerra Rivero|Dmitry Bocharov|Ludomir Benedyktowicz|Torbjørn Ringdal Hansen|
  Charles Wreford-Brown|Miodrag Todorčević|Krum Georgiev|Slavko Cicak|Adolf Georg Olland|Nastassia Ziaziulkina|
  Aleksandr Volodin|Meelis Kanep|Piotr Murdzia|Stefano Rosselli del Turco|Sergey Grigoriants|Theodor Ghițescu|
  Brigitte Burchardt|Gyula Makovetz|Einar Gausel|Ramón Rey Ardid|Darcy Lima|Nikolaus Stanec|Alexander Flamberg|
  Ivan Nemet|Giorgio Porreca|Amédée Gibaud|Comins Mansfield|Li Ruofan|Ernest Pogosyants|Alexander Konstantinopolsky|
  Rudolf Loman|Dorian Rogozenko|Max Marchand|Elena Fatalibekova|Alexander Roshal|Robert Wade|Jacob Murey|
  Nargiz Umudova|Esther Epstein|Tomas Laurušas|Tom Wedberg|Larry Kaufman|Sune Berg Hansen|Albert Hodges|Maria Albuleț|
  Lu Shanglei|Eliška Richtrová|Dragoljub Jacimovic|Peter Michalík|Sébastien Mazé|Rodrigo Vásquez Schroder|
  Tatiana Kononenko|Yuri Vovk|Yanfeng An|Kateryna Rohonyan|Edith Baird|James Mortimer|Lev Aronin|Antonio Carrizo|
  Morteza Mahjoub|Ljuba Kristol|Sam Palatnik|Joanna Worek|Alexander Huzman|Vladimir Okhotnik|Alexey Vyzmanavin|
  Gersz Rotlewi|Julia Demina|Nataša Bojković|Jonathan Arnott|William Addison|Henryk Friedman|Romanas Arlauskas|
  Anastasiya Karlovich|Stefano Tatai|Margareta Mureșan|Haije Kramer|Jørgen Møller|Henri Rinck|Tünde Csonkics|
  Gad Rechlis|Abram Rabinovich|Vsevolod Rauzer|Alexandra van der Mije|Elmar Magerramov|Victor Kahn|Milan Vukcevich|
  Hugo Spangenberg|Māris Krakops|Katarzyna Toma|Raimundo Garcia|Nicolaas Cortlever|Vladimir Simagin|Regina Gerlecka|
  Liuben Spassov|Ibrohim Hamroqulov|Thomas Rayner Dawson|Karen Grigoryan|Jan Adamski|Gennadi Zaichik|Jan Kotrč|
  Alexandr Predke|Manuel Petrosyan|Jacqueline Piatigorsky|Rowena Mary Bruce|Tatjana Fomina|Yaacov Zilberman|
  Erika Sziva|Reefat Bin-Sattar|Jahongir Vahidov|Johan-Sebastian Christiansen|Vahap Şanal|Maksim Chigaev|
  Abdulla Gadimbayli|Bhagyashree Thipsay|Jonas Bjerre|Nikolas Theodorou|Cemil Can Ali Marandi|Jaime Santos Latasa|
  Luca Shytaj|Slobodan Martinović|Sopiko Khukhashvili|Gulrukhbegim Tokhirjonova|Leon Luke Mendonca|Wolfgang Pietzsch|
  Heinrich Wagner|Vitaly Kunin|Jan Michael Sprenger|Philipp Meitner|Hans Bouwmeester|János Balogh|Martin Krämer|
  Erwin Voellmy|Arthur Napoleão dos Santos|Arik Braun|Ludwig Rödl|Georg Kieninger|Abraham Tolentino|Tatiana Melamed|
  Yge Visser|Vitaly Halberstadt|Łukasz Cyborowski|Burkhard Malich|Ralf Lau|Carsten Høi|John O'Hanlon|Cemil Ağamaliyev|
  Vladimir Bron|Natalia Straub|Paweł Blehm|Yaroslav Zherebukh|Aleksa Striković|Jan Werle|Reynaldo Vera|Erich Cohn|
  Nikolay Minev|Héðinn Steingrímsson|Andrzej Filipowicz|Krystyna Dąbrowska|Judith Fuchs|Sergey Smagin|Ludwig Engels|
  Fritz Riemann|Alexandru Tyroler|Karlis Ozols|Tibor Károlyi|Jaroslav Šajtar|Gustaf Nyholm|Jan Rusinek|Robert Hess|
  Martin Mrva|Jiří Štoček|Abram Blass|Lars Karlsson|Sabino Brunello|Coen Zuidema|Rumiana Gocheva|György Bakcsi|
  Rucha Pujari|Zhao Zong-Yuan|Mirjana Marić|Susanto Megaranto|Omar Almeida Quintana|Gabor Kallai|Lexy Ortega|
  Vladimir Karasyov|Zigurds Lanka|Jilin Zhang|Wojciech Moranda|Volodymyr Onyshchuk|Niaz Murshed|
  Amador Rodríguez Céspedes|Ella Pitam|Alexander Rustemov|Zirka Frometa Castillo|Yuri Gonzalez Vidal|Petar Velikov|
  Genrieta Lagvilava|Dawid Daniuszewski|Òscar de la Riva Aguado|Evgeny Gleizerov|Anastasiya Savina|Ram Soffer|
  Andreas Ascharin|Zuzana Borosova|Anda Šafranska|Marc Narciso i Dublan|Denis Khismatullin|Georg Mohr|Sheila Jackson|
  Niina Koskela|Alexander Kevitz|Valentin Iotov|Dejan Antić|Valery Popov|Paweł Jaracz|Sergey Belavenets|
  Ildar Khairullin|Jeremy Gaige|Natalia Zdebska|Gösta Danielsson|Marin Bosiočić|Mohamed Tissir|Subbaraman Meenakshi|
  Juan Carlos González Zamora|Tatjana Vasilevich|Wen Yang|Gerald Abrahams|Andrey Filatov|David Smerdon|Nóra Medvegy|
  Paul Motwani|Inga Charkhalashvili|Rachel Crotto|Iozefina Werle|Movsas Feigins|Maximilian Ujtelky|Nikola Sedlak|
  Mykhaylo Oleksiyenko|Stanislav Savchenko|Miss Fatima|Yuri Drozdovskij|Mauricio Flores Ríos|Milda Lauberte|
  Athanasios Mastrovasilis|Stelios Halkias|Luben Popow|Nino Kirov|Rakhil Eidelson|Bobby Cheng|Ferdinand Hellers|
  Alexei Bezgodov|Peter Potemkine|Krzysztof Bulski|Susan Lalic|Hrvoje Bartolović|Beatriz Marinello|Farid Farjad|
  María Berea de Montero|Ilze Bērziņa|Dražen Sermek|Deep Sengupta|Károly Honfi|Miklós Bródy|Bojan Vučković|
  Ernő Gereben|Ding Yixin|Alexander Evenson|Dávid Bérczes|Aimen Rizouk|Alvis Vītoliņš|Eugène-Louis Lequesne|
  Mikuláš Maník|Keti Tsatsalashvili|Albert Clerc|Rosendo Balinas Jr.|Wulff-Dieter Heintz|Edwin Bhend|
  Karl Gottlieb von Windisch|Josef Krejcik|Predrag Ostojić|Pavel Ponkratov|John Roycroft|Olav Sepp|
  Celia Baudot de Moschini|Péter Dely|Grigory Sanakoev|Pouria Darini|Olha Kalinina|Andrew Weaver|Igor Štohl|
  Allan Stig Rasmussen|Michael Rohde|Evgeny Vladimirov|Boris Savchenko|Henrik Danielsen|Sarah Papp|
  Micheil Mtschedlischwili|Leopold Mitrofanov|Lora Yakovleva|Konstantin Chernyshov|Marcel Sisniega Campbell|
  Ennio Arlandi|Jacob Bernstein|Aarthie Ramaswamy|Amon Simutowe|Alexandra Obolentseva|Tamaz Giorgadze|Miyoko Watai|
  Aristide Gromer|Francisco José Pérez|Oleg Korneev|Salvador Alonso|Richard Griffith|Giovanna Arbunic|Geurt Gijssen|
  Shojaat Ghane|Antonio Sacconi|Dejan Bojkov|Tal Baron|Anthony C. Kosten|Anthony Santasiere|Anna Zozulia|
  Theodor Lichtenhein|Karol Piltz|Victor Palciauskas|Gu Xiaobing|Vincenz Hruby|Agnes Stevenson|Elena Lewuschkina|
  Irina Turova|Alphonse Goetz|Jorge Rubinetti|Carlos Maderna|Shayesteh Ghader Pour|Iepe Rubingh|Zhang Xiaowen|
  Bohor Hallegua|John Wisker|Luis Piazzini|Nafisa Muminova|Spencer G. Lucas|Teodor Regedziński|Mark Diesen|
  Igor-Alexandre Nataf|Anna Kantane|Jaime Emma|Manuel Apicella|Semen Dvoirys|Božidar Đurašević|Marta Bartel|
  Mihaela Sandu|Hanna Marie Klek|Moussa Taleb|Soledad Gonzalez De Huguet|Zehra Topel|Yisrael Zinger|
  Natalia Khoudgarian|Svein Johannessen|Hayal Batur|Ni Shiqun|Felipe El Debs|José Eduardo Martínez Alcántara|
  Firuza Velikhanli|Jana Krivec|Anna Hahn|Jayshree Khadilkar|Rohini Khadilkar|Ana Srebrnič|Alina Bivol|Yuri Yeliseyev|
  Mert Erdoğdu|Aman Hambleton|Matthieu Cornette|Abhimanyu Puranik|Soňa Pertlová|Zhai Mo|Ludmila Aslanian|Olita Rause|
  Josef Rejfíř|Alvise Zichichi|Juraj Nikolac|Anatoly Bannik|Nico Georgiadis|Toms Kantans|Jonathan Westerberg|
  Mads Andersen|Daniil Yuffa|Sabrina Latreche|Mohamed Haddouche|Anastasia Sorokina|Irina Gevorgyan|Robert Gwaze|
  Max Warmerdam|Shahenda Wafa|Cristobal Henriquez Villagra|Max Bezzel|Carl Kockelkorn|Horst Rittner|Aleksander Wagner|
  Waltraud Nowarra|Bella Igla|Heinz Lehmann|Hans Müller|Mikhail Tseitlin|Ignatz von Popiel|Falko Bindrich|
  Monika Müller-Seps|Friedl Rinder|Walter Grimshaw|Jerzy Lewi|Petra Feibert|Fabian Döttling|David Levy|
  Niclas Huschenbeth|Alfred Brinckmann|Božidar Ivanović|Alexander Cunningham|Ernst Heilmann|Lothar Vogt|
  Johan Hellsten|Gerhard Hund|Darryl Johansen|Vladimir Nenarokov|Josep Tolosa|Walter Henneberger|Alexander Kochyev|
  Karen Grigorian|Alberto Foguelman|Maria Fominykh|Alfonso Romero Holmes|Valeri Beim|Hugo Süchting|Enver Bukić|
  Melikset Khachiyan|Miguel Farré Mallofré|Nikoletta Lakos|Luis Argentino Palau|Nukhim Rashkovsky|Abdullah Al-Rakib|
  Evgeniy Solozhenkin|Ron Henley|Bernhard Gregory|Wilfried Paulsen|Yosef Porath|Throstur Thorhallsson|
  Sebastian Siebrecht|Leonid Kritz|Alisa Melekhina|Dan Zoler|Camila Colombo|Kārlis Bētiņš|Arnold van Foreest|
  Leili Pärnpuu|Eleazar Jiménez|Gergely Antal|Rob Hartoch|Sipke Ernst|Liang Chong|Stanislaus Sittenfeld|Indira Bajt|
  Zbigniew Doda|Andrey Makarov|Wiktor Moskalenko|Zdravko Milev|Giorgi Kacheishvili|Henrijeta Konarkowska-Sokolov|
  Natalia Konopleva|Eduard Mnatsakanian|Michał Olszewski|Menachem Oren|Aleksandar Kovacevic|Fidel Corrales Jiménez|
  Neuris Delgado Ramírez|Eugene Perelshteyn|Nicholas Pert|Geetha Narayanan Gopal|Franciscus Kuijpers|Boris Kreiman|
  Ante Šarić|Józsa Lángos|Alexander Fishbein|Osmo Kaila|Andrey Selivanov|Nikolai Riumin|Vincenzo Castaldi|
  Gabriela Olărașu|Robert Kuczyński|Andreas Heimann|Luc Winants|Stewart Haslinger|François Fargère|Mahri Geldiyeva|
  Oksana Vozovic|Miloš Perunović|Avetik Grigoryan|Krzysztof Jakubowski|Alexander Goloshchapov|Jesús de la Villa|
  Yakov Vilner|Lucijs Endzelins|Joanna Majdan-Gajewska|Sarai Sánchez Castillo|Julia Movsesian|Mirosława Litmanowicz|
  Julen Luis Arizmendi Martínez|Wang Rui|Marat Dzhumaev|Jonathan Sarfati|Gunnar Friedemann|Ilya Kan|Viktor Tietz|
  Vinay Bhat|Diana Baciu|Cristhian Cruz Sánchez|Salme Rootare|Francisco Javier Ochoa de Echagüen|Chris Ward|
  Silvino García Martínez|Ghazal Hakimifard|Pepita Ferrer Lucas|Ángel Martín González|Éric Prié|Axel Rombaldoni|
  Bart Michiels|Houshang Mashian|Frederick Deacon|Csaba Horváth|Paul List|Zhou Weiqi|Darko Anic|Tamás Bánusz|
  Imre Balog|Alexander Tsvetkov|Anya Corke|Petar Drenchev|Paunka Todorova|Stefán Kristjánsson|Josef Přibyl|
  Kazimierz Plater|Viacheslav Dydyshko|Bernardo Roselli|Bjørn Nielsen|Bernhard Kagan|Kiprian Berbatov|
  Cécile Haussernot|Juan Mario Gómez Esteban|Gerald Frank Anderson|Jan Kleczyński|Dragiša Blagojević|Lisa Schut|
  Yuanling Yuan|Federico Manca|Chris de Ronde|José Joaquín Araiza|David Graham Baird|Ernst Brasche|Pavel Smirnov|
  Tamāra Vilerte|Isakas Vistaneckis|David Norwood|Wang Zili|Alicja Śliwicka|Hu Ronghua|József Horváth|Pavel Blatný|
  Petr Hába|Antonina Dragašević|Dirk van Foreest|Kamran Shirazi|Eugene Nalimov|Tadeusz Cymański|Florian Jenni|
  Artur Popławski|Vladimir Petkov|Theo van Scheltinga|Marisa Zuriel|Ayah Moaataz|Chen Zude|Diane Savereide|
  Štěpán Žilka|Moriuchi Toshiyuki|Ilya Gurevich|Neil McDonald|Nathan Divinsky|Ingūna Erneste|Wang Jue|Jure Škoberne|
  Bessel Kok|Patrick Wolff|Federico Pérez Ponsa|Fernando Braga|Stuart Rachels|Ilya Maizelis|André Lombard|
  Rolands Bērziņš|Abhijit Kunte|Pierre Ghestem|Mario Napolitano|Johanna Paasikangas-Tella|Wally Henschel|
  Beata Kądziołka|Arthur Kaufmann|Jean Hébert|Mesgen Amanov|Rogelio Antonio Jr.|Anthony Saidy|Arnaud Hauchard|
  Sergey Kudrin|Valeriane Gaprindashvili|Gyula Kluger|Hermann Helms|Holger Norman-Hansen|Rudolf Marić|Ruth Haring|
  Moritz Porges|Brian Reilly|Sessa|Walter John|Zoltán von Balla|Ronen Lev|Stanisław Kohn|Jan Schulz|Francisco Trois|
  Neelotpal Das|Mohamad Naser Al Sayed|Aleksandras Machtas|Alexandru Segal|Gong Qianyun|Grace Alekhine|Mónika Grábics|
  Fricis Apšenieks|Nikola Đukić|Alvar Alonso Rosell|Jordi Magem Badals|Robert Aghasaryan|Károly Sterk|Markas Luckis|
  Josep Oms i Pallisé|Mary Gilchrist|Izidor Gross|Alexander Koblencs|Sergey Kasparov|Ardiansyah|Konstantin Aseev|
  Margareta Perevoznic|William McCrum|Bianca de Jong-Muhren|Vladimir Dimitrov|Salome Reischer|Vladimir Dobrov|
  Mariano Castillo Larenas|Július Kozma|Sergey Zagrebelny|Lessing J. Rosenwald|Vanik Zakaryan|Marcin Kamiński|
  Henri Weenink|Dragan Barlov|Triin Narva|Constantin Ionescu|Alexander Zubarev|Marina Korneva|Meir Rauch|
  Ottomar Ladva|David Pritchard|Samuel Gold|John Donaldson|Burak Fırat|Edith Soppe|Tsegmed Batchuluun|Gisela Harum|
  Edith Michell|Mika Karttunen|Frederic Friedel|Avital Boruchovsky|Jules Moussard|Vojtech Plat|Thi Kim Phung Vo|
  Veronika Exler|Gulmira Dauletova|Lucas van Foreest|Tamara Golovey|Dinara Wagner|Aleksey Goganov|
  Lance Henderson de La Fuente|Paul Velten|Christopher Repka|Viktor Gažík|Jennifer Yu|Shant Sargsyan|Sam Sloan|
  Mahmood Lodhi|Sahaj Grover|Fiona Sieber|Sachini Ranasinghe|Felix Levin|Mladen Muše|Michael Prusikin|Jürgen Dueball|
  Ado Kraemer|Reinhart Fuchs|Gerhard Pfeiffer|Roeland Pruijssers|William Ewart Napier|Alexander Berelovich|
  Heinrich Reinhardt|Gert Jan Timmerman|Antonín Novotný|Walther von Holzhausen|Adriano Chicco|Tunç Hamarat|
  Abraham Speijer|Abram Khasin|Karl Wilhelm Rosenkrantz|Andrzej Mikołaj Dera|David Gurgenidze|Hermann von Gottschall|
  Emil Anka|Tibor Flórián|Gennadij Fish|Gerald Hertneck|Marius Manolache|Thomas Pähtz|Heinz Liebert|Günther Möhring|
  Anni Katharina Laakmann|Ivo Donev|Paul Michel|Norman Macleod|Karl Gilg|Johannes Kohtz|Hans Moritz von Brühl|
  Herbert Heinicke|Jörg Hickl|Duncan Suttles|Christian Gabriel|John Washington Baird|Wouter Spoelman|Dov Zifroni|
  Yuriy Ajrapetjan|Gennadi Ginsburg|Roland Schmaltz|Helmut Krausser|Stepan Popel|Nikola Mitkov|
  Aleksandr Surenovich Dronov|Ricardo Calvo|Michel Caillaud|Carlos Cuartas|Bartłomiej Heberla|Michael Feygin|
  Jiří Pelikán|Iosif Krikheli|Ludwig Bachmann|Vitaly Teterev|Johannes Metger|Lars Monsen|Philipp Schlosser|
  Alejandro Hoffman|Vasile Sănduleac|Attila Czebe|Pascal Charbonneau|Tanguy Ringoir|Valter Heuer|
  Luciana Morales Mendoza|Rudy Douven|Shukhrat Safin|Lev Loshinsky|Károlyné Honfi|Dragutin Sahović|
  Gabriel Schwartzman|Matej Šebenik|Miron Sher|Jakob Vang Glud|Tereza Rodshtein|Arturo Reggio|Mikhail Shereshevsky|
  Slavko Dedić|Francesc de Castellví i de Vic|Narcís Vinyoles|Giorgi Margvelashvili|Giovanni Martinolich|Antonio Rico|
  Rolando Illa|Fernando Saavedra|Lkhamsürengiin Myagmarsüren|Spiridon Kapnisis|Nonna Karakashyan|Jerzy Kostro|
  Dimitri Danilovich Komarov|Ioan-Cristian Chirilă|Isan Reynaldo Ortiz Suárez|Miloš Pavlović|Alexander Panchenko|
  Román Hernández Onna|Miguel Cuéllar|Tomáš Petrík|Tim Harding|Robert Crépeaux|Vlad-Cristian Jianu|
  Siegfried Reginald Wolf|John Morrison|William Norwood Potter|Isaac Lipnitsky|Eran Liss|René Letelier|Guy Mazzoni|
  Kick Langeweg|Zoltán Medvegy|Hiong Liong Tan|Alexander Kovchan|Davide Marotti|Vincenzo Nestler|Attila Grószpéter|
  Josef Kupper|Andrii Maksymenko|Nina Høiberg|Juan Iliesco|Simon Webb|Denis Yevseev|Tigran Nalbandian|
  Alojzije Janković|Pauline Guichard|Robert Bellin|Ádám Horváth|Alexander Stripunsky|Renier Vázquez|
  Srećko Nedeljković|Katrin Aladjova|Sarhan Guliev|Jacques François Mouret|Faiq Hasanov|Victor Soultanbeieff|
  Stefka Savova|Vlasta Maček|Aryan Gholami|Philip Walsingham Sergeant|Ronen Har-Zvi|Alexander Shakarov|
  Vladimir Feldman|Walter Cruz|Ignacy Nowak|William H.K. Pollock|Solomon Rosenthal|Ignatius Leong|Oswaldo Zambrana|
  Jesse Kraai|Ara Minasian|Atanas Kolarov|Wu Wenjin|Alfred Kreymborg|José Sanz Aguado|Georgy Geshev|Marcelo Tempone|
  Martín Lorenzini|Gert Ligterink|Josip Rukavina|Oleg Neikirch|Peicho Peev|Louis Eisenberg|Deepan Chakkravarthy|
  Manuel Rivas Pastor|Félix Izeta Txabarri|Gary Lane|Machteld van Foreest|Chaim Janowski|Dimitri Tyomkin|
  Vladimir Raičević|Vlatko Bogdanovski|Bela Berger|Robert Cvek|Giuseppe Mifsud Bonnici|Roza Lallemand|
  Maria Nepeina-Leconte|Ibro Šarić|Jure Borišek|Teodors Bergs|Stefan Witkowski|Bill Hook|Josef Noa|Petr Velička|
  Uzi Geller|Samuel Schweber|László Gonda|Mikhail Golubev|Sergey Galdunts|Andrés Rodríguez Vila|José González García|
  Celso Golmayo Torriente|Alexander Moroz|Anna Warakomska|António Antunes|Cao Sang|Carlos Matamoros Franco|
  Anzel Solomons|Marek Vokáč|Abraham Baratz|Arnoldo Ellerman|Dan Cramling|Eugênio German|Elena-Luminița Cosma|
  Ruben Gunawan|Philip Short|Evgeny Pigusov|Daan Brandenburg|Frank de la Paz Perdomo|Axel Smith|Leonid Yurtaev|
  Lars Bo Hansen|John Grefe|György Szilágyi|Tatiana Stepovaya|Antonios Pavlidis|Filiz Osmanodja|
  Guðfríður Lilja Grétarsdóttir|Konstantine Shanava|Yuri Yakovich|Artur Jakubiec|Aage Vestøl|Bator Sambuev|Imre Héra|
  Imre König|Tereza Štadler|Rıfat Bağırov|Mary Rudge|Albert Fox|Alexander Beaufort Meek|Irina Zakurdyaeva|
  Federico Norcia|Viktoria Baškite|Jacobus Haring|Hans Duistermaat|Jeanne d’Autremont|Adrian Hollis|
  Adrián García Conde|Aleksandr Shimanov|Samy Shoker|Iuri Akobia|Anna Jakubowska|Olga Semenova Tyan-Shanskaya|
  Max Blau|Aleksandr Kharitonov|Emiliya Dshingarova|Tomáš Oral|Georgios Makropoulos|Jorge Szmetan|
  Magesh Chandran Panchanathan|Michail Brodsky|Bernardo Wexler|Péter Lukács|Jiří Lechtýnský|Arnold Aurbach|
  Wilhelm Orbach|Arvid Kubbel|Ludvig Collijn|Nadya Ortiz|Viktorija Ni|Karen Zapata|Greg Hjorth|Mircea-Sergiu Lupu|
  Heinrich Wolf|Edward Chamier|Werner Golz|Fouad El Taher|Ion Gudju|Moriz Henneberger|Jan Willem te Kolsté|
  Max Harmonist|Rodrigo Flores|Hieronim Czarnowski|Mirosław Grabarczyk|Fred Reinfeld|Gerardo Budowski|
  Milan Velimirović|Zsuzsa Makai|Ulvi Bajarani|Anatol Tschepurnoff|Oskar Antze|William Winter|Acela de Armas Pérez|
  Esteve Pedrol i Albareda|Josep Manuel López Martínez|Leo Zobel|Mária Porubszky-Angyalosine|Swati Ghate|
  Józef Żabiński|Katarzyna Adamowicz|Lea Nudelman|Lin Weiguo|Marcin Tazbir|Raymond Weinstein|Andrey Kavalyow|
  Oganes Danielian|Josefa Gurfinkel|Dimitris Anagnostopoulos|Lawrence Trent|Lazar Zalkind|Liang Jinrong|
  Rimma Bilunova|Trajče Nedev|Carles Bosch de la Trinxeria|Veniamin Sozin|David Forsyth|Marcin Dziuba|
  Małgorzata Wiese-Jóźwiak|Alexander Bagrationi|Mihail-Viorel Ghindă|Mariola Woźniak|Leonard Barden|
  Leonardas Abramavičius|Boris Katalimov|Nomin-Erdene Davaademberel|Amina Mezioud|Conrad Bayer|Yusnel Bacallao Alonso|
  Djakhangir Agaragimov|Levon Ashotovich Grigorian|Ludmila Zaitseva|Zeng Chongsheng|Radosław Jedynak|Elaine Pritchard|
  Katrīna Amerika|František Zíta|Maurice Fox|Francesco Rambaldi|Krisztián Szabó|Shimon Kagan|Vasanti Khadilkar|
  Upi Darmayana Tamin|Julia Ryjanova|Ilana David Glaz|Daniel Alsina Leal|Valeri Filippov|Krzysztof Pytel|Denis Marion|
  Darius Zagorskis|Watu Kobese|Surjeet Singh|Michel Roos|Salvador Guerra Rivera|Gilles Miralles|Pertti Lehikoinen|
  Ludmila Saunina|Adham Fawzy|Anđelija Stojanović|Ted Hsu|Suzanne Dehelly|William Schlumberger|Nicolas Giffard|
  Enamul Hossain|Valentin Dragnev|Baldur Möller|Armand Blackmar|Vladimir Lazarev|Subramanian Arun Prasad|
  Aydan Hojjatova|Noël Studer|Ádám Kozák|Mikael Agopov|Pa Iniyan|Bodda Pratyusha|Clara Friedman|Nguyen Anh Khoi|
  Hasan Abbasifar|Nilüfer Çınar Çorlulu|Charlize Van Zyl|Max Illingworth|Ma Qun|Nikita Meshkovs|Lorenzo Lodici|
  Guillermo Vázquez Colmán|Josefine Safarli|Tatiana Berlin|Elizaveta Solozhenkina|Peng Xiaomin|Inna Koren|
  Povilas Tautvaišas|Praveen Thipsay|Paul Journoud|Viktoria Radeva|Ruth Volkl Cardoso|Hayat Toubal|
  Tunveer Mohyuddin Gillani|Ernst Rojahn|Dina Kagramanov|Camille De Seroux|Alshaeby Boshra|Jergus Pechac|
  Willi Schlage|Eduard Dyckhoff|Erich Brunner|Rainer Buhmann|Florian Handke|Ekaterina Borulya|Stefan Mohr|
  Raj Tischbierek|Eckhard Schmittdiel|Philipp Hirschfeld|Karl Helling|Alois Wotawa|Berthold Koch|Bela Toth|
  Aleksandr Gulyayev|Abram Gurvich|Artur Hennings|Martin Kreuzer|Max Blümich|Bela Badea|Andrei Murariu|Vasily Papin|
  Lucas Brunner|Lutz Espig|Dimitri Bunzmann|Christophe Léotard|Oscar Gelbfuhs|Jerzy Konikowski|Ľudovít Lačný|
  Klaus Klundt|Uwe Bönsch|Maxim Sorokin|Wilhelm Ernst|Friedrich Köhnlein|Peter Enders|Martin Christoffel|
  Jordanka Belić|Juliane Hund|Pál Faragó|Vaidas Sakalauskas|David Friedgood|Georgi Timochenko|Moritz Lewitt|
  Octav Troianescu|Daan de Lange|Goran Čabrilo|Georgii Arzumanian|Byron Zappas|Ladislav Alster|Matthew Turner|
  James Howell|Igor Švõrjov|Rodwell Makoto|Jaime Lladó Lumbera|Władysław Litmanowicz|Andrei Deviatkin|Marany Meyer|
  Grigory Helbach|Leontxo García|Diego Valerga|Harry Schüssler|Hermann Clemenz|Antonius van der Linde|Robert Hyatt|
  Zbigniew Szymczak|Oleg Chernikov|Alexander Cherniaev|Herman Suradiradja|Saša Martinović|Petra Movsesjanová|
  Carlos Daniel Albornoz Cabrera|Sergey Kalinichev|Igor Naumkin|Zara Nakhimovskaya|Bernard Cafferty|
  Veronika Schneider|Aleksandr Levin|Jānis Kļaviņš|Ilga Kļaviņa|Milorad Knežević|Hillar Kärner`,
 aliases: {
  'Carlsen': 'Magnus Carlsen',
  'Magnus': 'Magnus Carlsen',
  'Anand': 'Viswanathan Anand',
  'Vishy': 'Viswanathan Anand',
  'Vishy Anand': 'Viswanathan Anand',
  'Viswanathan': 'Viswanathan Anand',
  'Tiger of Madras': 'Viswanathan Anand',
  'Kasparov': 'Garry Kasparov',
  'Gary Kasparov': 'Garry Kasparov',
  'Garry Kimovich Kasparov': 'Garry Kasparov',
  'Fischer': 'Bobby Fischer',
  'Robert Fischer': 'Bobby Fischer',
  'Bobby Fisher': 'Bobby Fischer',
  'Gukesh': 'Gukesh Dommaraju',
  'D Gukesh': 'Gukesh Dommaraju',
  'Gukesh D': 'Gukesh Dommaraju',
  'Dommaraju Gukesh': 'Gukesh Dommaraju',
  'Praggnanandhaa': 'Rameshbabu Praggnanandhaa',
  'Pragg': 'Rameshbabu Praggnanandhaa',
  'R Praggnanandhaa': 'Rameshbabu Praggnanandhaa',
  'Pragnanandha': 'Rameshbabu Praggnanandhaa',
  'Praggnanandha': 'Rameshbabu Praggnanandhaa',
  'GM': 'Grandmaster',
  'Chess board': 'Chessboard',
  'Nakamura': 'Hikaru Nakamura',
  'Hikaru': 'Hikaru Nakamura',
  'Karpov': 'Anatoly Karpov',
  'Anatoli Karpov': 'Anatoly Karpov',
  'Mate': 'Checkmate',
  'Check mate': 'Checkmate',
  'Castle': 'Castling',
  'Castles': 'Castling',
  'O-O': 'Castling',
  'Sac': 'Sacrifice',
  'En passent': 'En passant',
  'En-passant': 'En passant',
  'Pawn promotion': 'Promotion',
  'Queening': 'Promotion',
  'Discovery': 'Discovered attack',
  'Perpetual': 'Perpetual check',
  'Threefold': 'Threefold repetition',
  'Repetition': 'Threefold repetition',
  'Touch move': 'Touch-move',
  'Touch move rule': 'Touch-move',
  'Scholars mate': 'Scholar\'s mate',
  'Four-move checkmate': 'Scholar\'s mate',
  'Fools mate': 'Fool\'s mate',
  'Back rank mate': 'Back-rank mate',
  'Back-rank checkmate': 'Back-rank mate',
  'Elo rating': 'Elo',
  'Rating': 'Elo',
  'Blitz chess': 'Blitz',
  'Bullet chess': 'Bullet',
  'Rapid chess': 'Rapid',
  'Clock': 'Chess clock',
  'Passer': 'Passed pawn',
  'Simultaneous exhibition': 'Simul',
  'Sicilian': 'Sicilian Defence',
  'Sicilian Defense': 'Sicilian Defence',
  'French': 'French Defence',
  'French Defense': 'French Defence',
  'Caro-Kann': 'Caro-Kann Defence',
  'Caro Kann': 'Caro-Kann Defence',
  'Caro-Kann Defense': 'Caro-Kann Defence',
  'Spanish Opening': 'Ruy Lopez',
  'Spanish Game': 'Ruy Lopez',
  'Ruy Lopez Opening': 'Ruy Lopez',
  'Italian': 'Italian Game',
  'Italian Opening': 'Italian Game',
  'King\'s Indian': 'King\'s Indian Defence',
  'King\'s Indian Defense': 'King\'s Indian Defence',
  'KID': 'King\'s Indian Defence',
  'London': 'London System',
  'English': 'English Opening',
  'Fried Liver': 'Fried Liver Attack',
  'Bongcloud Attack': 'Bongcloud',
  'Bongcloud Opening': 'Bongcloud',
  'Caruana': 'Fabiano Caruana',
  'Fabi': 'Fabiano Caruana',
  'Ding': 'Ding Liren',
  'Erigaisi': 'Arjun Erigaisi',
  'Arjun': 'Arjun Erigaisi',
  'Humpy': 'Koneru Humpy',
  'Humpy Koneru': 'Koneru Humpy',
  'Harika': 'Harika Dronavalli',
  'Dronavalli': 'Harika Dronavalli',
  'Vidit': 'Vidit Gujrathi',
  'Gujrathi': 'Vidit Gujrathi',
  'Vidit Santosh Gujrathi': 'Vidit Gujrathi',
  'Divya': 'Divya Deshmukh',
  'Deshmukh': 'Divya Deshmukh',
  'Vaishali': 'Vaishali Rameshbabu',
  'R Vaishali': 'Vaishali Rameshbabu',
  'Judit': 'Judit Polgár',
  'Judit Polgar': 'Judit Polgár',
  'Polgar': 'Judit Polgár',
  'Hou': 'Hou Yifan',
  'Tal': 'Mikhail Tal',
  'Magician from Riga': 'Mikhail Tal',
  'Misha Tal': 'Mikhail Tal',
  'Botvinnik': 'Mikhail Botvinnik',
  'Spassky': 'Boris Spassky',
  'Capablanca': 'José Raúl Capablanca',
  'Jose Raul Capablanca': 'José Raúl Capablanca',
  'Capa': 'José Raúl Capablanca',
  'Alekhine': 'Alexander Alekhine',
  'Alexander Alekhin': 'Alexander Alekhine',
  'Morphy': 'Paul Morphy',
  'Lasker': 'Emanuel Lasker',
  'Emanuel Lasker Chess': 'Emanuel Lasker',
  'Kramnik': 'Vladimir Kramnik',
  'Nepo': 'Ian Nepomniachtchi',
  'Nepomniachtchi': 'Ian Nepomniachtchi',
  'Firouzja': 'Alireza Firouzja',
  'Aronian': 'Levon Aronian',
  'Giri': 'Anish Giri',
  'Nihal': 'Nihal Sarin',
  'Sarin': 'Nihal Sarin',
  'GothamChess': 'Levy Rozman',
  'Gotham Chess': 'Levy Rozman',
  'Rozman': 'Levy Rozman',
  'IM': 'International Master',
  'Chess 960': 'Chess960',
  'Fischer Random': 'Chess960',
  'Freestyle chess': 'Chess960',
  'Chess notation': 'Notation',
  'Fifty move rule': 'Fifty-move rule',
  '50-move rule': 'Fifty-move rule',
  '50 move rule': 'Fifty-move rule',
  'Anastasias mate': 'Anastasia\'s mate',
  'Bodens mate': 'Boden\'s mate',
  'Legals mate': 'Legal\'s mate',
  'FM': 'FIDE Master',
  'CM': 'Candidate Master',
  'WGM': 'Woman Grandmaster',
  'QGD': 'Queen\'s Gambit Declined',
  'QGA': 'Queen\'s Gambit Accepted',
  'Nimzo-Indian': 'Nimzo-Indian Defence',
  'Nimzo Indian': 'Nimzo-Indian Defence',
  'Nimzo-Indian Defense': 'Nimzo-Indian Defence',
  'Queen\'s Indian': 'Queen\'s Indian Defence',
  'Queen\'s Indian Defense': 'Queen\'s Indian Defence',
  'Grunfeld': 'Grünfeld Defence',
  'Grunfeld Defence': 'Grünfeld Defence',
  'Grünfeld': 'Grünfeld Defence',
  'Gruenfeld Defence': 'Grünfeld Defence',
  'Grunfeld Defense': 'Grünfeld Defence',
  'Slav': 'Slav Defence',
  'Slav Defense': 'Slav Defence',
  'Semi-Slav': 'Semi-Slav Defence',
  'Semi Slav': 'Semi-Slav Defence',
  'Semi-Slav Defense': 'Semi-Slav Defence',
  'Dutch': 'Dutch Defence',
  'Dutch Defense': 'Dutch Defence',
  'Reti Opening': 'Réti Opening',
  'Catalan': 'Catalan Opening',
  'Scotch': 'Scotch Game',
  'Scotch Opening': 'Scotch Game',
  'Petrov Defence': 'Petrov\'s Defence',
  'Petroff Defence': 'Petrov\'s Defence',
  'Russian Game': 'Petrov\'s Defence',
  'Petrov\'s Defense': 'Petrov\'s Defence',
  'Petrov': 'Petrov\'s Defence',
  'Pirc': 'Pirc Defence',
  'Pirc Defense': 'Pirc Defence',
  'Modern Defense': 'Modern Defence',
  'Alekhine\'s Defense': 'Alekhine\'s Defence',
  'Scandinavian': 'Scandinavian Defence',
  'Center Counter Defense': 'Scandinavian Defence',
  'Scandinavian Defense': 'Scandinavian Defence',
  'Benoni': 'Benoni Defence',
  'Benoni Defense': 'Benoni Defence',
  'Benko': 'Benko Gambit',
  'Volga Gambit': 'Benko Gambit',
  'Evans': 'Evans Gambit',
  'Vienna': 'Vienna Game',
  'Four Knights': 'Four Knights Game',
  'Two Knights': 'Two Knights Defence',
  'Two Knights Defense': 'Two Knights Defence',
  'Philidor Defense': 'Philidor Defence',
  'Bird Opening': 'Bird\'s Opening',
  'KIA': 'King\'s Indian Attack',
  'Giuoco Pianissimo': 'Giuoco Piano',
  'Giuoco': 'Giuoco Piano',
  'Najdorf Sicilian': 'Najdorf Variation',
  'Dragon': 'Dragon Variation',
  'Sicilian Dragon': 'Dragon Variation',
  'Berlin Wall': 'Berlin Defence',
  'Berlin': 'Berlin Defence',
  'Berlin Defense': 'Berlin Defence',
  'Trompowsky': 'Trompowsky Attack',
  'Tromp': 'Trompowsky Attack',
  'Colle': 'Colle System',
  'Stonewall': 'Stonewall Attack',
  'Smith Morra Gambit': 'Smith-Morra Gambit',
  'Morra Gambit': 'Smith-Morra Gambit',
  'Englund': 'Englund Gambit',
  'Latvian': 'Latvian Gambit',
  'Budapest': 'Budapest Gambit',
  'Albin Counter-Gambit': 'Albin Countergambit',
  'Orangutan': 'Polish Opening',
  'Sokolsky': 'Polish Opening',
  'Grob': 'Grob\'s Attack',
  'Grob Attack': 'Grob\'s Attack',
  'Harikrishna': 'Pentala Harikrishna',
  'Hari': 'Pentala Harikrishna',
  'Sasikiran': 'Krishnan Sasikiran',
  'Adhiban': 'Baskaran Adhiban',
  'B Adhiban': 'Baskaran Adhiban',
  'Surya Ganguly': 'Surya Shekhar Ganguly',
  'Ganguly': 'Surya Shekhar Ganguly',
  'Barua': 'Dibyendu Barua',
  'Thipsay': 'Pravin Thipsay',
  'Tania': 'Tania Sachdev',
  'Sachdev': 'Tania Sachdev',
  'Sadhwani': 'Raunak Sadhwani',
  'Aravindh': 'Aravindh Chithambaram',
  'Abdusattorov': 'Nodirbek Abdusattorov',
  'Nodirbek': 'Nodirbek Abdusattorov',
  'MVL': 'Maxime Vachier-Lagrave',
  'Vachier-Lagrave': 'Maxime Vachier-Lagrave',
  'Maxime Vachier Lagrave': 'Maxime Vachier-Lagrave',
  'Karjakin': 'Sergey Karjakin',
  'Sergei Karjakin': 'Sergey Karjakin',
  'Topalov': 'Veselin Topalov',
  'Ponomariov': 'Ruslan Ponomariov',
  'Kasimdzhanov': 'Rustam Kasimdzhanov',
  'Khalifman': 'Alexander Khalifman',
  'Susan Polgár': 'Susan Polgar',
  'Zsuzsa Polgar': 'Susan Polgar',
  'Sofia Polgár': 'Sofia Polgar',
  'Zsofia Polgar': 'Sofia Polgar',
  'Chiburdanidze': 'Maia Chiburdanidze',
  'Gaprindashvili': 'Nona Gaprindashvili',
  'Menchik': 'Vera Menchik',
  'Kosteniuk': 'Alexandra Kosteniuk',
  'Goryachkina': 'Aleksandra Goryachkina',
  'Smyslov': 'Vasily Smyslov',
  'Vassily Smyslov': 'Vasily Smyslov',
  'Petrosian': 'Tigran Petrosian',
  'Iron Tigran': 'Tigran Petrosian',
  'Euwe': 'Max Euwe',
  'Steinitz': 'Wilhelm Steinitz',
  'Anderssen': 'Adolf Anderssen',
  'Staunton': 'Howard Staunton',
  'Philidor': 'François-André Danican Philidor',
  'Francois-Andre Danican Philidor': 'François-André Danican Philidor',
  'Andre Philidor': 'François-André Danican Philidor',
  'Korchnoi': 'Viktor Korchnoi',
  'Victor Korchnoi': 'Viktor Korchnoi',
  'Viktor the Terrible': 'Viktor Korchnoi',
  'Bronstein': 'David Bronstein',
  'Keres': 'Paul Keres',
  'Chigorin': 'Mikhail Chigorin',
  'Tchigorin': 'Mikhail Chigorin',
  'Nimzowitsch': 'Aron Nimzowitsch',
  'Aaron Nimzowitsch': 'Aron Nimzowitsch',
  'Reti': 'Richard Réti',
  'Réti': 'Richard Réti',
  'Richard Reti': 'Richard Réti',
  'Tarrasch': 'Siegbert Tarrasch',
  'Rubinstein': 'Akiba Rubinstein',
  'Tartakower': 'Savielly Tartakower',
  'Bent Larson': 'Bent Larsen',
  'Reshevsky': 'Samuel Reshevsky',
  'Sammy Reshevsky': 'Samuel Reshevsky',
  'Frank James Marshall': 'Frank Marshall',
  'Adams': 'Michael Adams',
  'Mickey Adams': 'Michael Adams',
  'Leko': 'Peter Leko',
  'Péter Lékó': 'Peter Leko',
  'Gelfand': 'Boris Gelfand',
  'Ivanchuk': 'Vassily Ivanchuk',
  'Chucky': 'Vassily Ivanchuk',
  'Shirov': 'Alexei Shirov',
  'Kamsky': 'Gata Kamsky',
  'Radjabov': 'Teimour Radjabov',
  'Mamedyarov': 'Shakhriyar Mamedyarov',
  'Shak': 'Shakhriyar Mamedyarov',
  'Rapport': 'Richard Rapport',
  'Duda': 'Jan-Krzysztof Duda',
  'Keymer': 'Vincent Keymer',
  'Niemann': 'Hans Niemann',
  'Hans Moke Niemann': 'Hans Niemann',
  'Naroditsky': 'Daniel Naroditsky',
  'Danya': 'Daniel Naroditsky',
  'Seirawan': 'Yasser Seirawan',
  'Grischuk': 'Alexander Grischuk',
  'Svidler': 'Peter Svidler',
  'Najdorf': 'Miguel Najdorf',
  'Greco': 'Gioachino Greco',
  'Ruy Lopez de Segura': 'Ruy López de Segura',
  'Opposite-colored bishops': 'Opposite-coloured bishops',
  'Opposite colour bishops': 'Opposite-coloured bishops',
  'Greek gift sacrifice': 'Greek gift',
  'Hippo': 'Hippopotamus Defence',
  'Hippopotamus': 'Hippopotamus Defence',
  'Alapin': 'Alapin Variation',
  'Rossolimo': 'Rossolimo Variation',
  'Scheveningen': 'Scheveningen Variation',
  'Sveshnikov': 'Sveshnikov Variation',
  'Winawer': 'Winawer Variation',
  'Center Game': 'Centre Game',
  'Owen Defence': 'Owen\'s Defence',
  'Legal Trap': 'Légal Trap',
  'Kings Gambit': 'King\'s Gambit',
  'Queens Gambit': 'Queen\'s Gambit',
  'Immortal': 'Immortal Game',
  'Candidates': 'Candidates Tournament',
  'Chess Olympiad': 'Olympiad',
  'Sultan Khan': 'Mir Sultan Khan',
  'Ju': 'Ju Wenjun',
  'Pillsbury': 'Harry Nelson Pillsbury',
  'Timman': 'Jan Timman',
  'Kashdan': 'Isaac Kashdan',
  'Geller': 'Efim Geller',
  'Polugaevsky': 'Lev Polugaevsky',
  'Dubov': 'Daniil Dubov',
  'Sindarov': 'Javokhir Sindarov',
  'Abhimanyu': 'Abhimanyu Mishra',
  'Botez': 'Alexandra Botez',
  'Pähtz': 'Elisabeth Pähtz',
  'Krush': 'Irina Krush',
  'Muzychuk': 'Anna Muzychuk',
  'Larsen\'s Opening': 'Nimzo-Larsen Attack',
  'Nimzo-Larsen': 'Nimzo-Larsen Attack'
 }
};
