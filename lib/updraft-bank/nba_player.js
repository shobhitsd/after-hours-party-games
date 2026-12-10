export default {
 id: 'nba_player',
 title: 'Name an NBA player',
 icon: '🏀',
 note: 'Past or present. Surnames often work.',
 people: true,
 common: `LeBron James|Michael Jordan|Kobe Bryant|Stephen Curry|Shaquille O'Neal|Kevin Durant|Magic Johnson|Larry Bird|
  Giannis Antetokounmpo|Luka Dončić|Kareem Abdul-Jabbar|Tim Duncan|Dwyane Wade|Kyrie Irving|James Harden|
  Russell Westbrook|Nikola Jokić|Anthony Davis|Kawhi Leonard|Allen Iverson|Dirk Nowitzki|Wilt Chamberlain|
  Bill Russell|Hakeem Olajuwon|Charles Barkley|Scottie Pippen|Dennis Rodman|Chris Paul|Carmelo Anthony|Klay Thompson|
  Draymond Green|Damian Lillard|Joel Embiid|Jayson Tatum|Derrick Rose|Dwight Howard|Kevin Garnett|Steve Nash|Yao Ming|
  Vince Carter|Tracy McGrady|Paul Pierce|Ray Allen|Tony Parker|Manu Ginóbili|Jimmy Butler|Devin Booker|
  Anthony Edwards|Ja Morant|Zion Williamson|Victor Wembanyama|Shai Gilgeous-Alexander|Trae Young|Paul George|
  Blake Griffin|Karl Malone|John Stockton|Patrick Ewing|David Robinson|Isiah Thomas|Julius Erving|Jason Kidd|
  Reggie Miller|Pau Gasol`,
 uncommon: `Oscar Robertson|Jerry West|Elgin Baylor|Moses Malone|Bob Cousy|John Havlicek|Pete Maravich|Kevin McHale|
  Robert Parish|James Worthy|Dominique Wilkins|Clyde Drexler|Gary Payton|Shawn Kemp|Alonzo Mourning|Dikembe Mutombo|
  Penny Hardaway|Grant Hill|Chris Webber|Chris Bosh|Amar'e Stoudemire|Rajon Rondo|Kevin Love|LaMarcus Aldridge|
  DeMar DeRozan|Kyle Lowry|John Wall|Bradley Beal|DeMarcus Cousins|Marc Gasol|Andre Iguodala|Lamar Odom|
  Metta World Peace|Ben Wallace|Rasheed Wallace|Chauncey Billups|Richard Hamilton|Robert Horry|Derek Fisher|
  Steve Kerr|Toni Kukoč|Horace Grant|Latrell Sprewell|Stephon Marbury|Baron Davis|Gilbert Arenas|Jeremy Lin|
  Donovan Mitchell|Jaylen Brown|Jamal Murray|Karl-Anthony Towns|Rudy Gobert|Bam Adebayo|Tyler Herro|Jalen Brunson|
  Tyrese Haliburton|Pascal Siakam|Domantas Sabonis|De'Aaron Fox|LaMelo Ball|Lonzo Ball|Brandon Ingram|
  Kristaps Porziņģis|Ben Simmons|Khris Middleton|Jrue Holiday|Brook Lopez|Al Horford|Marcus Smart|Andrew Wiggins|
  Jordan Poole|Zach LaVine|Chet Holmgren|Paolo Banchero|Cade Cunningham|Tyrese Maxey|Scottie Barnes|Evan Mobley|
  Julius Randle|Mikal Bridges|Austin Reaves|D'Angelo Russell|Kyle Kuzma|Bronny James|J.R. Smith|Tristan Thompson|
  JJ Redick|Jamal Crawford|Nate Robinson|Mike Conley|Zach Randolph|Joe Johnson|Deron Williams|Carlos Boozer|
  Peja Stojaković|Vlade Divac|Jason Williams|Shane Battier|Tyson Chandler|Shawn Marion|Jermaine O'Neal|Tim Hardaway|
  Chris Mullin|Muggsy Bogues|Spud Webb|Manute Bol|Larry Johnson|Charles Oakley|Bill Laimbeer|Joe Dumars|Bill Walton|
  Walt Frazier|Willis Reed|George Gervin|Rick Barry|Bob Pettit|George Mikan|Arvydas Sabonis|Dražen Petrović|Luol Deng|
  Joakim Noah|Kemba Walker|Isaiah Thomas|Andre Drummond|Victor Oladipo|Gordon Hayward|Serge Ibaka|Steven Adams|
  Ricky Rubio|Goran Dragić|Alperen Şengün|Lauri Markkanen|Franz Wagner|Jalen Williams|Fred VanVleet|CJ McCollum|
  Aaron Gordon|Alex Caruso|Rui Hachimura|Cooper Flagg|Patrick Beverley|JaVale McGee|Lance Stephenson|Kendrick Perkins|
  Brian Scalabrine|Kwame Brown|Greg Oden|Brandon Roy|Boban Marjanović|Tacko Fall|Bol Bol|Dell Curry|Seth Curry|
  Doc Rivers|Danny Ainge|Phil Jackson|Pat Riley|Jalen Rose|Kenny Smith|Rick Fox|A.C. Green|Michael Cooper|Byron Scott|
  Mark Jackson|Andrew Bynum|Andrew Bogut|DeAndre Jordan|Jalen Green|Darius Garland|RJ Barrett|OG Anunoby|Josh Hart|
  Deandre Ayton|Michael Porter Jr.|Jaren Jackson Jr.|Desmond Bane|Dejounte Murray|Josh Giddey|Dennis Schröder|
  Nikola Vučević|Derrick White|Dillon Brooks|Udonis Haslem|Mario Chalmers|Danny Green|Luc Longley|John Starks|
  Allan Houston|Antoine Walker|Glen Rice|Mitch Richmond|Kevin Johnson|Dave Cowens|Nate Archibald|Elvin Hayes|
  Wes Unseld|Earl Monroe|David Thompson|Sam Jones|Bernard King|Alex English|Kevin Martin|Mike Dunleavy Jr.|
  Gerald Green|Tyus Jones|Thanasis Antetokounmpo|Ayo Dosunmu|Mark Williams|Quentin Grimes|Precious Achiuwa|
  Corey Brewer|Chris Kaman|Ricky Davis|Malik Beasley|Austin Rivers|Alec Burks|Trey Lyles|Luke Kennard|
  Nickeil Alexander-Walker|Kevin Porter Jr.|Devonte' Graham|Isaiah Joe|Kris Dunn|Davion Mitchell|Cam Reddish|
  Saddiq Bey|Jared Sullinger|Kenyon Martin Jr.|Corey Kispert|Gradey Dick|Donovan Clingan|Rob Dillingham|
  Toumani Camara|Ron Holland|Santi Aldama|Scotty Pippen Jr.|Bones Hyland|Monte Morris|Naji Marshall|Haywood Highsmith|
  Jay Williams|Rodney Hood|Jeremy Lamb|Dennis Smith Jr.|Emmanuel Mudiay|Trey Burke|Mason Plumlee|Josh Okogie|
  Taurean Prince|Ish Smith|Kevin Knox|Josh Jackson|Al-Farouq Aminu|Kosta Koufos|Darren Collison|Corliss Williamson|
  Ben McLemore|Thomas Robinson|Derrick Williams|Jonny Flynn|Hasheem Thabeet|Adam Morrison|Sebastian Telfair|
  Nikoloz Tskitishvili|Earl Boykins|Jamaal Magloire|Kenny Thomas|Eddie Griffin|Michael Clarke Duncan|Michael Crichton|
  Edi Rama|Manny Pacquiao|Nick Nolte|Mahershala Ali|Jüri Ratas|Caitlyn Jenner|Jim Thorpe|James Naismith|
  Jackie Joyner-Kersee|Tom Selleck|Paul Robeson`,
 rare: `Tayshaun Prince|Michael Finley|Jason Terry|Elton Brand|Antawn Jamison|Jerry Stackhouse|Adrian Dantley|
  Dennis Johnson|Sidney Moncrief|Artis Gilmore|Bob McAdoo|Detlef Schrempf|Rik Smits|Hassan Whiteside|Jusuf Nurkić|
  Bogdan Bogdanović|Kentavious Caldwell-Pope|Bruce Brown|Yuta Watanabe|Montrezl Harrell|Nick Young|Matt Barnes|
  Glen Davis|Anthony Bennett|Darko Miličić|Michael Beasley|O.J. Mayo|Tyreke Evans|Jimmer Fredette|Lou Williams|
  Tony Allen|Josh Smith|Al Jefferson|Andrei Kirilenko|Mike Bibby|Chris Andersen|Shaun Livingston|Matthew Dellavedova|
  Hal Greer|Billy Cunningham|Lenny Wilkens|Jerry Lucas|Nate Thurmond|Dave DeBusschere|Dave Bing|Bob Lanier|
  Connie Hawkins|Dolph Schayes|Paul Arizin|Bill Sharman|Tom Heinsohn|K.C. Jones|Gail Goodrich|Jerry Sloan|Jo Jo White|
  Calvin Murphy|Rudy Tomjanovich|Spencer Haywood|Dan Issel|George McGinnis|Doug Collins|World B. Free|Maurice Lucas|
  Jack Sikma|Paul Westphal|Walter Davis|Marques Johnson|Bill Bradley|Jamaal Wilkes|Norm Nixon|Kurt Rambis|
  Mychal Thompson|Darryl Dawkins|Maurice Cheeks|Andrew Toney|Ralph Sampson|Mark Aguirre|Rolando Blackman|Tom Chambers|
  Xavier McDaniel|Mark Price|Brad Daugherty|Larry Nance|Ron Harper|Craig Ehlo|John Paxson|B.J. Armstrong|
  Bill Cartwright|Vinnie Johnson|Rick Mahorn|John Salley|Mark Eaton|Jeff Hornacek|Kevin Willis|Mookie Blaylock|
  Vernon Maxwell|Terry Porter|Clifford Robinson|Reggie Lewis|Chuck Person|Rex Chapman|Dan Majerle|Derrick Coleman|
  Kenny Anderson|Rod Strickland|Steve Smith|Nick Anderson|Dennis Scott|Brian Shaw|Glenn Robinson|Vin Baker|
  Sam Cassell|Jamal Mashburn|Christian Laettner|Juwan Howard|Joe Smith|Antonio McDyess|Nick Van Exel|Eddie Jones|
  Cedric Ceballos|Mario Elie|Avery Johnson|Sean Elliott|Dale Davis|Antonio Davis|Marcus Camby|Anthony Mason|
  Shareef Abdur-Rahim|Damon Stoudamire|Doug Christie|Theo Ratliff|Mahmoud Abdul-Rauf|Keith Van Horn|Kenyon Martin|
  Richard Jefferson|Shawn Bradley|Gheorghe Mureșan|Hedo Türkoğlu|Brad Miller|Bonzi Wells|Michael Redd|Cuttino Mobley|
  Steve Francis|Darius Miles|Quentin Richardson|Corey Maggette|Andre Miller|Larry Hughes|Jason Richardson|Luis Scola|
  Rafer Alston|Bruce Bowen|Stephen Jackson|Boris Diaw|Patty Mills|Josh Howard|Devin Harris|J.J. Barea|Caron Butler|
  Leandro Barbosa|Raja Bell|Channing Frye|David West|Trevor Ariza|Nenê|Ty Lawson|Danilo Gallinari|Kenneth Faried|
  Mehmet Okur|Paul Millsap|Kyle Korver|Derrick Favors|Nicolas Batum|Wesley Matthews|Gerald Wallace|Jeff Green|
  Rashard Lewis|Jameer Nelson|Marcin Gortat|Ryan Anderson|Mike Miller|Norris Cole|Duncan Robinson|Zydrunas Ilgauskas|
  Anderson Varejão|Mo Williams|Delonte West|Iman Shumpert|Timofey Mozgov|Larry Nance Jr.|Collin Sexton|Jarrett Allen|
  Avery Bradley|Jae Crowder|Terry Rozier|Payton Pritchard|Kirk Hinrich|Ben Gordon|Taj Gibson|Coby White|Jaden Ivey|
  Danny Granger|Roy Hibbert|George Hill|Myles Turner|Malcolm Brogdon|Jeff Teague|John Collins|Clint Capela|
  Miles Bridges|Brandon Miller|Jalen Suggs|Markelle Fultz|Tobias Harris|Evan Fournier|Kelly Oubre Jr.|Deni Avdija|
  Thaddeus Young|Nerlens Noel|Jahlil Okafor|Robert Covington|David Lee|Mitchell Robinson|Immanuel Quickley|
  Donte DiVincenzo|Spencer Dinwiddie|Caris LeVert|Cam Thomas|José Calderón|Andrea Bargnani|Jonas Valančiūnas|
  Norman Powell|Brandon Jennings|Monta Ellis|Jabari Parker|Bobby Portis|P.J. Tucker|Naz Reid|Jaden McDaniels|
  Luguentz Dort|Anfernee Simons|Scoot Henderson|Jerami Grant|Joe Ingles|Jordan Clarkson|Bojan Bogdanović|
  Harrison Barnes|Kevon Looney|Gary Payton II|Jonathan Kuminga|James Wiseman|Buddy Hield|Ivica Zubac|Marcus Morris|
  Markieff Morris|Rudy Gay|Keegan Murray|Malik Monk|Eric Bledsoe|Eric Gordon|Herbert Jones|Tim Hardaway Jr.|
  Christian Wood|Amen Thompson|Jabari Smith Jr.|Devin Vassell|Stephon Castle|Dylan Harper|Max Strus|Zach Edey|
  Reed Sheppard|Yi Jianlian|Enes Kanter Freedom|Zaza Pachulia|Dante Exum|Bismack Biyombo|Chandler Parsons|
  Hersey Hawkins|Sam Perkins|Buck Williams|Otis Thorpe|Dale Ellis|Terry Cummings|Michael Adams|Danny Manning|
  Tom Gugliotta|Isaiah Rider|Terrell Brandon|Wally Szczerbiak|Elden Campbell|Vinny Del Negro|Kerry Kittles|
  Bryant Reeves|Jayson Williams|Bobby Jackson|Brian Grant|Greg Ostertag|Bryon Russell|Dee Brown|Ron Mercer|Tim Thomas|
  Lindsey Hunter|Emeka Okafor|Eddy Curry|Michael Olowokandi|Sam Bowie|Ausar Thompson|Jalen Duren|Trey Murphy III|
  Dereck Lively II|Bennedict Mathurin|Andrew Nembhard|Obi Toppin|Jalen Johnson|Zaccharie Risacher|Alex Sarr|
  Kon Knueppel|Ace Bailey|VJ Edgecombe|Kostas Antetokounmpo|Luke Kornet|Neemias Queta|Xavier Tillman|Jordan Walsh|
  Baylor Scheierman|Jericho Sims|Cameron Payne|Pelle Larsson|Thomas Bryant|Kyle Anderson|Max Christie|Jaxson Hayes|
  Lonnie Walker IV|Wenyen Gabriel|Talen Horton-Tucker|Jordan Hill|Ed Davis|Wesley Johnson|Xavier Henry|Ronny Turiaf|
  Brian Cook|Chris Mihm|Vladimir Radmanović|Mark Madsen|Slava Medvedenko|Sedale Threatt|Happy Hairston|Jim McMillian|
  Frank Selvy|Keith Erickson|Nemanja Bjelica|Juan Toscano-Anderson|Damion Lee|Eric Paschall|Glenn Robinson III|
  Willie Cauley-Stein|Marquese Chriss|Quinn Cook|Jordan Bell|Patrick McCaw|Ian Clark|Marreese Speights|Brandon Rush|
  Jarrett Jack|Carl Landry|Kelenna Azubuike|Anthony Morrow|C.J. Watson|Troy Murphy|Billy Owens|Clifford Ray|Al Attles|
  Jeff Mullins|Tom Meschery|Andre Jackson Jr.|John Henson|Tony Snell|Thon Maker|Mirza Teletović|Jerryd Bayless|
  Brandon Knight|Charlie Villanueva|Desmond Mason|Ervin Johnson|Junior Bridgeman|Jon McGlocklin|Brian Winters|
  Quinn Buckner|Delon Wright|Landry Shamet|Noah Clowney|Day'Ron Sharpe|Rondae Hollis-Jefferson|Allen Crabbe|
  Trevor Booker|MarShon Brooks|Reggie Evans|Chris Douglas-Roberts|Terrence Williams|Chris Morris|Albert King|
  Ochai Agbaji|Chris Boucher|Khem Birch|Malachi Flynn|Patrick Patterson|Greivis Vásquez|Mike James|Alvin Williams|
  Oliver Miller|C.J. Miles|Lucas Nogueira|Bruno Caboclo|Stanley Johnson|Dalano Banton|Guerschon Yabusele|Paul Reed|
  Danuel House Jr.|Georges Niang|Shake Milton|Furkan Korkmaz|Mike Scott|Willie Green|Matt Geiger|
  Clarence Weatherspoon|Armen Gilliam|Caldwell Jones|Steve Mix|Luke Jackson|Wali Jones|Anthony Black|Tre Jones|
  Zach Collins|Doug McDermott|Bryn Forbes|Nazr Mohammed|Speedy Claxton|Danny Ferry|Cam Whitmore|Aaron Holiday|
  Josh Green|Reggie Bullock|Torrey Craig|Juancho Hernangómez|Frank Kaminsky|Richaun Holmes|Walt Williams|Reggie Theus|
  Maurice Harkless|Joel Przybilla|Juan Dixon|Tre Mann|Hamidou Diallo|Mike Muscala|Earl Watson|Antonio Daniels|
  Shabazz Muhammad|Randy Foye|Yves Missi|Jordan Hawkins|GG Jackson|Ziaire Williams|Lorenzen Wright|Stromile Swift|
  Juan Carlos Navarro|Jodie Meeks|Jarace Walker|Isaiah Jackson|Jalen Smith|Austin Croshere|Derrick McKey|Travis Best|
  Clark Kellogg|Stacey Augmon|Nick Richards|Gerald Henderson|Ramon Sessions|D.J. Augustin|Sean May|Darrell Armstrong|
  Javonte Green|Bill Wennington|Stacey King|Craig Hodges|Isaac Okoro|Ty Jerome|Hot Rod Williams|Kevin Seraphin|
  Etan Thomas|Pervis Ellison|Harvey Grant|Chris Ford|Walter McCarty|Bob Beamon|J. Cole|Marion Jones|Kane|Jim Brown|
  Brittney Griner|Babe Didrikson Zaharias|Paul Wight|Franz Vranitzky|2 Chainz|Miloš Teodosić|Avery Brundage|
  Uļjana Semjonova|Sergei Belov|Rafer Johnson|Diana Taurasi|Sue Bird|Kevin Nash|Dejan Bodiroga|Aleksandar Đorđević|
  Lisa Leslie|John Wooden|Šarūnas Jasikevičius|Alexey Shved|Elsa Hosk|Álex Abrines|Red Auerbach|Marc Blucas|
  Lauren Jackson|Mirza Delibašić|Oscar Schmidt|Candace Parker|Sergio Llull|Rimas Kurtinaitis|Kevin Peter Hall|
  Jorge Garbajosa|Sinbad|Bubba Smith|Darren Randolph|Sergio Rodríguez|David Andersen|Dražen Dalipagić|Ron Wyden|
  Krešimir Ćosić|Tornike Shengelia|Jan Veselý|Becky Hammon|Arne Duncan|Juan Luis Cipriani Thorne|Nikos Galis|
  Chuck Connors|Ramūnas Šiškauskas|Olga Fikotová|Felipe Reyes|Željko Obradović|Mario Hezonja|Nando de Colo|
  Viktor Khryapa|Linas Kleiza|Darius Songaila|Kšyštof Lavrinovič|Sergei Monia|Pero Antić|Ronald D. Moore|
  Luis González Macchi|Thodoris Papaloukas|FM-2030|Petteri Koponen|Jason Kapono|Master P|Preguinho|Jonas Jerebko|
  Gianluca Basile|Dušan Ivković|Jason Collins|Esther Vergeer|Micheline Ostermeyer|Chuck Daly|Pablo Prigioni|
  Raül López|Vassilis Spanoulis|Radivoj Korać|Mike Conley Jr.|Dino Meneghin|Rick Carlisle|Romeo Miller|
  Renaldas Seibutis|Nikos Zisis|Vitaly Fridzon|Sasha Kaun|Darjuš Lavrinovič|Igor Rakočević|Tamika Catchings|
  Jonas Mačiulis|Sheryl Swoopes|Seimone Augustus|Tony Trabert|Helen Stephens|Dimitris Diamantidis|Fernando Martín|
  Jānis Krūmiņš|Víctor Claver|Sylvia Fowles|James Jones|Phil Heath|Walter Herrmann|Fernando San Emeterio|Joel Anthony|
  Alexander Belov|Brandon Bass|Velimir Perasović|Nick Calathes|Larry Brown|Nemanja Nedović|Zoran Dragić|Issa Hayatou|
  Angéla Németh|Jure Zdovc|Chase Budinger|Tina Charles|Andrés Mazali|Zoran Planinić|Tibor Pleiß|Teresa Edwards|
  Fran Vázquez|Shad Gaspard|Semih Erden|Alexander Gomelsky|Arik Einstein|Sergey Karasev|Željko Rebrača|
  Marcus Morris Sr.|Maya Moore|Randy Matson|Breanna Stewart|Juan Antonio San Epifanio|Rodrigue Beaubois|Hanno Möttölä|
  Gregor Fučka|Predrag Danilović|Žan Tabak|Elena Delle Donne|Robertas Javtokas|Jaka Lakovič|Kazuyuki Kyoya|
  Šárka Kašpárková|Dawn Staley|Svetislav Pešić|Anne Donovan|Sofoklis Schortsanitis|Sani Bečirović|
  Panagiotis Giannakis|Gustavo Ayón|Lindsay Whalen|Vladimir Štimac|Miroslav Raduljica|Ante Tomić|Milan Mačvan|
  Carlos Jiménez|Mindaugas Kuzminskas|David Blatt|Rick Adelman|Anton Ponkrashov|Boštjan Nachbar|Sandrine Gruda|
  Facundo Campazzo|Robert Archibald|Álex Mumbrú|Dean Smith|Thomas Heurtel|Alex Acker|Mantas Kalnietis|Roko Ukić|
  DeLisha Milton-Jones|Jon Robert Holden|Antoine Rigaudeau|Vince Boryla|Stephane Lasme|Darrall Imhoff|Jorge González|
  Luigi Datome|Emma Meesseman|Katie Smith|Céline Dumerc|Sonja Vasić|Salah Mejri|Nathan Jawai|Cesare Rubini|Mike Brown|
  Eurelijus Žukauskas|Anthony Parker|Mirsad Türkcan|Pat Conroy|Andrew Albicy|Tyronn Lue|Shabazz Napier|Alex Groza|
  Penny Taylor|Angel McCoughtry|Maria Stepanova|Marty Riessen|Joe Bryant|Ken Howard|Paulius Jankūnas|Alba Torrens|
  Marko Jarić|Andreas Glyniadakis|Maciej Lampe|Andrey Vorontsevich|Ralph Beard|Evgeny Voronov|Žarko Paspalj|
  Austin Daye|Tina Thompson|Jiří Welsch|Terry Dischinger|Ivo Daneu|Anthony Randolph|Bob Knight|Alan Anderson|
  Don Barksdale|Bo McCalebb|Marko Popović|Carlos Arroyo|Wayne Ellington|Saulius Štombergas|Hortência Marcari|
  Mike D'Antoni|Primož Brezec|Ted Cassidy|Valdemaras Chomičius|Tyler Zeller|Dragan Kićanović|Erazem Lorbek|
  Stefan Marković|Ognjen Kuzmić|Saša Obradović|Ivan Edeshko|Zoran Slavnić|Brittany Bowe|Alexis Ajinça|Tiit Sokk|
  Cynthia Cooper-Dyke|Nancy Lieberman|Jeffery Taylor|Scott Brooks|Jake Tsakalidis|Lazaros Papadopoulos|
  Yannis Bourousis|James L. Jones|Antonis Fotsis|Víctor Sada|Big Cass|Modestas Paulauskas|Cliff Barker|Antoine Diot|
  Nicolò Melli|Dmitry Khvostov|Lynette Woodard|Dorell Wright|Sandy Brondello|Semyon Antonov|Jason Smith|
  Denis Marconato|Frank Lubin|Nathaniel Cartmell|Louis Amundson|Ilmar Kullam|Simas Jasaitis|John Kundla|
  Joffrey Lauvergne|Ettore Messina|Marko Tomas|Dejan Tomašević|Aleksandar Petrović|Matthew Nielsen|Artūras Karnišovas|
  Nikola Vujčić|İbrahim Kutluay|Yekaterina Lisina|Terrell Owens|Frédéric Weis|Vladimir Tkachenko|Zoran Savić|
  Kostas Papanikolaou|Bob Boozer|Martin Müürsepp|Ekpe Udoh|Svetlana Abrosimova|Garrett Temple|Adrian Smith|Earl Clark|
  Jonas Kazlauskas|Cheryl Miller|Robin Benzing|Rimantas Kaukėnas|Anne-Marie Colchen|Cole Aldrich|Sasu Salin|
  Abby Bishop|Dante Cunningham|Bob Gibson|Axel Hervelle|Marcus Banks|Alzhan Zharmukhamedov|Jaycee Carroll|
  Marcus Hurley|Swin Cash|Maria Kwaśniewska|Walt Davis|Michele Timms|Duško Ivanović|Kristi Harrower|James Johnson|
  Ádám Hanga|Nikola Prkačin|Arvydas Macijauskas|Juan Ignacio Sánchez|Gerald Henderson Jr.|Novica Veličković|
  Tyler Hansbrough|Berni Rodríguez|Paul Sarbanes|John Amaechi|Florent Piétrus|Yolanda Griffith|Ricardo Arjona|
  Denton Cooley|Sergio Scariolo|Romain Sato|Michael Batiste|Mickaël Gelabale|Tomas Masiulis|Nick Chinlund|Pat Summitt|
  Pablo Laso|Rubén Wolkowyski|Giorgos Printezis|Ilona Korstin|Antonija Mišura|Lusia Harris|Chucky Atkins|
  Miles Plumlee|Mikhail Korkia|James Bausch|Didier Mbenga|Ralph Bishop|Maceo Baston|Sergei Bazarevich|Stefan Jović|
  Bob Kurland|Valériane Ayayi|Axel Toupane|Gianmarco Pozzecco|Krunoslav Simon|Mike Malone|Rod Hundley|Léo Westermann|
  Dahntay Jones|Kenny Rollins|Krešimir Lončar|Cory Higgins|László Nagy|Giorgi Shermadini|Fabien Causeur|Joe Kleine|
  Aleksey Savrasenko|Belinda Snell|Vilis Krištopans|Valeri Tikhonenko|Mirza Begić|Kostas Sloukas|Miha Zupan|
  Andro Knego|Mitch Kupchak|Endéné Miyem|Furkan Aldemir|Jeff Ayres|Luke Babbitt|Jérôme Moïso|Giacomo Galanda|
  Bogdan Tanjević|Sam Van Rossom|Martynas Andriuškevičius|Quincy Acy|Trajan Langdon|Liz Cambage|Alexander Volkov|
  Cappie Pondexter|Kyrylo Fesenko|Amaury Pasos|Meyers Leonard|Ime Udoka|Damjan Rudež|Pops Mensah-Bonsu|
  Damir Mulaomerović|George Karl|Milica Dabović|Kaspars Kambala|Sam Balter|Andrew Goudelock|Skylar Diggins-Smith|
  Marina Kuzina|Otar Korkia|Jon Leuer|Zurab Sakandelidze|Len Bias|Erin Phillips|Bryant Dunston|Kyle Singler|
  Nneka Ogwumike|Stefan Birčević|Damir Markota|Žarko Varajić|Ikechukwa Somotochukwa Diogu|James Anderson|Jānis Blūms`,
 deep: `Ed Macauley|Slater Martin|Vern Mikkelsen|Jim Pollard|Clyde Lovellette|Bob Davies|Bobby Wanzer|Arnie Risen|
  Harry Gallatin|Dick McGuire|Carl Braun|Andy Phillip|Joe Fulks|Neil Johnston|Cliff Hagan|Maurice Stokes|Jack Twyman|
  Tom Gola|Guy Rodgers|Chet Walker|Richie Guerin|Bailey Howell|Walt Bellamy|Gus Johnson|Zelmo Beaty|Earl Lloyd|
  Chuck Cooper|Nat Clifton|Satch Sanders|Frank Ramsey|Don Nelson|Wayne Embry|Rudy LaRusso|Bob Love|Norm Van Lier|
  Lou Hudson|Paul Silas|Don Chaney|Bob Dandridge|Bobby Jones|Gus Williams|Fred Brown|Alvan Adams|Dick Barnett|
  Phil Chenier|Randy Smith|Ernie DiGregorio|Austin Carr|Sidney Wicks|Geoff Petrie|Otis Birdsong|Larry Kenon|
  James Silas|Dan Roundfield|John Drew|Derek Harper|Kiki VanDeWeghe|Fat Lever|Calvin Natt|Ricky Pierce|Paul Pressey|
  James Edwards|Thurl Bailey|Darrell Griffith|Sleepy Floyd|Purvis Short|Joe Barry Carroll|Jerome Kersey|
  Kevin Duckworth|Cedric Maxwell|M.L. Carr|Michael Ray Richardson|Gerald Wilkins|Wayman Tisdale|Herb Williams|
  Jeff Malone|Jeff Ruland|Kelly Tripucka|Kendall Gill|Johnny Dawkins|Mike Gminski|Alvin Robertson|Eddie Johnson|
  Šarūnas Marčiulionis|Pooh Richardson|Sherman Douglas|Rony Seikaly|Scott Skiles|Nate McMillan|Jim Jackson|
  Bobby Hurley|Kurt Thomas|Charlie Ward|Greg Anthony|P.J. Brown|Tyrone Hill|George Lynch|Eric Snow|Aaron McKie|
  LaPhonso Ellis|Raef LaFrentz|Calbert Cheaney|Scot Pollard|Dino Rađa|Dana Barros|Bison Dele|Olden Polynice|
  Donyell Marshall|Erick Dampier|Adonal Foyle|Bimbo Coles|Aaron Brooks|Brent Barry|Malik Rose|Fabricio Oberto|
  Matt Bonner|Tiago Splitter|Gary Neal|DeJuan Blair|DeShawn Stevenson|Brendan Haywood|Jared Dudley|Robin Lopez|
  Wilson Chandler|Arron Afflalo|Matt Harpring|Ronnie Brewer|Rudy Fernández|Thabo Sefolosha|Nick Collison|Luke Ridnour|
  Mickaël Piétrus|Courtney Lee|James Posey|Josh Richardson|Justise Winslow|Kendrick Nunn|Daniel Gibson|Drew Gooden|
  J.J. Hickson|Dion Waiters|Eddie House|Leon Powe|Kelly Olynyk|Robert Williams|Grant Williams|Sam Hauser|
  Andrés Nocioni|Omer Asik|Nikola Mirotić|Patrick Williams|Rodney Stuckey|Greg Monroe|Reggie Jackson|Isaiah Stewart|
  Jamaal Tinsley|Al Harrington|T.J. Warren|T.J. McConnell|Aaron Nesmith|Marvin Williams|DeMarre Carroll|Kent Bazemore|
  De'Andre Hunter|Dyson Daniels|Onyeka Okongwu|Raymond Felton|Michael Kidd-Gilchrist|Cody Zeller|P.J. Washington|
  Wendell Carter Jr.|Cole Anthony|Jonathan Isaac|Mo Bamba|Terrence Ross|Elfrid Payton|Andray Blatche|Otto Porter Jr.|
  Bilal Coulibaly|Samuel Dalembert|Evan Turner|Spencer Hawes|Michael Carter-Williams|Dario Šarić|Matisse Thybulle|
  De'Anthony Melton|Jared McCain|Landry Fields|Isaiah Hartenstein|Miles McBride|Nenad Krstić|Kris Humphries|
  Joe Harris|Nic Claxton|Cameron Johnson|Morris Peterson|Amir Johnson|Gary Trent Jr.|Jakob Poeltl|Ersan İlyasova|
  Larry Sanders|Pat Connaughton|Grayson Allen|Nikola Peković|Andre Roberson|Cason Wallace|Aaron Wiggins|
  Shaedon Sharpe|Royce O'Neale|Walker Kessler|Keyonte George|Gary Harris|Will Barton|Christian Braun|Peyton Watson|
  Andris Biedriņš|Festus Ezeli|Moses Moody|Brandin Podziemski|Trayce Jackson-Davis|Terance Mann|Sasha Vujačić|
  Luke Walton|Jordan Farmar|Shannon Brown|Steve Blake|Jarred Vanderbilt|Dalton Knecht|Smush Parker|Devean George|
  Marvin Bagley III|Kevin Huerter|Brandon Clarke|Jaylen Wells|Jose Alvarado|Dorian Finney-Smith|Daniel Gafford|
  Dwight Powell|Maxi Kleber|Tari Eason|Keldon Johnson|Jeremy Sochan|Jaime Jaquez Jr.|Caleb Martin|Gabe Vincent|
  Kel'el Ware|Nikola Jović|Matas Buzelis|Wang Zhizhi|Carlos Delfino|Daniel Theis|Moritz Wagner|Beno Udrih|
  Rasho Nesterović|Dāvis Bertāns|Marco Belinelli|Cory Joseph|Aron Baynes|Gorgui Dieng|Luc Mbah a Moute|Hamed Haddadi|
  Omri Casspi|Cedi Osman|Alex Len|Killian Hayes|Frank Ntilikina|Sim Bhullar|Tomáš Satoranský|Goga Bitadze|
  Tristan da Silva|Jett Howard|Julian Champagnie|Malaki Branham|Blake Wesley|Roger Mason Jr.|Will Perdue|J.R. Reid|
  Willie Anderson|Mike Mitchell|Johnny Moore|Billy Paultz|Jae'Sean Tate|Terrence Jones|Donatas Motiejūnas|Bob Sura|
  Moochie Norris|Rodney McCray|Lewis Lloyd|Robert Reid|Mike Newlin|John Lucas|Roy Tarpley|Brad Davis|James Donaldson|
  Zeke Nnaji|Voshon Lenard|Bryant Stith|Amir Coffey|Ryan Gomes|Al Thornton|Quinton Ross|Keyon Dooling|Jeff McInnis|
  Eric Piatkowski|Loy Vaught|Lamond Murray|Ken Norman|Charles Smith|Benoit Benjamin|Swen Nater|Ryan Dunn|Oso Ighodaro|
  Dragan Bender|Tyler Ulis|Wesley Person|Dick Van Arsdale|Charlie Scott|Gar Heard|Marcus Thornton|Jason Thompson|
  Lionel Simmons|LaSalle Thompson|Sam Lacey|Scott Wedman|Phil Ford|Travis Outlaw|Martell Webster|Ruben Patterson|
  Jim Paxson|Lionel Hollins|Bob Gross|Isaiah Collier|Cody Williams|Taylor Hendricks|Gordan Giriček|Howard Eisley|
  Shandon Anderson|Antoine Carr|Adam Keefe|Rickey Green|Blue Edwards|Truck Robinson|Kenrich Williams|Ajay Mitchell|
  Ousmane Dieng|Jaylin Williams|Darius Bazley|Terrance Ferguson|Eric Maynor|Daequan Cook|Chris Wilcox|Robert Swift|
  Lonnie Shelton|Bob Rule|Jordan McLaughlin|Troy Hudson|Trenton Hassell|Doug West|Tony Campbell|Sam Mitchell|
  E'Twaun Moore|Solomon Hill|David Wesley|Vince Williams Jr.|John Konchar|JaMychal Green|Darrell Arthur|Hakim Warrick|
  Michael Dickerson|Othella Harrington|Simone Fontecchio|Marcus Sasser|Langston Galloway|Svi Mykhailiuk|Will Bynum|
  Jason Maxiell|Terry Tyler|Justin Holiday|Ian Mahinmi|T.J. Ford|Jeff Foster|Vern Fleming|Billy Knight|Josh Childress|
  Tree Rollins|Bo Outlaw|Pat Garrity|Tyrus Thomas|John Salmons|Marcus Fizer|Jud Buechler|Randy Brown|Scott Williams|
  Orlando Woolridge|Quintin Dailey|Tom Boerwinkle|Dave Corzine|Dean Wade|Sam Merrill|Craig Porter Jr.|Sasha Pavlović|
  Brevin Knight|Bingo Smith|Campy Russell|Jim Chones|Bub Carrington|Kyshawn George|Jordan Crawford|Jarvis Hayes|
  Kevin Grevey|Kevin Loughery|Jack Marin|Larry Siegfried|Eric Williams|Tony Battie|Mark Blount|Semi Ojeleye|
  Romeo Langford|Kenny Sailors|Max Zaslofsky|Bones McKinney|Jim Loscutoff|Gene Shue|Johnny Kerr|Larry Costello|
  Hot Rod Hundley|Tom Hawkins|Leroy Ellis|Archie Clark|Keith Smart|Steve Alford|Danny Schayes|Kenny Walker|
  Kevin Gamble|Heiko Schaffartzik|Jannero Pargo|Igors Miglinieks|James Augustine|Patrick Femerling|Raško Katić|
  Mel Daniels|Malcolm Delaney|Mateusz Ponitka|Lucious Jackson|Laia Palau|Tomas Delininkaitis|Pierluigi Marzorati|
  Anastasiya Verameyenka|Stojko Vranković|Kyle O'Quinn|Jerry Buss|Arijan Komazec|Mindaugas Žukauskas|Nikola Lončar|
  Joel Freeland|Francisco García|Anna Cruz|Dalibor Bagarić|Edo Murić|Suzy Batkovic|Daniel Hackett|Toney Douglas|
  Omar Cook|Albert White|Jayson Granger|Yuta Tabuse|Dainius Adomaitis|Edwige Lawson-Wade|Marko Banić|Gašper Vidmar|
  Carlos Blixen|Vladimir Lučić|Darius Morris|Chris Duhon|Fab Melo|Slavko Vraneš|Viktor Sanikidze|Sun Yue|
  Matjaž Smodiš|Dairis Bertāns|Adrien Moerman|Brandan Wright|Ruthie Bolton|Gintaras Einikis|Shannon Johnson|
  Jim Barnes|Amaya Valdemoro|Juan Antonio Corbalán|Keith Langford|Ruth Riley|Hana Horáková|Byron Beck|D'or Fischer|
  Kosta Perović|Aleks Marić|Ann Meyers|Yelena Leuchanka|Sergiy Gladyr|Gennadi Volnov|Stanko Barać|Mike Woodson|
  Tex Gibbons|Shelvin Mack|Carl Knowles|Petar Skansi|Carl Shy|Mihovil Nakić|Jenni Screen|Maigonis Valdmanis|
  André Buffière|Robert Sacre|Vitaly Potapenko|Ray Lumpp|Roberto Chiacig|Leonardo Gutiérrez|Roger Grimau|
  Elena Baranova|Frank Vogel|Trey Thompkins|Bobby Simmons|Arvin Slagter|Oliver Lafayette|Jaka Blažič|Josh McRoberts|
  Ratko Radovanović|Esteban Batista|Marta Xargay|Tony Wroten|Paolo Quinteros|Mike Barrett|Milenko Tepić|
  Nikita Kurbanov|Laurent Sciarra|Mario Kasun|Joey Dorsey|Marcus Williams|Fernando Romay|Aleksandar Nikolić|
  Stratos Perperoglou|Emiliano Rodríguez|Joann Lõssov|Donald Piper|Panagiotis Vasilopoulos|Justin Hamilton|
  Fred Hoiberg|Mirko Novosel|David Jelínek|Jack Ragland|Walt Hazzard|Mindaugas Timinskas|Ergin Ataman|Nihad Đedović|
  Ernie Grunfeld|Joe Alexander|Bill Hougland|Gordon Herbert|Viktor Zubkov|Darius Maskoliūnas|Émilie Gomis|
  Emir Mutapčić|Rajko Žižić|Raul Neto|Steve Novak|Laurent Foirest|Tyus Edney|Luka Žorić|Razija Mujanović|
  Janeth Arcain|Chamique Holdsclaw|Jamario Moon|Christian Eyenga|Carlos Bezos|Vlado Ilievski|Leon Robinson|
  Tatyana Ovechkina|Oxana Rakhmatulina|Sun Li-jen|Henry Domercant|Johan Petro|Teresa Weatherspoon|Stepas Butautas|
  Jeremy Evans|Ernie Davis|Heino Kruus|Héléna Ciak|Kara Lawson|Rebecca Lobo|Kendall Marshall|Ticha Penicheiro|
  Keith Bogans|Martynas Pocius|Othello Hunter|Taylor Rochestie|Sergei Bykov|Antanas Kavaliauskas|Carlton Myers|
  Nikki McCray|Darvin Ham|Zoran Erceg|Francis Johnson|Irina Osipova|Wlamir Marques|Joe Fortenberry|Duane Swanson|
  Art Mollner|Willard Schmidt|Quincy Pondexter|Flip Saunders|Valdis Muižnieks|Anatoli Polivoda|Laura Summerton|
  Nelson Demarco|Eugene Jeter|Kostas Tsartsaris|Mike Bantom|Pablo Aguilar|Jeremy Pargo|Silvia Domínguez|
  Bojan Dubljević|Sun Mingming|Jay Triano|Tanoka Beard|Katrina McClain|Jānis Strēlnieks|Sabit Hadžić|Lance Thomas|
  Nyasha Mushekwi|Vladimir Cvetković|Katsiaryna Snytsina|Stevan Jelovac|Jeff Turner|Dragan Tarlać|George Halas|
  Érika de Souza|Chuck Eidson|Sonny Weems|Duško Vujošević|Jasmin Repeša|Cēzars Ozers|Kara Wolters|Marcus Brown|
  Joe Arlauckas|Andrew Gaze|Michalis Kakiouzis|Danko Cvjetićanin|Alessandro Gentile|Derrick Alston|Mike Budenholzer|
  Mike Dunleavy Sr.|Malik Allen|Anete Jēkabsone-Žogota|Wendell Alexis|Sara Krnjić|Marko Kešelj|Shelden Williams|
  Asjha Jones|Marisa Sannia|Kent Benson|Carlos Loyzaga|Stan Van Gundy|Billy Donovan|Jay Arnette|Frank Brian|
  Jenna O'Hea|Latavious Williams|Dwane Casey|Greg Stiemsma|Davor Kus|Rachel Jarry|Petar Naumoski|Bob Houbregs|
  Can Bartu|Brian Roberts|DeSagana Diop|Maria Paula Silva|Duško Savanović|Panagiotis Fasoulas|Pau Ribas|Kyle Hines|
  Monty Williams|Željko Jerkov|Miloš Vujanić|Brad Newley|Alexander Belostenny|Mike Ditka|Tully Bevilaqua|
  Jacque Vaughn|Ron Boone|Massimo Bulleri|Jaak Lipso|Martynas Gecevičius|Uroš Slokar|Gordon Carpenter|Ömer Onan|
  Vladimir Boisa|Jesse Renick|Giorgos Bartzokas|Ronnie Price|Damiris Dantas|Sandro Nicević|Ryan Hollins|
  Oleksiy Pecherov|Loukas Mavrokefalidis|Chris Copeland|Bill Wheatley|Olga Arteshina|Vinko Jelovac|Red Holzman|
  Tyler Honeycutt|Nikola Radulović|Yotam Halperin|Natalia Vodopyanova|Jon Koncak|Nik Caner-Medley|Reggie Williams|
  Chuck Share|Chris Finch|Samaki Walker|Natalie Williams|Andrew Nicholson|Michael Doleac|Scott May|Acie Law|
  Nemanja Gordić|Marina Karpunina|Rasual Butler|Kristjan Kangur|Angelė Rupšienė|Jennifer Azzi|Jenny Whittle|
  Brad Wanamaker|Vincent Collet|Przemysław Zamojski|Martín Acosta y Lara|Blagoja Georgievski|Ana Maria Filip|
  Ernie Beck|Artsiom Parakhouski|Stojna Vangelovska|Bobby Brown|Jaak Aaviksoo|Demond Greene|Zheng Haixia|Jan Jagla|
  Steffen Hamann|K. C. Rivers|Buddy Jeannette|Helen Luz|Bobby Dixon|Alphonso Ford|Kirk Penney|Cindy Noble|
  Tom McMillen|Terrel Harris|Tony Gonzalez|Pietro Aradori|Gintaras Krapikas|Joan Plaza|Duane Martin|Pini Gershon|
  Ann Wauters|Marquis Teague|Dragan Šakota|Viacheslav Kravtsov|Charles Lombahe Kahudi|Andrija Žižić|Slaven Rimac|
  Mike Fratello|Elmore Smith|Cazzie Russell|Alex Hannum|Federico Kammerichs|Jordi Villacampa|Peter Ostrum|
  Valdis Valters|James Forbes|Darrell Walker|Jelena Milovanović|Bob Kenney|Larry Drew|Achille Polonara|Joey Wong|
  James Gist|Samantha Richards|Ranko Žeravica|Jim Brewer|Elmer Bennett|Mel Counts|Alex Tyus|Antonio Porta|
  Damir Šolman|Edin Bavčić|Michel Bonnevie|Solomon Alabi|Kazys Petkevičius|Henk Norel|Wayne Brabender|Allie Quigley|
  Vangelis Mantzaris|Juris Kalniņš|Gabriel Diego Fernández|Stasys Stonkus|Diana Goustilina|Maria Kalmykova|Işıl Alben|
  Matt Lojeski|Brad Oleson|Lior Eliyahu|Marquis Daniels|Dick Garmaker|Doug Peden|Richard Boushka|Lonny Baxter|
  Anna Arkhipova|JaJuan Johnson|Joe Caldwell|Tomás Herrera Martínez|Anthony Tolliver|Devin Ebanks|
  Manuchar Markoishvili|Jonathan Tabu|Slick Watts|Robbie Jones|Lea Ann Parsley|Gabriela Mărginean|Elaine Youngs|
  Vladimir Veremeenko|William Evans|Tadija Dragićević|Andy Rautins|Denise Curry|Jack Ramsay|Morris Almond|Carl Cain|
  Alvin Gentry|Jennifer Gillom|Milko Bjelica|Goran Jagodnik|Charlie Bell|Jeff Van Gundy|Kęstutis Marčiulionis|
  Justin Doellman|Bill Lienhard|Robert Pitts|Howie Williams|DaJuan Summers|Natalia Vieru|Kaspars Bērziņš|Yann Bonato|
  Sergi Vidal|Veljko Mršić|Evgeniya Belyakova|Mengke Bateer|Kostas Vasileiadis|Victor Alexander|John Lucas II|
  Sean Marks|Jim Bilba|Tom Van Arsdale|Anatoly Konev|Jeremiah Massey|Lavoy Allen|Viktor Vlasov|Vicky Bullett|Algodão|
  Justin Dentmon|Gordon Aitchison|Aramis Naglić|Victorio Cieslinskas|Ruy de Freitas|Stéphane Risacher|Sinan Güler|
  Travis Diener|Robyn Maher|Milenko Topić|Fernando Arcega|Predrag Drobnjak|Adam Waczyński|Don Meineke|Penka Stoyanova|
  Mikhail Studenetsky|Bob Harrison|Borislav Stanković|Javaris Crittenton|Pete Mickeal|Ainars Bagatskis|Gal Mekel|
  Franjo Arapović|Roberto Lovera|Kim Mulkey|Alejandro Montecchia|Miroslav Berić|Kim Tillie|LaToya Sanders|
  Medina Dixon|Carla Boyd|Emma Randall|Laura Nicholls|Quin Snyder|Wilfredo Peláez|Adesio Lombardo|Danilo Anđušić|
  Nodar Dzhordzhikiya|André Barrais|Filip Krušlin|Đorđe Gagić|Matt Morgan|Ademola Okulaja|Deanna Nolan|Andy Panko|
  Lucca Staiger|Yinka Dare|Quanitra Hollingsworth|Alana Beard|Ricky Hickman|Lance Blanks|Chris Welp|Dimos Dikoudis|
  Juan Antonio Orenga|Marijonas Petravičius|Hilton Armstrong|Dirk Bauermann|Dragan Labović|Aaron Gray|Trajko Rajković|
  Alonzo Gee|Jared Cunningham|Adam Wójcik|Tony Gwynn|Paul Hornung|Elisa Aguilar|Jackie Robinson|Candice Dupree|
  Nilton Pacheco|Ha Seung-Jin|Andrea Trinchieri|Anatoli Krikun|Jackson Vroman|Tomas Van Den Spiegel|
  Clarissa dos Santos|Robbie Hummel|Vladimer Ugrekhelidze|Daniel Santiago|Ivan Paunić|Anton Gavel|Antonello Riva|
  Teemu Rannikko|Adriana Moisés Pinto|David Logan|Phil Smith|Juan Roca Brunet|Juan Pedro Gutiérrez|Bob Kauffman|
  Ignacio Solozábal|Darnell Jackson|Dragutin Čermak|Fred Schaus|Predrag Samardžiski|Darryl Middleton|Ian Vougioukas|
  Ian Whyte|Leon Wood|Walter Berry|Mardy Collins|Marko Milič|Lucius Allen|Kerem Tunçeri|Dan Gadzuric|Miki Berkovich|
  Tatiana Shchegoleva|Oğuz Savaş|Tarence Kinsey|Marco Bonamico|Elena Karpova|Branko Skroče|Aleksandar Rašić|
  Art Chapman|Cindy Brown|Emmeline Ndongue|Trisha Fallon|Marko Tušek|Aleksandr Salnikov|Luboš Bartoň|Carlos Roselló|
  Jaka Klobučar|Hubie Brown|Willie Naulls|Andrea Lloyd|Hugo Sconochini|Kamie Ethridge|Guy Pnini|John Jenkins|
  Samardo Samuels|Gani Lawal|Vojdan Stojanovski|Natalya Zasulskaya|Donte' Greene|Alexander Sizonenko|Jerome Jordan|
  Jared Jeffries|Daniel Clark|Rick Pitino|Kornél Dávid|Dimitris Itoudis|Chris Anstey|Victor Keyru|Derek Anderson|
  Orlando Johnson|Derrick Brown|Lance Allred|Dontaye Draper|Levan Moseshvili|Alexandre Gemignani|Chuck Hayes|
  Tyrone Corbin|Lou Boudreau|Ruperto Herrera Tabio|Kelly Santos|Carlota Castrejana|Drew Nicholas|J. R. Giddens|
  Jonathan Bender|Kostas Kaimakoglou|Tomas Pačėsas|Suzie McConnell-Serio|Aleksandr Boloshev|Burdette Haldorson|
  Vasily Karasev|Guram Minashvili|Robert Jeangerard|Calvin Fowler|Jerry Shipp|Cheryl Ford|Nathaniel Clifton|
  Bira Maciel|Henry Hyde|Steve Johnson|Sancho Lyttle|Tony Delk|Marcus Haislip|Jim Walsh|Woody Sauldsberry|
  David Benoit|Hollie Grima|Uroš Tripković|Rafael Hettsheimeir|Anthony Bowie|Miloš Babić|Sergei Tarakanov|Lew Beck|
  Tom Henderson|Enrique Baliño Pavón|John Keller|Wayne Glasgow|Rolands Freimanis|Dan Pippin|Frank McCabe|
  Zaid Abdul-Aziz|Tex Winter|Courtney Fortson|Kermit Washington|Cenk Akyol|Milovan Raković|Deon Thompson|
  Yakhouba Diawara|Will Solomon|Nelli Feryabnikova|Damion James|Alex Righetti|Héctor Costa|Tamāra Dauniene|
  Chris Singleton|Chris Gatling|Ian Allison|Justinas Lagunavičius|Irina Sokolovskaya|Thierry Gadou|
  Raúl Fernández Robert|Rodolfo Choperena|Milan Gurović|Armenak Alachachian|Božidar Maljković|Marcelo Machado|
  Duje Krstulović|Neven Spahija|John Lucas III|Matteo Soragna|Cayla George|Hüseyin Beşok|Rodney Rogers|Gundars Vētra|
  Bruno O'Ya|Marc Freiberger|Courtney Vandersloot|Johnny Green|Alex Renfroe|Marvin Barnes|Quino Colom|Danielle Page|
  Alan Gregov|Diandra Tchatchouang|John Johnson|Anatoly Myshkin|Sergėjus Jovaiša|Elmedin Kikanović|Daniel Orton|
  Jarvis Varnado|Devon Van Oostrum|Tammy Jackson|Allen Kelley|Lester Lane|Knud Lundberg|Lynn Greer|Krasimira Gyurova|
  Oscar Moglia|Livio Jean-Charles|Quincy Miller|Nelson Chelle|Edson Bispo dos Santos|Oscar Furlong|Sergio Matto|
  Rebekkah Brunson|Maurice Girardot|Albert Valtin|Jacques Perrier|Alberto Marson|Earl Calloway|André Even|
  Raymond Offner|Algirdas Lauritėnas|Wallace Jones|Charles Jenkins|Jeff Adrien|Žana Lelas|Dave Meyers|Tuğçe Canıtez|
  Ron Bonham|Mike Sylvester|Antonio Díaz-Miguel|Doğuş Balbay|Tamara Radočaj|Stefaan De Clerck|Crystal Langhorne|
  Katie Douglas|Maik Zirbes|Zackary Wright|E. J. Rowland|Darius Johnson-Odom|Tomislav Zubčić|Hur Jae|Drago Pašalić|
  Terrell McIntyre|Larry Steele|Marina Tkachenko|Stephanie Storp|Henrik Rödl|Carl Herrera|Rodolfo Rombaldoni|
  Nadezhda Shuvayeva-Olkhova|Drew Gordon|Calvin Booth|Stan Albeck|Eduardo Nájera|Branko Cvetković|Louis Bullock|
  Michael Umeh|Nilay Kartaltepe|Al Cervi|David Barlow|Nuria Martínez|Slađana Golić|George Yardley|Stanislav Yeryomin|
  John Long|Yelena Zhirko|Petr Samoylenko|Nikita Morgunov|Charlie Hoag|Sergei Kovalenko|Raúl Mera|Ariel Olascoaga|
  Siim-Sander Vene|Fred House|John Williams|Craig Brackins|Ali Traoré|Andrés Jiménez Fernández|Moustapha Sonko|
  Aleksandr Petrov|Vadim Kapranov|Ernie Calverley|Vladan Alanović|Waldemar Blatskauskas|Tanel Sokk|Mel Hutchins|
  Alade Aminu|Jay Vincent|Yuri Ozerov|Priit Tomson|Donald Sloan|Roberto Brunamonti|Elliot Williams|Romeo Sacchetti|
  James Stewart|Jón Arnór Stefánsson|Carla McGhee|Mario Delaš|Sean Williams|D. J. White|Josh Harrellson|
  Michelle Brogan|Florence Lepron|Pierre Thiolon|Aleksandr Moiseyev|Marion Laborde|Élodie Godin|Clifford Luyk|
  Maurice Ager|Natalie Porter|Rok Stipčević|Robin Roberts|Lea Henry|Fragiskos Alvertis|DeWanna Bonner|Giedrius Gustas|
  Dmitry Kulagin|David Blu|Adriana Santos|Olga Barysheva|Ralph Klein|Allison Tranquilli|Alicia Poto|Ramel Curry|
  Carlo Recalcati|Dave Winfield|Dexter Pittman|Dudley Bradley|Darius Miller|J.R. Bremer|Sihugo Green|Renaldo Balkman|
  Rytis Vaišvila|John Block|Elīna Babkina|Anthony Carter|Abe Saperstein|LaRue Martin|Miguel Calderón Gómez|
  Marcus Slaughter|Luther Head|Fotis Katsikaris|Albio Sires|Anna Montañana|Glory Johnson|Ronald Murray|Nenad Marković|
  Chuck Darling|Don Dee|Fred Jones|Nadka Golcheva|Curtis Borchardt|George Stanich|Carl English|Aíto García Reneses|
  John Rambo|Shawne Williams|Luka Pavicevic|Kenneth Moore|Mo Udall|Ivan Sunara|Adrian Griffin|Tuğba Palazoğlu|
  Janice Lawrence Braxton|Torgeir Bryn|Katy Steding|Oded Kattash|Keith Benson|Harold Miner|Kenny Carr|Tal Brody|
  Jo Hill|Jason Caffey|Makan Dioumassi|Leon Radošević|Earl Barron|Tom LaGarde|Crawford Palmer|Roberto Dueñas|
  Cyril Julian|Nate Huffman|Josh Boone|Steven Hunter|Michele Mian|Vladas Garastas|Nadezhda Zakharova|Ivan Dvorny|
  Pape Sy|DeAndre Liggins|Vladimir Stepania|Silvio Hernández|Scott Burrell|Marco Solfrini|Blake Ahearn|Ray Felix|
  Malcolm Wiseman|Tamara Abalde|Andrius Giedraitis|Otto Graham|Kathleen MacLeod|Philip Craven|Donovan McNabb|
  Carlos Borja|Sergei Lishouk|René Chocat|Clémence Beikes|Lukša Andrić|Sammy Mejía|Cedric Simmons|
  Šarūnas Vasiliauskas|Josep Maria Margall|Filip Videnov|Zoran Čutura|Adas Juškevičius|Dickey Simpkins|Fadi El Khatib|
  Emir Preldžić|Chinemelu Elonu|Sarah Michel|Sinqua Walls|Greg Smith|Aaron Cel|Oleksandr Lypovyy|Tate Armstrong|
  Steve Sheppard|Tommy Burleson|Naîgnouma Coulibaly|Phil Hubbard|Adrian Branch|Ed Ratleff|Bill Melchionni|
  Randy Wittman|Freddie Lewis|Joe Meriweather|Ariel McDonald|Patrick O'Bryant|Dickie Hemric|Manny Harris|Scoonie Penn|
  Jim Ard|Reyshawn Terry|Cathy Boswell|Nolan Smith|Bill Fitch|Mārtiņš Meiers|Zdravko Radulović|Luke Harangody|
  Blake Schilb|Robert Busnel|Milton Scaron|Louis Labeyrie|Marianna Tolo|Dwight Jones|Steve Burtt Jr.|Richard Hendrix|
  Andrei Makeyev|Vladimir Arzamaskov|Milt Palacio|Andrea Cinciarini|Fernand Guillou|Yvan Quénin|Jon Barry|
  Temi Fagbenle|Tatsiana Likhtarovich|James Luisi|Suzie Bates|Paul Davis|Arnett Moultrie|Harun Erdenay|Johnny Rogers|
  Tan White|Vida Beselienė|Lamont Hamilton|Noelle Quinn|Kerem Gönlüm|Walter Szczerbiak|Essence Carson|Malik Sealy|
  Uwe Blab|Travis Hansen|Sundiata Gaines|Toby Bailey|Ljubodrag Simonović|Kevin Magee|Butch Beard|Nevriye Yılmaz|
  Jawad Williams|Betty Lennox|Ana Gonçalves|Robert P. Casey|Yaniv Green|Terrico White|Tetyana Nadyrova|Rory Sparrow|
  Larry Foust|Xavi Rabaseda|Malik Hairston|Eric Montross|Tiffany Hayes|Bill Walker|Clyde Lee|Leo Barnhorst|
  Yuri Korneev|Mikhail Semyonov|Zoran Marojević|Ivan Mrázek|Royal Ivey|Waldir Geraldo Boccardo|Lucien Rebuffic|
  Alex Garcia|Devin Brown|Liliana Ronchetti|Jiří Zídek Sr.|Vladimir Micov|Jon Brockman|Ken Bannister|Petar Popović|
  Fanis Christodoulou|Dominique Jones|Tre Simmons|Vladimir Torban|Royce White|Tony Massenburg|Brian Taylor|
  Cliff Levingston|William Bedford|Troy Bell|Renzo Vecchiato|Sandro Gamba|Renato Villalta|Dee Bost|Marta Fernández|
  Friedrich Braun|Cindy Lima|Daedra Charles|Cindy Brogdon|Matt Walsh|Venus Lacy|Evgeniy Pashutin|José Manuel Beirán|
  Héctor García Otero|Von Wafer|Darius Dimavičius|Alvydas Pazdrazdis|René Dérency|Mike Dodd|Zhu Fangyu|Malcolm Lee|
  Rachael Sporn|Nick Fazekas|Michelle Chandler|Pavel Pumprla|Bob Feerick|Ron Brewer|Alando Tucker|Drew Barry|
  Irving Meretsky|Shelley Sandie|Silvia Andrea Santos Luz|Brian Cardinal|Andrej Lopatov|Charles Lee|Chris Quinn|
  Damjan Stojanovski|Mike Wilkinson|Bill McGill|Ryan Bowen|Roger Brown|Tatyana Troina|Giant Silva|Juan Domecq|
  Vasco Evtimov|Miguel Álvarez Pozo|Kara Braxton|Masai Ujiri|Chen Nan|Eva Vítečková|Brent Petway|Rod Thorn|
  Giorgos Bogris|Gabe Pruitt|Greg Hardy|John Thompson|Nicole Powell|Mateen Cleaves|Zakhar Pashutin|Tony Dungy|
  Ratko Varda|Mile Ilić|Mike Silliman|John Clawson|George Zidek|Ken Spain|Juanma López Iturriaga|Mikki Moore|
  Snezhana Mikhaylova|Jamel McLean|Jennifer Digbeu|Gilbert Ford|Pétur Guðmundsson|Víktor Pankrashkin|Michael Bramos|
  Domen Lorbek|Luca Ivanković|Dean Kelley|Don Buse|Ejike Ugboaja|Natalya Zhedik|Dmytro Zabirchenko|John Holland|
  Ater Majok|Fabrizio Della Fiori|David Greenwood|Alberto Angulo|Mike Whitmarsh|Alan Henderson|Vlado Šćepanović|
  Pete Olson|Jack Haley|Francisco Buscató|Perry Jones III|Evgeny Kolesnikov|Bryan Colangelo|Jeremy Tyler|Barış Ermiş|
  Fiona Robinson|Wataru Misaka|C. J. Bruton|Giorgos Kolokithas|Chuck Chapman|Edward Dawson|Andrés Gómez|
  Dejan Borovnjak|Geert Hammink|Coby Karl|Khalid El-Amin|Ara Parseghian|Ender Arslan|Jana Veselá|Olga Sukharnova|
  Devin Smith|Damon Jones|Josip Sesar|Hassan Adams|Román González|Alfonso Martínez|Raisa Kurvyakova|Max Prieto|
  José Pamplona|Víctor Borja|Bruno Šundov|Andy Tonkovich|Chick Halbert|José Ortiz|Andrius Jurkūnas|Gene Conley|
  Vule Avdalović|Rohanee Cox|George Wilson|Bracey Wright|Art Heyman|Antanas Sireika|Andrea Meneghin|Mirna Mazić|
  Kevin Ollie|Nicky Anosike|Penka Metodieva|Petkana Makaveeva|Meadowlark Lemon|Gene Banks|Olivia Époupa|
  Natalie Achonwa|Jeff Grayer|Red Rocha|Hubert Davis|Flynn Robinson|Jim Cleamons|Arkady Bochkaryov|Jimmy Walker|
  John Shumate|Robert Pack|Dejan Milojević|Andre Barrett|Eduardo Hernández-Sonseca|Žarko Čabarkapa|Rafael Araújo|
  Mickell Gladness|Donnie McGrath|Kia Vaughn|Yelena Khudashova|Vladimir Golubović|Zoran Sretenović|Ramūnas Butautas|
  Irina Gerlits|Leilani Mitchell|Borja Vidal Fernández Fernández|Brett Brown|Margarita Shtarkelova|
  Aliaksandra Tarasava|Polona Dornik|Jaak Salumets|Jamon Gordon|Luka Rupnik|Marielle Amant|Lucila Pascua|
  Nikola Plećaš|Abi Olajuwon|Valeri Miloserdov|Kim Willoughby|Dejan Musli|Clifton McNeely|Kornelija Kvesić|
  Krasimira Bogdanova|Artūras Milaknis|Greg Ballard|Keith Booth|Michael Ansley|Butch Lee|John Williamson|
  Stano Kropilák|Dragan Milosavljević|Marcos Leite|Micheal Eric|Alfons Alzamora|Mario Stojić|Deron Washington|
  Vitor Faverani|DeJuan Collins|Dwight Buycks|Obie Trotter|Vítor Benite|Haluk Yıldırım|Roneeka Hodges|Boniface N'Dong|
  Temeka Johnson|Emilio Kovačić|Sven Schultze|Doron Lamb|Tamera Young|Diante Garrett|Candice Wiggins|Donta Smith|
  Tanisha Wright|Renee Montgomery|Uvis Helmanis|Olumide Oyedeji|Adam Kowalski|Johnny Bach|Dušan Kecman|Mire Chatman|
  Ricky Berry|Solomon Jones|Arnie Ferrin|Marko Marinović|Kelly McCarty|Manuel Raga|Samad Nikkhah Bahrami|Mark Bradtke|
  Birsel Vardarlı Demirmen|Koko Archibong|Bahar Çağlar Ökten|Jurica Golemac|Kristaps Janičenoks|Bernard James|
  Luisa Tomas|Nebojša Zorkić|Scott Machado|Gerard King|Ogo Adegboye|Gary Alexander|Taurean Green|Linton Johnson|
  Erman Kunter|Melvin Ely|Angela Cardoso|Oktay Mahmuti|Kenan Bajramović|Dick Davies|Billy Gabor|Len Chappell|
  George T. Johnson|Pete McCaffrey|Carlos Suárez|Andrei Fetisov|Lawrence Roberts|Maurice Taylor|Dragoslav Ražnatović|
  Darius Lukminas|Wayne Simien|Valery Goborov|Antônio Salvador Sucar|Lawrence Boston|Wes Matthews|Evanthia Maltsi|
  Craig Smith|Mariya Stoyanova|Branko Vukičević|Rašid Mahalbašić|Marissa Coleman|Yi Li|Iva Ciglar|Nedžad Sinanović|
  Romeo Travis|Alaa Abdelnaby|Frank Baumholtz|Petra Kulichová|Jesús Olmos|Todor Gečevski|Todd MacCulloch|Odyssey Sims|
  Enrico Gilardi|Nancy Dunkle|Susan Rojcewicz|Iker Iturbe|Luis Ignacio de la Vega|Ryan Richards|Don MacLean|
  Shawn James|A. J. Price|Harlow Rothert|Jamison Brewer|Justin Gray|Yelena Shvaybovich|Milton Wagner|
  Galina Savitskaya|Ratomir Tvrdić|Obinna Ekezie|Bridgette Gordon|Olga Yevkova|Aleksandra Leonova|Irina Sumnikova|
  Zhang Zhaoxu|Derrick Caracter|Annie La Fleur|Rusty LaRue|Dajuan Wagner|Ben Uzoh|Tremmell Darden|Damien Wilkins|
  Ivana Večeřová|Zane Tamane|Jerome Allen|Danny Fortson|David Vanterpool|Marcus Vinícius Dias|Casey Jacobsen|
  Natalya Klimova|Louie Dampier|Willie Wise|Dick Groat|Jorge Gutiérrez|Christian Drejer|Derrick Byars|Chuck Taylor|
  Curtis Rowe|Warren Jabali|Donnie Freeman|Kyle Weaver|Quinton Hosley|Arsalan Kazemi|Alain Digbeu|Vrbica Stefanov|
  Micheal Williams|Rafael Cañizares|Mindaugas Lukauskis|Brandon Hunter|Oscar Varona Varona|Shavlik Randolph|
  Vyacheslav Khrynin|Miles Simon|Sharrod Ford|Jerry Tarkanian|Ed Sadowski|Howie Dallmar|Liu Wei|Chen Jianghua|
  Tanel Tein|Apostolos Nikolaidis|Nikita Shabalkin|Michał Ignerski|Conrado Pérez|Julie Vanloo|Michael Franti|Li Nan|
  Ron Lee|Jack George|Ron Behagen|Jack McCloskey|Jim Price|Steve Stipanovich|Lloyd Neal|William Avery|
  Courtney Alexander|Glynn Saulters|Julian Wright|Alberto Herreros|Fred Hetzel|Nikos Hatzivrettas|Ify Ibekwe|
  Pietro Generali|Mack Calvin|Michael Cage|Jason Collier|Vanya Dermendzhieva|Silviya Germanova|Mike Wilks|
  Iziane Castro Marques|Dainius Šalenga|Todorka Yordanova|Josh Carter|Marin Rozić|Ed O'Bannon|Levon Kendall|
  Ronald Dupree|Bird Averitt|Mareks Mejeris|Serkan Erdoğan|Jon Diebler|Bootsy Thornton|Tracy Murray|Wang Shipeng|
  Richard Petruška|Jarron Collins|Geno Auriemma|Juan Domingo de la Cruz|Johnny Logan|Earl Jones|
  Alejandro Urgelles Guibot|Tadas Klimavičius|Ndudi Ebi|Ri Myung-hun|Alessandro Abbio|Kostas Politis|Łukasz Koszarek|
  Simone Pianigiani|Heino Enden|Derrick Sharp|Kęstutis Kemzūra|Kris Joseph|Elena Tornikidou|A. J. Bramlett|
  Vladimir Dragičević|Alfonso Reyes|Francisco Martínez|Torraye Braggs|Sabahudin Bilalović|Boris Savović|Lester Hudson|
  Joey Graham|John Calipari|Ivica Žurić|Bill Hanzlik|Frank Brickowski|Bojana Milošević|J. J. Anderson|Ken Sailors|
  Stan Miasek|Pedro Martínez|Dennis Awtrey|Stephen Graham|Quincy Lewis|Al Bianchi|Lou Tsioropoulos|Mark Landsberger|
  Chukwudiebere Maduabum|Vonteego Cummings|Ira Newble|Josip Vranković|Forest Able|Malcolm Thomas|Gavin Edwards|
  Doron Perkins|Ken Sears|D. J. Kennedy|Chiara Consolini|Gregory Echenique|Bob Bass|Demetris Nichols|Kenneth Davis|
  Kevin Joyce|T. R. Dunn|P. J. Carlesimo|Ron Tomsic|Gene Guarilia|Danielle Robinson|Dennis Hopson|Howie Shannon|
  Josip Gjergja|Ashraf Amaya|Txemi Urtasun|Chris Johnson|Dejan Radonjić|Daniel Ewing|Pape Sow|Tatyana Ivinskaya|
  Olesya Barel|Elen Shakirova|Jamont Gordon|Henry Bibby|Affonso Évora|Carol Menken-Schaudt|Charlotte Lewis|
  Evladiya Slavcheva-Stefanova|Angelina Mikhaylova|James Feldeine|Augusto Lima|Michael Warren|Randy Breuer|
  Romane Bernies|Mara Lakić|Luca Banchi|Giulia Rulli|Marquez Haynes|Marcella Filippi|Carmo de Souza|Marcus Landry|
  Grant Long|Curtis Jerrells|Maxine De Zeeuw|Vladimir Zhigily|Aljoša Žorga|Massinet Sorcinelli|Maurice Desaymonnet|
  Tom Boswell|Elijah Millsap|Kostadinka Radkova|Alfredo da Motta|Tim Abromaitis|Anthony Bonner|Bob Weiss|John Brisker|
  Jimmy Graham|Chris Dudley|Connie Simmons|Cong Xuedi|Luther Burden|Mike Teti|Robert Maras|Deon Thomas|Marko Pešić|
  Jerel Blassingame|Karsten Tadda|Donatas Zavackas|Goran Jeretin|Maalik Wayns|Marcus Ginyard|Georgi Glouchkov|
  Wendy Palmer|Butch van Breda Kolff|Kristen Mann|Anatoly Kashirov|Josep Franch|Janel McCarville|İlkan Karaman|
  Konrad Wysocki|Tim Ohlbrecht|Bob Hill|Jim Calhoun|Pascal Roller|Misan Haldin|Felipe López|Dragan Kapičić|
  Dušan Šakota|Patrick Ewing, Jr.|Paul Rogers|Robin Smeulders|Milun Marović|Corie Blount|Jerome Williams|Ray Williams|
  Kevin Edwards|Eddie Jordan|Jeff Lamp|Ruben Boumtje-Boumtje|Yasemin Horasan|Henry Iba|Ronnie Lott|Eddie Basden|
  Vladimir Kondrashin|Armintie Price|Dan Dickau|Elton Brown|Jared Homan|Aaron Jackson|Moon Tae-jong|Steve Bardo|
  Liene Jansone|Amos Alonzo Stagg|Larry Jones|Yannick Bokolo|Darius Washington, Jr.|Egor Vyaltsev|Kelvin Cato|
  DerMarr Johnson|Roseli Gustavo|Allan Bristow|Teófilo Cruz|Duane Causwell|Jerry Sichting|George Senesky|Don Ohl|
  Mieczysław Łopatka|Richie Regan|Milan Tomić|Kedrick Brown|José Antonio Montero|Jamie Arnold|Iva Slišković|
  Hamed Afagh|Rafael Jofresa|Ricardo Primitivo González|Pedro Chappé|Paul Seymour|Nikolai Bagley|Albert Miralles|
  Antonio Graves|Herm Schaefer|Lars Hansen|Qyntel Woods|Dražen Anzulović|Jasmine Thomas|Tim Breaux|Andrew Levane|
  Aleksandr Travin|Billy Hassett|Wang Lei|Pavel Ermolinskij|D. J. Strawberry|Ebi Ere|Edna Campbell|Keith Jennings|
  Alessandra Santos de Oliveira|Alexis Hornbuckle|Nassecela Mauricio|Ewelina Kobryn|Steve Bracey|Jose Biriukov|
  Paccelis Morlende|Kristaps Valters|Epiphanny Prince|Erwin Righter|Carol Blazejowski|Hryhorii Khyzhniak|Mark Acres|
  George Dixon|Kaya Peker|Senda Berenson Abbott|Joe Lapchick|Moran Roth|Tabaré Larre Borges|Steven Gray|
  Ed Palubinskas|Dani Díez|Carolyn Jones-Young|Peter Vilfan|Miao Lijie|Terence Morris|Jared Jordan|Chris Warren|
  Charles Judson Wallace|Marc Jackson|Thomas Kelati|Vidas Ginevičius|Jimmy Jones|Luis Flores|Claudio Coldebella|Ye Li|
  Matt Guokas|Michalis Pelekanos|Dave Twardzik|Taj McWilliams-Franklin|Dmitri Sokolov|Tal Burstein|Kelly Miller|
  Courtney Paris|Şaziye İvegin Üner|Garth Joseph|Ieva Kubliņa|Kaspars Cipruss|Kyle Macy|Tywain McKee|Davey Johnson|
  Blagota Sekulić|John Edgar Wideman|Jelena Ivezić|Steve Bucknall|Giancarlo Primo|Brion Rush|Byron Houston|Bob Morse|
  Eddie Miles|Bob Netolicky|Demond Mallet|Jay Humphries|Donaldas Kairys|Oliver Stević|Remon van de Hare|
  Tyshawn Taylor|Tony Lavelli|Darnell Hillman|Terry Dehere|Lolo Sainz|Brandon Armstrong|Djenebou Sissoko|
  Jessica Breland|Jia Perkins|Robert Traylor|J. R. Sakuragi|Jack Molinas|DeQuan Jones|Alexandr Petrenko|
  Jovo Stanojević|Nikos Vetoulas|Jason Sasser|Johannah Leedham|Gerald Lee|Franklin Standard|Jim Les|Alvin Jones|
  Demonte Harper|Jamal Shuler|Matt Carroll|Kevin Jones|E. C. Coleman|Sophia Young|Ido Kozikaro|Jermaine Anderson|
  Fred Boyd|Mark West|Anthony Peeler|Lute Olson|Gert Kullamäe|Nikos Oikonomou|Sid Catlett|Hamchétou Maïga|
  Ashley Walker|Venson Hamilton|Rawle Marshall|Loren Woods|Bill Hosket|José Ángel Arcega|Giorgos Sigalas|John Brown|
  Mike Schuler|Michelle Snow|Jerry Colangelo|James King|John Bryant|Elena Danilochkina|Constantin Popa|Michael Wright|
  Marques Haynes|Jay Heaps|John Kuester|Sandra Mandir|Shaun Stonerook|Ibrahim Jaaber|Kieron Achara|Gunta Baško|
  Xavi Rey|Sašo Filipovski|Harold Sylvester|Corey Beck|Ana Lelas|Eulis Báez|Vladimir Andreev|Vania Voïnova|
  Isaac Austin|Alena Hanušová|Mario Austin|Fernando Pereira de Freitas|Yogev Ohayon|Lucio Angulo|Paul Tagliabue|
  Donnell Harvey|Rihards Kuksiks|Rafa Martínez|Vickie Johnson|Phedon Matheou|Fineza Eusébio|Clarissa Davis|Vickie Orr|
  Bo Lamar|Makrem Ben Romdhane|Anicet Lavodrama|Sergei Panov|Frank Johnson|Mike Riordan|Kaniel Dickens|Terry Mills|
  Lazar Hayward|Harvey Catchings|Gene Littles|Richard Dacoury|Phog Allen|Alexey Zhukanenko|Pavel Podkolzin|
  Greer Skousen|Jatyr Eduardo Schall|Cory Alexander|Rūdolfs Jurciņš|Bobby McDermott|Dwight Davis|Rafael Rullan|
  Ron Anderson|Reggie Johnson|Piet Ouderland|Don Carlson|Romanas Brazdauskis|Jordi Trias|Rodney White|Kristi Toliver|
  Brad Holland|Joseph Gomis|Mark Worthington|Glen Saville|Dimitris Verginis|Radisav Ćurčić|Anthony Johnson|
  Dijon Thompson|Gregor Arbet|Luka Bogdanović|Olga Yakovleva|Rashad McCants|Carlos González Gallo|Sam Vincent|
  Igor Kudelin|Fred Scolari|Billy Thompson|Rodney Carney|Chamberlain Oguchi|Donatas Slanina|Kareem Rush|Brian Skinner|
  Dominic McGuire|Bud Grant|Chasity Melvin|Michael Brooks|Ruth Roberta de Souza|Clifford Hammonds|Jerome James|
  Ryan Stack|Sean Marshall|Santiago Aldama|Gary Bradds|Maurice Evans|Peter Aluma|Catarina Camufal|Felizarda Jorge|
  Nobel Boungou Colo|Shekinna Stricklen|Olayinka Sanni|Michael Green|Olga Buryakina|Milan Milošević|
  Mouhammadou Jaiteh|Mike Smrek|Jack McKinney|Natallia Marchanka|Ronnie Lester|Gianfranco Lombardi|Corey Gaines|
  Earl Cureton|Bob Hansen|Damian Martin|Walter Dukes|Jack Coleman|Sylven Landesberg|Darryl Monroe|Chris Jent|
  Randy Holcomb|Greg Foster|Bobby Leonard|Lee Shaffer|Nate Bowman|Danielle Adams|Todd Fuller|Trent Tucker|
  Derrick Obasohan|Priest Lauderdale|Danny Vranes|Diana Braynova-Dilova|Yuri Selikhov|Irina Minkh|Maria Angélica|
  Jure Balažič|Goran Ikonić|Vitalija Tuomaitė|Ilisaine David|Lilian Gonçalves|Marta Sobral|Corey Fisher|Larry Cannon|
  Kalin Lucas|Travis Leslie|Nassira Traore|Rich Jones|Les Hunter|Charlie Beasley|Biljana Majstorović|Randy Culpepper|
  Ralph Simpson|Roel Moors|Tiny Ron Taylor|Ramiro Cortés|Riquna Williams|Luigi Serafini|Luka Babić|Giuseppe Poeta|
  Matee Ajavon|Luca Vitali|Marco Cusin|Jacob Pullen|Darko Sokolov|Dmitry Shakulin|Germán Gabriel|Guo Ailun|
  Aleksandar Cvetković|Nikolai Derugin|Ding Jinhui|Bráz|Jan Bobrovský|Sue Wicks|Tara VanDerveer|Armands Šķēle|
  Dave Stallworth|Chucky Brown|Keon Clark|Jerome Anderson|Kyryl Natyazhko|Johnny McCarthy|John Wallace|Sofija Pekić|
  Lou Roe|Cal Bowdler|Jessey Voorn|Terry Stotts|Clay Johnson|John Abramovic|Suad Šehović|Jerome Beasley|Erick Barkley|
  Marcos Delía|Amanda Zahui|Philip Zwiener|Elias Harris|Kęstutis Šeštokas|Henning Harnisch|Pedro Llompart|
  Bernard Hopkins|Gaios Skordilis|Rickie Winslow|Dejan Koturović|Gur Shelef|DaShaun Wood|Hansi Gnad|Denis Wucherer|
  Michael Anderson|Gunther Behnke|Zhang Xiaoni|Manfred Bock|Alessandro Tonolli|Branislav Prelević|Reggie Geary|
  Alison Bales|Jessica Davenport|Armond Hill|Tutku Açık|Marlies Askamp|Robert Garrett|Randal Falker|Mithat Demirel|
  Dalma Iványi|İzzet Türkyılmaz|Dominic Waters|Tamika Whitmore|Milton Barros|Shyra Ely|Ann Strother|Anthony Goldwire|
  Raymond Flynn|Gerald Fitch|John Shurna|Ruben Douglas|Adam Hess|Corey Benjamin|Ryan Humphrey|Yannick Driesen|
  Tom Hammonds|Corsley Edwards|Earl B. Ruth|Aleksandar Trifunović|Caleb Green|Aldo Ossola|Aija Klakocka|Shane Heal|
  Riccardo Pittis|Jack Givens|Aatos Lehtonen|Xavi Fernández|Gary Alcorn|Larry O'Bannon|Edward Gottlieb|
  Jeremy Richardson|Joseph Forte|Plenette Pierson|Haywoode Workman|Adolph Rupp|Ken Johnson|Sherman Hamilton|
  Amir Amini|LaToya Thomas|Camille Little|Scooter Barry|Engin Atsür|Monique Currie|Ivory Latta|Tony Skinn|Andre Smith|
  Lyudmila Rogozhina|Leila Sobral|Jim King|Julius Jenkins|Marcus Faison|Shawn Huff|Tibor Zsíros|Andrew Betts|Rafa Luz|
  Goran Grbović|Aaron Miles|Jerome Lane|Drew Sullivan|Demetrius Alexander|Kenny Adeleke|Dwight Eddleman|Doug Smith|
  Paul Walther|Yaroslav Korolev|Antoine Wright|Desmon Farmer|Mikhaïl Mikhaïlov|Shawn Redhage|Chris Lofton|
  Roderick Blakney|Julie Page|Baron Hill|Itoro Umoh-Coleman|Phil Johnson|Zhang Qingpeng|Aloysius Anagonye|
  Isabelle Fijalkowski|Rodrigo de la Fuente|Efthimis Rentzias|Pere Tomàs|Darel Carrier|Jantel Lavender|
  Zvonko Petričević|Jean-Jacques Conceição|Juan Espil|Keith Askins|Strahinja Milošević|Antonio Gates|Chuck Nevitt|
  Chris Jefferies|Mal Graham|Bob Griese|Ed Cota|Vernon Macklin|Cyril Akpomedah|Julius Peppers|Quincy Douby|
  Nikola Jestratijević|Damir Mrsic|Michaela Zrůstová|Qadaşev Elşad Eldar oğlu|Emanuela Salopek|Janell Burse|
  Esmeral Tunçluer|Lidia Alexeyeva|Ben Coleman|Erlana Larkins|Marc Salyers|Adiljan Suleyman|Reece Gaines|
  Deji Akindele|David Hawkins|Frida Eldebrink|Gjorgji Čekovski|Eduardo Mingas|Juliene Simpson|Ognjen Aškrabić|
  Joe Wolf|Immanuel McElroy|Walter Sharpe|Wei Wei|Horace Jenkins|Mo Ke|Yuko Oga|Cláudia Maria Pastor|Aija Putniņa|
  Madalena Felix|Goran Nikolić|Matt Howard|Aleš Pipan|Gail Marquis|Leo Lyons|Giorgi Tsintsadze|Ekene Ibekwe|
  Maurice Jeffers|Patricia Roberts|Hamady N'Diaye|Maria Selena|Dominique Canty|Jeff Hephner|Jordan Williams|
  Andrew Vlahov|Tim Legler|Pat Burke|Rich King|Markéta Bednářová|Diéné Diawara|Rasim Başak|Corny Thompson|David Bell|
  Herm Gilliam|Davon Jefferson|Nate Reinking|Eric Boateng|Kyle Weems|Frédéric Fauthoux|Greg Minor|Alexander Johnson|
  Vladimir Dašić|Jānis Lidmanis|Pete Newell|Kelvin Ransey|Larry Smith|Mark Workman|Pero Cameron|Dick Ricketts|
  Paul Westhead|Lionel Chalmers|Chick Reiser|Terence Stansbury|Roy Hinson|Kenny Battle|Doron Jamchi|Aleksandar Ćapin|
  Jim Valvano|Jessica Almenäs|Jerry Chambers|Devereaux Peters|Lorenzo Williams|Jim Boylen|Denny Crum|Antonio Burks|
  Don Newman|Tony Gaffney|Teoman Alibegović|Josh Shipp|Martynas Mažeika|Szymon Szewczyk|Dick Snyder|Shameka Christon|
  Kevin Burleson|Du Feng|Gao Song|Tiffany Jackson|Bo Kimble|Gaëlle Skrela|Mark Dickel|Eddie Gill|Popeye Jones|
  Nick Weatherspoon|Karima Christmas|Bob Ferry|Kayla Pedersen|Ossie Schectman|Shammond Williams|Amber Holt|
  Ferran Martínez|Matt Freije|Bill Hewitt|Pete Chilcutt|Ferdinando Gentile|Zvi Sherf|Al Tucker|Shay Doron|Kirk Snyder|
  Rashard Griffith|DeMarcus Nelson|Gary Gregor|Ambrosio Padilla|Milan Majstorović|Nguyen Van Hung|Mike Taylor|
  John Celestand|Sergei Karaulov|Ajmer Singh Chopra|Sandis Valters|Anđa Jelavić|Erwin Dudley|Kyle Hill|
  Marquinhos Vieira|Oshin Sahakian|Hernán Jasen|Andrew Ogilvy|Mindaugas Katelynas|Hamed Sohrabnejad|Albert Oliver|
  Goran Suton|Marco Carraretto|Nenad Čanak|Torey Thomas|Kateřina Zohnová|Radhouane Slimane|Ilona Burgrová|
  Julyan Stone|Nadir Manuel|Sónia Ndoniema|Marius Prekevičius|Cincy Powell|Astrida Vicente|Lenka Bartáková|
  Henry Williams|Saeid Davarpanah|Larry Taylor|Mokhtar Ghayaza|Mohamed Hadidane|Gene Melchiorre|James Yap|
  Bobby Phills|Nadezhda Grishaeva|Chris Mills|DeMarco Johnson|Mehdi Kamrani|Begüm Dalgalar|Stanley Robinson|
  Éric Struelens|Bojan Popović|Randolph Childress|Peter John Ramos|Mārtiņš Grundmanis|Jon Sundvold|David Von Erich|
  Travis Knight|Josh Selby|Sherron Mills|Mark Randall|Felton Spencer|Valmo Kriisa|Fennis Dembo|Mario Bennett|
  Anthony Avent|Melvin Booker|Ermal Kuqo|Cartier Martin|Tony Jaros|Kenny Green|David Rivers|Tomás Jofresa|
  Rodney Buford|Elías Larry Ayuso|Serge Zwikker|Bill Edwards|Frank Layden|Tommy Amaker|Carolyn Swords|Marcelo Nicola|
  Joan Creus|Hollis Price|Tomas Ress|Carles Marco|William Buford|Arūnas Visockas|Brian Qvale|Adam Hrycaniuk|
  Ricky Grace|Mario West|Mario Primorac|Cheryl Reeve|Roberts Štelmahers|Mark Hendrickson|Jim O'Brien|J. P. Batista|
  Frankie King|Marija Vrsaljko|Marco Mordente|Stew Johnson|Lisa Karčić|Shavonte Zellous|Galeazzo Dondi|Jason Taylor|
  Micah Downs|Curtis Millage|Shona Thorburn|Stéphane Dumas|Fedor Likholitov|Mehdi Hafsi|Galen Young|Gene Short|
  Ancuța Stoenescu|Jorge Fernández Madinabeitia|Oumou Touré|Mistie Mims|Mouhammad Faye|Mikko Koivisto|Andrew Lawrence|
  José Ángel Antelo|Guido Carlo Gatti|Angel Robinson|Natalie Hurst|Clarisse Machanguana|Valérie Garnier|Harry Boykoff|
  David Thirdkill|Terry Duerod|Victor Mirshauswka|Larry Spriggs|Carlos Clark|Scott Hastings|Willie Deane|Andre Emmett|
  Lew Hitch|Jamie Skeen|Will Blalock|Josh Grant|Jeryl Sasser|Kees Akerboom, Sr.|Johnny Newman|Denys Lukashov|
  Doron Sheffer|Britton Johnsen|Andre Owens|Deividas Dulkys|Deng Gai|Krystal Thomas|Svetlana Antipova|Lyubov Sharmay|
  Talor Battle|Kaloyan Ivanov|Danira Bilić|Gergina Skerlatova|Cíntia Tuiú|Cláudia das Neves|Bernice Mosby|
  Brian Goorjian|Riccardo Moraschini|Billy Keller|Price Brookfield|Bob Verga|Rita Williams|Ricky Blanton|
  Alonzo Bradley|Giorgos Dedas|Daniel Kickert|Quique Andreu|Rae Lin D'Alie|Olek Czyz|Augusto Giomo|Stepan Spandaryan|
  Cedric Bozeman|Ralph Drollinger|Red Robbins|Janar Talts|Mame-Marie Sy-Diop|Sten Sokk|Maja Miljković|Mustafa Shakur|
  Dardan Berisha|Adam Gibson|Ade Dagunduro|Jamar Smith|Hasan Rizvić|Alex Montgomery|Sérgio Toledo Machado|Zhou Peng|
  Isaiah Morris|Marcos Mata|Eduards Andersons|Jasmina Perazić|Ilias Zouros|Sydney Colson|Andre Ingram|Tom Thacker|
  Antonio Anderson|Javi Salgado|Ken Austin|Tamara Tatham|Damir Rančić|Andrija Stipanović|Kris Lang|Art Becker|
  Anđelija Arbutina|Fran Pilepić|Drake Diener|Marty Byrnes|Kyle Landry|Jimmy Oliver|Edgar Jones|Eleonora Wild|
  Kim Hughes|Dean Meminger|Dmitry Flis|Cory Blackwell|Jenny Boucek|Jeff Brooks|Đuro Ostojić|Alton Lister|
  Jelica Komnenović|Dominique Johnson|John Bagley|John Beasley|Mitchell Wiggins|Jerome Dyson|Jesse Arnelle|
  Jim McDaniels|Margus Metstak|Matt Janning|Wang Fang|Nikola Rebić|Jerry Bird|Zheng Dongmei|Christopher McNaughton|
  Nestoras Kommatos|Holger Geschwindner|Brad Johnson|Artem Zabelin|Emily McInerny|Danielle McCray|Hurl Beechum|
  Michael Jackel|Mousa Nabipour|Alexander Kühl|Kevin Rankin|Doug Atkins|Filiberto Rivera|Tweety Carter|John Mackey|
  Kimmo Muurinen|Philipp Schwethelm|Michael Koch|Phil Smyth|Sam Jacobson|Louis Campbell|Cuthbert Victor|
  Olimpio Cipriano|Kevin Brooks|Adam Harrington|Ed Gray|Thomas Massamba|Lavelle Felton|Rod Higgins|Özhan Canaydın|
  Earl Manigault|Freeman Williams|Stephen Arigbabu|Jackie Stiles|Ilian Evtimov|Eric Washington|Michael Bradley|
  Mark Bryant|George King|Kenny Easley|Edwin Ubiles|McCoy McLemore|James Blackwell|Nikolay Padius|Vuk Radivojević|
  Scott Morrison|Jerald Honeycutt|Tate George|Kennedy Winston|Lee Mayberry|Jim Eakins|Todd Day|Jim Holstein|
  Chuck Williams|Doug Edwards|Martin Cattalini|Michael Young|Dimitris Katsivelis|Reggie Freeman|Charles Jones|
  Velibor Radović|Jacques Brichant|William Phillips|Latasha Byears|Jayne Appel|Steven Smith|Jim Boeheim|Jennifer Lacy|
  Jiří Zedníček|Katie Feenstra-Mattera|Nebojša Joksimović|Aryiris Pedoulakis|Oriol Junyent|Rob Kurz|Hank Luisetti|
  Carlos Morais|Samo Udrih|Paul Grant|Amara Sy|Dimitris Mavroeidis|Donnie Boyce|Chevon Troutman|Márton Báder|
  Tõnno Lepmets|Kleggie Hermsen|Arvid Kramer|Vangelis Alexandris|Willie Warren|Micaela Cocks|Virginijus Praškevičius|
  Dick Schnittker|Howie Schultz|Chuck Noble|Trey Johnson|Joe McNamee|Olu Famutimi|Kurt Looby|Juan Uder|Loren Meyer|
  Hank Beenders|Željko Pavličević|Evgeni Kisurin|Ernie Vandeweghe|Conrad McRae|Iñaki de Miguel|Martín Leiva|
  José Edvar Simões|Curly Armstrong|Omar Thomas|Jerry Rullo|Jeff Xavier|Guillermo Diaz|Asım Pars|Othyus Jeffers|
  Andrea De Nicolao|Chris Whitney|Shawn Respert|Tunji Awojobi|Veselin Petrović|Jean-Marc Jaumin|Mieczysław Młynarski|
  Sean Lampley|Mike Todorovich|Don Ackerman|Štefan Svitek|Henry Akin|Randy White|Dariusz Zelig|Helen Darling|
  Ousmane Cisse|D. J. Thompson|Bennie Swain|Audie Norris|Frank Hamblen|Matt Bullard|Ekaterina Demagina|
  Darrel Mitchell|Jerry Johnson|Corky Calhoun|Sharone Wright|Suleiman Ali Nashnush|Roy Rogers|Roberto Fortes|
  Jimmy McKinney|Marouan Laghnej|Antti Nikkilä|Jake Voskuhl|Tremaine Fowlkes|Tim Floyd|Red Klotz|Joaquim Gomes|
  Tariq Kirksay|Alejandro Urtasun|Tamecka Dixon|Antwaan Randle El|Michael Ruffin|Robert Dozier|Alan Voskuil|
  Mwadi Mabika|Steve Downing|Jesse Young|Ernie Barrett|Sašo Ožbolt|Bill Mlkvy|Davor Marcelić|Xue Yuyang|Armon Johnson|
  George Banks|Adam Haluska|Kalana Greene|Lindsay Taylor|Kirby Minter|Pat Calathes|Sharon Drucker|Mary Anne O'Connor|
  Odis Allison|Michala Hartigová|Kateřina Elhotová|Džems Raudziņš|Arvīds Jurgens|Kim Gaucher|Darnell Robinson|
  Takuya Kawamura|Wayne Cooper|Chris Kramer|Darren Daye|Lee Smith|Stefano Mancinelli|Walter Bond|Russell Cross|
  Orien Greene|Walter Magnifico|Clifford Rozier|Larry Wright|Dick Garrett|Dave Budd|Greg Buckner|Charis Giannopoulos|
  Nyambi Nyambi|Wayne Kreklow|George Kaftan|Ed Nealy|Iva Perovanović|Mike Green|Todd Heap|Hrvoje Perić|David Noel|
  Jay Miller|Rich Kelley|Jack Nichols|David Moss|Mareike Adermann|Zabian Dowdell|Mark McNamara|Wally Osterkorn|
  Leon Benbow|Chris Carr|Jack McMahon|Roshown McLeod|Thomas Gardner|Nebojša Bogavac|Allan Ray|T.J. Carter|
  K'zell Wesson|James Bailey|John Cox|Dionte Christmas|Matej Mamić|Geppi Cucciari|Mike Penberthy|Tarzan Cooper|
  Chioma Nnamaka|Li Shanshan|Zhang Fan|Zhao Shuang|Eric Murdock|Aggelos Koronios|Chen Xiaoli|
  Jurgita Štreimikytė-Virbickienė|Gary Forbes|Ken Charles|Loree Moore|Darren Morningstar|Anna DeForge|Germán Scarone|
  Giedrė Paugaitė|Dudley DeGroot|Robert Rothbart|Richard Dumas|Aco Petrović|Vassilis Xanthopoulos|Cedric Henderson|
  Darrell Allums|Mark Macon|Brian Lynch|Jimmy Rodgers|Howard Komives|Erwin Louis Mueller|Géraldine Robert|
  Hervé Dubuisson|Ines Ajanović|Rick Robey|Guy Goodes|Art Harris|Jeff Nordgaard|Jackie Butler|Charles O'Bannon|
  Rubén Garcés|Jay Dickey|Jonas Wohlfarth-Bottermann|Gene Berce|Rashad Wright|Nikos Chatzis|Vlad Moldoveanu|
  Jermaine Taylor|Vitali Nossov|Will McDonald|Randy Allen|Tamar Slay|Lynetta Kizer|Gary Franks|Raviv Limonad|
  Taylor Griffin|Gerald Brown|David Simon|Joe Crawford|Marques Green|Rodrigo San Miguel|Herb Brown|Sitapha Savané|
  Kenny Satterfield|Branko Milisavljević|Jacky Chazalon|Dewarick Spencer|Greg Kite|Todor Stoykov|Ali Doraghi|
  Iman Zandi|Javad Davari|Andrew DeClercq|Mark Miller|Ivan Johnson|Marqus Blakely|Vyktor Berežnoj|Kateřina Bartoňová|
  Tereza Krakovičová|Ji Yanyan|Eric Dawson|José Manuel Monsalve|Julius Hodge|Donnie Butcher|Don Collins|
  Aleksandar Radojević|Marouan Kechrid|Anna Petrakova|Ngiendula Filipe|Manolis Papamakarios|Craig Robinson|Ed Manning|
  Jawann Oldham|Nacho Azofra|Alex King|Dwayne Collins|Saša Vasiljević|Kevin Murphy|Nizar Knioua|Stanley Roberts|
  Bob Allen|Melvin Turpin|Aleksejs Anufrijevs|Duane Cooper|Christian Maråker|Antonio Lang|Reggie Redding|Lee Johnson|
  Charles García|Hank Biasatti|Žygimantas Jonušas|Mamadou N'Diaye|Dragan Lukovski|Clarence Kea|Guilherme Giovannoni|
  Donell Taylor|Corey Williams|Travis Watson|Delaney Rudd|Angelo Musi|Yannis Kalampokis|Vern Gardner|
  Ignacio Rodríguez|Joe Bradley|Cheikh Samb|Folarin Campbell|Alec Kessler|Larry Micheaux|Jack Garfinkel|Bryan Bracey|
  Ufuk Sarıca|Kim Joo-sung|Antonio Harvey|Zuzana Žirková|Bolesław Kwiatkowski|Yannis Giannoulis|Tony Brown|
  Chris Hunter|Ricky Minard|Román Montañez|Miguel Ángel Estrada Cobeña|Geethu Anna Jose|Don May|Butch Carter|
  Aivar Kuusmaa|Khalid Reeves|Adonis Jordan|Adrian Banks|Bud Acton|Eduardo Kapstein|Agnieszka Bibrzycka|Paul Birch|
  Petar Božić|Pete Brennan|Julio Lamas|Al Skinner|Sean Colson|Stefano Rusconi|Fred Carter|Penny Toler|
  Livio Franceschini|Petr Benda|Pete Myers|Cuonzo Martin|Curtis Blair|Shawn King|Aaron Doornekamp|Anda Eibele|
  Andrea Crosariol|Monica Wright|Stefhon Hannah|Romana Hejdová|Michelle Plouffe|Christian Burns|Liu Dan|
  Chris Corchiani|Miranda Ayim|Andrej Urlep|Damone Brown|George Lehmann|Clem Haskins|George Carter|Ray Scott|
  Chuck Aleksinas|Nenad Miljenović|George Adams|Cliff Meely|Conner Henry|Marc Iavaroni|Frank Saul|Gus Gerard|Art Long|
  Gianfranco Pieri|Aya Traoré|Soumaila Samake|Dar Tucker|Tim Burroughs|Herbert Hill|David Lighty|Horacio Llamas|
  Horacio López|Zhang Hui|Boban Janković|John Gianelli|Hank Finkel|Dionisio Calvo|Divaldo Mbunga|Juan Antonio Morales|
  Jasmin Hukić|Luke Zeller|Juan Ostoic|Dennis Bell|Ketia Swanier|Ivan Radenović|Kevin McKenna|Kelsey Griffin|
  Kim Perrot|Juan Gazsó|Ebony Hoffman|Justas Sinica|Jung Sun-min|Junior Burrough|Lizanne Murphy|Erik Daniels|
  Kevinn Pinkney|Kenny Gregory|Álex Llorca|Len Elmore|Justin Harper|Boris Gorenc|Brett Maher|Rex Morgan|Bob Armstrong|
  Bob Arnzen|Tang Hamilton|Billy Ray Bates|Sin Jung-ja|Richard Stengel|Les Jepsen|Briann January|Richard Anderson|
  Alex Scales|Rick Brunson|Pilar Valero|Carlos Quintanar|Rick Mount|Bohumil Tomášek|Carmelo Cabrera|Barış Hersek|
  Pokey Chatman|Charles B. Black|Polina Tzekova|Radovan Radović|Rafael Addison|Pop Gates|Volha Padabed|
  Alexander Lokhmanchuk|Raymond Brown|Raymond Higgs|Luis Miguel Santillana|Roland Taylor|Logi Gunnarsson|
  Rose Anderson|Lazaro Borrell|Maarty Leunen|Marcedes Walker|Mactabene Amachree|Filip Dylewicz|Manuel Flores Sánchez|
  Maksym Zvonov|Glen Combs|God Shammgod|Tomislav Ružić|Vladimir Geronimo|Max Kougere|Jackie Moreland|Daniele Magro|
  Alain Gilles|Darington Hobson|Aleksandr Bashminov|Keith McLeod|Sherron Collins|Allison Hightower|Dwight Anderson|
  Andrea Stinson|Haris Brkić|Anthony King|Tari Phillips|Tangela Smith|Jakov Vladović|Vlade Đurović|John Richter|
  Glenn McDonald|Phil Hankinson|Anthony Grundy|Wally Walker|Steve Kuberski|Harthorne Wingo|Salva Arco|Kim Anderson|
  Tom Harmon|Jason Rich|Javier Beirán|Thomas Abercrombie|Kevin Sheppard|Dita Krūmberga|Maurice King|Bill Curley|
  Stewart Granger|Winford Boynes|Jennifer Rizzotti|Orhun Ene|Jerry Harkness|Jerome Randle|Joe Binion|Joe Graboski|
  Grady Lewis|Eric Fernsten|Jermaine Jackson|Stan Love|Dwayne Washington|Dragan Kovačić|Marques Bragg|Dušan Jelić|
  Drew Naymick|Marcus Douthit|Jim Barnett|Tamika Williams|Stephanie White|Jesse Branson|Martellus Bennett|
  Byron Wesley|John Hargis|Zhan Shuping|Maciej Zieliński|Stefano Garris|Jared Newson|Gergana Branzova|Jens Kujawa|
  Frido Frey|Johannes Herber|Moritz Kleine-Brockhoff|Yohann Sangare|Michael Meeks|Zhang Jinsong|Sebastian Machowski|
  Keith Herron|Russ Schoene|Marko Car|Ruben Boykin|Willi Daume|Sun Jun|Armin Andres|Yassin Idbihi|Tod Murphy|
  Hyun Joo-Yup|Midde Hamrin|Frank Turner|Dane Watts|Linda Fröhlich|Miljan Pavković|Vukašin Aleksić|Bob Greacen|
  Rumeal Robinson|Memos Ioannou|Tony Smith|Aggelos Tsamis|Jahmar Young|Charles Johnson|Linton Townes|Mike Peplowski|
  Brad Sellers|Vital Eiselt|Mateusz Kostrzewski|Adam Chubb|Clemon Johnson|Ivica Jurković|Dušan Vukčević|Robin Jones|
  Phil Walker|Serhat Çetin|Michael Smith|Kirk Haston|Dru Joyce|Wayne Radford|Jake Bornheimer|Will Conroy|
  Stanisław Olejniczak|Nathan Peavy|Charles Dudley|Don Reid|Antonio Martín Espina|Phil Jordon|George Dempsey|
  Gianfranco Bersani|Edina Müller|Elvis Évora|Jeff Gibbs|Roberto Premier|Armando Costa|Johnny High|Paul Hoffman|
  Elvir Ovčina|Rickey Paulding|Gerald Glass|Scott Haskin|Jared Reiner|Emil Assad Rached|Honey Russell|Earl Gardner|
  Rich Johnson|Dwayne Schintzius|London Fletcher|Teddy Gipson|Robert Vaden|Kathrin Ress|Raitis Grafs|Ashley Robinson|
  Charles Shackleford|Chris Richard|John Barnhill|Miguel Lutonda|Lee Chung-hee|Lisa Willis|Kristin Haynie|
  Sandora Irvin|Jermareo Davidson|José Miguel Antúnez|Cüneyt Erden|Alessandro De Pol|Trent Plaisted|Nadav Henefeld|
  Goose Tatum|Velimir Radinović|Ben Hansbrough|Daniel Farabello|Andre Riddick|Veselin Matić|Andrés Guibert|Jim Boylan|
  Lawrence Moten|Paul Dawkins|Felizardo Ambrosio|Greg Kelser`,
 aliases: {
  'King James': 'LeBron James',
  'LBJ': 'LeBron James',
  'Lebron': 'LeBron James',
  'James': 'LeBron James',
  'Bron': 'LeBron James',
  'MJ': 'Michael Jordan',
  'Air Jordan': 'Michael Jordan',
  'Jordan': 'Michael Jordan',
  'Mike Jordan': 'Michael Jordan',
  'Kobe': 'Kobe Bryant',
  'Black Mamba': 'Kobe Bryant',
  'Mamba': 'Kobe Bryant',
  'Steph Curry': 'Stephen Curry',
  'Curry': 'Stephen Curry',
  'Steph': 'Stephen Curry',
  'Chef Curry': 'Stephen Curry',
  'Shaq': 'Shaquille O\'Neal',
  'O\'Neal': 'Shaquille O\'Neal',
  'Shaquille': 'Shaquille O\'Neal',
  'Shaq O\'Neal': 'Shaquille O\'Neal',
  'KD': 'Kevin Durant',
  'Durantula': 'Kevin Durant',
  'Magic': 'Magic Johnson',
  'Earvin Johnson': 'Magic Johnson',
  'Earvin Magic Johnson': 'Magic Johnson',
  'Johnson': 'Magic Johnson',
  'Larry Legend': 'Larry Bird',
  'Giannis': 'Giannis Antetokounmpo',
  'Greek Freak': 'Giannis Antetokounmpo',
  'Luka': 'Luka Dončić',
  'Kareem': 'Kareem Abdul-Jabbar',
  'Lew Alcindor': 'Kareem Abdul-Jabbar',
  'Kareem Abdul Jabbar': 'Kareem Abdul-Jabbar',
  'Jabbar': 'Kareem Abdul-Jabbar',
  'D Wade': 'Dwyane Wade',
  'Dwayne Wade': 'Dwyane Wade',
  'Flash': 'Dwyane Wade',
  'Kyrie': 'Kyrie Irving',
  'Uncle Drew': 'Kyrie Irving',
  'The Beard': 'James Harden',
  'Russ': 'Russell Westbrook',
  'Brodie': 'Russell Westbrook',
  'Joker': 'Nikola Jokić',
  'AD': 'Anthony Davis',
  'Davis': 'Anthony Davis',
  'Kawhi': 'Kawhi Leonard',
  'The Klaw': 'Kawhi Leonard',
  'AI': 'Allen Iverson',
  'The Answer': 'Allen Iverson',
  'Dirk': 'Dirk Nowitzki',
  'Wilt': 'Wilt Chamberlain',
  'Wilt the Stilt': 'Wilt Chamberlain',
  'Russell': 'Bill Russell',
  'Hakeem': 'Hakeem Olajuwon',
  'The Dream': 'Hakeem Olajuwon',
  'Akeem Olajuwon': 'Hakeem Olajuwon',
  'Sir Charles': 'Charles Barkley',
  'Chuck': 'Charles Barkley',
  'The Worm': 'Dennis Rodman',
  'CP3': 'Chris Paul',
  'Melo': 'Carmelo Anthony',
  'Carmelo': 'Carmelo Anthony',
  'Anthony': 'Carmelo Anthony',
  'Klay': 'Klay Thompson',
  'Thompson': 'Klay Thompson',
  'Draymond': 'Draymond Green',
  'Green': 'Draymond Green',
  'Dame': 'Damian Lillard',
  'Dame Dolla': 'Damian Lillard',
  'D Rose': 'Derrick Rose',
  'Rose': 'Derrick Rose',
  'Howard': 'Dwight Howard',
  'Superman': 'Dwight Howard',
  'KG': 'Kevin Garnett',
  'The Big Ticket': 'Kevin Garnett',
  'Yao': 'Yao Ming',
  'Vinsanity': 'Vince Carter',
  'Carter': 'Vince Carter',
  'T-Mac': 'Tracy McGrady',
  'The Truth': 'Paul Pierce',
  'Allen': 'Ray Allen',
  'Jesus Shuttlesworth': 'Ray Allen',
  'Parker': 'Tony Parker',
  'Manu': 'Manu Ginóbili',
  'Emanuel Ginobili': 'Manu Ginóbili',
  'Jimmy Buckets': 'Jimmy Butler',
  'Butler': 'Jimmy Butler',
  'Book': 'Devin Booker',
  'Ant': 'Anthony Edwards',
  'Ant Man': 'Anthony Edwards',
  'Edwards': 'Anthony Edwards',
  'Ja': 'Ja Morant',
  'Zion': 'Zion Williamson',
  'Wemby': 'Victor Wembanyama',
  'Wembanyama': 'Victor Wembanyama',
  'SGA': 'Shai Gilgeous-Alexander',
  'Shai': 'Shai Gilgeous-Alexander',
  'Shai Gilgeous Alexander': 'Shai Gilgeous-Alexander',
  'Trae': 'Trae Young',
  'Ice Trae': 'Trae Young',
  'Young': 'Trae Young',
  'PG13': 'Paul George',
  'PG': 'Paul George',
  'George': 'Paul George',
  'The Mailman': 'Karl Malone',
  'Malone': 'Karl Malone',
  'The Admiral': 'David Robinson',
  'Robinson': 'David Robinson',
  'Zeke': 'Isiah Thomas',
  'Thomas': 'Isiah Thomas',
  'Dr J': 'Julius Erving',
  'Doctor J': 'Julius Erving',
  'Miller': 'Reggie Miller',
  'Gasol': 'Pau Gasol',
  'The Big O': 'Oscar Robertson',
  'Big O': 'Oscar Robertson',
  'The Logo': 'Jerry West',
  'West': 'Jerry West',
  'Hondo': 'John Havlicek',
  'Pistol Pete': 'Pete Maravich',
  'Pistol Pete Maravich': 'Pete Maravich',
  'The Chief': 'Robert Parish',
  'Big Game James': 'James Worthy',
  'Human Highlight Film': 'Dominique Wilkins',
  'Nique': 'Dominique Wilkins',
  'Wilkins': 'Dominique Wilkins',
  'Clyde the Glide': 'Clyde Drexler',
  'The Glove': 'Gary Payton',
  'Payton': 'Gary Payton',
  'Reign Man': 'Shawn Kemp',
  'Zo': 'Alonzo Mourning',
  'Mutombo': 'Dikembe Mutombo',
  'Dikembe': 'Dikembe Mutombo',
  'Anfernee Hardaway': 'Penny Hardaway',
  'Penny': 'Penny Hardaway',
  'Hardaway': 'Penny Hardaway',
  'Hill': 'Grant Hill',
  'C-Webb': 'Chris Webber',
  'Amare Stoudemire': 'Amar\'e Stoudemire',
  'Amare': 'Amar\'e Stoudemire',
  'STAT': 'Amar\'e Stoudemire',
  'Rondo': 'Rajon Rondo',
  'Love': 'Kevin Love',
  'DeRozan': 'DeMar DeRozan',
  'Wall': 'John Wall',
  'Boogie': 'DeMarcus Cousins',
  'Boogie Cousins': 'DeMarcus Cousins',
  'Iggy': 'Andre Iguodala',
  'Ron Artest': 'Metta World Peace',
  'Metta Sandiford-Artest': 'Metta World Peace',
  'Artest': 'Metta World Peace',
  'Big Ben': 'Ben Wallace',
  'Wallace': 'Ben Wallace',
  'Sheed': 'Rasheed Wallace',
  'Mr Big Shot': 'Chauncey Billups',
  'Rip Hamilton': 'Richard Hamilton',
  'Big Shot Bob': 'Robert Horry',
  'Toni Kukoc': 'Toni Kukoč',
  'Starbury': 'Stephon Marbury',
  'Agent Zero': 'Gilbert Arenas',
  'Linsanity': 'Jeremy Lin',
  'Spida': 'Donovan Mitchell',
  'Spida Mitchell': 'Donovan Mitchell',
  'Mitchell': 'Donovan Mitchell',
  'Brown': 'Jaylen Brown',
  'Murray': 'Jamal Murray',
  'KAT': 'Karl-Anthony Towns',
  'Karl Anthony Towns': 'Karl-Anthony Towns',
  'Bam': 'Bam Adebayo',
  'Hali': 'Tyrese Haliburton',
  'Spicy P': 'Pascal Siakam',
  'Sabonis': 'Domantas Sabonis',
  'Ball': 'LaMelo Ball',
  'Melo Ball': 'LaMelo Ball',
  'LaMelo': 'LaMelo Ball',
  'Lonzo': 'Lonzo Ball',
  'Zo Ball': 'Lonzo Ball',
  'Porzingis': 'Kristaps Porziņģis',
  'KP': 'Kristaps Porziņģis',
  'Unicorn': 'Kristaps Porziņģis',
  'Holiday': 'Jrue Holiday',
  'Lopez': 'Brook Lopez',
  'Smart': 'Marcus Smart',
  'Wiggins': 'Andrew Wiggins',
  'Chet': 'Chet Holmgren',
  'Paolo': 'Paolo Banchero',
  'Cade': 'Cade Cunningham',
  'Bridges': 'Mikal Bridges',
  'D Lo': 'D\'Angelo Russell',
  'DLo': 'D\'Angelo Russell',
  'DAngelo Russell': 'D\'Angelo Russell',
  'Kuz': 'Kyle Kuzma',
  'Bronny': 'Bronny James',
  'LeBron James Jr': 'Bronny James',
  'JR Smith': 'J.R. Smith',
  'Smith': 'J.R. Smith',
  'Crawford': 'Jamal Crawford',
  'Z-Bo': 'Zach Randolph',
  'Iso Joe': 'Joe Johnson',
  'Williams': 'Deron Williams',
  'D-Will': 'Deron Williams',
  'Peja': 'Peja Stojaković',
  'Predrag Stojakovic': 'Peja Stojaković',
  'White Chocolate': 'Jason Williams',
  'The Matrix': 'Shawn Marion',
  'Jermaine ONeal': 'Jermaine O\'Neal',
  'Tyrone Bogues': 'Muggsy Bogues',
  'Muggsy': 'Muggsy Bogues',
  'Anthony Webb': 'Spud Webb',
  'Grandmama': 'Larry Johnson',
  'Clyde Frazier': 'Walt Frazier',
  'Walt Clyde Frazier': 'Walt Frazier',
  'Iceman': 'George Gervin',
  'The Iceman': 'George Gervin',
  'Drazen Petrovic': 'Dražen Petrović',
  'Walker': 'Kemba Walker',
  'Kemba': 'Kemba Walker',
  'IT': 'Isaiah Thomas',
  'Ibaka': 'Serge Ibaka',
  'Adams': 'Steven Adams',
  'Dragic': 'Goran Dragić',
  'The Dragon': 'Goran Dragić',
  'Sengun': 'Alperen Şengün',
  'Wagner': 'Franz Wagner',
  'J Dub': 'Jalen Williams',
  'JDub': 'Jalen Williams',
  'C.J. McCollum': 'CJ McCollum',
  'Gordon': 'Aaron Gordon',
  'AC': 'Alex Caruso',
  'Carushow': 'Alex Caruso',
  'Pat Bev': 'Patrick Beverley',
  'Born Ready': 'Lance Stephenson',
  'White Mamba': 'Brian Scalabrine',
  'Boban': 'Boban Marjanović',
  'Glenn Rivers': 'Doc Rivers',
  'The Jet': 'Kenny Smith',
  'AC Green': 'A.C. Green',
  'Jackson': 'Phil Jackson',
  'R.J. Barrett': 'RJ Barrett',
  'O.G. Anunoby': 'OG Anunoby',
  'Hart': 'Josh Hart',
  'DeAndre Ayton': 'Deandre Ayton',
  'MPJ': 'Michael Porter Jr.',
  'Michael Porter': 'Michael Porter Jr.',
  'Porter': 'Michael Porter Jr.',
  'JJJ': 'Jaren Jackson Jr.',
  'Jaren Jackson': 'Jaren Jackson Jr.',
  'Dennis Schroeder': 'Dennis Schröder',
  'Schroder': 'Dennis Schröder',
  'Vucevic': 'Nikola Vučević',
  'Vooch': 'Nikola Vučević',
  'White': 'Derrick White',
  'UD': 'Udonis Haslem',
  'Rio': 'Mario Chalmers',
  'Rice': 'Glen Rice',
  'KJ': 'Kevin Johnson',
  'Tiny Archibald': 'Nate Archibald',
  'Nate Tiny Archibald': 'Nate Archibald',
  'The Big E': 'Elvin Hayes',
  'Earl the Pearl': 'Earl Monroe',
  'Earl The Pearl Monroe': 'Earl Monroe',
  'Skywalker': 'David Thompson',
  'English': 'Alex English',
  'Jones': 'Sam Jones',
  'King': 'Bernard King',
  'Davis Jr': 'Baron Davis',
  'Jason Terry Jet': 'Jason Terry',
  'The A-Train': 'Artis Gilmore',
  'KCP': 'Kentavious Caldwell-Pope',
  'Kentavious Caldwell Pope': 'Kentavious Caldwell-Pope',
  'Swaggy P': 'Nick Young',
  'Big Baby': 'Glen Davis',
  'Big Baby Davis': 'Glen Davis',
  'Darko': 'Darko Miličić',
  'OJ Mayo': 'O.J. Mayo',
  'Jimmer': 'Jimmer Fredette',
  'Lou Will': 'Lou Williams',
  'Grindfather': 'Tony Allen',
  'J-Smoove': 'Josh Smith',
  'AK47': 'Andrei Kirilenko',
  'AK-47': 'Andrei Kirilenko',
  'Birdman': 'Chris Andersen',
  'Delly': 'Matthew Dellavedova',
  'KC Jones': 'K.C. Jones',
  'JoJo White': 'Jo Jo White',
  'Rudy T': 'Rudy Tomjanovich',
  'World B Free': 'World B. Free',
  'Lloyd Free': 'World B. Free',
  'Chocolate Thunder': 'Darryl Dawkins',
  'Mo Cheeks': 'Maurice Cheeks',
  'X-Man': 'Xavier McDaniel',
  'Nance': 'Larry Nance',
  'Harper': 'Ron Harper',
  'BJ Armstrong': 'B.J. Armstrong',
  'The Microwave': 'Vinnie Johnson',
  'Mad Max': 'Vernon Maxwell',
  'Uncle Cliff': 'Clifford Robinson',
  'Cliff Robinson': 'Clifford Robinson',
  'Thunder Dan': 'Dan Majerle',
  'Big Dog': 'Glenn Robinson',
  'Monster Mash': 'Jamal Mashburn',
  'Nick the Quick': 'Nick Van Exel',
  'The Little General': 'Avery Johnson',
  'Mighty Mouse': 'Damon Stoudamire',
  'Chris Jackson': 'Mahmoud Abdul-Rauf',
  'K-Mart': 'Kenyon Martin',
  'Gheorghe Muresan': 'Gheorghe Mureșan',
  'Hedo Turkoglu': 'Hedo Türkoğlu',
  'Hidayet Turkoglu': 'Hedo Türkoğlu',
  'Stevie Franchise': 'Steve Francis',
  'J-Rich': 'Jason Richardson',
  'Skip to My Lou': 'Rafer Alston',
  'Captain Jack': 'Stephen Jackson',
  'JJ Barea': 'J.J. Barea',
  'Jose Juan Barea': 'J.J. Barea',
  'Brazilian Blur': 'Leandro Barbosa',
  'Nene': 'Nenê',
  'Nene Hilario': 'Nenê',
  'Manimal': 'Kenneth Faried',
  'Crash': 'Gerald Wallace',
  'Big Z': 'Zydrunas Ilgauskas',
  'Anderson Varejao': 'Anderson Varejão',
  'Larry Nance Jr': 'Larry Nance Jr.',
  'Captain Kirk': 'Kirk Hinrich',
  'Kelly Oubre': 'Kelly Oubre Jr.',
  'Jose Calderon': 'José Calderón',
  'Valanciunas': 'Jonas Valančiūnas',
  'JV': 'Jonas Valančiūnas',
  'PJ Tucker': 'P.J. Tucker',
  'Lu Dort': 'Luguentz Dort',
  'Herb Jones': 'Herbert Jones',
  'Tim Hardaway Jr': 'Tim Hardaway Jr.',
  'Jabari Smith': 'Jabari Smith Jr.',
  'Enes Kanter': 'Enes Kanter Freedom',
  'Enes Freedom': 'Enes Kanter Freedom',
  'Kanter': 'Enes Kanter Freedom',
  'Big Country': 'Bryant Reeves',
  'Trey Murphy': 'Trey Murphy III',
  'Dereck Lively': 'Dereck Lively II',
  'Lively': 'Dereck Lively II',
  'Benn Mathurin': 'Bennedict Mathurin',
  'V.J. Edgecombe': 'VJ Edgecombe',
  'Sweetwater Clifton': 'Nat Clifton',
  'Nat Sweetwater Clifton': 'Nat Clifton',
  'Tom Sanders': 'Satch Sanders',
  'Downtown Freddie Brown': 'Fred Brown',
  'Lafayette Lever': 'Fat Lever',
  'Eric Floyd': 'Sleepy Floyd',
  'Cornbread Maxwell': 'Cedric Maxwell',
  'ML Carr': 'M.L. Carr',
  'Sugar Ray Richardson': 'Michael Ray Richardson',
  'Micheal Ray Richardson': 'Michael Ray Richardson',
  'Sarunas Marciulionis': 'Šarūnas Marčiulionis',
  'PJ Brown': 'P.J. Brown',
  'Dino Radja': 'Dino Rađa',
  'Brian Williams': 'Bison Dele',
  'Mickael Pietrus': 'Mickaël Piétrus',
  'Boobie Gibson': 'Daniel Gibson',
  'JJ Hickson': 'J.J. Hickson',
  'Time Lord': 'Robert Williams',
  'Robert Williams III': 'Robert Williams',
  'Andres Nocioni': 'Andrés Nocioni',
  'Nikola Mirotic': 'Nikola Mirotić',
  'TJ Warren': 'T.J. Warren',
  'TJ McConnell': 'T.J. McConnell',
  'MKG': 'Michael Kidd-Gilchrist',
  'Michael Kidd Gilchrist': 'Michael Kidd-Gilchrist',
  'PJ Washington': 'P.J. Washington',
  'Wendell Carter': 'Wendell Carter Jr.',
  'Mohamed Bamba': 'Mo Bamba',
  'Otto Porter': 'Otto Porter Jr.',
  'Dario Saric': 'Dario Šarić',
  'Deuce McBride': 'Miles McBride',
  'Nenad Krstic': 'Nenad Krstić',
  'Nicolas Claxton': 'Nic Claxton',
  'Cam Johnson': 'Cameron Johnson',
  'Gary Trent': 'Gary Trent Jr.',
  'Ersan Ilyasova': 'Ersan İlyasova',
  'Nikola Pekovic': 'Nikola Peković',
  'Andris Biedrins': 'Andris Biedriņš',
  'Sasha Vujacic': 'Sasha Vujačić',
  'The Machine': 'Sasha Vujačić',
  'Marvin Bagley': 'Marvin Bagley III',
  'Jaime Jaquez': 'Jaime Jaquez Jr.',
  'Jaquez': 'Jaime Jaquez Jr.',
  'Nikola Jovic': 'Nikola Jović',
  'Mo Wagner': 'Moritz Wagner',
  'Rasho Nesterovic': 'Rasho Nesterović',
  'Davis Bertans': 'Dāvis Bertāns',
  'Tomas Satoransky': 'Tomáš Satoranský',
  'Rudy Fernandez': 'Rudy Fernández',
  'Ray Felton': 'Raymond Felton',
  'Bryant': 'Kobe Bryant',
  'Antetokounmpo': 'Giannis Antetokounmpo',
  'Wade': 'Dwyane Wade',
  'Booker': 'Devin Booker',
  'Williamson': 'Zion Williamson',
  'Griffin': 'Blake Griffin',
  'Kerr': 'Steve Kerr',
  'Simmons': 'Ben Simmons',
  'Reed': 'Willis Reed',
  'Rivers': 'Doc Rivers',
  'Bynum': 'Andrew Bynum',
  'Prince': 'Tayshaun Prince',
  'Beasley': 'Michael Beasley',
  'Evans': 'Tyreke Evans',
  'Schayes': 'Dolph Schayes',
  'Murphy': 'Calvin Murphy',
  'Paxson': 'John Paxson',
  'Armstrong': 'B.J. Armstrong',
  'Person': 'Chuck Person',
  'Mason': 'Anthony Mason',
  'Christie': 'Doug Christie',
  'Miles': 'Darius Miles',
  'Bell': 'Raja Bell',
  'Reid': 'Naz Reid',
  'Henderson': 'Scoot Henderson',
  'Campbell': 'Elden Campbell',
  'Lloyd': 'Earl Lloyd',
  'Hudson': 'Lou Hudson',
  'Marshall': 'Donyell Marshall',
  'Brewer': 'Ronnie Brewer',
  'Collison': 'Nick Collison',
  'Harrington': 'Al Harrington',
  'Daniels': 'Dyson Daniels',
  'Ross': 'Terrence Ross',
  'Claxton': 'Nic Claxton',
  'Sharpe': 'Shaedon Sharpe',
  'Watson': 'Peyton Watson',
  'Mann': 'Terance Mann',
  'Dieng': 'Gorgui Dieng',
  'Armon Gilliam': 'Armen Gilliam',
  'KJ Martin': 'Kenyon Martin Jr.',
  'Kenyon Martin Jr': 'Kenyon Martin Jr.',
  'Mike Dunleavy Jr': 'Mike Dunleavy Jr.',
  'Thanasis': 'Thanasis Antetokounmpo',
  'Kostas': 'Kostas Antetokounmpo',
  'NAW': 'Nickeil Alexander-Walker',
  'Nickeil Alexander Walker': 'Nickeil Alexander-Walker',
  'THT': 'Talen Horton-Tucker',
  'Talen Horton Tucker': 'Talen Horton-Tucker',
  'Nah\'Shon Hyland': 'Bones Hyland',
  'Juancho': 'Juancho Hernangómez',
  'Juancho Hernangomez': 'Juancho Hernangómez',
  'Greivis Vasquez': 'Greivis Vásquez',
  'Vladimir Radmanovic': 'Vladimir Radmanović',
  'Vlad Radmanovic': 'Vladimir Radmanović',
  'Mirza Teletovic': 'Mirza Teletović',
  'Donatas Motiejunas': 'Donatas Motiejūnas',
  'Gordan Giricek': 'Gordan Giriček',
  'Sasha Pavlovic': 'Sasha Pavlović',
  'Mo Harkless': 'Maurice Harkless',
  'Moe Harkless': 'Maurice Harkless',
  'Svi': 'Svi Mykhailiuk',
  'Sviatoslav Mykhailiuk': 'Svi Mykhailiuk',
  'Mo Speights': 'Marreese Speights',
  'JTA': 'Juan Toscano-Anderson',
  'Kevin Porter': 'Kevin Porter Jr.',
  'Dennis Smith': 'Dennis Smith Jr.',
  'Danuel House': 'Danuel House Jr.',
  'Lonnie Walker': 'Lonnie Walker IV',
  'Glenn Robinson 3': 'Glenn Robinson III',
  'Andre Jackson': 'Andre Jackson Jr.',
  'Roger Mason': 'Roger Mason Jr.',
  'Vince Williams': 'Vince Williams Jr.',
  'Craig Porter': 'Craig Porter Jr.',
  'Kevin Knox II': 'Kevin Knox'
 }
};
