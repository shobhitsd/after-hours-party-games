export default {
 id: 'fighter',
 title: 'Name a boxer, wrestler or MMA fighter',
 icon: '🥊',
 note: 'Boxing, pro wrestling, MMA or Olympic wrestling.',
 people: true,
 common: `Muhammad Ali|Mike Tyson|Floyd Mayweather|Manny Pacquiao|John Cena|The Rock|The Undertaker|Conor McGregor|
  Khabib Nurmagomedov|The Great Khali|Mary Kom|Hulk Hogan|Stone Cold Steve Austin|Triple H|Randy Orton|Roman Reigns|
  Brock Lesnar|Rey Mysterio|Batista|Shawn Michaels|Kane|Big Show|Ric Flair|Andre the Giant|Jon Jones|Ronda Rousey|
  Canelo Álvarez|Tyson Fury|Anthony Joshua|Evander Holyfield|George Foreman|Vijender Singh|Sushil Kumar|Bajrang Punia|
  Vinesh Phogat|Dara Singh|Seth Rollins|CM Punk|Edge|Eddie Guerrero|Bret Hart|Jake Paul`,
 uncommon: `Joe Frazier|Sugar Ray Leonard|Rocky Marciano|Joe Louis|Jack Dempsey|Sonny Liston|Larry Holmes|Lennox Lewis|
  Wladimir Klitschko|Vitali Klitschko|Oleksandr Usyk|Deontay Wilder|Oscar De La Hoya|Sugar Ray Robinson|Marvin Hagler|
  Thomas Hearns|Roberto Durán|Julio César Chávez|Roy Jones Jr.|Gennady Golovkin|Naoya Inoue|Terence Crawford|
  Gervonta Davis|Vasyl Lomachenko|Amir Khan|Ricky Hatton|Naseem Hamed|Frank Bruno|Katie Taylor|Logan Paul|
  Anderson Silva|Georges St-Pierre|Daniel Cormier|Israel Adesanya|Alex Pereira|Islam Makhachev|Kamaru Usman|
  Francis Ngannou|Chuck Liddell|Nate Diaz|Dustin Poirier|Charles Oliveira|Max Holloway|Ilia Topuria|Sean O'Malley|
  Jorge Masvidal|Michael Bisping|Amanda Nunes|Valentina Shevchenko|Zhang Weili|Fedor Emelianenko|Sakshi Malik|
  Geeta Phogat|Babita Phogat|Jinder Mahal|Cody Rhodes|The Miz|Dolph Ziggler|Chris Jericho|Kurt Angle|Mick Foley|
  Goldberg|Sting|Booker T|Rob Van Dam|Jeff Hardy|Matt Hardy|Kevin Nash|Ultimate Warrior|Randy Savage|Roddy Piper|
  Mark Henry|Bobby Lashley|Drew McIntyre|AJ Styles|Bray Wyatt|Braun Strowman|Becky Lynch|Charlotte Flair|Sasha Banks|
  Bayley|Asuka|Rhea Ripley|Trish Stratus|Lita|Chyna|Paul Heyman|Vince McMahon|Daniel Bryan|Dean Ambrose|Sheamus|
  Kofi Kingston|Bianca Belair|Jey Uso|Gunther|Nikhat Zareen|Lovlina Borgohain|Ravi Kumar Dahiya|Yogeshwar Dutt|
  Aman Sehrawat|Shiva Thapa|Amit Panghal|Aleksandr Karelin|Yokozuna|Big Boss Man|Rikishi|Umaga|Kevin Owens|Sami Zayn|
  Finn Bálor|Shinsuke Nakamura|Liv Morgan|Alberto Del Rio|Wade Barrett|John Bradshaw Layfield|Shane McMahon|
  Stephanie McMahon|Christian|Scott Hall|Jake Roberts|Ted DiBiase|Jimmy Snuka|Sgt. Slaughter|Hacksaw Jim Duggan|
  Mr. Perfect|Vader|Bam Bam Bigelow|Kenny Omega|LA Knight|Solo Sikoa|Carlito|Santino Marella|Veer Mahaan|Shanky|Sanga|
  Kavita Devi|Khashaba Jadhav|Dingko Singh|Akhil Kumar|Deepak Punia|Antim Panghal|David Haye|Nikolai Valuev|
  Kostya Tszyu|Amanda Serrano|Micky Ward|Rubin Carter|Chuck Wepner|James J. Braddock|Kimbo Slice|Rich Franklin|
  Antônio Rodrigo Nogueira|Fabrício Werdum|Andrei Arlovski|Chael Sonnen|Ben Askren|Rickson Gracie|Arjan Bhullar|
  The Great Gama|Tiger Jeet Singh|Junkyard Dog|R-Truth|MVP|Shelton Benjamin|Ryback|John Morrison|Bubba Ray Dudley|
  D-Von Dudley|Sid Vicious|Stan Hansen|Brian Pillman|Big John Studd|Rikidōzan|Jumbo Tsuruta|Carmella|Lana|Tamina|
  Mandy Rose|Sonya Deville|Bronson Reed|Chad Gable|Otis|Austin Theory|Grayson Waller|Omos|Ludwig Kaiser|Tommy Fury|
  KSI|Satish Kumar|Kaur Singh|Hawa Singh|Mahabali Satpal|Divya Kakran|Anshu Malik|Sonam Malik|Mark Kerr|Mark Schultz|
  Dave Schultz|Cael Sanderson|Umar Nurmagomedov|Jack Della Maddalena|Shavkat Rakhmonov|Bo Nickal|Benson Henderson|
  Gilbert Melendez|Tim Tszyu|Jaron Ennis|Moses Itauma|Fabio Wardley|Edgar Berlanga|David Morrell|Caleb Plant|
  Primo Carnera|Max Baer|Jersey Joe Walcott|Ezzard Charles|Jess Willard|John L. Sullivan|James J. Corbett|
  Bob Fitzsimmons|Harry Greb|Carlos Monzón|Emile Griffith|Paul Felder|Dan Hooker|Yair Rodríguez|Brian Ortega|
  Chan Sung Jung|Jamahal Hill|Darren Till|Song Yadong|Alexa Grasso|Mackenzie Dern|Jessica Andrade`,
 rare: `Jack Johnson|Archie Moore|Willie Pep|Henry Armstrong|Pernell Whitaker|Félix Trinidad|Shane Mosley|Miguel Cotto|
  Juan Manuel Márquez|Érik Morales|Marco Antonio Barrera|Arturo Gatti|Bernard Hopkins|Errol Spence Jr.|Ryan Garcia|
  Andy Ruiz Jr.|Shakur Stevenson|Dmitry Bivol|Artur Beterbiev|Daniel Dubois|Dillian Whyte|Derek Chisora|Joe Joyce|
  Joe Calzaghe|Chris Eubank|Nigel Benn|Carl Froch|Claressa Shields|Laila Ali|Nicola Adams|Ken Norton|Leon Spinks|
  Michael Spinks|Riddick Bowe|Buster Douglas|Hasim Rahman|Ernie Shavers|Gene Tunney|Max Schmeling|Floyd Patterson|
  Ingemar Johansson|Jake LaMotta|Carmen Basilio|Rocky Graziano|Tony Zale|Marcel Cerdan|Alexis Argüello|
  Salvador Sánchez|Wilfredo Gómez|Aaron Pryor|Hector Camacho|Ray Mancini|James Toney|Mike McCallum|Ricardo López|
  Khaosai Galaxy|Román González|Nonito Donaire|Juan Francisco Estrada|Jermell Charlo|Jermall Charlo|Devin Haney|
  Teófimo López|Josh Taylor|Jack Catterall|Kell Brook|Billy Joe Saunders|Callum Smith|Chris Eubank Jr.|Conor Benn|
  Josh Warrington|Lee Selby|Carl Frampton|Barry McGuigan|Steve Collins|Lloyd Honeyghan|Henry Cooper|Ken Buchanan|
  Jim Watt|Zab Judah|Paulie Malignaggi|Adrien Broner|Danny Garcia|Keith Thurman|Timothy Bradley|Andre Ward|
  Sergey Kovalev|Adonis Stevenson|Badou Jack|Jaime Munguía|David Benavidez|Junto Nakatani|Kazuto Ioka|Jesse Rodríguez|
  Guillermo Rigondeaux|Teófilo Stevenson|Félix Savón|Zhang Zhilei|Agit Kabayel|Joseph Parker|Luis Ortiz|
  Alexander Povetkin|Kubrat Pulev|Chris Arreola|Tommy Morrison|Gerry Cooney|Randy Couture|Tito Ortiz|BJ Penn|
  Nick Diaz|Justin Gaethje|Alexander Volkanovski|Holly Holm|Miesha Tate|Paige VanZant|Cain Velasquez|
  Junior dos Santos|Stipe Miocic|Lyoto Machida|Maurício Rua|Wanderlei Silva|Royce Gracie|Ken Shamrock|Dan Henderson|
  Rashad Evans|Quinton Jackson|Demetrious Johnson|Henry Cejudo|José Aldo|Tom Aspinall|Dricus du Plessis|
  Sean Strickland|Robert Whittaker|Leon Edwards|Belal Muhammad|Paddy Pimblett|Merab Dvalishvili|Khamzat Chimaev|
  Tony Ferguson|Donald Cerrone|Derrick Lewis|Mark Hunt|Frankie Edgar|Urijah Faber|Dominick Cruz|T.J. Dillashaw|
  Cody Garbrandt|Aljamain Sterling|Petr Yan|Brandon Moreno|Alexandre Pantoja|Deiveson Figueiredo|Rose Namajunas|
  Joanna Jędrzejczyk|Julianna Peña|Cris Cyborg|Gina Carano|Kayla Harrison|Jiří Procházka|Jan Błachowicz|
  Glover Teixeira|Magomed Ankalaev|Ciryl Gane|Curtis Blaydes|Sergei Pavlovich|Vitor Belfort|Matt Hughes|Matt Serra|
  Forrest Griffin|Stephan Bonnar|Diego Sanchez|Clay Guida|Anthony Pettis|Eddie Alvarez|Rafael dos Anjos|
  Arman Tsarukyan|Beneil Dariush|Michael Chandler|Colby Covington|Gilbert Burns|Stephen Thompson|Tyron Woodley|
  Robbie Lawler|Johny Hendricks|Carlos Condit|Luke Rockhold|Chris Weidman|Yoel Romero|Paulo Costa|Marvin Vettori|
  Jared Cannonier|Mirko Cro Cop|Alistair Overeem|Bas Rutten|Kazushi Sakuraba|Josh Barnett|Frank Mir|Shane Carwin|
  Anshul Jubli|Puja Tomar|Ritu Phogat|MJF|Jimmy Uso|Jacob Fatu|Dominik Mysterio|Big E|Xavier Woods|Damian Priest|
  Ricochet|Julio César Chávez Jr.|Andre Berto|Victor Ortiz|Marcos Maidana|Daniel Jacobs|Sergio Martínez|Kelly Pavlik|
  Jermain Taylor|Winky Wright|Antonio Tarver|Chad Dawson|Diego Corrales|José Luis Castillo|Israel Vázquez|
  Rafael Márquez|Jorge Arce|Yuriorkis Gamboa|Robert Guerrero|Abner Mares|Léo Santa Cruz|Gary Russell Jr.|Mikey Garcia|
  Jorge Linares|Ricky Burns|Scott Quigg|Tony Bellew|Audley Harrison|Danny Williams|David Price|Hughie Fury|
  Frazer Clarke|Jared Anderson|Filip Hrgović|Martin Bakole|Jarrell Miller|Shannon Briggs|Ruslan Chagaev|
  Sultan Ibragimov|Oleg Maskaev|Lamon Brewster|Corrie Sanders|Chris Byrd|John Ruiz|Michael Moorer|Tim Witherspoon|
  Pinklon Thomas|Tony Tucker|Trevor Berbick|Gerrie Coetzee|Mike Weaver|Iran Barkley|Michael Nunn|Gerald McClellan|
  Julian Jackson|Terry Norris|Vinny Paz|Edwin Rosario|Azumah Nelson|Jeff Fenech|Anthony Mundine|Lionel Rose|Jeff Horn|
  George Kambosos Jr.|Jai Opetaia|David Tua|Benny Leonard|Barney Ross|Tony Canzoneri|Mickey Walker|Stanley Ketchel|
  Sam Langford|James J. Jeffries|Joe Gans|Kid Gavilán|Dick Tiger|Bob Foster|José Torres|Rodrigo Valdez|Nino Benvenuti|
  José Nápoles|Rubén Olivares|Carlos Ortiz|Éder Jofre|Fighting Harada|Pascual Pérez|Jimmy Wilde|Ted Kid Lewis|
  Freddie Mills|Randolph Turpin|Joe Bugner|John Conteh|Alan Minter|Charlie Magri|Dennis Andries|Herol Graham|
  Michael Watson|Junior Witter|Darren Barker|George Groves|James DeGale|Anthony Crolla|Liam Smith|Leigh Wood|
  Natasha Jonas|Savannah Marshall|Lauren Price|Chantelle Cameron|Terri Harper|Ebanie Bridges|Alycia Baumgardner|
  Mikaela Mayer|Cecilia Brækhus|Christy Martin|Lucia Rijker|Ann Wolfe|Seniesa Estrada|Jessica McCaskill|
  Vergil Ortiz Jr.|Keyshawn Davis|Rolando Romero|Isaac Cruz|William Zepeda|Sebastian Fundora|Eimantas Stanionis|
  O'Shaquie Foster|Emanuel Navarrete|Óscar Valdez|Stephen Fulton|Brandon Figueroa|Luis Nery|Murodjon Akhmadaliev|
  Kenshiro Teraji|Takuma Inoue|Sunny Edwards|Srisaket Sor Rungvisai|Erislandy Lara|Yordenis Ugás|Jessie Vargas|
  Lucas Matthysse|Juan Manuel López|Wilfred Benítez|Edwin Valero|Fernando Vargas|Ike Quartey|Johnny Tapia|
  Michael Carbajal|Ricardo Mayorga|Felix Sturm|Arthur Abraham|Sven Ottke|Dariusz Michalczewski|Henry Maske|Marco Huck|
  Krzysztof Głowacki|Mairis Briedis|Lawrence Okolie|Chris Billam-Smith|Gilberto Ramírez|Joe Smith Jr.|Anthony Yarde|
  Joshua Buatsi|Ben Whittaker|Galal Yafai|Kal Yafai|Jerry Quarry|Oscar Bonavena|Ron Lyle|Jimmy Young|George Chuvalo|
  Zora Folley|Cleveland Williams|Ernie Terrell|Randall Cobb|Razor Ruddock|Tony Tubbs|Bonecrusher Smith|Michael Dokes|
  Marvis Frazier|Peter McNeeley|Andrew Golota|Frans Botha|Ike Ibeabuchi|Oliver McCall|Herbie Hide|Henry Akinwande|
  Ray Mercer|Jimmy Ellis|Sumbu Kalambay|John Mugabi|Vito Antuofermo|Pipino Cuevas|Meldrick Taylor|Buddy McGirt|
  Vernon Forrest|Antonio Margarito|Mikkel Kessler|Lucian Bute|Jean Pascal|Dicky Eklund|Benny Paret|Yevgeny Kafelnikov|
  Althea Gibson|Stephen Amell|Victor McLaglen|Hiromitsu Isogai|Arnold Palmer|Heinrich Harrer|Babe Didrikson Zaharias|
  Jack Nicklaus|Kathryn Newton|Annika Sörenstam|Imane Khelif|Marko Dmitrović|Kevin Federline|László Papp|Rory McIlroy|
  Margaret Abbott|Seve Ballesteros|Ben Hogan|Gary Player|Rodolphe Seeldrayers|John Layfield|Maryse Mizanin|
  Sonny Bill Williams|Natalya Neidhart|Eddie Eagan|Lee Trevino|Phil Mickelson|Alexis Vastine|Bobby Jones|Lottie Dod|
  Chavo Guerrero Jr.|Matt Cardona|Berry Gordy|Fit Finlay|Vix Crow|James John Corbett|Kellie Harrington|
  Sergio García Fernández|Layla El|Paul Walter Hauser|Woody Strode|Hasanboy Dusmatov|Barbra Banda|Jordan Spieth|
  Vijay Singh|Kelly Rohrbach|Jimmy Savile|Aron Steven Haddad|Drew Hankinson|Tony Danza|Bakhodir Jalolov|Zou Shiming|
  Justin Rose|Sven Tumba|Alfonso de Portago|Leon Allen White|Brodie Lee|Mate Parlov|Susianna Kentikian|
  Roberto Cammarelle|Akebono Tarō|Michelle Wie West|Kaitlyn|Aaron Wolf|Sid Eudy|Julio César la Cruz|Serik Sapiyev|
  Ernie Els|Matt Bloom|Tamina Snuka|Melina Perez|Lawrence Taylor|Anton Geesink|Shad Gaspard|Bep van Klaveren|
  Paddy Barnes|Piero Toscani|Oliver Kirk|Carlo Orlandi|Veaceslav Gojan|Ryōta Murata|Bakhtiyar Artayev|Ellsworth Vines|
  Curt Hawkins|Brian Kendrick|Jamie Noble|Tyler Mane|Danielle Louise Moinet|JTG|Kia Stevens|Gorilla Monsoon|
  Mahammatkodir Abdullaev|Johann Trollmann|Shakhobidin Zoirov|Bruno Julie|Tony Burton|Peter Aerts|Aditi Ashok|
  Veikko Kankkonen|Charlie Haas|Jorge González|Lydia Ko|Scottie Scheffler|Michael Cole|Sean Waltman|Jim Duggan|Tyrus|
  Hocine Soltani|Vassiliy Jirov|Juan Manuel Márquez Méndez|Satoshi Ishii|Santiago Lovell|Nesthy Petecio|Li Qian|
  Oleksandr Khyzhniak|Zsolt Erdei|Robeisy Ramírez|Roberto Balado|Daniyar Yeleussinov|Zhang Xiaoping|Somjit Jongjohor|
  Michael Conlan|Jerzy Kulej|Bakhyt Sarsekbayev|Henrik Stenson|Byron Nelson|Greg Norman|Nick Faldo|Alex Riley|
  John Laurinaitis|Harold Sakata|Jimmy Hart|The Boogeyman|Dustin Diamond|Theodore Long|Maurice Tillet|
  Georg Hackenschmidt|Ricardo Delgado|Jean Despeaux|Magomedrasul Majidov|Paea Wolfgramm|Yermakhan Ibraimov|
  Teymur Mammadov|Misha Aloyan|Andrew Flintoff|Darren Sutherland|István Kovács|Ivan Dychko|Víctor Avendaño|Tony Yoka|
  Busenaz Sürmeneli|Atagün Yalçınkaya|Sten Suvio|Mira Potkonen|Clemente Russo|Ronald Rawson|Lin Yu-ting|
  Evgeny Tishchenko|Oleksandr Gvozdyk|Aleksei Tishchenko|Vyacheslav Glazkov|Irma Testa|Roniel Iglesias|Luke Campbell|
  Nathan Jones|Charles B. Cory|Bubba Watson|Payne Stewart|Bobby Pearce|Nelly Korda|Bernhard Langer|Lorena Ochoa|
  Zach Johnson|Martin Kaymer|Tenille Dashwood|Adam Scott|Elijah Burke|Jasmin St. Claire|Paul London|Tyler Breeze|
  Andrew Martin|Shawn Spears|Karl Anderson|Lou Albano|Paul Bearer|Corey Graves|Epico Colón|Lisa Marie Varon|
  Serafim Todorov|Arthur Cravan|Pete Rademacher|Slobodan Kačar|Petar Lesov|Sofiane Oumiha|Dick McTaggart|
  Samuel Berger|Giovanni Parisi|Michael Carruth|Herbert Runge|Rakhim Chakhkiyev|Jeff Monson|Egor Mekhontsev|
  Loren Alfonso|Pürevdorjiin Serdamba|Oleg Saitov|Fazliddin Gaibnazarov|Tahar Tamsamani|Tomasz Adamek|Lázaro Álvarez|
  Manuel Félix Díaz|Fernando Atzori|Valeri Popenchenko|Robson Conceição|Roger Michelot|Kamshybek Kunkabayev|
  Manus Boonjumnong|Buse Naz Çakıroğlu|Arlen López|Dustin Johnson|Brooks Koepka|Pádraig Harrington|
  José María Olazábal|Darren Clarke|Jon Rahm|Charles Sands|Kea Bouman|Hideki Matsuyama|Macey Estrella-Kadlec|
  Bobby Heenan|Gabbi Tuft|David Carstens|Patrizio Oliva|Antal Kocsis|Howard Davis|Brahim Asloum|Marvin Hart|
  Marijan Beneš|Jack Sharkey|George Finnegan|Rudolf Kraj|Andy Cruz Gómez|Andreas Kotelnik|David Ayrapetyan|
  Bektemir Melikuziev|Jérôme Thomas|Vincent Gigante|Kaspars Kambala|Alfredo Copello|Joahnys Argilagos|Ivailo Marinov|
  Pentti Hämäläinen|Ulderico Sergo|Buck Adams|Aureliano Bolognesi|Ted Morgan|Sena Irie|Stoyka Krasteva|
  Oscar Casanovas|Albert Batyrgaziev|Rafael Iglesias|Magomed Aripgadjiev|Prichard Colón jr|Esquiva Falcão Florentino|
  Nouchka Fontijn|Chris John|Rico Verhoeven|Utkirbek Haydarov|Angela Carini|Andrey Zamkovoy|Adilbek Niyazymbetov|
  Manfred Wolke|Hrachik Javakhyan|Beatriz Ferreira|Naoya Ogawa|James Cecil Parke|Old Tom Morris|Fred Couples|
  Walter Hagen|Winifred McNair|Lee Westwood|Tom Watson|Mike Mazurki|Inbee Park|Mary Kendall Browne|
  Davey Boy Smith Jr.|Joey Mercury|Shoichi Funaki|Yoshi Tatsu|Aksana|Lance Cade|Kenta Kobayashi|Tammy Lynn Sytch|
  Aiden English|Jacqueline Moore|Bob Orton Jr.|Bronson Rechsteiner|Jason Jordan|Adam Page|Pat Patterson|Mark LoMonaco|
  Mike Knox|Adam Rose|Milena Roucka|Lance Hoyt|Sarah Logan|Madison Rayne`,
 deep: `Johnny Gargano|Tommaso Ciampa|Adam Cole|Bobby Fish|Roderick Strong|Keith Lee|Karrion Kross|Bron Breakker|
  Ilja Dragunov|Trick Williams|Carmelo Hayes|Tiffany Stratton|Jade Cargill|Nia Jax|Natalya|Naomi|Alexa Bliss|
  Nikki Bella|Brie Bella|Paige|AJ Lee|Mickie James|Beth Phoenix|Melina|Michelle McCool|Kelly Kelly|Eve Torres|
  Torrie Wilson|Stacy Keibler|Victoria|Molly Holly|Jazz|Ivory|Sunny|Sable|Miss Elizabeth|Wendi Richter|
  The Fabulous Moolah|Mae Young|Iyo Sky|Kairi Sane|Shayna Baszler|Nikki Cross|Zelina Vega|Raquel Rodriguez|Dakota Kai|
  Cora Jade|Roxanne Perez|Lyra Valkyria|Chelsea Green|Piper Niven|Jordynne Grace|Mercedes Moné|Toni Storm|Mariah May|
  Thunder Rosa|Britt Baker|Jamie Hayter|Kris Statlander|Willow Nightingale|Hikaru Shida|Riho|Orange Cassidy|
  Darby Allin|Hangman Adam Page|Will Ospreay|Swerve Strickland|Samoa Joe|Christopher Daniels|Miro|Malakai Black|
  Andrade El Idolo|Penta El Zero Miedo|Rey Fénix|Pac|Eddie Kingston|Wheeler Yuta|Cesaro|Big Cass|Enzo Amore|Bo Dallas|
  Erick Rowan|Luke Harper|Baron Corbin|Elias|Apollo Crews|Cedric Alexander|Mustafa Ali|Akira Tozawa|Kenta|Tajiri|
  Ultimo Dragon|Psicosis|Juventud Guerrera|Konnan|La Parka|Chavo Guerrero|Vickie Guerrero|Rhyno|Sabu|Sandman|
  Tommy Dreamer|Raven|Taz|Terry Funk|Dory Funk Jr.|Harley Race|Lou Thesz|Gorgeous George|Bruno Sammartino|
  Bob Backlund|Pedro Morales|Superstar Billy Graham|Iron Sheik|Nikolai Volkoff|Dusty Rhodes|Arn Anderson|
  Tully Blanchard|Barry Windham|Lex Luger|Ricky Steamboat|Jerry Lawler|Greg Valentine|Tito Santana|Don Muraco|
  Paul Orndorff|King Kong Bundy|Earthquake|Typhoon|One Man Gang|Akeem|Bad News Brown|Honky Tonk Man|
  Ravishing Rick Rude|Brutus Beefcake|Kamala|The Barbarian|The Warlord|Animal|Hawk|Owen Hart|Davey Boy Smith|
  Jim Neidhart|Dynamite Kid|Chris Benoit|Dean Malenko|Perry Saturn|X-Pac|Billy Gunn|Road Dogg|Test|Val Venis|
  Godfather|Goldust|Stevie Ray|Scott Steiner|Rick Steiner|Diamond Dallas Page|Buff Bagwell|Lance Storm|Jeff Jarrett|
  Bobby Roode|Austin Aries|Abyss|Gail Kim|Awesome Kong|Kazuchika Okada|Hiroshi Tanahashi|Tetsuya Naito|Kota Ibushi|
  Antonio Inoki|Giant Baba|Jushin Thunder Liger|Tiger Mask|The Great Muta|Mitsuharu Misawa|Kenta Kobashi|
  Toshiaki Kawada|Akira Taue|Jun Akiyama|Keiji Mutoh|Masahiro Chono|Shinya Hashimoto|Minoru Suzuki|Zack Sabre Jr.|
  Jay White|Tama Tonga|Hikuleo|El Desperado|Hiromu Takahashi|Mil Máscaras|El Santo|Blue Demon|Psycho Clown|
  Rey Mysterio Sr.|Místico|Dr. Wagner Jr.|Atlantis|Último Guerrero|Volador Jr.|Dan Gable|Jordan Burroughs|Kyle Snyder|
  David Taylor|Gable Steveson|Rulon Gardner|Helen Maroulis|Saori Yoshida|Kaori Icho|Mijaín López|Buvaisar Saitiev|
  Abdulrashid Sadulaev|Hamid Sourian|Narsingh Yadav|Udey Chand|Sangeeta Phogat|Jitender Kumar|Manoj Kumar|
  Gaurav Bidhuri|Neeraj Goyat|Sarita Devi|Vikas Krishan|Mohammad Ali Qamar|Nishant Dev|Preeti Pawar|Jaismine Lamboria|
  Nitu Ghanghas|Saweety Boora|Pooja Rani|Simranjit Kaur|Bob Sapp|Mark Coleman|Dan Severn|Don Frye|Pat Miletich|
  Jens Pulver|Evan Tanner|Nate Marquardt|Jon Fitch|Josh Koscheck|Thiago Alves|Martin Kampmann|Jake Shields|
  Gegard Mousasi|Rogério Nogueira|Gabriel Gonzaga|Brendan Schaub|Roy Nelson|Travis Browne|Ben Rothwell|
  Alexander Volkov|Jairzinho Rozenstruik|Jailton Almeida|Tai Tuivasa|Marcin Tybura|Volkan Oezdemir|Anthony Smith|
  Dominick Reyes|Thiago Santos|Corey Anderson|Ovince Saint Preux|Alexander Gustafsson|Phil Davis|Ryan Bader|
  Vadim Nemkov|Kelvin Gastelum|Uriah Hall|Derek Brunson|Ronaldo Souza|Demian Maia|Rory MacDonald|Neil Magny|
  Vicente Luque|Ian Machado Garry|Sean Brady|Kevin Holland|Michel Pereira|Josh Emmett|Calvin Kattar|Arnold Allen|
  Movsar Evloev|Diego Lopes|Zabit Magomedsharipov|Jeremy Stephens|Chad Mendes|Renan Barão|Cory Sandhagen|Marlon Vera|
  Kai Kara-France|Joseph Benavidez|John Dodson|Tatsuro Taira|Muhammad Mokaev|Mateusz Gamrot|Rafael Fiziev|Al Iaquinta|
  Kevin Lee|Edson Barboza|Sean Sherk|Joe Lauzon|Jim Miller|Gray Maynard|Kenny Florian|Takanori Gomi|Shinya Aoki|
  Renato Moicano|Benoit Saint Denis|Cat Zingano|Raquel Pennington|Germaine de Randamie|Carla Esparza|Tatiana Suarez|
  Yan Xiaonan|Michelle Waterson|Manon Fiorot|Erin Blanchfield|Liz Carmouche|Sara McMann|Ketlen Vieira|Irene Aldana|
  Bharat Kandare|Patrício Freire|Douglas Lima|AJ McKee|Angela Lee|Christian Lee|Aung La Nsang|Eduard Folayang|
  Bibiano Fernandes|Yoshihiro Akiyama|Genki Sudo|Kid Yamamoto|Renzo Gracie|Royler Gracie|Roger Gracie|Kron Gracie|
  Hélio Gracie|Aleksander Emelianenko|Sergei Kharitonov|Semmy Schilt|Pedro Rizzo|Heath Herring|Kevin Randleman|
  Igor Vovchanchyn|Murilo Bustamante|Gary Goodridge|Kazuyuki Fujita|Ikuhisa Minowa|Frank Shamrock|Khalil Rountree Jr.|
  Carlos Ulberg|Aleksandar Rakić|Johnny Walker|Nassourdine Imavov|Caio Borralho|Brendan Allen|Reinier de Ridder|
  Lerone Murphy|Usman Nurmagomedov|Summer Rae|Emma|Alicia Fox|Layla|Maryse|Candice Michelle|Maria Kanellis|
  Christy Hemme|Ashley Massaro|Debra|Terri Runnels|Ruby Soho|Billie Kay|Peyton Royce|Candice LeRae|Mia Yim|Ember Moon|
  Zoey Stark|Giulia|Stephanie Vaquer|Jacy Jayne|Kelani Jordan|Shotzi|Indi Hartwell|Dana Brooke|Alundra Blayze|
  Bull Nakano|Luna Vachon|Sensational Sherri|ODB|Velvet Sky|Angelina Love|Taya Valkyrie|Deonna Purrazzo|
  Masha Slamovich|Kamille|Julia Hart|Skye Blue|Anna Jay|Nyla Rose|Serena Deeb|Tonga Loa|Montez Ford|Angelo Dawkins|
  Tyler Bate|Pete Dunne|Ridge Holland|JD McDonagh|Dragon Lee|Santos Escobar|Angel Garza|Humberto Carrillo|
  Titus O'Neil|Darren Young|Heath Slater|Curtis Axel|Fandango|Damien Sandow|Ted DiBiase Jr.|Mr. Kennedy|Tyson Kidd|
  David Otunga|Zack Ryder|Justin Gabriel|Evan Bourne|Jack Swagger|Ezekiel Jackson|Vladimir Kozlov|Chris Masters|
  Muhammad Hassan|Heidenreich|Orlando Jordan|René Duprée|The Hurricane|Scotty 2 Hotty|Grandmaster Sexay|Al Snow|
  Steve Blackman|Gangrel|Spike Dudley|Hardcore Holly|Crash Holly|D'Lo Brown|Ron Simmons|Ahmed Johnson|Marc Mero|
  Savio Vega|Viscera|Crush|Tatanka|Mr. Fuji|Virgil|Rick Martel|Koko B. Ware|Ron Garvin|Magnum T.A.|Nikita Koloff|
  Ivan Koloff|Ole Anderson|Wahoo McDaniel|Blackjack Mulligan|Kerry Von Erich|Kevin Von Erich|David Von Erich|
  Fritz Von Erich|Michael Hayes|Terry Gordy|Bruiser Brody|Abdullah the Butcher|Dick Murdoch|Cowboy Bob Orton|
  Ricky Morton|Bobby Eaton|Billy Kidman|Disco Inferno|Ernest Miller|Mike Awesome|Chris Kanyon|Shane Douglas|
  Justin Credible|Jerry Lynn|New Jack|Balls Mahoney|Mikey Whipwreck|Stevie Richards|The Blue Meanie|Masato Tanaka|
  Super Crazy|Frankie Kazarian|James Storm|Eric Young|Moose|Josh Alexander|Joe Hendry|Alex Shelley|Chris Sabin|
  Petey Williams|Sonjay Dutt|Low Ki|Jay Lethal|Nigel McGuinness|Matt Jackson|Nick Jackson|Sammy Guevara|Jack Perry|
  Ricky Starks|Powerhouse Hobbs|Wardlow|Konosuke Takeshita|Kyle O'Reilly|Daniel Garcia|Brody King|Buddy Matthews|
  Mark Briscoe|Jay Briscoe|Lance Archer|Tatsumi Fujinami|Riki Choshu|Genichiro Tenryu|Yuji Nagata|Satoshi Kojima|
  Hiroyoshi Tenzan|Shingo Takagi|Tomohiro Ishii|Hirooki Goto|Toru Yano|Naomichi Marufuji|Kento Miyahara|El Phantasmo|
  Ryusuke Taguchi|Kushida|Atsushi Onita|The Great Sasuke|Manami Toyota|Akira Hokuto|Aja Kong|Meiko Satomura|
  Mayu Iwatani|Saya Kamitani|El Hijo del Santo|Perro Aguayo|Perro Aguayo Jr.|L.A. Park|Octagón|El Canek|Bandido|
  Blue Panther|Negro Casas|Frank Gotch|George Hackenschmidt|Stanislaus Zbyszko|Strangler Lewis|Jim Londos|
  Buddy Rogers|Verne Gagne|Killer Kowalski|Freddie Blassie|The Sheik|Haystacks Calhoun|Antonino Rocca|Nick Bockwinkel|
  Dick the Bruiser|Gene Kiniski|Whipper Billy Watson|Baron von Raschke|Mad Dog Vachon|Bobo Brazil|Ivan Putski|
  Chief Jay Strongbow|Ernie Ladd|Adrian Adonis|Hercules|Hillbilly Jim|Jacques Rougeau|Dino Bravo|Haku|Stu Hart|
  Mahabali Shera|Samir Singh|Bruce Baumgartner|Jeff Blatnick|Kenny Monday|Kyle Dake|J'den Cox|Tamyra Mensah-Stock|
  Adeline Gray|Sarah Hildebrandt|Ivan Yarygin|Sergei Beloglazov|Arsen Fadzaev|Hamza Yerlikaya|Rıza Kayaalp|Taha Akgül|
  Hassan Yazdani|Zaurbek Sidakov|Gholamreza Takhti|Risako Kawai|Yui Susaki|Ivar Johansson|Wilfried Dietrich|
  Alexander Medved|Makharbek Khadartsev|Mavlet Batirov|Bilyal Makhov|Geno Petriashvili|Haji Aliyev|Toghrul Asgarov|
  Takuto Otoguro|Rei Higuchi|Zavur Uguev|Ashish Kumar|Sachin Siwach|Mohammed Hussamuddin|Manish Kaushik|Parveen Hooda|
  Sumit Sangwan|Devendro Singh|Suranjoy Singh|Paramjeet Samota|Akash Kumar|Arundhati Choudhary|Pooja Dhanda|
  Sarita Mor|Navjot Kaur|Alka Tomar|Rahul Aware|Kartar Singh|Sumit Malik|Mausam Khatri|Samuel Peter|Tyrell Biggs|
  Francesco Damiani|Paul Gonzales|Takao Sakurai|Frankie Genaro|Siarhei Liakhovich|Torsten May|Vic Darchinyan|
  Jackie Fields|Sandro Lopopolo|Lawrence Stevens|Calistrat Cuțov|Daniel Santos|Odlanier Solís|Jorge Julio Rocha|
  Tony Halme|Franco De Piccoli|Oktay Urkal|Mohamed Bahari|Luan Krasniqi|Tervel Pulev|Erislandy Álvarez|Paul Fritsch|
  Tommy Burns|Nikolai Stepulov|Asadkhuja Muydinkhujaev|Mustapha Moussa|Janusz Gortat|Anton Josipović|Viktar Zuyev|
  Samuel Mosberg|Kamran Shakhsuvarly|Denys Berinchyk|Nyambayaryn Tögstsogt|Héctor Méndez|Estelle Mosselly|
  Vassiliy Levit|Giorgio Petrosyan|Orlando Martínez|Kanat Islam|Evaldas Petrauskas|Arnold Vanderlyde|Marlen Esparza|
  Cindy Ngamba|John Joe Nevin|Hans Jacob Nielsen|Mickey Cohen|Michael Page|Chen Nien-chin|Matt Ghaffari|George Lyon|
  Eben Byers|Francesco Molinari|Tommy Fleetwood|Gene Sarazen|James Gentle|Billy Casper|Ian Woosnam|John Daly|
  Ángel Cabrera|Charl Schwartzel|Yani Tseng|Mike Rotunda|Shannon Moore|Gene Snitsky|Chuck Palumbo|Xander Schauffele|
  T.J. Perkins|Rich Swann|Kalisto|Alex Karras|Jackeline Rentería|Charles Wright|Marty Jannetty|James Yun|Brooke Adams|
  Willie Toweel|Eric Esch|Jack O'Halloran|Joel Casamayor|Horace Gwynne|Pancho Villa|Albert Oldman|Aleksandr Lebziak|
  Earnie Shavers|Vittorio Tamagnini|Mark Breland|Fidel LaBarba|Hipólito Ramos|Leonard Doroftei|Volodymyr Sydorenko|
  Sinan Şamil Sam|Kim Kwang-Sun|Fred Evans|Jean Delarge|Kaeo Pongprayoon|Bert Schneider|Choi Yo-sam|Alfredo Porzio|
  Nojim Maiyegun|Yamaguchi Falcão Florentino|José Gómez Mustelier|Stipe Drews|Kim Duk-koo|Daouda Sow|
  Benjamin Whittaker|Ernesto Formenti|Antonio Margarrito|Amado Azar|Leopoldo Serantes|Enrique Rodríguez|
  Trevor Goddard|Vitali Tajbert|Daniel Varela de Pina|Sudaporn Seesondee|Saenchai PKSaenchaimuaythaigym|
  Pedro Quartucci|Guillermo Lovell|Rustam Saidov|Jérôme Le Banner|Joseph Joyce|Carmen Barth|Yoel Finol|
  Georges Carpentier|Mohamed Allalou|John McNally|Worapoj Petchkoom|Choe Chol-su|Issake Daboré|Robelis Despaigne|
  Shakhram Giyasov|Wu Yu|Tyrone Spong|Souleymane Cissokho|Hovhannes Bachkov|Vladimir Nikitin|Francisco Cabañas|
  Pertti Purhonen|Matt Riddle|Daria Rae|Hendrik Timmer|Francis Ouimet|Stewart Cink|Luke Donald|Colin Montgomerie|
  Patty Sheehan|Matt Kuchar|Nick Price|Se-ri Pak|Karrie Webb|Shanshan Feng|Kai Trump|Deuce|Lester Speight|Daffney|
  Tony Nese|Nick Aldis|Devon Larratt|Lars Sullivan|Killer Kross|Yoshihiro Tajiri|Brian Christopher|George Steele|
  Jon Heidenreich|Elizabeth Ann Hulette|Robert Maillet|Pat Roach|Michael Tarver|Mojo Rawley|Chris Hero|Bruno Visintin|
  Philip Waruinge|Richard Vogt|Rocky Juarez|Raúl Landini|Zoltan Lunka|Carmelo Bossi|Mark Leduc|Samuel Takyi|
  Ace Rusevski|Abel Laudonio|Maurizio Stecca|Edgar Basel|Gavino Matta|Gerald Dreyer|Iwao Hakamata|Otto von Porat|
  Rafael Lozano|Pablo Chacón|Antonio Roldán|Charles Adkins|Michael Anthony|Nate Brooks|Søren Petersen|Virgil Hill|
  Miguel Angel Garcia|David Lemieux|Anders Petersen|Vyacheslav Yanovskiy|Alfonso Zamora|Cosimo Pinto|Eyüp Can|
  Buddy Baer|Daniel Geale|Emanuel Steward|Albert Selimov|Francesco Musso|Servílio de Oliveira|Satoshi Shimizu|
  Víctor Peralta|Joseph Vissers|Robert Wangila|Ramón Tapia|Anthony Villanueva|Andre Dirrell|Murat Gassiev|Jyri Kjäll|
  Claudio Barrientos|Adolfo Horta|Carlo Paalam|Svilen Rusinov|Clarence Walker|Raimkul Malakhbekov|Khedafi Djelkhir|
  Vitaly Dunaytsev|George Hunter|Sofya Ochigava|Anthony Ogogo|Primo Zamparini|Yan Bartelemí|Kendall Gill|
  Vincenzo Mangiacapre|Tony Jeffries|Ali Raymi|Mathieu Bauderlique|Spartaco Bandinelli|Washington Rodríguez|
  Daniel Dumitrescu|Bruno Ahlberg|Danas Pozniakas|Nils Ramm|Beibut Shumenov|Abdumalik Khalokov|Yankiel León|
  Rustam Tulaganov|Taras Shelestyuk|Tim Sylvia|Graeme McDowell|Albert Bond Lambert|Jim Furyk|Harry Vardon|
  Scott Draper|Laura Davies|Yang Yong-eun|Lucas Glover|Paula Creamer|Louis Oosthuizen|Robert J. Wilke|
  Walter Rutherford|Ian Poulter|Fuzzy Zoeller|Jason Day|Metalik|Patrick Reed|Bryson DeChambeau|Afa Anoa'i|
  Charles Robinson|Stan Stasiak|Dutch Mantel|Hanson|William Mueller|Tommy Mercer|Alba Fyre|Tessa Blanchard|
  Simon Gotch|Monty Brown|The Honky Tonk Man|Nick Dinsmore|Fred Olen Ray|Chad Lail|Chris Candido|Katarina Waters|
  Ernst Pistulla|Peter Konyegwachie|James Smith|Graciano Rocchigiani|Giuseppe Ros|Svend Wad|Oliver Taylor|
  Marcelino Bolivar|Javier Castillejo|Chris Finnegan|Artur Grigorian|Leo Randolph|Lars Myrberg|John Tate|
  Mohamed Zaoui|William Alexander Smith|Gabriel Elorde|Louis Laurie|Gene Fullmer|Horacio Accavallo|Norvel Lee|
  Hussain Shah|Sebastian Köber|Charles Martin|Ruslan Provodnikov|Paolo Vidoz|Ion Alexe|Lazizbek Mullojonov|
  Bermane Stiverne|Lasha Guruli|Andrew Maynard|Maxie Rosenbloom|Norbert Grupe|Danny Hodge|Jean Gachet|Orlando Cruz|
  Payao Poontarat|Kiyoshi Tanabe|Georg Brustad|Vasile Tiță|Robert Helenius|Tontcho Tontchev|Enmanuel Reyes Pla|
  Edward Flynn|Clemente Rojas|Gunnar Nilsson|Saken Bibossinov|Yoan Pablo Hernández|Jan Heřmánek|Dennis Shepherd|
  Mavzuna Chorieva|Esra Yıldız|Nurbek Oralbay|Vladimer Chanturia|Ionuț Gheorghe|Costică Dafinoiu|Hatice Akbaş|
  Nicolae Linca|Hebert Conceição|Tadija Kačar|Chang Yuan|Henry Tiller|Karim Tulaganov|Ramaz Paliani|Adriana Araújo|
  Victor Zilberman|Huang Hsiao-wen|Muhammed Lawal|Jushin Liger|Gzim Selmani|Miguel Ángel Jiménez|Davis Love III|
  Peter Thomson|Justin Leonard|Jeanne Carmen|Rory Sabbatini|Mike Weir|Basil Spalding de Garmendia|Ben Crenshaw|
  Sandy Lyle|Chandler Egan|Trevor Immelman|Collin Morikawa|Shane Lowry|Pauline Whittier|Foxhall Keene|
  Young Tom Morris|Armando Estrada|Danny Willett|Kane Kosugi|Justin Thomas|Henri Deglane|Adam Pearce|Debra Marshall|
  Shawn Daivari|Colt Cabana|Bob Armstrong|David Heath|Rosey|Mike Bennett|Jim Cornette|Lisa Moretti|Ariya Daivari|
  Velveteen Dream|Sunny Dhinsa|James Ellsworth|Noam Dar|Tony Atlas|Raymond Rowe|Eddie Edwards|Oba Femi|
  David Defiagbon|Clarence Hill|George Scott|Demetrius Andrade|Joseph Bessala|Henry Tillman|Yuri Foreman|
  Jean-Marc Mormeck|Kevin McBride|David Reid|Pone Kingpetch|Frederick Garfield Gilmore|Adrian Diaconu|Pierre Vogel|
  Brian Nielsen|Hovik Keuchkerian|Bruce Seldon|Freddie Steele|Ablaikhan Zhussupov|Franco Nenci|Alfonso Pérez|
  Kennedy McKinney|Markus Beyer|Ernest Peirce|Tim Austin|Luigi Rovati|Laurent Boudouani|Carlos Takam|Steve McCrory|
  Eladio Herrera|Nazym Kyzaibay|Freddie Roach|Sergio Caprari|Eiji Morioka|Daniel Bekker|Robert Wells|Mario González|
  Hugh Russell|Davlat Boltaev|Nelvie Tiafack|Billal Bennama|Muslim Gadzhimagomedov|Glen Johnson|Ed Sanders|
  Róbert Isaszegi|Wilbert McClure|Cristián Bejarano|John Condon|Simion Cuțov|Josef Miner|Kirkor Kirkorov|Don Scott|
  Henry Thomas|Aziz Salihu|Ion Monea|Yudel Johnson|Charles Kalani|Héctor López|Hovhannes Danielyan|Vitalie Grușac|
  Ayoub Ghadfa|Michael Murach|Éverton Lopes|Erich Campe|Xavier Eluère|Gu Hong|Djamili Aboudou|Samir Mammadov|
  Thure Ahlqvist|Nico Hernández|Artem Harutyunyan|Charles Catterall|Harry Isaacs|Mircea Dobrescu|Sergey Dotsenko|
  Elvin Mamishzade|Mircea Fulger|Mohammed Rabii|Julia Szeremeta|Munarbek Seiitbek Uulu|Pat McCormack|Kali Reis|
  Charlie Senior|Ingrit Valencia|Ramla Ali|Vanes Martirosyan|Rau'shee Warren|William Meyers|Eridadi Mukwanga|
  Josef Schleinkofer|Boris Georgiev|Javier Ibáñez|Aira Villegas|Peter Jørgensen|Arto Nilsson|Timofey Skryabin|
  Armand Apell|Kid Kash|Gentleman Jack Gallagher|Tank Abbott|David Duval|Mark McCormack|Jeev Milkha Singh|
  Rickie Fowler|Tom Kite|Raymond Floyd|Retief Goosen|Mark O'Meara|David Toms|Ben Curtis|Ken Venturi|Geoff Ogilvy|
  Tom Lehman|Daria Pratt|Patty Berg|Thomas Bjørn|Nancy Lopez|Nathaniel Moore|Rey Misterio Sr.|Karlee Perez|
  Brad Maddox|Matt Morgan|Mark Copani|Cherry|Joaquin Wilde|Dexter Lumis|Alexander Wolfe|Jordan Devlin|Riddick Moss|
  Damian O'Connor|Ethan Page|Rob Terry|Josh Mathews|Paul Burchill|Bronko Nagurski|April Hunter|Omar Catarí|
  O'Neil Bell|David Izonritei|Roger Mayweather|Robin Reid|Kim Ki-soo|Olli Mäki|Joni Nyman|Frank Tate|Ronnie Harris|
  Giulio Saraudi|János Váradi|Fethi Missaoui|Panama Al Brown|Alfredo Evangelista|Clarence Vinson|Antonio Cermeño|
  Thomas Ulrich|Chris Graham|Eddie Blay|Oleh Kyriukhin|Ilkka Koski|James Boyd|Sugar Ramos|Marco Rudolph|
  Orlando Maldonado|Wayne McCullough|Donnie Nietes|Kenneth Gould|Alessandro D'Ottavio|Alexei Lezin|Gino Rossi|
  Serhiy Danylchenko|Georgi Kandelaki|Magne Havnå|Ali Bagautinov|Francisco Risiglione|Vitaly Zdorovetskiy|
  Alfredo Duvergel|Gheorghe Negrea|Prince Amartey|Keith Mwila|György Mizsei|Rocky Lockridge|Alexander Ireland|
  Freddie Gilroy|Abilkhan Amankul|Johnny Owen|Giacobbe Fragomeni|Hasse Thomsén|Antonio Pacenza|Lukáš Konečný|
  Dumitru Cipere|George Dixon|Richard Igbineghu|Joey Maxim|Ray Sefo|Chang Kyou-chul|Valentin Silaghi|Raúl Villarreal|
  Popó|Bobo Olson|Abdulkadir Abdullayev|Robert Swenson|Joshua Clottey|Duncan Dokiwari|Jimmy Lloyd|Juan Fabila Mendoza|
  Abner Teixeira|Ján Franek|Giacomo Bozzano|Dariga Shakimova|Sadam Ali|Joseph Ventaja|Silvano Bertini|
  Champion Jack Dupree|Alexander Alexeev|Stanimira Petrova|Arístides González|Nordine Oubaali|Egidijus Kavaliauskas|
  Mircea Șimon|Victor Perez|Andrew Selby|Gunnar Berggren|Jack Culcay-Keth|Aidan Walsh|Terrance Cauthen|Kid McCoy|
  Ricardo Williams|Giorgio Bambini|Richard Torrez|Ričardas Tamulis|Alec Năstac|Caitlin Parker|Aram Avagyan|John Daley|
  Constantin Dumitrescu|Francisc Vaștag|Tsukimi Namiki|George McKenzie|Juan Evangelista Venegas|Nieky Holzken|
  Erdenebatyn Tsendbaatar|Baatarsükhiin Chinzorig|Joe Son|Katsuyori Shibata|Kenny Perry|Julius Boros|Walter Egan|
  John Cady|Charley Hull|Hale Irwin|Warren Wood|Tommy Aaron|Bill Mallon|Paul Azinger|Johnny Miller|Cristie Kerr|
  Gary Woodland|Horton Smith|Matteo Manassero|Stacy Lewis|Robert Hunter|Jesse Carleton|Edward Cummins|Francis Newton|
  Ralph McKittrick|John Maxwell|Allie|Steve Lombardi|Charlie Sifford|Wyndham Clark|Julian Dicks|Gerald Brisco|
  Lacey Von Erich|Brian Cage|Mitsuyo Maeda|Drake Maverick|Bill Kazmaier|Shaggy 2 Dope|Lince Dorado|Juice Robinson|
  Fabian Aichner|Tay Melo|Tucker Knight|No Way Jose|Fred Ottman|The One Man Gang|Kenny Dykstra|Georg Lurich|
  Ken Patera|Chavo Guerrero Sr.|Kristi Myst|Ed Farhat|Chris Taylor|Sharmell Sullivan-Huffman|Cliff Compton|
  Raquel Diaz|Sylvain Grenier|Sugar Ray Seales|Willie de Wit|Carlos Zárate Serna|Dwight Muhammad Qawi|
  Martin Ndongo-Ebanga|Young Corbett III|Samart Payakaroon|Jürgen Brähmer|Ivano Fontana|Terence Spinks|
  Richie Woodhall|Greg Page|Jerry Page|Giovanni Zuddas|Juan Paredes|Natascha Ragosina|Nicolino Locche|John Arthur|
  Regina Halmich|William Cuthbertson|Clarence Newton|Patrick Cowdell|Billy Conn|Celestino Caballero|Steve Cunningham|
  Tommy Loughran|Domenico Valentino|José Legrá|Aníbal Santiago Acevedo|Nate Jones|Marvin Johnson|
  Jorge Fernando Castro|Alexander Dimitrenko|Károly Balzsay|Bernardo Piñango|Barbados Joe Walcott|Sandy Saddler|
  Tamerlan Tsarnaev|Atheyna Bylon|Carlo Cavagnoli|Douglas Lewis|Juan Carlos Payano|Richard Murunga|Fred Apostoli|
  Nathan Bor|Canada Lee|Serhiy Dzyndzyruk|Edison Miranda|Jhonny González|Russell van Horn|Matthew Saad Muhammad|
  Shinsuke Yamanaka|Harold Devine|Detelin Dalakliev|Eddie Chambers|Yuri Arbachakov|David Nyika|Shin Jong-Hun|
  Randy Turpin|Franco Valle|Rostyslav Zaulychnyi|Nshan Munchyan|Vicente Saldivar|Willy Blain|Karriss Artingstall|
  Axel Schulz|Isaac Dogboe|Kermit Cintrón|Oleg Grigoryev|Erislandy Savón|Sarah Ourahmoune|Batu Khasikov|Andy Lee|
  Wojciech Bartnik|Omari Jones|Yang Liu|Marco Verde|Javid Chalabiyev|Pyotr Zayev|Siala-Mou Siliga|Khadija El-Mardi|
  Yamil Peralta|Adem Kılıççı|Amnat Ruenroeng|Zhanibek Alimkhanuly|Dejan Zavec|Dzmitry Asanau|Frankie Gavin|
  Takashi Uchiyama|Manuel Charr|Leonard Leisching|Thyge Petersen|Julius Indongo|Pang Chol-mi|Gabriel Campillo|
  Nobuhiko Takada|Giant Silva|Mike Harris|Lee Janzen|Chad Campbell|Steve Stricker|Mason Phelps|Frederick Semple|
  Paul Lawrie|Carlota Ciganda|Todd Hamilton|Paul Casey|Anirban Lahiri|Cary Middlecoff|Minjee Lee|George Oliver|
  Hubert Green|David Robertson|Bob Charles|Allen Lard|Mianne Bagger|Natalie Gulbis|Mone Inami|Anthony Kim|
  Kenneth Edwards|Arthur Hussey|Harold Weber|Mark Jindrak|Diksha Dagar|Eddie Graham|Tiffany Million|Travis Tomko|
  Taylor Wilde|Matt Fitzpatrick|Sol Ruca|Mercedes Martinez|Steve Corino|Toots Mondt|Brian Adams|Salman Hashimikov|
  Kenzo Suzuki|Colin Delaney|Maven Huffman|Mike Von Erich|Maurice Vachon|Jackie Gayda|Rocky Romero|Angela Fong|
  Johnny Valiant|Jeff Cobb|Jessie Godderz|Daniel Hollie|Martin Stone|Aina Aiba|Luchasaurus|Wes Lee|David Flair|
  Lio Rush|Bryan Clark|Jack Lanza|Lembit Öpik|Larry Hennig|Matt Wiese|Davey Richards|Bill Watts|Byron Saxton|
  Shane Haste|Arnold Skaaland|Enzo Maccarinelli|Louis Salica|Luis Ángel Firpo|Jean-Paul Mendy|Angel Angelov|
  Tiger Flowers|Grahame Cheney|Rudy Markussen|René Libeer|Fırat Arslan|Gilbert Chapron|Travis Fulton|
  Antonio Cervantes|Romallis Ellis|Yin Junhua|Fred Tiedt|Salvatore Tripoli|Tony Galento|Billy Papke|Rhoshii Wells|
  Reiner Gies|George Turpin|Eligio Sardiñas Montalvo|Zoltán Béres|Egerton Marcus|Bruno Arcari|Angelo Musone|
  Chris Sande|Mihai Leu|Željko Mavrović|John McCormack|Harry Garside|Denis Lebedev|Danny Green|Chartchai Chionoi|
  Mike Bernardo|José Kelvin de la Nieve|Nurmagomed Shanavazov|Léonard Steyaert|Hughie johnston|Tony DeMarco|
  Chatchai Butdee|Willie Pastrano|Bryant Jennings|Pedro Nolasco|Omar Andrés Narváez|Aleksandr Miroshnichenko|
  Masatsugu Kawachi|Albert Kraus|Hussein Ishaish|Krzysztof Włodarczyk|Davey Moore|Raymond Fee|Ray Downey|
  Harold Johnson|John Caldwell|Daiki Kameda|Dmitry Pirog|Katsuaki Susa|Jimmy Barry|Roberto Soldić|Christina Hammer|
  Lucas Browne|Chris Johnson|Ole Klemetsen|Ralph Evans|Imam Khataev|Zemfira Magomedalieva|Daisuke Narimatsu|
  Rafael Márquez Méndez|Siarhei Karneyeu|Jai Bhagwan|Abdel Qissi|Eleider Álvarez|Gleb Bakshi|Maxim Dadashev|Joe Ward|
  Yang Wenlu|Michele di Rocco|Duke Ragan|Ali Ismailov|Jasurbek Latipov|Zolani Tete|Nathan Cleverly|Wyatt Sanford|
  Andy Souwer|Lewis Richardson|Georges Prud'Homme|Dale Walters|Erik Pfeifer|Joe Cordina|Salim Salimov|Jack Wilson|
  Pál Bedák|Patrick Côté|Valentino Manfredonia|Chayaphon Moonsri|Keamogetse Kenosi|Sergiy Derevyanchenko|
  Theunis van Schalkwyk|Anastasia Belyakova|Aspen Ladd|Andrzej Biegalski|Hozumi Hasegawa|Evhen Khytrov|Wu Shih-yi|
  Alessio Sakara|Johnny Wright|Harold Franks|Kensuke Sasaki|Sean O'Haire|Krzysztof Soszynski|Bart Gunn|Curtis Strange|
  Henry Potter|Chris DiMarco|Corey Pavin|Mark Calcavecchia|Kathy Whitworth|Bobby Locke|William Löfqvist|
  Ariya Jutanugarn|Michael Campbell|Harold Fraser|Daniel Sawyer|Dezső Lauber|Esther Henseleit|Burt McKinnie|
  Simeon Price|Joe Robinson|John Rahm|Douglass Cadwallader|Clement Smoot|Dawn Marie|Louise Suggs|Larry Zbyszko|
  Ai Miyazato|Amy Alcott|Gene LeBell|Juli Inkster|Morgan Pressel|Jack Burke|Craig Stadler|Afa Anoa'i Jr.|
  Scott Armstrong|Axl Rotten|Lexi Thompson|Steve McMichael|Nicole Bass|Bill DeMott|Samson Burke|Keith Wayne|
  Peter Maivia|Allysin Kay|Rosemary|Dick Slater|Rico Constantino|Alex Wright|Otto Wanz|Buck Kartalian|Percy Watson|
  Teddy Hart|Yukio Iketani|Cheerleader Melissa|Nelson Rodriguez Erazo|Héctor Guerrero|Gory Guerrero|Barry Buchanan|
  Joey Giardello|Bobby Czyz|Gus Lesnevich|Christophe Tiozzo|Moe Herscovitch|Gary Stretch|Nonpareil Dempsey|
  Stephen Halaiko|Jimmy Carruthers|Koichi Wajima|Miguel Canto|Joseph Gonzales|Muhammad Rachman|Giulio Rinaldi|
  Keith Holmes|Przemysław Saleta|Tarmo Uusivirta|Andries Nieman|David Díaz|Philadelphia Jack O'Brien|Moon Sung-kil|
  Cory Spinks|Karl Mildenberger|Battling Nelson|Miguel Ángel González|Lakva Sim|Sergio Mora|Hugo Corro|Orhan Delibaş|
  Salvatore Burruni|Paulino Uzcudun|Kōki Kameda|Albert Sosnowski|Artur Hovhannisyan|Jean-Claude Bouttier|
  Aleksey Kiselyov|Takeshi Fuji|Hank Herring|Víctor Zalazar|Víctor Galíndez|Regilio Tuur|Ferhat Pehlivan|
  Peter Jackson|Harry Kurschat|Michele Piccirillo|Aram Ramazyan|Johnny Saxton|Paul Williams|Battling Levinsky|
  Tommy Ryan|José Cuevas|Maurice Smith|Johnny Wilson|McWilliams Arroyo|Robert Stieglitz|Jem Mace|Daniel Ponce de León|
  Alessandro Mazzinghi|William Fisher|Mario Guilloti|Howard Winstone|Rahman Ali|Brandon Ríos|Lou Nova|Koba Gogoladze|
  Ronald Allen Harris|Peter Tiepold|Ali Hallab|John David Jackson|Pål Arne Fagernes|Luciano Bruno|Sammy Angott|
  Valdemir Pereira|Mia St. John|José Pedraza|Javon Walton|Sakio Bika|Enzo Fiermonte|Efe Ajagba|Christian M'billi|
  Zaurbek Baysangurov|Gerhard Pedersen|Argenis Mendez|Dmitry Kudryashov|Gabriel Maestre|Bobo-Usmon Baturov|
  Cristian Pinales|Chun Chil-sung|Cristian Mijares|Nicholas Walters|Im Ae-ji|Tommy Farr|John Riel Casimero|
  Vitaly Gurkov|Quincey Daniels|Herbert Bauch|Nikoloz Izoria|Brian Viloria|Sakhil Alakhverdovi|Toshiyuki Igarashi|
  Junior Alcántara|Mirazizbek Mirzakhalilov|Chris Algieri|Rogen Ladon|Viktor Demyanenko|Dejan Zlatičanin|Dai Dower|
  Eva Wahlström|Denis Boytsov|Robenílson Vieira|Paulus Ambunda|Matvey Korobov|Joseph Salas|Islam Timurziev|
  Scorpio Sky|Yoshihiro Takayama|Kyōko Kimura|Jason Dufner|Webb Simpson|Tan Yee Khan|Cameron Smith|Jesper Parnevik|
  Sam Torrance|Keegan Bradley|Alison Nicholas|Ryu So-yeon|Danielle Kang|Jimmy Demaret|Betsy King|John Brodie|
  K. J. Choi|Paige Spiranac|Willie Park, Sr.|Shiv Chowrasia|Michael Elgin|William Stickney|Stuart Stickney|Orus Jones|
  Seiji Sakaguchi|Butch Reed|Peter Hanson|Sara Del Rey|Nicole Raczynski|Pat Bradley|Willie Anderson|Melissa Reid|
  Ariel Levy|Céline Boutier|Catriona Matthew|Great Antonio|Johnny Rodz|Pampero Firpo|Kiana James|Dory Funk|Lena Yada|
  Amazing Red|Tom Prichard|Norman Smiley|Chris Von Erich|Caleb Flaxey|Garett Bischoff|Drake Younger|Sarah Stock|
  Lucky Cannon|Silver King|Henry Kulky|Hiroshi Hase|Richard Young|Gary Albright|Jack Brisco|Brian Glover|Su Yung|
  Joel Redman|Joseph Bruce|Mr. Wrestling|Tesha Price|Danhausen|Maxim Saculțan|Joey Ryan|Tori|NARAKU|Jessika Carr|
  Wolfgang|Mascarita Dorada|Matt Osborne|Jacob Southwick|Vince Russo|Kevin Thorn|Mr. Wrestling II|Carlos Colón, Sr.|
  Chris Harris|Jesse Neal|Rinku Singh|Mikey Nicholls|Fray Tormenta|Mark Andrews|Nick Cvjetkovich|Julio César González|
  Jim Driscoll|Armand Krajnc|Stéphane Ferrara|Vic Toweel|Guts Ishimatsu|Humberto González|Paolo Roberto|Ayub Kalule|
  John Baldwin|Mike O'Dowd|Pete Latzo|William Joppy|Fritzie Zivic|Daniel Zaragoza|Pedro Carrasco|
  Carlos Manuel Baldomir|Miguel de Oliveira|Fulgencio Obelmejias|Bobby Chacon|Salvatore Cavallaro|Al Robinson|
  Sebastian Sylvester|Franco Udella|Viktor Postol|Kid Kaplan|Yuh Myung-woo|Orzubek Nazarov|Park Chan-Hee|
  Lehlohonolo Ledwaba|Miguel Angel Castellini|Johnny Nelson|Eric Morel|Adolph Wolgast|Tony Thompson|Abe Attell|
  Oshae Jones|Esteban de Jesús|Fabrice Tiozzo|Montell Griffin|Toshiaki Nishioka|José Larduet|Carlos Tamara|
  Eddie Mustafa Muhammad|Tom Sharkey|Yuri Alexandrov|Joachim Alcine|Frederick Feary|Joan Guzmán|Byun Jung-il|
  Brian Magee|Saensak Muangsurin|Donald Curry|Jacob Matlala|Jack Delaney|Amin Asikainen|Frank Klaus|Curtis Cokes|
  Tony Willis|Óscar Larios|Andrew Lewis|Betulio González|Frederick Boylstein|Luisito Espinosa|McJoe Arroyo|
  Orlando Salido|Alfonso Blanco|Rey Vargas|Gabriel Rosado|Frank Erne|Olle Tandberg|Mourad Aliev|Zhang Jiawei|
  Tayfur Əliyev|Harry Simon|Ishe Smith|Alberto Rossel|Paddy Ryan|Darley Pérez|Frédéric Esther|Orlando Canizales|
  Juan Díaz|Michael Bentt|Lou Savarese|Fatih Keleş|Emil Chuprenski|Moisés Fuentes|Paul Roma|Miodrag Perunović|
  Fernando Montiel|Carlos Quintana|Alfred Jones|Hrvoje Sep|Selçuk Aydın|Pavlo Ishchenko|Igor Jakubowski|
  Samuel Carmona|Terry McGovern|Mills Lane|Yutaka Niida|Billy Collins|Aleksy Kuziemski|Robbie Peden|
  Julião Henriques Neto|Abdelrahman Oraby|Sam Soliman|Heybatulla Hajialiyev|Akira Yaegashi|Michael Grant|
  Amadou M’barick Fall|Gbenga Oloukun|Chris Lytle|Janjaem Suwannapheng|Mariusz Wach|Xiong Chaozhong|
  Miguel Angel Cuello|Pedro van Raamsdonk|Shawn Porter|Jamuna Boro|Freddie Welsh|Jimmy Carter|Jennifer Chieng|
  Aleksandar Aleksandrov|Vladimir Margaryan|Anvar Yunusov|Mahammad Abdullayev|Frederick Colberg|Khumiso Ikgopoleng|
  Karo Murat|Otto Wallin|Francisco Vargas Peláez|Hassan N'Dam N'Jikam|Artem Chebotarev|Ikboljon Kholdarov|
  Jonatan Romero|Khavazhi Khatsigov|Bradley Saunders|Jamel Herring|Ertuğrul Ergezen|Josh Kelly|Davidson Andeh|
  Tavoris Cloud|Brendan Irvine|Viacheslav Senchenko|Sergio Pettis|Dmytro Mytrofanov|Salamo Arouch|Jose Ramírez|
  Jemyma Betrian|Julio Castillo|Mandy Bujold|Andrei Kurnjawka|Aziz Mouhiidine|Allan Green|Tom Stalker|Narek Abgaryan|
  Davit Chaloyan|Jimmie Rivera|Richarno Colin|Jaoid Chiguer|Wang Xuanxuan|Kurt Walker|Tuohetaerbieke Tanglatihan|
  Delfine Persoon|Rodney Mack|Kōji Kitao|Sylvester Terkay|Tom Lawlor|Syuri|Rafael Cabrera-Bello|Hunter Mahan|
  David Howell|Edoardo Molinari|Eduardo Romero|Marcus Fraser|James Braid|Isao Aoki|Roberto De Vicenzo|Gene Littler|
  Shingo Katayama|Robert Karlsson|Billy Horschel|Tony Jacklin|Mikko Ilonen|Thongchai Jaidee|Kim Hyo-joo|Jessica Korda|
  Vera Shimanskaya|Tommy Armour|Jiyai Shin|Kira Kazantsev|Paul McGinley|Larry Nelson|Philippe Washer|Choi Na-yeon|
  Barry Orton|Satoru Sayama|Rhonda Sing|Anna Nordqvist|Adnan Al-Kaissie|Hal Sutton|Caroline Masson|Buddy Rose|
  Carol Mann|Gillberg|Lanny Poffo|MsChif|Beth Daniel|Ko Jin-young|Yuka Saso|Aaron Baddeley|Ludvig Åberg|Doug Ford|
  Marlene Hagge|Ralph Terry|James J. Dillon|Mickey Wright|Eddie Lowery|Mary Abbott|Russell Henley|Jimmy Walker|
  Ross Fisher|Joe Doering|2 Cold Scorpio|Kim Sei-young|Shark Boy|Mideon|Mikel Scicluna|Juana Barraza Samperio|
  Paul Ellering|Jinsei Shinzaki|Carl Ouellet|George Abe|William Perry|Scott Norton|The Kat|El Mesías|Kevin Greene|
  Bull Montana|Amber O'Neal|Henry O. Godwinn|Eiji Ezaki|Nikki Fuller|Harvey Martin|Doug Basham|Emi Sakura|Josh Briggs|
  Adrian Jaoude|Rick Boogs|Hiro Matsuda|David Finlay Jr.|Tegan Nox|Trent Seven|Sami Callihan|Sylvester Lefort|
  Masa Saito|Steve Maclin|R. A. Mihailoff|Mike Bailey|Cezar Bononi|Sabby Piscitelli|Seiya Sanada|Sara Lee|
  Marty Scurll|Melissa Coates|Timothy Thatcher|Johnny Valentine|Shawn Stasiak|Elix Skipper|Chocoball Mukai|
  Takeshi Morishima|Mike Bucci|Wes Brisco|Jerry Jarrett|Ray Fernandez|Myles Borne|Dick Beyer|Don Callis|
  Chang Jung-koo|Roman Karmazin|Gustave Roth|Shinji Takehara|Carlos Morocho Hernández|José Durán|Napa Kiatwanchai|
  Anders Eklund|Yori Boy Campas|Alfredo Angulo|Reggie Johnson|Yoshio Shirai|Kreshnik Qato|Jimmy McLarnin|
  Nelson Dieppa|Richard Abril|Alfred Kotey|Gerry Peñalosa|Alexander Muñoz|Poli Díaz|Masibulele Makepula|Terry Downes|
  Teddy Yarosz|Nurhan Süleymanoğlu|Pongsaklek Wonjongkam|Ike Williams|Jeff Lacy|Jimmy Bivins|Israil Madrimov|
  Ricardo Torres|Michael Gomez|Raúl Márquez|Pete Herman|Tiberio Mitri|Gilberto Keb Baas|Attila Levin|Frankie Randall|
  Paul Berlenbach|Chatchai Sasakul|Johnny Bredahl|Vincenzo Nardiello|Hiroshi Kobayashi|James Tillis|Marcelo Domínguez|
  Edgar Sosa|Julio César Green|Fritz Chervet|Masamori Tokuyama|Paul Smith|Joe Lynch|Jake Kilrain|Félix Verdejo|
  Hiroki Ioka|Ceferino Garcia|Carmela Chiacchio|Mihai Nistor|Nico Thomas|Masao Ohba|Takahiro Ao|DeMarcus Corley|
  Jack Root|Kid Williams|Takashi Miura|Melvin Guillard|Jérémy Beccu|Éric Lucas|Luis Manuel Rodríguez|Hiroyuki Ebihara|
  Harry Lewis|George Chip|Sebastian Zbik|Carlos Hernández|Yuh Hwan-kil|Lamont Peterson|Michael Katsidis|Choi Jum-hwan|
  Joe Choynski|Marcel Thil|Mitch Green|Orlin Norris|Yōkō Gushiken|Al Cole|Kuniaki Shibata|Vince Dundee|Dixie Kid|
  Charly Suarez|Eduard Troyanovsky|Dingaan Thobela|Juan Carlos Salgado|Mysterious Billy Smith|Hideyuki Ohashi|
  Al McCoy|Raymond Joval|Young Griffo|Ola Afolabi|Carlos Palomino|Carlos Cuadras|Leo Gamez|Lisa-Marie Vizaniari|
  Newfel Ouatah|Marcus Davis|Damien Hooper|Beau Jack|Tigran Ouzlian|Denny Moyer|Eric Griffin|Juan Carlos Gómez|
  Duane Bobick|René Weller|Steve Molitor|José Antonio Rivera|Artur Gevorgyan|Silvio Branco|Jesse Valdez|Stjepan Božić|
  Miguel Vázquez|Gunboat Smith|Jesús Magdaleno|Andrzej Fonfara|Martin Murray|Siegfried Mehnert|Ryo Miyazaki|
  Yakup Şener|John Henry Lewis|Jack Dillon|Jack Britton|Mustafa Karagöllü|Michael Hunter|Cassius Baloyi|
  Gunnar Bärlund|Shawn O'Sullivan|Choi Hyunmi|Victor Emilio Ramírez|Aibek Oralbay|Markus Bott|Bert Cooper|
  Joseph Agbeko|Juan Urango|Óscar Rivas|David Griman|Kaoklai Kaennorsing|Guillermo Jones|Evgeny Gradovich|
  Mark Anthony Barriga|Alcinda Panguana|Hong Soo-hwan|Manju Rani|Giovanni De Carolis|Anaclet Wamba|Paulo Carvalho|
  Marvin Sonsona|Angelo Rottoli|Devon Alexander|Miguel Berchelt|Vittorio Parrinello|Artem Levin|Antonio DeMarco|
  Michaela Walsh|Terry Flanagan|Elio Rojas|Peter McGrail|Denis Shafikov|Hiroto Kyoguchi|Iván Calderón|Jarrett Hurd|
  Mathias Hamunyela|Chris Namús|Muhammad Waseem|Batuhan Gözgeç|Matty Matthews|Georgiy Chygayev|Alfonso Gómez|
  Rico Ramos|Hogan Bassey|Sewon Okazawa|Kosei Tanaka|Mohamed Hamout|Alexis Rubalcaba|Nursulton Ruziboev|Lü Bin|
  Chouaib Bouloudinat|Alex Leapai|Clotilde Essiane|Héctor García|Billy Dib|Delicious Orie|Anthony Dirrell|
  Ryōichi Taguchi|Tetyana Kob|Timur Ibragimov|Stefan Härtel|Florante Condes|Ilyas Abbadi|José Quiles|
  Ali Eren Demirezen|Antonio Vargas|Magomed Nurutdinov|Kohei Kono|Kyotaro|Volodymyr Matviichuk|Mirat Sarsembayev|
  Anthony Yigit|Obada Al-Kasbeh|Turabek Khabibullaev|Anselmo Moreno|Christian Hammer|Ilunga Makabu|Darren O'Neill|
  Ryad Merhy|Stephen Smith|Ali Srour|Dominic Breazeale|Leonard Bundu|Navbakhor Khamidova|Justis Huni|Elnur Abduraimov|
  Yerdos Zhanabergenov|Doug Viney|Joseph Diaz|Marko Milun|Artur Kyshenko|Ennio Antonelli|Adrián Hernández|
  Román Martínez|Ruslan Abdullaev|Julian Williams|Jose Zepeda|Brad Pitt|Enrico Lacruz|Joedison Teixeira|Caol Uno|
  Chris Dolman|Sexy Star|Masakatsu Funaki|Tadao Yasuda|Manabu Nakanishi|Kiyoshi Tamura|Akira Maeda|Marina Shafir|
  Lola Vice|Don Cherry|Amy Yang|An Byeong-hun|Camilo Villegas|Robert Allenby|Cheyenne Woods|Scott Verplank|
  Ralph Guldahl|Andy North|Steve Elkington|Henry Gilford Picard|Willie Park|Ashleigh Simon|Jean van de Velde|
  Helen Dettweiler|George Archer|Fred Funk|Søren Kjeldsen|J. B. Holmes|Charles Howell III|Jay Haas|Siddikur Rahman|
  Brandt Snedeker|Bill Haas|Patrick Cantlay|Grace Park|Fredrik Andersson Hed|Sam Burns|Ted Ray|Sophie Gustafson|
  Liselotte Neumann|Tom Weiskopf|Ryo Ishikawa|Greg Owen|Graeme Storm|Reid Flair|Johnny Grunge|Alex Čejka|Sandra Gal|
  Larry Mize|Robert Horne|Craig Wood|Tyrrell Hatton|Tom Zenk|Robert Bédard|Leilani Kai|Ivelisse Vélez|Álvaro Quirós|
  Christina Von Eerie|Grizzly Smith|Gadowar Singh Sahota|Tommy Bolt|Thomas Pieters|Glacier|Helen Alfredsson|
  Celia Barquín Arozamena|Felipe Aguilar|Stuart Appleby|Rocco Mediate|Max Homa|Stephen Ames|Alfred Hayes|Chun In-gee|
  Akira Raijin|James Raschke|Brian Lee|Trent Acid|Angelica Sinn|José Lothario|Don Stansauk|Brett DiBiase|Abe Coleman|
  Bobbi Billard|Barry Darsow|Alisha Inacio|Boris Zhukov|Zach Gowen|Yuzuki Aikawa|Chuck Taylor|Scott L. Schwartz|
  Velvet McIntyre|Monique Dupree|Erin Murphy|Brian Harman|LuFisto|Nicole Matthews|Happy Humphrey|Rebel|Averno|
  Mr. Águila|Gabe Kidd|Leon Ruff|Anthony Bowens|Tom MacDonald|Christian York|Andy Williams|Matt Taven|Ace Steel|
  Yusuf İsmail|Luke Graham|Larry Sharpe|Maikeru Nakazawa|Josh Woods|Delirious|Sareee|Trenesha Biggers|Barney Irwin|
  Tony Garea|Nick Gage|Simone Johnson|Tracy Smothers|B.J. Whitmer|Flip Gordon|Hugo Savinovich|Reika Saiki|Leo Tonga|
  Kiera Hogan|C. W. Anderson|Cody Hall|Yuka Sakazaki|Buddy Roberts|Jerry Sags|Brian Knobbs|Crazzy Steve|Tam Nakano|
  Jimmy Jacobs|Kenny King|Plum Mariko|Del Wilkes|Rick Harris|Michael DiBiase|Bill Eadie|Thom Latimer|Bam Neely|
  Villaño III|Christopher Nowinski|Blue Demon Jr.|Alex Sherman|Brad Bradley|Orville Brown|Rush|David Sammartino|
  Ivy Nile|Jack Evans|Ivan Linow|Quincy Taylor|Luis Resto|Carlos Góngora|Cho In-joo|Eugène Criqui|Otis Grant|
  Giselle Salandy|Manuel Ortiz|Henryk Chmielewski|Juan Roldán|Sammy Fuentes|Stephen Muchoki|Dimitri Kirilov|
  Nate Miller|Robert Hines|Poonsawat Kratingdaenggym|Ralf Rocchigiani|Packey McFarland|Hacine Cherifi|Bernard Dunne|
  Raúl Macías|Ernesto Marcel|Larry Donald|Joe Brown|Len Harvey|Wilfredo Vázquez|James Warring|Edgar Cardenas|
  Charles Nwokolo|Takanori Hatakeyama|Roland La Starza|Jason Matthews|Calvin Brock|Bob Montgomery|Brian London|
  Alfonso Ratliff|José María Gatica|Duilio Loi|Steven Luevano|Ismael Laguna|Takefumi Sakata|Cristian Sanavia|
  Saoul Mamby|Kim Sung-jun|José Becerra|Clinton Woods|Santos Benigno Laciar|Tom Bogs|Domenico Spada|Robert Cohen|
  Mando Ramos|Ralph Dupas|Joy Ali|Carl Williams|Aslanbek Shymbergenov|Michael Bennett|Mauricio Pastrana|
  Héctor Javier Velazco|Jerson Ravelo|Arturo Godoy|Ellyas Pical|Felix Machado|Ruslan Taramov|Johnny Famechon|
  Ben Villaflor|Lonnie Bradley|Choi Yong-soo|Eckhard Dagge|Mike Anchondo|Kid Lavigne|Tommy Gibbons|Chun Ju-do|
  Martín Coggi|Jeff Smith|Jesús Chávez|Daniel Reyes Torres|Lew Jenkins|Joe Dundee|Paul Pender|Verno Phillips|
  Gavin Rees|Michael Simms|Frida Wallberg|Garbis Zakaryan|Grigory Drozd|Cornelius Bundrage|Carmine Tommasone|
  Humberto Soto|Harry Haft|Xhavit Bajrami|Shozo Saijo|Anton Christoforidis|Sharmba Mitchell|Al Hostak|
  Sirimongkol Singwangcha|René Monse|Freddie Pendleton|Gankhuyagiin Gan-Erdene|Richardson Hitchins|Daisuke Naito|
  Charley Burley|Jimmi Bredahl|Vyacheslav Uzelkov|Borislav Abadzhiev|Baek In-chul|Bert Schenk|Mehdi Khalsi|
  Erbito Salavarria|Takalani Ndlovu|Daniel Eduardo Morillo|Carlos de León|Biko Botowamungu|Lucien Brouillard|
  Joichiro Tatsuyoshi|Jimmy Reagan|Dawid Kostecki|Eusebio Pedroza|Irish Magno|Hugo Garay|Randall Bailey|Sammy Mandell|
  Walter Cartier|Jorge Rodrigo Barrios|Jack McAuliffe|Mike Rossman|Ulises Solís|Cornelius Boza Edwards|Joseph Duffy|
  Clemente Sánchez|Robert Garcia|Alex Arthur|Fredia Gibbs|Jeffrey Mathebula|Yoshiaki Numata|Oscar Collazo|Vonda Ward|
  Freddie Little|Clifford Etienne|Vladimir Virchis|Nikolai Terteryan|John Wayne Parr|Denkaosan Kaovichit|Tomás Rojas|
  Francesco Pianeta|Luis Estaba|Irene Pacheco|Brian Castaño|Aristide Pozzali|Travis Simms|Julio Díaz|Marlon Tapales|
  Rudel Obreja|Hassan Amzile|Mushy Callahan|Lee Roy Murphy|Hugo Cázares|James Kirkland|Willie Ritchie|Piero del Papa|
  Benny Lynch|Giovani Segura|Roberto Vásquez|Christopher Battalino|Austin Trout|Akinobu Hiranaka|Jamie Nicolson|
  Zolani Petelo|Jaime Rios|Romal Amanov|Olanrewaju Durodola|Joe Jeanette|Falk Huste|Joe Murray|Matthew Hilton|
  Jackie Frazier-Lyde|Rafael Oronó|Kim Cheol-ho|Paddy Duffy|Sam McVey|Kassim Ouma|Otar Eranosyan|Hu Qianxun|
  Knockout CP Freshmart|Jarrod Fletcher|Katsunari Takayama|Ivan Hernández|Billy Graham|Victor Terrazas|
  Arsen Goulamirian|Angélique Duchemin|Amir Mansour|Sal Bartolo|Bud Taylor|Maxim Babanin|Chalky Wright|Midget Wolgast|
  Nam Singh Thapa|Luka Plantić|Beibis Mendoza|Mark Johnson|Ulrich Nitzschke|Oleksiy Mazikin|Maurice Hope|
  Jimmy Slattery|Rosendo Álvarez|Royal Kobayashi|Livingstone Bramble|Jorge Luis González|Constantin Gruiescu|
  Eddie Perkins|Kennedy Katende|Park Yong-kyun|Mateusz Masternak|Nkosinathi Joyi|Jantony Ortiz|Miguel Barrera|
  Yuniel Dorticos|Abdelali Daraa|Raymundo Beltrán|Redouane Asloum|Joselito Velázquez|Dinesh Kumar|Risto Luukkonen|
  George Gardiner|Salahdine Parnasse|Paulus Moses|Abe Simon|Jason Estrada|Yuh Jae-doo|Vasile Usturoi|Hilario Zapata|
  Keno Machado|Mike Perez|Victor Schelstraete|Marcus Browne|Nigel Paul|Johann Duhaup|Omar Figueroa|Dennis Alexio|
  Harry Wills|Patrick Lourenço|Nate Campbell|Mariano Natalio Carrera|Carlos Amado Molina|Court McGee|Jonas Junias|
  Japhet Uutoni|Mike Towell|Dale Cook|Mehmet Nadir Ünal|Juan Carlos Reveco|Jason Whateley|Hernán Márquez|
  David Oliver Joyce|Maxim Vlasov|Moruti Mthalane|Roman Romanchuk|Elchin Alizade|Maimaitituersun Qiong|Nobuo Nashiro|
  Peter Quillin|Milan Melindo|Ivana Habazin|Marcela Acuña|Murad Allahverdiyev|Nadine Apetz|Sanjar Tursunov|
  Maïva Hamadouche|Ismail Sillakh|Wilfredo Vázquez, Jr.|José Benavidez|Jamie McDonnell|Pavel Polakovič|
  Merlito Sabillo|Sherzod Husanov|Alejandra Oliveras|Paul Butler|Steffen Kretschmann|Izu Ugonoh|Charlie Edwards|
  Andrew Moloney|Vincent Feigenbutz|Ryan Burnett|Lukas Wilaschek|Józef Pisarski|Rances Barthelemy|Pál Lakatos|
  Lindolfo Delgado|Adijat Gbadamosi|Jameel McCline|Park Chong-pal|Wessam Salamana|Gabrijel Veočić|Mark Magsayo|
  Simon Kean|Alexander Ustinov|Dilshod Mahmudov|Rashida Ellis|Fernando Martínez|Said Rachidi|Emmanuel Rodríguez|
  Jasem Delavari|Zsolt Bedák|Khabib Allakhverdiev|Mickey Bey|Subriel Matías|Regis Prograis|Jason Moloney|
  Vidas Bičiulaitis|Cheavon Clarke|Duda Yankovich|Balázs Bacskai|Oumayma Bel Ahbib|Imre Szellő|Sho Kimura|
  Luis Concepción|Artur Szpilka|Pyotr Khamukov|Bekzad Nurdauletov|Rachid Azzedine|Ajmal Faisal|Tyron Zeuge|
  Hekkie Budler|Jiro Watanabe|Guido Vianello|Kiko Martínez|Tomoki Kameda|Gary Antuanne Russell|Thomas Essomba|
  Suleiman Bilali|Robert Alfonso|Milorad Gajović|Tammara Thibeault|Hurshid Tojibaev|Juan Nogueira|Makan Traoré|
  Ruslan Myrsatayev|Patrick Teixeira|Elżbieta Wójcik|Non Boonjumnong|Alberto Machado|Jerwin Ancajas|Noel Mikaelian|
  Asghar Ali Shah|Amina Zidani|Costas Philippou|Enson Inoue|Yoshiaki Yatsu|Frank Trigg|Gerard Gordeau|Alpha Female|
  Tom Howard|Takashi Sugiura|Tsuyoshi Kosaka|Sumie Sakai|Jessamyn Duke|Lei'D Tapa|Niclas Fasth|Nick Watney|
  Shaun Micheel|Butch Harmon|Costantino Rocca|Sally Little|Nicolas Colsaerts|Fredrik Jacobson|Søren Hansen|
  Simon Dyson|Judy Rankin|Mungo Park|Rich Beem|Betsy Rawls|Carl Pettersson|Masashi Ozaki|Bernd Wiesberger|
  Henry Cotton|Diana Luna|Tim Clark|Donna Caponi|Kim In-kyung|Thomas Detry|Oliver Wilson|Julien Quesne|
  Julieta Granada|Victor Dubuisson|Klára Spilková|Orville Moody|Smriti Mehra|Ursula Wikström|Cameron Young|
  Grégory Bourdy|Boo Weekley|Maria Verchenova|Margaret Curtis|Ji Eun-hee|Steve Jones|Peter Jacobsen|Gene Anderson|
  Gino Hernandez|Sepp Straka|Fabrizio Zanotti|William C. Campbell|Milton Reid|Hannah Green|Sherri Steinhauer|
  Paul Jones|Zarinoff Lebeouf|Marcel Siem|Ayumi Kurihara|Brittany Lincicome|Evil Uno|Charles Coody|
  Dios del Inframundo|Ryan Fox|J. J. Spaun|Maria Hjorth|Miguel Ángel Martín|Marc Warren|Scott Simpson|
  David Leadbetter|Tommy Rich|José Manuel Lara|Luke Williams|Dralístico|Sandra Haynie|Jim Brunzell|Miller Barber|
  Chi-Chi Rodríguez|Marilynn Smith|John McDermott|Teresa Lu|Vincent Gauthier-Manuel|Brooke Henderson|David Graham|
  Kim Si-woo|Darren Drozdov|Richard Wilson|John Nord|Steve Keirn|Kevin Na|Tigre Uno|Chick Evans|Jun Kasai|
  Leona Maguire|Marc Leishman|Super Dragon|Dan Spivey|Camille Tourville|Charlie Dempsey|Laetitia Beck|Jim Barnes|
  Tsukasa Fujimoto|Grayson Murray|Scott Irwin|Alexander Zass|Tiger Mask IV|Tracy Brookshaw|Tom Matera|Matt Cappotelli|
  Becky Bayless|Masato Yoshino|Adrian Street|Aero Star|Akira Nogami|Bill Dundee|Mike Shaw|Johnny Jeter|Max Pelham|
  Ian Rotten|Willie Mack|Ron Bass|Terry Taylor|Wataru Inoue|Alastair Ralphs|Zeus|Emile Czaja|Scott D'Amore|
  Angelo Poffo|Fishman|Fujita Hayato|Matt Barela|Bull Dempsey|Leo Nomellini|Dave Taylor|Roland Bock|
  Édouard Carpentier|Andre Chase|Necro Butcher|Danielle Kamela|Terry Szopinski|Mariko Yoshida|Kona Reeves|
  Portia Perez|Raymond Rougeau|QT Marshall|Bruce Hart|Mark Haskins|Sandor Szabo|Maximo|Nick Wayne|The Blade|
  John Zandig|Tiger Ali Singh|Billy Jack Haynes|Tony Mamaluke|Trinity|Radomir Petković|Johnny Devine|Reby Sky|
  Ryan Nemeth|Rosalyn Drexler|Xavier|Rocco Rock|Kaz Hayashi|Dick Togo|Dakar|Jesse James Leija|Gairy St. Clair|
  Piet Crous|José Luis Bueno|Ray Austin|Marty Servo|Bo Högberg|Lauro Salas|Hector Lizarraga|Rene Jacquot|
  Rodolfo Blanco|Bob Pastor|Rafael Ruelas|Julien Lorcy|Vince Phillips|Buster Mathis|Melchor Cob Castro|Calvin Grove|
  Tyrone Booze|Lester Ellis|Dodie Boy Peñalosa|Chris Pyatt|Kim Yong-kang|Jesús Kiki Rojas|Terron Millett|
  Tue Bjørn Thomsen|Marvin Camel|Eddie Machen|Prudencio Cardona|Laurent Dauthuille|Pedro Alcázar|Kendall Holt|
  Katsuya Onizuka|Erich Schöppner|Gary Mason|Jorge Páez|Don Jordan|Jack Kid Berg|Arthur Williams|Gert Bo Jacobsen|
  Gilberto Serrano|Glenn Catley|Kabary Salem|Alfonso Frazer|Roberto Cruz|William Guthrie|Carlos Cruz|Lou Duva|
  Shin Hi-sup|Uriah Grant|Steve Robinson|Julio César Vásquez|Jean-Louis Mandengue|Bernabe Villacampo|
  José Antonio Aguirre|Tadashi Mihara|Jeff Harding|Kim Sang-hyun|Monte Barrett|Genaro Léon|Jean Josselin|Jesús Chong|
  Guty Espadas|Mario D'Agata|Chi In-jin|Manning Galloway|Roman Kapitonenko|Paddy DeMarco|Wayne Braithwaite|
  Hugo Rafael Soto|Keitaro Hoshino|Hamsat Shadalov|Luis Román Rolón|Isaac Hlatshwayo|Ayrat Xämmatof|Rafael Ortega|
  Elvis Álvarez|Carlos Ernesto Murillo|Ricardo Cordoba|Adílson Rodrigues|Jomarie Gamboa|Alberto Jiménez|
  Kenji Yonekura|Denis Inkin|Timo Hoffmann|Paulie Ayala|Santiago Samaniego|Freddie 'Red' Cochrane|Paul Spadafora|
  Alejandro Berrio|Michael Williams|Aaron Davis|Carlos Santos|Genaro Hernández|Rodel Mayol|Pedro Adigue|Jack Thompson|
  Pedro Ruben Decima|Richie Lemos|Bernard Inom|Isaac Bustos|Oleydong Sithsamerchai|Yodsanan Sor Nanthachai|
  Donny Lalonde|Glenn McCrory|Jean-Pierre Coopman|Perico Fernández|Jorge Vaca|Troy Dorsey|Robert Quiroga|
  George Godfrey|Noel Arambulet|Eloy Rojas|Lorenzo Parra|James Oyebola|Jack Bernstein|Carl Thompson|Jacek Bielski|
  Gabriel Bernal|Joseph Marwa|Mauro Galvano|Fidel Bassa|Kelcie Banks|Yum Dong-kyun|Chucho Castillo|Thulani Malinga|
  Yasutsune Uehara|Veeraphol Sahaprom|Takashi Koshimoto|Lovemore N'dou|Aquiles Guzmán|Benny Bass|Nordin ben Salah|
  Jose Sanabria|Joe Manley|K.J. Noons|Jonas Matheus|Bernard Benton|Edith Agu-Ogoke|Mark Gastineau|Jacklord Jacobs|
  Junior Jones|Lew Tendler|Eamonn Loughran|Kyung-Yung Lee|Johnny DuPlooy|Billy Soose|Maselino Masoe|Mzonke Fana|
  Dmitry Salita|Ercüment Aslan|Alfredo Escalera|Taras Bidenko|Steve Forbes|Satoshi Shingaki|Anne Sophie Mathis|
  Gamaliel Díaz|Young Corbett II|Jeff Lampkin|Morris East|Simon Brown|Ken Overlin|Víctor Córdoba|Dave McAuley|
  Troy Amos-Ross|Tye Fields|Rodrigo Guerrero|Wilfried Ntsengue|Jeff Chandler|Rodolfo González|Martín Castillo|
  Katsuo Tokashiki|Greg Richardson|Dale Brown|Konstantin Airich|Cristóbal Cruz|Les Darcy|Lee Ryol-li|Anissa Meksen|
  Nick Okoth|Ryōsuke Iwasa|Meng Fanlong|Amin Ghasemipour|Svetomir Belić|Eagle Kyowa|Sonny Boy Jaro|Mujandjae Kasuto|
  Julius Francis|Baltasar Sangchili|Hein van der Zee|Krzysztof Zimnoch|Billy Backus|Temirtas Zhusupov|Abdullah Mason|
  Jezreel Corrales|Byron Mitchell|Manuel Medina|Kirk Johnson|Antonio Esparragoza|Rafael Espinoza|Kelvin Davis|
  Harry Harris|Rim Jouini|Imamu Mayfield|Omar Niño Romero|Matt Wells|Shavkat Rakhimov|Alisher Rahimov|
  Adolpho Washington|Carlos Gabriel Salazar|Andre Routis|Sergio Víctor Palma|Rodolfo Gonzales|Paul Miller|
  Mike McTigue|Chazz Witherspoon|Zhanat Zhakiyanov|Chango Carmona|Hennie Quentemeijer|Juan Hernández|Virgil Akins|
  Romano Caneva|Medgoen Singsurat|Albert Guardado|Badreddine Haddioui|José Bonilla|Svetlana Staneva|Dimitri Sartison|
  Ratanapol Sor Vorapin|Lee Seung-hoon|Lou Ambers|Vicente Rondón|Rafael Herrera|Bryan Vázquez|Lenier Pero|
  Matt Skelton|Johnny Dundee|Johnny Coulon|Kali Meehan|Kompayak Porpramook|Ossie Ocasio|Troy Isley|Skye Nicolson|
  Nobuhiro Ishida|Mikhail Biarnadski|Mahyar Monshipour|Rabab Cheddar|Muangchai Kittikasem|Mehdi Tolouti|Luis Collazo|
  Waheed Abdul-Ridha|Svein Erik Paulsen|Gorilla Jones|John H. Stracey|Joseph Akhasamba|Daniel Roman|Tony Harrison|
  Émile Pladner|Arashi Morisaka|Elif Güneri|John John Molina|Gilbert Khunwane|Eric Jamili|DaVarryl Williamson|
  Leavander Johnson|Suriyan Sor Rungvisai|Abdul Barry Awad|Diego Gabriel Chaves|Bobby Berna|Vladislav Antonov|
  Samet Gümüş|Benson Gicharu|Randy Caballero|Kharkhüügiin Enkh-Amar|Yuriy Nuzhnenko|Massimiliano Duran|
  Achraf Kharroubi|Nikola Sjekloća|Malik Bouziane|Pinky Silverberg|Arthur Biyarslanov|Gilberto Román|Benoit Gaudet|
  Luis Alberto Lazarte|Makhmud Sabyrkhan|Liborio Solís|Artak Malumyan|Saidjamshid Jafarov|Christophe Mendy|
  Dominick Guinn|Lionel Warawara|Vladimir Saruhanyan|Rocky Fielding|Edis Tatli|Pungluang Sor Singyu|Shan Jun|
  Caroline Dubois`,
 aliases: {
  'Ali': 'Muhammad Ali',
  'Cassius Clay': 'Muhammad Ali',
  'The Greatest': 'Muhammad Ali',
  'Iron Mike': 'Mike Tyson',
  'Tyson': 'Mike Tyson',
  'Mayweather': 'Floyd Mayweather',
  'Money Mayweather': 'Floyd Mayweather',
  'Floyd Mayweather Jr.': 'Floyd Mayweather',
  'Floyd Mayweather Jr': 'Floyd Mayweather',
  'Pretty Boy Floyd': 'Floyd Mayweather',
  'Pacquiao': 'Manny Pacquiao',
  'Pacman': 'Manny Pacquiao',
  'Manny Pacman': 'Manny Pacquiao',
  'Cena': 'John Cena',
  'Rock': 'The Rock',
  'Dwayne Johnson': 'The Rock',
  'Dwayne The Rock Johnson': 'The Rock',
  'Rocky Maivia': 'The Rock',
  'Undertaker': 'The Undertaker',
  'Taker': 'The Undertaker',
  'Deadman': 'The Undertaker',
  'McGregor': 'Conor McGregor',
  'Notorious': 'Conor McGregor',
  'The Notorious': 'Conor McGregor',
  'Khabib': 'Khabib Nurmagomedov',
  'The Eagle': 'Khabib Nurmagomedov',
  'Great Khali': 'The Great Khali',
  'Khali': 'The Great Khali',
  'Dalip Singh Rana': 'The Great Khali',
  'MC Mary Kom': 'Mary Kom',
  'Magnificent Mary': 'Mary Kom',
  'Hogan': 'Hulk Hogan',
  'Hulkster': 'Hulk Hogan',
  'Stone Cold': 'Stone Cold Steve Austin',
  'Steve Austin': 'Stone Cold Steve Austin',
  'HHH': 'Triple H',
  'Hunter Hearst Helmsley': 'Triple H',
  'The Game': 'Triple H',
  'Orton': 'Randy Orton',
  'Viper': 'Randy Orton',
  'The Viper': 'Randy Orton',
  'Reigns': 'Roman Reigns',
  'Tribal Chief': 'Roman Reigns',
  'Lesnar': 'Brock Lesnar',
  'The Beast': 'Brock Lesnar',
  'Beast Incarnate': 'Brock Lesnar',
  'Mysterio': 'Rey Mysterio',
  'Rey Mysterio Jr.': 'Rey Mysterio',
  'Dave Bautista': 'Batista',
  'Bautista': 'Batista',
  'The Animal Batista': 'Batista',
  'HBK': 'Shawn Michaels',
  'Heartbreak Kid': 'Shawn Michaels',
  'The Big Show': 'Big Show',
  'Paul Wight': 'Big Show',
  'Flair': 'Ric Flair',
  'Nature Boy': 'Ric Flair',
  'Nature Boy Ric Flair': 'Ric Flair',
  'Rick Flair': 'Ric Flair',
  'André the Giant': 'Andre the Giant',
  'Bones Jones': 'Jon Jones',
  'Jonny Bones Jones': 'Jon Jones',
  'Rowdy Ronda': 'Ronda Rousey',
  'Rousey': 'Ronda Rousey',
  'Canelo': 'Canelo Álvarez',
  'Canelo Alvarez': 'Canelo Álvarez',
  'Saul Alvarez': 'Canelo Álvarez',
  'Saúl Álvarez': 'Canelo Álvarez',
  'Gypsy King': 'Tyson Fury',
  'Fury': 'Tyson Fury',
  'AJ': 'Anthony Joshua',
  'Holyfield': 'Evander Holyfield',
  'The Real Deal': 'Evander Holyfield',
  'Big George': 'George Foreman',
  'Vijender': 'Vijender Singh',
  'Vijendra Singh': 'Vijender Singh',
  'Sushil': 'Sushil Kumar',
  'Bajrang': 'Bajrang Punia',
  'Punia': 'Bajrang Punia',
  'Vinesh': 'Vinesh Phogat',
  'Dara Singh Randhawa': 'Dara Singh',
  'Rollins': 'Seth Rollins',
  'Punk': 'CM Punk',
  'C.M. Punk': 'CM Punk',
  'Rated R Superstar': 'Edge',
  'Latino Heat': 'Eddie Guerrero',
  'Guerrero': 'Eddie Guerrero',
  'Hitman': 'Bret Hart',
  'Bret Hitman Hart': 'Bret Hart',
  'The Hitman': 'Bret Hart',
  'Smokin Joe': 'Joe Frazier',
  'Frazier': 'Joe Frazier',
  'Marciano': 'Rocky Marciano',
  'Brown Bomber': 'Joe Louis',
  'Dempsey': 'Jack Dempsey',
  'Liston': 'Sonny Liston',
  'Lennox': 'Lennox Lewis',
  'Dr. Steelhammer': 'Wladimir Klitschko',
  'Wladimir': 'Wladimir Klitschko',
  'Dr. Ironfist': 'Vitali Klitschko',
  'Vitali': 'Vitali Klitschko',
  'Usyk': 'Oleksandr Usyk',
  'Bronze Bomber': 'Deontay Wilder',
  'Wilder': 'Deontay Wilder',
  'Golden Boy': 'Oscar De La Hoya',
  'De La Hoya': 'Oscar De La Hoya',
  'Marvelous Marvin Hagler': 'Marvin Hagler',
  'Hagler': 'Marvin Hagler',
  'Hitman Hearns': 'Thomas Hearns',
  'Tommy Hearns': 'Thomas Hearns',
  'Hearns': 'Thomas Hearns',
  'Hands of Stone': 'Roberto Durán',
  'Roberto Duran': 'Roberto Durán',
  'Duran': 'Roberto Durán',
  'Julio Cesar Chavez': 'Julio César Chávez',
  'Roy Jones': 'Roy Jones Jr.',
  'Roy Jones Jr': 'Roy Jones Jr.',
  'GGG': 'Gennady Golovkin',
  'Triple G': 'Gennady Golovkin',
  'Golovkin': 'Gennady Golovkin',
  'The Monster': 'Naoya Inoue',
  'Inoue': 'Naoya Inoue',
  'Bud Crawford': 'Terence Crawford',
  'Crawford': 'Terence Crawford',
  'Tank Davis': 'Gervonta Davis',
  'Tank': 'Gervonta Davis',
  'Loma': 'Vasyl Lomachenko',
  'Lomachenko': 'Vasyl Lomachenko',
  'King Khan': 'Amir Khan',
  'Hitman Hatton': 'Ricky Hatton',
  'Hatton': 'Ricky Hatton',
  'Prince Naseem': 'Naseem Hamed',
  'Naz': 'Naseem Hamed',
  'Prince Naseem Hamed': 'Naseem Hamed',
  'Bruno': 'Frank Bruno',
  'The Spider': 'Anderson Silva',
  'GSP': 'Georges St-Pierre',
  'Georges St Pierre': 'Georges St-Pierre',
  'St-Pierre': 'Georges St-Pierre',
  'DC': 'Daniel Cormier',
  'Cormier': 'Daniel Cormier',
  'Stylebender': 'Israel Adesanya',
  'Izzy': 'Israel Adesanya',
  'Adesanya': 'Israel Adesanya',
  'Poatan': 'Alex Pereira',
  'Pereira': 'Alex Pereira',
  'Makhachev': 'Islam Makhachev',
  'Nigerian Nightmare': 'Kamaru Usman',
  'Usman': 'Kamaru Usman',
  'The Predator': 'Francis Ngannou',
  'Ngannou': 'Francis Ngannou',
  'The Iceman': 'Chuck Liddell',
  'Liddell': 'Chuck Liddell',
  'The Diamond': 'Dustin Poirier',
  'Poirier': 'Dustin Poirier',
  'Do Bronx': 'Charles Oliveira',
  'Blessed': 'Max Holloway',
  'Holloway': 'Max Holloway',
  'El Matador': 'Ilia Topuria',
  'Topuria': 'Ilia Topuria',
  'Suga Sean': 'Sean O\'Malley',
  'O\'Malley': 'Sean O\'Malley',
  'Gamebred': 'Jorge Masvidal',
  'Masvidal': 'Jorge Masvidal',
  'The Count': 'Michael Bisping',
  'Bisping': 'Michael Bisping',
  'The Lioness': 'Amanda Nunes',
  'Nunes': 'Amanda Nunes',
  'Bullet': 'Valentina Shevchenko',
  'Shevchenko': 'Valentina Shevchenko',
  'Magnum': 'Zhang Weili',
  'Fedor': 'Fedor Emelianenko',
  'The Last Emperor': 'Fedor Emelianenko',
  'Sakshi': 'Sakshi Malik',
  'Geeta': 'Geeta Phogat',
  'Babita': 'Babita Phogat',
  'Jinder': 'Jinder Mahal',
  'Modern Day Maharaja': 'Jinder Mahal',
  'American Nightmare': 'Cody Rhodes',
  'Cody': 'Cody Rhodes',
  'Miz': 'The Miz',
  'Mike Mizanin': 'The Miz',
  'Ziggler': 'Dolph Ziggler',
  'Y2J': 'Chris Jericho',
  'Jericho': 'Chris Jericho',
  'Angle': 'Kurt Angle',
  'Mankind': 'Mick Foley',
  'Cactus Jack': 'Mick Foley',
  'Dude Love': 'Mick Foley',
  'Foley': 'Mick Foley',
  'Bill Goldberg': 'Goldberg',
  'RVD': 'Rob Van Dam',
  'Diesel': 'Kevin Nash',
  'Big Sexy': 'Kevin Nash',
  'Razor Ramon': 'Scott Hall',
  'Warrior': 'Ultimate Warrior',
  'The Ultimate Warrior': 'Ultimate Warrior',
  'Macho Man': 'Randy Savage',
  'Macho Man Randy Savage': 'Randy Savage',
  'Rowdy Roddy Piper': 'Roddy Piper',
  'Rowdy Piper': 'Roddy Piper',
  'Jake the Snake': 'Jake Roberts',
  'Jake the Snake Roberts': 'Jake Roberts',
  'Million Dollar Man': 'Ted DiBiase',
  'Superfly Jimmy Snuka': 'Jimmy Snuka',
  'Sergeant Slaughter': 'Sgt. Slaughter',
  'Sgt Slaughter': 'Sgt. Slaughter',
  'Mr Perfect': 'Mr. Perfect',
  'Curt Hennig': 'Mr. Perfect',
  'Hacksaw Duggan': 'Hacksaw Jim Duggan',
  'World Strongest Man': 'Mark Henry',
  'The Man': 'Becky Lynch',
  'Charlotte': 'Charlotte Flair',
  'The Queen': 'Charlotte Flair',
  'Mercedes Mone': 'Mercedes Moné',
  'Mami': 'Rhea Ripley',
  'Trish': 'Trish Stratus',
  'Heyman': 'Paul Heyman',
  'Mr. McMahon': 'Vince McMahon',
  'Mr McMahon': 'Vince McMahon',
  'Bryan Danielson': 'Daniel Bryan',
  'Jon Moxley': 'Dean Ambrose',
  'Moxley': 'Dean Ambrose',
  'Gunther Stark': 'Gunther',
  'Walter': 'Gunther',
  'Finn Balor': 'Finn Bálor',
  'Prince Devitt': 'Finn Bálor',
  'Nakamura': 'Shinsuke Nakamura',
  'JBL': 'John Bradshaw Layfield',
  'Bradshaw': 'John Bradshaw Layfield',
  'Shane O Mac': 'Shane McMahon',
  'Snake Roberts': 'Jake Roberts',
  'Nikhat': 'Nikhat Zareen',
  'Lovlina': 'Lovlina Borgohain',
  'Ravi Dahiya': 'Ravi Kumar Dahiya',
  'Yogeshwar': 'Yogeshwar Dutt',
  'Karelin': 'Aleksandr Karelin',
  'Alexander Karelin': 'Aleksandr Karelin',
  'Saurav Gurjar': 'Sanga',
  'KD Jadhav': 'Khashaba Jadhav',
  'Ngangom Dingko Singh': 'Dingko Singh',
  'Felix Trinidad': 'Félix Trinidad',
  'Tito Trinidad': 'Félix Trinidad',
  'Sugar Shane Mosley': 'Shane Mosley',
  'Juan Manuel Marquez': 'Juan Manuel Márquez',
  'Erik Morales': 'Érik Morales',
  'B-Hop': 'Bernard Hopkins',
  'Errol Spence': 'Errol Spence Jr.',
  'KingRy': 'Ryan Garcia',
  'Andy Ruiz': 'Andy Ruiz Jr.',
  'Del Boy': 'Derek Chisora',
  'Chris Eubank Sr.': 'Chris Eubank',
  'The Dark Destroyer': 'Nigel Benn',
  'T-Rex': 'Claressa Shields',
  'GWOAT': 'Claressa Shields',
  'James Buster Douglas': 'Buster Douglas',
  'Raging Bull': 'Jake LaMotta',
  'Alexis Arguello': 'Alexis Argüello',
  'Salvador Sanchez': 'Salvador Sánchez',
  'Wilfredo Gomez': 'Wilfredo Gómez',
  'Macho Camacho': 'Hector Camacho',
  'Boom Boom Mancini': 'Ray Mancini',
  'Chocolatito': 'Román González',
  'Roman Gonzalez': 'Román González',
  'Teofimo Lopez': 'Teófimo López',
  'Bam Rodriguez': 'Jesse Rodríguez',
  'Rigo': 'Guillermo Rigondeaux',
  'Teofilo Stevenson': 'Teófilo Stevenson',
  'Felix Savon': 'Félix Savón',
  'Cain': 'Cain Velasquez',
  'JDS': 'Junior dos Santos',
  'Cigano': 'Junior dos Santos',
  'Shogun': 'Maurício Rua',
  'Mauricio Rua': 'Maurício Rua',
  'Shogun Rua': 'Maurício Rua',
  'Rampage': 'Quinton Jackson',
  'Rampage Jackson': 'Quinton Jackson',
  'Mighty Mouse': 'Demetrious Johnson',
  'Jose Aldo': 'José Aldo',
  'Stillknocks': 'Dricus du Plessis',
  'The Baddy': 'Paddy Pimblett',
  'The Machine': 'Merab Dvalishvili',
  'Borz': 'Khamzat Chimaev',
  'El Cucuy': 'Tony Ferguson',
  'Cowboy': 'Donald Cerrone',
  'Cowboy Cerrone': 'Donald Cerrone',
  'The Black Beast': 'Derrick Lewis',
  'Super Samoan': 'Mark Hunt',
  'Thug Rose': 'Rose Namajunas',
  'Joanna Jedrzejczyk': 'Joanna Jędrzejczyk',
  'Cyborg': 'Cris Cyborg',
  'Jiri Prochazka': 'Jiří Procházka',
  'Jan Blachowicz': 'Jan Błachowicz',
  'Cro Cop': 'Mirko Cro Cop',
  'Mirko Filipovic': 'Mirko Cro Cop',
  'Wonderboy': 'Stephen Thompson',
  'Ruthless': 'Robbie Lawler',
  'Rusev': 'Miro',
  'Neville': 'Pac',
  'Aleister Black': 'Malakai Black',
  'Pentagon Jr': 'Penta El Zero Miedo',
  'Penta': 'Penta El Zero Miedo',
  'Rey Fenix': 'Rey Fénix',
  'Fenix': 'Rey Fénix',
  'Claudio Castagnoli': 'Cesaro',
  'Hideo Itami': 'Kenta',
  'KENTA': 'Kenta',
  'Tazz': 'Taz',
  'The Sandman': 'Sandman',
  'Superstar Graham': 'Superstar Billy Graham',
  'The Iron Sheik': 'Iron Sheik',
  'American Dream': 'Dusty Rhodes',
  'The American Dream': 'Dusty Rhodes',
  'The Dragon': 'Ricky Steamboat',
  'Ricky The Dragon Steamboat': 'Ricky Steamboat',
  'The King': 'Jerry Lawler',
  'Jerry The King Lawler': 'Jerry Lawler',
  'Rick Rude': 'Ravishing Rick Rude',
  'Brutus The Barber Beefcake': 'Brutus Beefcake',
  'Road Warrior Animal': 'Animal',
  'Road Warrior Hawk': 'Hawk',
  'British Bulldog': 'Davey Boy Smith',
  'The Anvil': 'Jim Neidhart',
  'DDP': 'Diamond Dallas Page',
  'Big Poppa Pump': 'Scott Steiner',
  'Double J': 'Jeff Jarrett',
  'Okada': 'Kazuchika Okada',
  'Rainmaker': 'Kazuchika Okada',
  'Tanahashi': 'Hiroshi Tanahashi',
  'Naito': 'Tetsuya Naito',
  'Inoki': 'Antonio Inoki',
  'Liger': 'Jushin Thunder Liger',
  'Great Muta': 'The Great Muta',
  'Misawa': 'Mitsuharu Misawa',
  'Kobashi': 'Kenta Kobashi',
  'Mil Mascaras': 'Mil Máscaras',
  'Santo': 'El Santo',
  'Mistico': 'Místico',
  'Ultimo Guerrero': 'Último Guerrero',
  'Gable': 'Dan Gable',
  'Burroughs': 'Jordan Burroughs',
  'Mijain Lopez': 'Mijaín López',
  'Sadulaev': 'Abdulrashid Sadulaev',
  'Russian Tank': 'Abdulrashid Sadulaev',
  'Narsingh Pancham Yadav': 'Narsingh Yadav',
  'Vikas Krishan Yadav': 'Vikas Krishan',
  'L. Sarita Devi': 'Sarita Devi',
  'Laishram Sarita Devi': 'Sarita Devi',
  'Nitu': 'Nitu Ghanghas',
  'Nurmagomedov': 'Khabib Nurmagomedov',
  'Leonard': 'Sugar Ray Leonard',
  'Davis': 'Gervonta Davis',
  'Emelianenko': 'Fedor Emelianenko',
  'Malik': 'Sakshi Malik',
  'Dutt': 'Yogeshwar Dutt',
  'Hall': 'Scott Hall',
  'Márquez': 'Juan Manuel Márquez',
  'Shields': 'Claressa Shields',
  'Douglas': 'Buster Douglas',
  'Johansson': 'Ingemar Johansson',
  'Estrada': 'Juan Francisco Estrada',
  'Ward': 'Andre Ward',
  'Jack': 'Badou Jack',
  'Benavidez': 'David Benavidez',
  'Morrison': 'Tommy Morrison',
  'Santos': 'Junior dos Santos',
  'Gracie': 'Royce Gracie',
  'Shamrock': 'Ken Shamrock',
  'Henderson': 'Dan Henderson',
  'Jackson': 'Quinton Jackson',
  'Whittaker': 'Robert Whittaker',
  'Edwards': 'Leon Edwards',
  'Cruz': 'Dominick Cruz',
  'Harrison': 'Kayla Harrison',
  'Burns': 'Gilbert Burns',
  'Romero': 'Yoel Romero',
  'Tomar': 'Puja Tomar',
  'Williams': 'Trick Williams',
  'Hayes': 'Carmelo Hayes',
  'Torres': 'Eve Torres',
  'Holly': 'Molly Holly',
  'Young': 'Mae Young',
  'Vega': 'Zelina Vega',
  'Perez': 'Roxanne Perez',
  'Harper': 'Luke Harper',
  'Alexander': 'Cedric Alexander',
  'Graham': 'Superstar Billy Graham',
  'Anderson': 'Arn Anderson',
  'Brown': 'Bad News Brown',
  'Kong': 'Awesome Kong',
  'Akiyama': 'Jun Akiyama',
  'Kaur': 'Simranjit Kaur',
  'Gama Pehlwan': 'The Great Gama',
  'Gama Pahalwan': 'The Great Gama',
  'Great Gama': 'The Great Gama',
  'Rustam-e-Hind Gama': 'The Great Gama',
  'Hurricane Carter': 'Rubin Carter',
  'Rubin Hurricane Carter': 'Rubin Carter',
  'Irish Micky Ward': 'Micky Ward',
  'Bayonne Bleeder': 'Chuck Wepner',
  'Cinderella Man': 'James J. Braddock',
  'Jim Braddock': 'James J. Braddock',
  'Kimbo': 'Kimbo Slice',
  'Minotauro': 'Antônio Rodrigo Nogueira',
  'Big Nog': 'Antônio Rodrigo Nogueira',
  'Minotauro Nogueira': 'Antônio Rodrigo Nogueira',
  'Antonio Rodrigo Nogueira': 'Antônio Rodrigo Nogueira',
  'Little Nog': 'Rogério Nogueira',
  'Minotouro': 'Rogério Nogueira',
  'Fabricio Werdum': 'Fabrício Werdum',
  'Pitbull Arlovski': 'Andrei Arlovski',
  'Funky': 'Ben Askren',
  'Tiger Jeet': 'Tiger Jeet Singh',
  'JYD': 'Junkyard Dog',
  'Ron Killings': 'R-Truth',
  'K-Kwik': 'R-Truth',
  'Montel Vontavious Porter': 'MVP',
  'Skip Sheffield': 'Ryback',
  'Johnny Nitro': 'John Morrison',
  'Johnny Mundo': 'John Morrison',
  'Bubba Dudley': 'Bubba Ray Dudley',
  'Bully Ray': 'Bubba Ray Dudley',
  'Devon Dudley': 'D-Von Dudley',
  'Sycho Sid': 'Sid Vicious',
  'Sid Justice': 'Sid Vicious',
  'Lariat Stan Hansen': 'Stan Hansen',
  'Flyin Brian': 'Brian Pillman',
  'Rikidozan': 'Rikidōzan',
  'Satpal Singh': 'Mahabali Satpal',
  'Jake Hager': 'Jack Swagger',
  'Sheik': 'Iron Sheik',
  'Ruby Riott': 'Ruby Soho',
  'Athena': 'Ember Moon',
  'Madusa': 'Alundra Blayze',
  'Sherri Martel': 'Sensational Sherri',
  'Michin': 'Mia Yim',
  'Bob Holly': 'Hardcore Holly',
  'Faarooq': 'Ron Simmons',
  'Ernest The Cat Miller': 'Ernest Miller',
  'Bob Orton': 'Cowboy Bob Orton',
  'Kanyon': 'Chris Kanyon',
  'Young Bucks': 'Matt Jackson',
  'Jungle Boy': 'Jack Perry',
  'Hobbs': 'Powerhouse Hobbs',
  'Choshu': 'Riki Choshu',
  'Tenryu': 'Genichiro Tenryu',
  'Jumbo': 'Jumbo Tsuruta',
  'Ishii': 'Tomohiro Ishii',
  'Hijo del Santo': 'El Hijo del Santo',
  'LA Park': 'L.A. Park',
  'Octagon': 'Octagón',
  'Canek': 'El Canek',
  'Ed Strangler Lewis': 'Strangler Lewis',
  'Ed Lewis': 'Strangler Lewis',
  'Classy Freddie Blassie': 'Freddie Blassie',
  'Fred Blassie': 'Freddie Blassie',
  'Meng': 'Haku',
  'Big Daddy V': 'Viscera',
  'Mabel': 'Viscera',
  'Riza Kayaalp': 'Rıza Kayaalp',
  'Taha Akgul': 'Taha Akgül',
  'Ivan Yarigin': 'Ivan Yarygin',
  'Takhti': 'Gholamreza Takhti',
  'Hassan Yazdani Charati': 'Hassan Yazdani',
  'Laishram Devendro Singh': 'Devendro Singh',
  'Haymaker': 'David Haye',
  'The Hayemaker': 'David Haye',
  'Beast from the East': 'Nikolai Valuev',
  'Nikolay Valuev': 'Nikolai Valuev',
  'Kostya': 'Kostya Tszyu',
  'Konstantin Tszyu': 'Kostya Tszyu',
  'Julio Cesar Chavez Jr.': 'Julio César Chávez Jr.',
  'Chavez Jr': 'Julio César Chávez Jr.',
  'Julio Cesar Chavez Jr': 'Julio César Chávez Jr.',
  'Chino Maidana': 'Marcos Maidana',
  'Danny Jacobs': 'Daniel Jacobs',
  'Maravilla Martinez': 'Sergio Martínez',
  'Sergio Martinez': 'Sergio Martínez',
  'Ronald Winky Wright': 'Winky Wright',
  'Chico Corrales': 'Diego Corrales',
  'Jose Luis Castillo': 'José Luis Castillo',
  'Israel Vazquez': 'Israel Vázquez',
  'Rafael Marquez': 'Rafael Márquez',
  'Leo Santa Cruz': 'Léo Santa Cruz',
  'Gary Russell': 'Gary Russell Jr.',
  'Big Baby Miller': 'Jarrell Miller',
  'Filip Hrgovic': 'Filip Hrgović',
  'Kambosos': 'George Kambosos Jr.',
  'George Kambosos': 'George Kambosos Jr.',
  'Kid Gavilan': 'Kid Gavilán',
  'Jose Torres': 'José Torres',
  'Jose Napoles': 'José Nápoles',
  'Mantequilla Napoles': 'José Nápoles',
  'Ruben Olivares': 'Rubén Olivares',
  'Eder Jofre': 'Éder Jofre',
  'Masahiko Harada': 'Fighting Harada',
  'Pascual Perez': 'Pascual Pérez',
  'Cecilia Braekhus': 'Cecilia Brækhus',
  'Vergil Ortiz': 'Vergil Ortiz Jr.',
  'Boots Ennis': 'Jaron Ennis',
  'Boots': 'Jaron Ennis',
  'Rolly Romero': 'Rolando Romero',
  'Pitbull Cruz': 'Isaac Cruz',
  'Oscar Valdez': 'Óscar Valdez',
  'Srisaket': 'Srisaket Sor Rungvisai',
  'Yordenis Ugas': 'Yordenis Ugás',
  'Juanma Lopez': 'Juan Manuel López',
  'Juan Manuel Lopez': 'Juan Manuel López',
  'Wilfred Benitez': 'Wilfred Benítez',
  'Krzysztof Glowacki': 'Krzysztof Głowacki',
  'Zurdo Ramirez': 'Gilberto Ramírez',
  'Gilberto Ramirez': 'Gilberto Ramírez',
  'Joe Smith': 'Joe Smith Jr.',
  'Khalid Yafai': 'Kal Yafai',
  'Tex Cobb': 'Randall Cobb',
  'Donovan Ruddock': 'Razor Ruddock',
  'James Bonecrusher Smith': 'Bonecrusher Smith',
  'Andrzej Golota': 'Andrew Golota',
  'Francois Botha': 'Frans Botha',
  'White Buffalo': 'Frans Botha',
  'Vinny Pazienza': 'Vinny Paz',
  'Carlos Monzon': 'Carlos Monzón',
  'Jersey Joe': 'Jersey Joe Walcott',
  'Ambling Alp': 'Primo Carnera',
  'Gentleman Jim Corbett': 'James J. Corbett',
  'Jim Corbett': 'James J. Corbett',
  'John L Sullivan': 'John L. Sullivan',
  'Ruby Robert': 'Bob Fitzsimmons',
  'Pittsburgh Windmill': 'Harry Greb',
  'Yair Rodriguez': 'Yair Rodríguez',
  'El Pantera': 'Yair Rodríguez',
  'T-City': 'Brian Ortega',
  'Korean Zombie': 'Chan Sung Jung',
  'Jung Chan-sung': 'Chan Sung Jung',
  'Sweet Dreams': 'Jamahal Hill',
  'Smooth': 'Benson Henderson',
  'Ben Henderson': 'Benson Henderson',
  'JDM': 'Jack Della Maddalena',
  'Nomad': 'Shavkat Rakhmonov',
  'Bigi Boy': 'Jairzinho Rozenstruik',
  'Bam Bam Tuivasa': 'Tai Tuivasa',
  'OSP': 'Ovince Saint Preux',
  'The Mauler': 'Alexander Gustafsson',
  'Jacare': 'Ronaldo Souza',
  'Jacare Souza': 'Ronaldo Souza',
  'Red King': 'Rory MacDonald',
  'The Future': 'Ian Machado Garry',
  'Trailblazer': 'Kevin Holland',
  'Renan Barao': 'Renan Barão',
  'Chito Vera': 'Marlon Vera',
  'Kai Kara France': 'Kai Kara-France',
  'BSD': 'Benoit Saint Denis',
  'Alpha Cat': 'Cat Zingano',
  'Patricio Pitbull': 'Patrício Freire',
  'Patricio Freire': 'Patrício Freire',
  'Helio Gracie': 'Hélio Gracie',
  'Alexander Emelianenko': 'Aleksander Emelianenko',
  'The Smashing Machine': 'Mark Kerr',
  'Smashing Machine': 'Mark Kerr',
  'Bad Intentions': 'Khalil Rountree Jr.',
  'Khalil Rountree': 'Khalil Rountree Jr.',
  'Aleksandar Rakic': 'Aleksandar Rakić',
  'Mr Kennedy': 'Mr. Kennedy',
  'Mr Anderson': 'Mr. Kennedy',
  'Ken Anderson': 'Mr. Kennedy',
  'Ted DiBiase Jr': 'Ted DiBiase Jr.',
  'Mr Fuji': 'Mr. Fuji',
  'Magnum TA': 'Magnum T.A.',
  'Rene Dupree': 'René Duprée',
  'Hurricane Helms': 'The Hurricane',
  'Gregory Helms': 'The Hurricane',
  'Perro Aguayo Junior': 'Perro Aguayo Jr.',
  'KUSHIDA': 'Kushida'
 }
};
