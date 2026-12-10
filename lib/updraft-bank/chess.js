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
  International Master|Chess960|Notation|Demis Hassabis`,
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
  Vasyl Ivanchuk|Kirsan Ilyumzhinov|Anna Ushenina|Quique Setién|Alexander Morozevich|Xu Yuhua|Natan Sharansky|
  Simen Agdestein|Kateryna Lahno|Viktorija Čmilytė-Nielsen|Yuri Averbakh|Jean-Christophe Yoccoz|Robert Hübner|
  Salomėja Zaksaitė|Nana Alexandria|Pendyala Harikrishna|Friðrik Ólafsson|Eros Riccio|Arkady Dvorkovich|
  Nana Dzagnidze|Étienne Bacrot|Pavel Eljanov|Leinier Domínguez|Dmitry Yakovenko|David Navara|Elina Danielian|
  Alexander Beliavsky|Natalia Pogonina|Evgeny Tomashevsky|Vlastimil Hort|Lajos Portisch|Alisä Ğällämevä|Monika Soćko|
  Vladimir Akopian|Almira Skripchenko|Wang Yue|Nikita Vitiugov|Sarasadat Khademalsharieh|Jacob Aagaard|Bu Xiangzhi|
  Nana Ioseliani|Valentina Gunina|Ivan Cheparinov|Lilit Mkrtchian|Alexey Dreev|Evgeny Alekseev|Tim Krabbé|
  Natalia Zhukova|John Nunn|Tatiana Kosintseva|Ulf Andersson|Radosław Wojtaszek|Borislav Ivkov|Sergei Movsesian|
  Gabriel Sargissian|Zhansaya Abdumalik|Joël Lautier|Jeff Sarwer|Arkadij Naiditsch|Vladislav Artemiev|Ashot Nadanian|
  Lev Alburt|Ljubomir Ljubojević|Irina Levitina|Marie Sebag|Stuart Conquest|Gunay Mammadzada|Nurgyul Salimova|
  Artur Yusupov|Lê Quang Liêm|Baadur Jobava|Bela Khotenashvili|Zurab Azmaiparashvili|Phiona Mutesi|Anna Zatonskih|
  Alla Kushnir|Oscar Panno|Dinara Saduakassova|Ahmed Adly|András Adorján|Zoltán Almási|Emil Sutovsky|
  Alexander Onischuk|Ekaterina Kovalevskaya|Alina Kashlinskaya|Jennifer Shahade|Valery Salov|Ivan Sokolov|Aryan Tari|
  Gennadi Sosonko|Mohammed Al-Modiahki|Andrey Esipenko|Nazí Paikidze|Nadezhda Kosintseva|Ketevan Arakhamia-Grant|
  Vladimir Malakhov|Ilya Smirin|Bob Ferguson|Alex Yermolinsky|Sergei Tiviakov|Yelena Dembo|Maxim Matlakov|
  Kirill Alekseenko|Anna Rudolf|Jaan Ehlvest|Lázaro Bruzón|Zdenko Kožul|Sopiko Guramishvili|Sergei Rublevsky|
  Kenneth Rogoff|Nino Batsiashvili|Hoang Thanh Trang|Alexander Ipatov|Smbat Lputian|Jiner Zhu|Vladislav Tkachiev|
  Liviu-Dieter Nisipeanu|Andrei Volokitin|Rafael Vaganian|Shen Yang|Laurent Fressinet|Roman Dzindzichashvili|
  Vadim Milov|Parham Maghsoodloo|Mikhail Gurevich|Daniel Fridman|Boris Gulko|Peter Heine Nielsen|Dorsa Derakhshani|
  Leonid Volkov|Zoltán Ribli|Ekaterina Atalık|Alexander Moiseenko|Evgeniy Najer|Suat Atalık|Artashes Minasian|
  Atousa Pourkashiyan|Anton Korobov|Nijat Abasov|Zakhar Yefymenko|Dana Reizniece-Ozola|Predrag Nikolić|
  Aleksej Aleksandrov|Ernesto Inarkiev|Li Chao|Salome Melia|Peng Zhaoqin`,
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
  Oliwia Kiołbasa|Sergei Zhigalko|Loek van Wely|Henrique Mecking|Francisco Vallejo Pons|Larry Christiansen|
  Mateusz Bartel|Andrei Sokolov|Evgeny Sveshnikov|Boško Abramović|Joel Benjamin|Péter Ács|Alexander Motylev|
  Bassem Amin|Sam Shankland|Tigran L. Petrosian|Rauf Mamedov|Ruan Lufei|Kiril Georgiev|Polina Shuvalova|Meri Arabidze|
  Gregory Kaidanov|Sergei Shipov|Jonathan Penrose|Nelly Aginian|Amin Tabatabaei|Leonid Yudasin|Carolina Luján|
  Vladimir Tukmakov|Eugenio Torre|Carissa Yip|Utut Adianto|Vantika Agrawal|Luke McShane|Faustino Oro|Oleg Romanishin|
  David Anton Guijarro|Nick de Firmian|Alexander Shabalov|Deysi Cori|Ann Matnadze Bujiashvili|Aleksander Delchev|
  Rani Hamid|Ľubomír Ftáčnik|Ivan Šarić|Bruno Parma|Lela Javakhishvili|Tatev Abrahamyan|Ni Hua|Yury Shulman|
  Olga Girya|Victor Bologan|Zhang Zhong|Evgeny Agrest|Laura Unuk|Alisa Marić|Florin Gheorghiu|Constantin Lupulescu|
  Igor Kurnosov|Alexander Chernin|Chithambaram Aravindh|Samuel Sevian|Josif Dorfman|Rustem Dautov|Boris Avrukh|
  Aleksandar Matanović|Tiger Hillarp Persson|Varuzhan Akobian|Alberto David|Elena Sedina|Volodar Murzin|
  Alexander Areshchenko|Vasilios Kotronias|Csaba Balogh|Guo Qi|Robert Hovhannisyan|Erald Dervishi|Ferenc Berkes|
  Iivo Nei|Levan Pantsulaia|Swaminathan Soumya|Maxim Rodshtein|Yury Dokhoian|Qin Kanying|Yuniesky Quesada|Lev Psakhis|
  Markus Ragger|Alexei Fedorov|Gadir Guseinov|Vladimir Potkin|Sabrina Vega Gutiérrez|Daniel Cámpora|Regina Pokorná|
  Milan Matulović|Pavel Tregubov|Thai Dai Van Nguyen|Jeffery Xiong|Yuzvendra Chahal|Nodirbek Yakubboev|Jana Bellin|
  Ildikó Mádl|Raymond Keene|Vadim Zvjaginsev|Dragan Šolak|Julio Granda|Matthias Blübaum|Murray Chandler|Anatoly Lein|
  Ray Robson|Michael Basman|Bartosz Soćko|Alexey Sarana|Jon Speelman|Boris Chatalbashev|Jon Ludvig Hammer|
  Yağız Kaan Erdoğmuş|Konstantin Sakaev|Yochanan Afek|Alexander Graf|Zaven Andriasian|Evgenij Ermenkov|Alexandr Fier|
  Eltaj Safarli|Konstantin Landa|Ticia Gara|Boris Alterman|Eduardas Rozentalis|Sanan Sjugirov|Nidjat Mamedov|
  Sergei Azarov|Yuri Balashov|Maria Kursova|Nisha Mohota|Aynur Sofiyeva|Zeinab Mamedyarova|Irina Bulmaga|
  Bojan Kurajica|Farid Abbasov|Shrook Wafa|Jovanka Houska|Aldo Zadrima|Květa Eretová|Joshua Waitzkin|
  Sabina-Francesca Foisor|Jonathan Mestel|Nils Grandelius|Alexander Donchenko|Iván Morovic|Tamir Nabaty|
  David Baramidze|Ye Jiangchuan|Dina Belenkaya|Jovana Rapport|Rubén Felgaer|Curt Hansen|Nataliya Buksa|
  Ulviyya Fataliyeva|Jan Gustafsson|Jóhann Hjartarson|Hannes Stefansson|Zoltan Gyimesi|Claudia Amura|
  Bartłomiej Macieja|Juan Manuel Bellón López|Emanuel Berg|Michał Krasenkow|Anna-Maria Botsari|Vasif Durarbayli|
  Anita Gara|Eva Repková|Sergey Dolmatov|Illia Nyzhnyk|Olga Alexandrova|Igor Kovalenko|Lidia Semenova|
  Walter Arencibia|Anna Sharevich|Vera Nebolsina|Dimitris Mastrovasilis|Inna Gaponenko|Gregory Serper|
  Sergey Fedorchuk|Yoshiharu Habu|Miguel Illescas|Irisberto Herrera|Arshak Petrosian|Vasil Spasov|Rusudan Goletiani|
  Zviad Izoria|Mitra Hejazipour|Duško Pavasovič|Vladislav Kovalev|Alexei Barsov|Jorge Cori|Mihai Suba|Zhou Jianchao|
  Miguel Quinteros|Giovanni Vescovi|Diego Flores|Kurt Hugo Schneider|Gordey Kolesov|Zhao Jun|Kacper Piorun|
  Mustafa Yılmaz|Anatoly Vaisser|Lothar Schmid|Heikki Westerinen|Irene Kharisma Sukandar|Yehuda Gruenfeld|
  Teodora Injac|Anna M. Sargsyan|Corina Peptan|Evgeniya Doluhanova|David Howell|Hans Ree|Michael Roiz|
  Roberto Cifuentes|Robert Kempiński|Nigel Davies|Karen Movsziszian|Agnieszka Brustman|Ivan Ivanišević|Mark Hebden|
  Joanna Dworakowska|Eduardo Iturrizaga|Viktor Láznička|Gilberto Milos|Jørn Sloth|Alexander Goldin|Jan Smeets|
  Werner Hug|Karina Ambartsumova|Bodhana Sivanandan|Kamilė Baginskaitė|Iván Faragó|Zenón Franco Ocampos|
  Nikola Padevsky|Huang Qian|Ketino Kachiani|Edvīns Ķeņģis|Hichem Hamdouchi|Mónica Calzetta Ruiz|Anna Akhsharumova|
  Ognjen Cvitan|Kübra Öztürk|Batkhuyagiin Möngöntuul|Iulija Osmak|Valentina Kozlovskaya|Evgenij Miroshnichenko|
  Tigran Gharamian|Yuriy Kuzubov|Lenka Ptáčníková|Yuriy Kryvoruchko|Adhiban Baskaran|Amir Bagheri|Hristos Banikas|
  Maritza Arribas Robaina|William Hartston|Hrant Melkumyan|Igor Miladinović|Olga Zimina|Sergey Volkov|Alice Lee|
  Anton Kovalyov|Xu Yuanyuan|Betül Cemre Yıldız|Hans Tikkanen|Timur Gareev|Pablo Ricardi|Mihail Marin|Erwin l'Ami|
  Zsuzsa Veroci|Andrei Istrățescu|Jonathan Tisdall|Maxime Lagarde|Margarita Voyska|Romain Édouard|Sophie Milliet|
  Georg Meier|Yannick Pelletier|Xu Jun|İldar İbrahimof|Leif Øgaard|Bachar Kouatly|Elshan Moradi|Vlastimil Babula|
  Igor Zaitsev|Anton Demchenko|Torkil Nielsen|Qiyu Zhou|Kjetil Aleksander Lie|Antonio Radić|Vladimir Chuchelov|
  Karina Cyfka|Bogdan Lalić|Andrew Soltis|Ivan Popov|Sandro Mareco|Barbara Hund|Vasik Rajlich|Nava Starr|Gawain Jones|
  Jana Jacková|Thomas Luther|Branko Damljanović|Normunds Miezis|Atanas Kolev|Govhar Beydullayeva|Włodzimierz Schmidt|
  Dariusz Świercz|Khanim Balajayeva|Keith Arkell|Alexander Baburin|Lev Gutman|Julio Kaplan|Tomi Nyback|
  Vladimir Burmakin|Ediz Gürel|Awonder Liang|Haik Martirosyan|Arturs Neikšāns|Mark Bluvshtein|Christopher Lutz|
  Helgi Ólafsson|Christian Bauer|David Paravyan|Maxim Dlugy|Klaus Darga|Ehsan Ghaem-Maghami|
  Gilberto Hernández Guerrero|Martha Fierro|Michele Godena|Irina Chelushkina|Berge Østenstad|Yona Kosashvili|
  Ian Rogers|Jonny Hector|Zuzana Hagarová|Ivan Radulov|Borki Predojević|Emre Can|Rafael Leitão|Nino Maisuradze|
  Borislava Borisova|Svetlana Petrenko|Šarūnas Šulskis|Viorel Iordăchescu|Adrian Mikhalchishin|Adriana Nikolova|
  Ante Brkić|Laura Rogule|Emilio Córdova Daza|Zurab Sturua|Mona Khaled|Salem Saleh|Nino Gurieli|Turkan Mamedyarova|
  Yuliya Shvayger|Mai Narva|Deimantė Daulytė-Cornette|Melissa Greeff|Martyn Kravtsiv|Vereslav Eingorn|
  Saidali Iuldachev|Mladen Palac|Vladimir Baklan|Dagnė Čiukšytė|Jaime Sunye Neto|Vladimir Epishin|Vadim Malakhatko|
  Jonathan Rowson|Alexander Riazantsev|Kaido Külaots|Grigoriy Oparin|Julian Hodgson|César Boutteville|
  Shamsiddin Vokhidov|Pablo Zarnicki|James Tarjan|Benjámin Gledura|John Leonard Watson|Petar Popović|
  Gertrude Baumstark|Mircea Pârligras|Tõnu Õim|Wang Pin|Jonathan Hawkins|Jolanta Zawadzka|Samvel Ter-Sahakyan|
  Robin van Kampen|Paul van der Sterren|Kateřina Němcová|Iva Videnova-Kuljasevic|Vitali Golod|Darmen Sadvakasov|
  Viktor Erdős|Robert Fontaine|Zhang Pengxiang|Mark Tseitlin|John van der Wiel|Essam El-Gindy|Matthew Sadler|
  Pavel Kotsur|Wang Lei|Szidonia Vajda|Vladislav Nevednichy|Katarina Blagojević|Aydın Süleymanlı|Carlos Bielicki|
  Alexandre Dgebuadze|Hanna Ereńska-Barlo|John Fedorowicz|Daniël Stellwagen|Friso Nijboer|Igor Glek|Bilel Bellahcene|
  Shohreh Bayat|Aleksandar Inđić|Dimitri Reinderman|Elizbar Ubilava|Harriet Hunt|Aleksandr Rakhmanov|
  Edith Keller-Herrmann|Helgi Grétarsson|Bogdan-Daniel Deac|Kevin Spraggett|Vlastimil Jansa|Marina Brunello|
  Sergio Mariotti|Aleksander Miśta|Daniel Dardha|Sebastian Bogner|Maria Manakova|Rasmus Svane|Sébastien Feller|
  Andy Woodward|Jeremy Silman|Mobina Alinasab|Valentina Golubenko|Margeir Pétursson|Igor Novikov|Murali Karthikeyan|
  Mikhail Antipov|Iweta Rajlich|Benjamin Bok|Joseph Gallagher|Slim Bouaziz|Kirill Shevchenko|Mária Ivánka|
  Aleksandra Maltsevskaya|Farrukh Amonatov|Klaus Bischoff|Rafał Antoniewski|Karsten Müller|Iván Salgado López|
  Alina l'Ami|Dmitry Gurevich|Daniela Nuțu-Gajić|Ioannis Nikolaidis|Alexander Ivanov|Maria Kouvatsou|
  Krikor Mekhitarian|Ventzislav Inkiov|Tamaz Gelashvili|Axel Bachmann|Vladimir Georgiev|Eric Hansen|Artur Kogan|
  Valery Chekhov|Petar Genov|Dražen Marović|Paulius Pultinevičius|Evgeny Postny|Kenny Solomon|Mahammad Muradli|
  André Diamant|Ilir Seitaj|Barış Esen|Chanda Sandipan|Maia Lomineishvili|Evgeny Romanov|József Pintér|Ralf Åkesson|
  Marina Makropoulou|Aleksandr Lenderman|Marta Litinskaya-Shul|Ekaterina Korbut|Olexandr Bortnyk|Shadi Paridar|
  Lara Stock|Ilaha Kadimova|Efstratios Grivas|Arman Pashikian|S.P. Sethuraman|Pouya Idani|Gaioz Nigalidze|
  Nikolai Krogius|Vlatko Kovačević|Alejandro Ramírez|Merab Gagunashvili|Rune Djurhuus|Namig Guliyev|Ján Plachetka|
  Zoltán Varga|Jacek Gdański|Ján Markoš|Kamil Dragun|Robert Zelčić|Grzegorz Gajewski|William Watson|Maria Gevorgyan|
  Daniele Vocaturo|Jacek Tomczak|Maria Velcheva|Frode Urkedal|Mikhail Umansky|Hans Olav Lahlum|Ye Rongguang|
  Artyom Timofeev|Jeroen Piket|Péter Prohászka|Andrey Zhigalko|Fiona Steil-Antoni|Zbyněk Hráček|Rinat Jumabayev|
  Michael Stean|Peter Biyiasas|Jan Smejkal|Maxim Turov|Wu Mingqian|Tomasz Markowski|Gennadi Timoshchenko|
  Fernando Peralta|Aldo Haïk|Petra Papp|Tea Lanchava|Corry Vreeken|Ziaur Rahman|Pranav Venkatesh|Eline Roebers|
  James Plaskett|John Emms|Igor Efimov|Guðmundur Sigurjónsson|Roman Prymula|Marc Andria Maurizzi|Dennis Wagner|
  Igor Khenkin|Andreas Dückstein|Paweł Czarnota|Alan Pichot|Manuel León Hoyos|Erik Blomqvist|Colin McNab|
  Vasily Yemelin|Valery Loginov|Klaudia Kulon|Eric Lobron|Marsel Efroimski|Murtas Kazhgaleyev|Helmut Pfleger|
  Li Shilong|Svetlana Prudnikova|Elvira Berend|Jón Loftur Árnason|Daniel Gormally|Slim Belkhodja|Róbert Ruck|
  Danyyil Dvirnyy|Verica Nedeljković|Kamil Mitoń|Hovhannes Gabuzyan|Dmitrij Kollars|Davor Palo|Zvonko Stanojoski|
  Anton Filippov|Stefan Kindermann|Erika Belle|Gil Popilski|Silvio Danailov|Mikhail Kobalia|Valeriy Neverov|
  Victor Mikhalevski|Leif Erlend Johannessen|Vidmantas Mališauskas|Robert Markuš|Pontus Carlsson|Ilmārs Starostīts|
  Frederik Svane|Friedrich Baumbach|Alon Greenfeld|Batchimeg Tuvshintugs|Alexander Galkin|Jean-Marc Degraeve|
  Kirill Stupak|Anupama Gokhale|Anastasia Bodnaruk|Davit Shengelia|Tal Shaked|Sergey Erenburg|Liu Shilan|
  Dmitry Kokarev|Giorgi Bagaturov|António Fernandes|Emir Dizdarević|Narmin Kazimova|Igor Lysyj|Vladimir Belov|
  Boris Grachev|Yaniet Marrero Lopez|Levan Aroshidze|Johan Salomon|Anjelina Belakovskaia|Aryan Chopra|
  Ramachandran Ramesh|Lilit Galojan|Hjörvar Steinn Grétarsson|Viesturs Meijers|Yair Kraidman|Siranush Andriasian|
  Guliskhan Nakhbayeva|P. V. Nandhidhaa|Vera Jürgens|M. R. Babu Lalith|Samay Raina|Giorgi Gel Giorgadze|Masha Klinova|
  Levon Babujian|Svetlana Matveeva|Rodolfo Tan Cardoso|Jesus Nogueiras|Irina Berezina|Silvia Alexieva|Ivar Bern|
  Medina Warda Aulia|Kateryna Dolzhykova|Milan Vukcevich|Nastassia Ziaziulkina|Wu Shaobin|Nargiz Umudova|
  Rodrigo Vásquez Schroder|Miodrag Todorčević|Aleksander Sznapik|Helgi Dam Ziska|Peter Wells|Michael Wilder|
  Erik van den Doel|Carlos Garcia Palermo|Torbjørn Ringdal Hansen|Yuri Vovk|Tom Wedberg|Hugo Spangenberg|Wang Yu|
  Adam Kuligowski|Meelis Kanep|Milan Vukić|Bhagyashree Thipsay|Nikolas Theodorou|Jonas Bjerre|Mikhail Ulibin|
  Alonso Zapata|Yelena Zayats|Zsóka Gaál|Yaacov Zilberman|Herman Claudius van Riemsdijk|Joanna Worek|Maksim Chigaev|
  Gulrukhbegim Tokhirjonova|Erika Sziva|Levente Vajda|Ariel Sorin|Nataša Bojković|Matthias Wahls|Homayoon Toufighi|
  Anne Haast|Luís Galego|Fliura Khasanova|Suzana Maksimović|Sam Palatnik|Margareta Mureșan|Julia Lebel-Arias|
  Jonathan Arnott|Jan Adamski|Khayala Abdulla|Rainer Knaak|Raimundo Garcia|Srđan Darmanović|Piotr Murdzia|
  Georgy Borisenko|Mariam Mkrtchyan|Katarzyna Toma|Jahongir Vahidov|Slavko Cicak|Glenn Flear|Dmitry Bocharov|
  Slavoljub Marjanović|Manuel Petrosyan|Māris Krakops|Temur Kuybokarov|Piotr Bobras|Jens Kristiansen|Thal Abergel|
  Aleksandr Volodin|Gennadi Zaichik|Marta Michna|Sébastien Mazé|Anastasia Avramidou|Jaime Santos Latasa|
  Eliška Richtrová|Reefat Bin-Sattar|Leya Garifullina|Dorian Rogozenko|Ljuba Kristol|Johan-Sebastian Christiansen|
  John Shaw|Daniel King|Abdulla Gadimbayli|Alik Gershon|Mihail Saltaev|Alexander Huzman|Aryam Abreu Delgado|
  Leon Luke Mendonca|Elena Fatalibekova|Olga Badelka|Nieves García Vicente|Lu Shanglei|Brigitte Burchardt|
  Elmar Magerramov|Azer Mirzoev|Tünde Csonkics|Alexandr Predke|Tornike Sanikidze|Kıvanç Haznedaroğlu|Denis Lazavik|
  Goran Dizdar|Vladimir Okhotnik|Tatjana Fomina|Larry Kaufman|Darja Kapš|Gisela Fischdick|Julio Becerra Rivero|
  Luca Shytaj|Gad Rechlis|Darcy Lima|Denise Frick|Valeriy Aveskulov|Hans-Joachim Hecht|Vahap Şanal|Sergei Makarichev|
  Nikola Spiridonov|Tatiana Kononenko|Peter Michalík|Kateryna Rohonyan|Nutakki Priyanka|Roman Slobodjan|Angela Borsuk|
  Krum Georgiev|Li Ruofan|Lisandra Teresa Ordaz Valdés|Spyridon Skembris|Tigran Kotanjian|Ioannis Papaioannou|
  Nikolaus Stanec|Anastasiya Karlovich|Julia Demina|Mikhail Rychagov|Ivana Maria Furtado|Jacob Murey|
  Dragoljub Jacimovic|Yanfeng An|Sune Berg Hansen|Sopiko Khukhashvili|Nadig Kruttika|Cemil Can Ali Marandi|
  Tomas Laurušas|Zoya Schleining|Morteza Mahjoub|Esther Epstein|Sergey Grigoriants|Albert Kapengut|Juzefs Petkēvičs|
  Stellan Brynell|Liuben Spassov|Ihor Samunenkov|Karen Grigoryan|Gulnar Mammadova|Hrvoje Stević|Luka Lenič|
  Einar Gausel|Ibrohim Hamroqulov|Cerdas Barus|Jorge Rubinetti|Firuza Velikhanli|Petar Velikov|Andrew Tang|
  Evgeny Vladimirov|Miyoko Watai|Lexy Ortega|Allan Stig Rasmussen|Susan Lalic|Zhang Xiaowen|Jilin Zhang|
  Jonathan Westerberg|Daniil Yuffa|Yge Visser|Mihaela Sandu|Yaroslav Zherebukh|Shahenda Wafa|Reynaldo Vera|
  Velimir Ivić|Irina Turova|Tatjana Vasilevich|Hayal Batur|Sheila Jackson|Keti Tsatsalashvili|Salvador Alonso|
  Grigory Sanakoev|Coen Zuidema|Aleksa Striković|Toms Kantans|Max Warmerdam|Andrzej Filipowicz|Felix Blohberger|
  Mohamed Haddouche|Zhai Mo|Gabor Kallai|Jan Werle|Iozefina Werle|Zhao Zong-Yuan|Bojan Vučković|Abraham Tolentino|
  Natalia Zdebska|Dávid Bérczes|Marc Narciso i Dublan|Matthieu Cornette|Anatoly Bannik|Zehra Topel|Anna Zozulia|
  Wen Yang|Igor-Alexandre Nataf|Anthony C. Kosten|Aleksey Grebnev|Nico Georgiadis|Vladimir Karasyov|Moussa Taleb|
  Paweł Jaracz|Mirjana Marić|Daria Voit|Marta Bartel|Anna Kantane|Hans Bouwmeester|Krystyna Dąbrowska|Farid Farjad|
  Rucha Pujari|Natalia Khoudgarian|Mohamed Tissir|Tibor Károlyi|Dejan Antić|Jana Schneider|
  Cristobal Henriquez Villagra|Evgeny Gleizerov|Natalia Straub|Nikola Sedlak|Carsten Høi|Bardiya Daneshvar|
  Edwin Bhend|Sabino Brunello|Tal Baron|Geurt Gijssen|Aimen Rizouk|Vitaly Kunin|Alina Bivol|Irina Gevorgyan|
  Zigurds Lanka|Tunde Onakoya|Inga Charkhalashvili|Abhimanyu Puranik|Volodymyr Onyshchuk|Olita Rause|Burkhard Malich|
  Luis Paulo Supi|Henrik Danielsen|Anna-Maja Kazarian|Mads Andersen|Héðinn Steingrímsson|Ralf Lau|Robert Gwaze|
  Martin Krämer|Paweł Blehm|Tatiana Melamed|Pavel Ponkratov|Tamaz Giorgadze|Mauricio Flores Ríos|Niina Koskela|
  Olha Kalinina|Paul Motwani|Ram Soffer|Anastasiya Savina|Anna Hahn|Bharath Subramaniyam|Łukasz Cyborowski|
  Andrey Filatov|Ildar Khairullin|Elena Lewuschkina|Zuzana Borosova|Marin Bosiočić|Dejan Bojkov|Jiří Štoček|
  Lars Karlsson|Yuri Gonzalez Vidal|Zirka Frometa Castillo|Amador Rodríguez Céspedes|Arik Braun|
  Athanasios Mastrovasilis|Rachel Crotto|Rumiana Gocheva|Ludmila Aslanian|Ennio Arlandi|Rakhil Eidelson|
  Stelios Halkias|Aman Hambleton|Valentin Iotov|Òscar de la Riva Aguado|Georg Mohr|Deep Sengupta|
  Konstantin Chernyshov|Mert Erdoğdu|Denis Khismatullin|José Eduardo Martínez Alcántara|Manuel Apicella|Gu Xiaobing|
  Shayesteh Ghader Pour|Wojciech Moranda|Amon Simutowe|Felipe El Debs|Valery Popov|Sarah Papp|Oleg Korneev|Igor Štohl|
  Alexandra Obolentseva|Giovanna Arbunic|Mikuláš Maník|Nóra Medvegy|Micheil Mtschedlischwili|Luben Popow|
  Juraj Nikolac|Beatriz Marinello|Semen Dvoirys|Jana Krivec|Michael Rohde|Oluwafemi Balogun|Alexei Bezgodov|
  Nafisa Muminova|Boris Savchenko|Ana Srebrnič|Ilze Bērziņa|Shojaat Ghane|Jan Michael Sprenger|Anda Šafranska|
  Judith Fuchs|Subbaraman Meenakshi|Genrieta Lagvilava|Pouria Darini|Omar Almeida Quintana|Ella Pitam|Sergey Smagin|
  Aarthie Ramaswamy|Bobby Cheng|Jayshree Khadilkar|Ferdinand Hellers|Robert Hess|Rohini Khadilkar|Hanna Marie Klek|
  Anastasia Sorokina|Susanto Megaranto|Juan Carlos González Zamora|Sabrina Latreche|Alexander Rustemov|
  Mykhaylo Oleksiyenko|Stanislav Savchenko|Yuri Drozdovskij|Niaz Murshed|Cemil Ağamaliyev|David Smerdon|Ni Shiqun|
  Dražen Sermek|Alvise Zichichi|Martin Mrva|Olav Sepp|Ding Yixin|Mikhail Tseitlin|Zhou Weiqi|Antonina Dragašević|
  Lothar Vogt|Sergey Zagrebelny|Oksana Vozovic|Tamāra Vilerte|Krzysztof Jakubowski|Thi Kim Phung Vo|Gerhard Hund|
  Dan Zoler|Lucas van Foreest|Alexander Zubarev|Štěpán Žilka|Vladimir Dimitrov|Monika Müller-Seps|Lisa Schut|
  Gulmira Dauletova|Vojtech Plat|Patrick Wolff|Francisco Trois|Florian Jenni|Throstur Thorhallsson|Marcin Kamiński|
  Jennifer Yu|Aleksandar Kovacevic|Beata Kądziołka|Bart Michiels|Yuanling Yuan|Csaba Horváth|Wang Rui|Wang Jue|
  Dragiša Blagojević|Chris Ward|Moriuchi Toshiyuki|Petr Hába|Arnaud Hauchard|Marisa Zuriel|Paul Velten|
  Francisco Javier Ochoa de Echagüen|Alfonso Romero Holmes|Viktor Gažík|Alicja Śliwicka|Kazybek Nogerbek|Sam Sloan|
  Federico Pérez Ponsa|József Horváth|Stewart Haslinger|François Fargère|Indira Bajt|Ilya Gurevich|Robert Kuczyński|
  Pavel Blatný|Constantin Ionescu|André Lombard|Michał Olszewski|Neil McDonald|Mónika Grábics|Jean Hébert|
  Božidar Ivanović|Gergely Antal|Meruert Kamalidenova|Gabriela Olărașu|Abhijit Kunte|Shant Sargsyan|Josef Přibyl|
  Nukhim Rashkovsky|Dragan Barlov|Alexandru Segal|Nicholas Pert|Éric Prié|Mirosława Litmanowicz|David Norwood|
  Joanna Majdan-Gajewska|Enver Bukić|Burak Fırat|Jules Moussard|Wang Zili|Andrey Makarov|Ayah Moaataz|
  Franciscus Kuijpers|Fernando Braga|Alua Nurman|Axel Rombaldoni|Tuduetso Sabure|David Levy|John Donaldson|
  Johanna Paasikangas-Tella|Benjamin Arvola Notkevich|Camila Colombo|Evgeniy Solozhenkin|Maria Fominykh|
  Wiktor Moskalenko|Tamás Bánusz|Niclas Huschenbeth|Triin Narva|Imre Balog|Vladimir Dobrov|Li Min Peng|
  Savitha Shri Baskar|Alvar Alonso Rosell|Kamran Shirazi|Sergey Kasparov|Diana Baciu|Henrijeta Konarkowska-Sokolov|
  Cécile Haussernot|Nilufar Yakubbaeva|Boris Kreiman|Alexander Kochyev|Juan Mario Gómez Esteban|
  Lance Henderson de La Fuente|Neelotpal Das|Fabian Döttling|Johan Hellsten|Christopher Repka|Ante Šarić|
  Veronika Exler|Silvino García Martínez|Diane Savereide|Jordi Magem Badals|Nikoletta Lakos|Bianca de Jong-Muhren|
  Fiona Sieber|Robert Aghasaryan|Julen Luis Arizmendi Martínez|Rolands Bērziņš|Valeri Beim|Jonathan Sarfati|
  Avetik Grigoryan|Neuris Delgado Ramírez|Vladimir Petkov|Janelle Mae Frayna|Marina Korneva|Anthony Saidy|
  Federico Manca|Josep Oms i Pallisé|Roman Dehtiarov|Anton Smirnov|Dinara Wagner|Petra Feibert|Nikola Đukić|
  Rogelio Antonio Jr.|Jesús de la Villa|Mika Karttunen|Petar Drenchev|Darko Anic|Miloš Perunović|
  Cristhian Cruz Sánchez|Roman Shogdzhiev|Andreas Heimann|Andrey Selivanov|Alexander Goloshchapov|Gong Qianyun|
  Ghazal Hakimifard|Ayan Allahverdiyeva|Bella Igla|Abdullah Al-Rakib|Rudik Makarian|Valeriane Gaprindashvili|
  Sergey Kudrin|Mahmood Lodhi|Vanik Zakaryan|Giorgi Kacheishvili|Julia Movsesian|Mesgen Amanov|Alexander Fishbein|
  Pavel Smirnov|Fidel Corrales Jiménez|Stuart Rachels|Miguel Farré Mallofré|Falko Bindrich|Liang Chong|
  Sachini Ranasinghe|Melikset Khachiyan|Ingūna Erneste|Ron Henley|Sahaj Grover|Leili Pärnpuu|Mohamad Naser Al Sayed|
  Eugene Perelshteyn|Vinay Bhat|Alisa Melekhina|Horst Rittner|Tamara Golovey|Ottomar Ladva|Mahri Geldiyeva|
  Aleksey Goganov|Viacheslav Dydyshko|Sebastian Siebrecht|S. L. Narayanan|Marat Dzhumaev|Bernardo Roselli|
  Leonid Kritz|Sipke Ernst|Ronen Lev|Anya Corke|Ángel Martín González|Tsegmed Batchuluun|Darryl Johansen|
  Jure Škoberne|Kiprian Berbatov|Geetha Narayanan Gopal|Sarai Sánchez Castillo|Avital Boruchovsky|Oswaldo Zambrana|
  Krisztián Szabó|Guillermo Vázquez Colmán|Ignacy Nowak|Slavko Dedić|Darius Zagorskis|Hayat Toubal|Martín Lorenzini|
  Dimitri Tyomkin|Anna Warakomska|Daan Brandenburg|Zeng Chongsheng|Pertti Lehikoinen|Vitaly Teterev|Wu Wenjin|
  Philip Short|Upi Darmayana Tamin|Gennadij Fish|Tunç Hamarat|Marek Vokáč|Abram Khasin|Bartłomiej Heberla|
  Vlad-Cristian Jianu|Lorenzo Lodici|Lars Monsen|Helmut Krausser|Yelena Ankudinova|Charlize Van Zyl|Jerzy Kostro|
  Lawrence Trent|Denis Yevseev|Camille De Seroux|Praveen Thipsay|Marcin Dziuba|Rudy Douven|Mariola Woźniak|
  Maria Nepeina-Leconte|Robert Cvek|Elham Amar|Karen Zapata|Marcin Tazbir|Josef Kupper|Marius Manolache|
  Guðfríður Lilja Grétarsdóttir|Machteld van Foreest|Gert Ligterink|Wouter Spoelman|Andrzej Mikołaj Dera|
  Vasanti Khadilkar|Gert Jan Timmerman|Sopio Gvetadze|Josefine Safarli|Nikola Mitkov|Yuri Yakovich|Tereza Rodshtein|
  Noël Studer|Petr Velička|Uzi Geller|Lea Nudelman|Philipp Schlosser|Roland Schmaltz|Ludmila Zaitseva|
  Irina Zakurdyaeva|Renier Vázquez|Robert Bellin|Dov Zifroni|Małgorzata Wiese-Jóźwiak|Kick Langeweg|
  Mirosław Grabarczyk|Jesse Kraai|Roeland Pruijssers|Dan Cramling|Vladimir Lazarev|Luka Budisavljević|
  Alejandro Hoffman|Michalina Rudzińska|Adrián García Conde|Michel Caillaud|Asma Houli|Katarzyna Adamowicz|Eran Liss|
  Leonid Yurtaev|Josep Manuel López Martínez|Pa Iniyan|László Gonda|Tanguy Ringoir|Mladen Muše|Marta García Martín|
  Elena-Luminița Cosma|Félix Izeta Txabarri|Vlatko Bogdanovski|Mikhail Shereshevsky|Artur Jakubiec|Miloš Pavlović|
  Vladimir Raičević|Lanita Stetsko|Tea Gueci|Tomáš Oral|Emil Anka|Alexander Bagrationi|Tihon Chernyaev|
  Andrii Maksymenko|Jan Šubelj|Nguyen Anh Khoi|Marcelo Tempone|Pascal Charbonneau|Gennadi Ginsburg|Spiridon Kapnisis|
  Tatiana Stepovaya|Duncan Suttles|Mukhiddin Madaminov|Michael Feygin|Nina Høiberg|Enamul Hossain|Ádám Kozák|
  Mária Porubszky-Angyalosine|Lars Bo Hansen|Jiří Lechtýnský|Tim Harding|Imre Héra|Adham Fawzy|Rıfat Bağırov|
  Mikael Agopov|Salvador Guerra Rivera|Zoltán Medvegy|Nikita Meshkovs|Ádám Horváth|Max Illingworth|
  Elizaveta Solozhenkina|Mircea-Sergiu Lupu|Ulvi Bajarani|Gilles Miralles|Alshaeby Boshra|Samy Shoker|
  Dimitri Danilovich Komarov|Anna Jakubowska|Nicolas Giffard|Radosław Jedynak|Tatiana Grabuzova|Attila Grószpéter|
  Aleksandr Shimanov|Krzysztof Pytel|Anđelija Stojanović|Inga Khurtsilava|Attila Czebe|Francesco Rambaldi|Ma Qun|
  Anni Katharina Laakmann|Frank de la Paz Perdomo|Jörg Hickl|Marjona Malikova|Daniel Alsina Leal|Viktoria Radeva|
  Gerald Hertneck|Swati Ghate|Viktoria Baškite|Thomas Pähtz|Sarhan Guliev|Magesh Chandran Panchanathan|Viktorija Ni|
  Georgios Makropoulos|Aleksandr Kharitonov|Yusnel Bacallao Alonso|Vladimir Feldman|Andrés Rodríguez Vila|
  Dina Kagramanov|Pauline Guichard|Jürgen Dueball|Beloslava Krasteva|Alexander Stripunsky|Gary Lane|
  José González García|Gabriel Schwartzman|Anastasiia Hnatyshyn|Surjeet Singh|Evgeny Pigusov|Carlos Matamoros Franco|
  Günther Möhring|Isan Reynaldo Ortiz Suárez|Emiliya Dshingarova|Michail Brodsky|Watu Kobese|Valentin Dragnev|
  Felix Levin|Heinz Liebert|Reinhart Fuchs|Valeri Filippov|Alojzije Janković|Bodda Pratyusha|Aryan Gholami|
  Péter Lukács|Cao Sang|Jergus Pechac|Ibro Šarić|António Antunes|Konstantine Shanava|Jakob Vang Glud|
  Antonios Pavlidis|Vasile Sănduleac|Axel Smith|Ronen Har-Zvi|Bator Sambuev|Atanas Kolarov|Alexander Berelovich|
  Ivo Donev|Nonna Karakashyan|Nilüfer Çınar Çorlulu|Ilana David Glaz|Ludmila Saunina|Katrīna Amerika|Sergey Galdunts|
  Miron Sher|Ara Minasian|Dimitris Anagnostopoulos|Jure Borišek|Mikhail Golubev|Tatiana Berlin|Tomáš Petrík|
  Deepan Chakkravarthy|Liang Jinrong|Lin Weiguo|Stefka Savova|Filiz Osmanodja|Lkhamsürengiin Myagmarsüren|
  Tigran Nalbandian|Anzel Solomons|Giorgi Margvelashvili|Ignatius Leong|Yuriy Ajrapetjan|Matej Šebenik|Amina Mezioud|
  Nadya Ortiz|Aydan Hojjatova|Luciana Morales Mendoza|Josip Rukavina|Peng Xiaomin|Hasan Abbasifar|Fouad El Taher|
  Tunveer Mohyuddin Gillani|Umida Omonova|Alexander Kovchan|Manuel Rivas Pastor|Christian Gabriel|Andrey Kavalyow|
  Shimon Kagan|Michael Prusikin|Vlasta Maček|Nomin-Erdene Davaademberel|Djakhangir Agaragimov|Ioan-Cristian Chirilă|
  Julia Ryjanova|Trajče Nedev|Farida Arouche|Faiq Hasanov|Katrin Aladjova|Inna Koren|Subramanian Arun Prasad|
  Raset Ziatdinow|Rita Varniene|Grażyna Szmacińska|Bragi Þorfinnsson|Thanh Tu Tran|Tian Tian|Juliana Terao|
  Andrey Vovk|Jozef Boey|Ruth Donnelly|Raj Tischbierek|Włodzimierz Jastrzębski|Yu Shaoteng|Peter Vavrák|
  Jesper Sondergaard Thybo|Thomas Ernst|Ramón Mateo|Matthew Turner|Andrei Shchekachev|Zala Urh|Anna Wagener|
  Katrine Tjølsen|Alexander Zubov|Julien Song|Francesco Sonis|Elżbieta Kowalska|George Botterill|Leon Voloshin|
  Andrei Murariu|Ingrid Dahl|Natacha Benmesbah|Jean-Noël Riff|Harry Schüssler|Dragan Kosić|Amir Zaibi|
  Alessandra Riegler|Gergely-Andras-Gyula Szabo|María del Pino García Padrón|Tuulikki Laesson|Václav Klaus Jr.|
  Svetlana Zainetdinova|Sergey Kalinichev|Davit Benidze|Twan Burg|Annie Wang|Valerij Zhuravliov|Mehrdad Ardeshi|
  Pawel Teclaf|Dénes Boros|David Friedgood|Jurij Zezulkin|Wong Meng Kong|Natalia Eremina|Xavier Vila Gazquez|
  Jan Ambrož|Cecile van der Merwe|Liubov Lysenko-Zhyltsova|Annett Wagner-Michel|Xiu Deshun|Pablo Lafuente|Arne Zwaig|
  Ilija Balinow|Vija Rožlapa|Alexis Cabrera|Alexandre Lesiège|Franciszek Borkowski|Deivy Vera Sigueñas|Cemil Gülbaş|
  Shinsaku Uesugi|Ragnar Hoen|Ori Kobo|Evgeny Zanan|Luis Bronstein|Petra Movsesjanová|Barbara Pernici|Tomáš Polák|
  Ružica Milosavljević|Xu Xiangyu|Martina Korenova|Gergana Peycheva|Rita Gramignani|Georgi Timochenko|Eduard Meduna|
  Diego Valerga|Ingrid Aliaga|Maka Purtseladze|Jakob Meister|Jonathan Levitt|Murray Campbell|
  Heleen van Arkel-de Greef|Zbigniew Pakleza|Mircea Pavlov|Fabien Libiszewski|José Carlos Ibarra Jerez|Bela Toth|
  Monika Tsõganova|Siniša Dražić|Gordana Marković|Alin Berescu|Buenaventura Villamayor|Rakshitta Ravi|Adrien Demuth|
  Michał Matuszewski|Bela Badea|Tibor Fogarasi|Bettina Trabert|Václav Finěk|Aramís Álvarez Pedraza|Rini Kuijf|
  Olivér Mihók|Wan Yunguo|Rashad Babaev|Martin Petrov|Stefan Đurić|Catarina Leite Oralova|Bernard Cafferty|
  James Howell|Goretti Angolikin|Aram Hakobyan|Nikita Petrov|Abdelrahman Hesham|Dušan Rajković|Mamikon Gharibyan|
  Kristýna Havlíková|Maria Horvath|Aleksandra Lach|Rodwell Makoto|Saša Martinović|Savva Vetokhin|Helen Milligan|
  Andrey Baryshpolets|Boban Bogosavljević|Lara Schulze|Lina Nassr|Ivan Schitco|Jean-Luc Seret|Marko Tratar|
  Aleksandra Kislova|Joara Chaves|Aksel Bu Kvaloy|Milan Draško|Yosra Alaa El Din|Liam Vrolijk|Gábor Papp|
  Aaron Summerscale|Marija Šibajeva|Yannick Gozzoli|Arthur Ssegwanyi|Nino Khomeriki|Rainer Buhmann|Andrei Belozerov|
  David Gavrilescu|Suneetha Wijesuriya|Eddy Scholl|Luca Moroni|Christine Flear|Thomas Beerdsen|Oleg Krivonosov|
  Evgeny Shtembuliak|Péter Horváth|Dennis de Vreugt|Ivy Claire Amoko|Jean-Pierre Le Roux|Prithu Gupta|Igor Naumkin|
  Elena Pîrțac|Peter Enders|Hovik Hayrapetyan|Yerisbel Miranda Llanes|Marija Petrovic|Elizaveta Malakhova|
  Ognjen Jovanić|Jean-Claude Letzelter|Mher Hovhanisian|Marc Santo-Roman|Youri Solodovnitchenko|Gabriela Antova|
  Sergey Ivanov|Afruza Khamdamova|Ovidiu Foișor|Zlatko Klarić|Roland Ekström|Dimitri Bunzmann|Leon Livaic|
  Olivier Renet|Jean-Luc Chabanon|Elina Groberman|Laura Stoeri|Masoud Mosadeghpour|Bruce Rind|Zahira El Ghabi|
  Bjørn Brinck-Claussen|Eckhard Schmittdiel|Lucas Brunner|Bai Jinshi|Georgii Arzumanian|Gert Schnider|
  Andrei Deviatkin|Teresa Canela Giménez|Igor Švõrjov|Vugar Asadli|Mária Grosch|Everaldo Matsuura|
  Francesco Scafarelli|Alexander Finkel|Anastasiya Rakhmangulova|Anna Shukhman|Jan-Christian Schröder|Espen Agdestein|
  Alexander Cherniaev|Marany Meyer|Sverre Heim|Conrad Holt|Jerzy Konikowski|Vasily Papin|Naira Agababean|
  Leonardo Costa|Vladimir Gurevich|Goran Čabrilo|Alexey Root|Tamara Klink|Liana Aghabekian|Shamima Akter Liza|
  Stefan Mohr|Brian Kelly|Pavlina Chilingirova|Carlos Daniel Albornoz Cabrera|Stamatis Kourkoulos-Arditis|Alexey Kim|
  Sharon Ellen Burtman|Mark Paragua|Veronika Schneider|Alejandra Guerrero Rodríguez|Klaus Klundt|Ioannis Papadopoulos|
  Baira Kovanova|Ali Farahat|Daria Charochkina|Luis Engel|Vladimir Hamițevici|Jaime Cuartas|
  Iman Hasan Mohammed Al-Rufaye|Barbara Jaracz|David Lariño Nieto|Daniil Lintchevski|Florian Handke|Lutz Espig|
  Uwe Bönsch|Susanna Gaboyan|Ivan Zemlyanskii|Lu Miaoyi|Kiran Manisha Mohanty|Melanie Ohme|Tomáš Likavský|Sue Maroroa|
  Pablo San Segundo Carrillo|Kristian Stuvik Holm|Ilga Kļaviņa|Tatiana Shadrina|Živilė Šarakauskienė|Dhyani Dave|
  Arkadi Rotstein|David Arutinian|Eldar Gasanov|Davor Rogić|Shushanna Sargsyan|Jurij Kruppa|Lasha Janjgava|
  Constanze Jahn|Nguyen Duc Hoa|Rena Graf|Fatos Muço|Ekaterini Pavlidou|Vaidas Sakalauskas|Sulennis Pina Vega|
  Milko Popčev|Vesmina Shikova|Olga Sukhareva|Siranush Ghukasyan|Marian Petrov|Juan Borges Mateos|
  Jorge Viterbo Ferreira|Sarma Sedleniece|Sriram Jha|Evgenija Ovod|Giang Nguyen|Artur Hennings|Ekaterina Borulya|
  Emma Guo|Mehak Gul|Leontxo García|Jordanka Belić|Margareth Olde|Arman Mikaelyan|Pablo Salinas Herrera|
  Vitālijs Samoļins|Arseniy Nesterov|Tarvo Seeman|Volodymyr Grabinsky|Salvador Gabriel Del Río Angelis|Guntars Antoms|
  Diptayan Ghosh|Denis Kadrić|Martin Kreuzer|Fernando Silva|Manuel Larrea|Fy Antenaina Rakotomaharo|
  Paula Andrea Rodriguez Rueda|Suchart Chaivichit|Chen De|Nathan Birnboim|Anna Styazhkina|Momchil Nikolov|
  Sina Movahed|Anthony Ker|Stepanka Mayer|Oliver Barbosa|Virginijus Grabliauskas|Carmen Voicu-Jagodzinsky|
  Jouni Yrjölä|Andrzej Sydor|Danitza Vázquez|George Mortimer Kramer|Darrian Robinson|Marek Hawełko|Klaudiusz Urban|
  Teresa Leyva|Vladimir Kirpichnikov|Łukasz Schreiber|András Flumbort|Fuad Alakbarov|Cor van Wijgerden|Ruud Janssen|
  Michel Jadoul|Eduard Prandstetter|Can Arduman|Ennio Contedini|Gina Lynne LoSasso|Marjan Kovačević|Paul Truong|
  Iolo Ceredig Jones|Adina-Maria Hamdouchi|Nicholas van der Nat|Ana Filipa Baptista|Anahita Zahedifar|Michael Bezold|
  Ayelen Martinez|Denizcan Temizkan|Jorge Gómez Baillo|Tomasz Warakomski|Arno Zude|Vanessa Feliciano|Adrian Negulescu|
  John-Paul Wallace|Sanja Vuksanovic|Dimitrije Bjelica|Joanna Barczyńska|Bjørn Tiller|Leandro Krysa|Roel van Duijn|
  Lars Schandorff|Michael Wiedenkeller|Adrien Leroy|Peter Winston|Merike Rõtova|Maksat Atabayev|Alfreda Hausner|
  Sergei Zjukin|Astra Klovāne|Aleksander Veingold|Zadok Domnitz|María Florencia Fernández|Davit Jojua|
  Gillmore Hoefdraad|Jurij Tihonov|Bolat Asanov|Gabriele Just|Heinz Wirthensohn|Fernando Visier Segovia|Lawrence Day|
  Natalia Titorenko|Aleksandar H Wohl|Alexandru Crișan|Annemarie Sylvia Meier|Fahim Mohammad|Linda Krūmiņa|
  Stephen J. Gordon|Gloria Nansubuga|Lovina Sylvia Chidi|Tatiana Voronova|Pavel Anisimov|Evgeny Vorobiov|
  Przemysław Gdański|Tong Yuanming|Michel Benoit|Itchak Radashkovich|Maksim Vavulin|Hannelore Weichert|Astra Goldmane|
  Israel Zilber`,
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
