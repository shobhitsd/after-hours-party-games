export default {
 id: 'world_leader',
 title: 'Name a world leader, past or present',
 icon: '🎖️',
 note: 'Presidents, PMs, monarchs, emperors… Surnames work.',
 people: true,
 common: `Mahatma Gandhi|Jawaharlal Nehru|Narendra Modi|Indira Gandhi|Winston Churchill|Barack Obama|Donald Trump|Joe Biden|
  Abraham Lincoln|George Washington|John F. Kennedy|Vladimir Putin|Napoleon Bonaparte|Adolf Hitler|Joseph Stalin|
  Mao Zedong|Nelson Mandela|Queen Elizabeth II|Queen Victoria|Julius Caesar|Alexander the Great|Genghis Khan|
  Cleopatra|Akbar|Ashoka|Angela Merkel|Margaret Thatcher|Xi Jinping|Bill Clinton|George W. Bush|Franklin D. Roosevelt|
  Kim Jong-un|Fidel Castro|Manmohan Singh|Atal Bihari Vajpayee|Rajiv Gandhi|Lal Bahadur Shastri|Shivaji|Charles III|
  Henry VIII`,
 uncommon: `Theodore Roosevelt|Thomas Jefferson|Ronald Reagan|Richard Nixon|Jimmy Carter|George H. W. Bush|Dwight D. Eisenhower|
  Harry S. Truman|Lyndon B. Johnson|Woodrow Wilson|Tony Blair|Boris Johnson|Theresa May|David Cameron|Rishi Sunak|
  Keir Starmer|Gordon Brown|Liz Truss|Elizabeth I|George VI|Emmanuel Macron|Charles de Gaulle|Louis XIV|Louis XVI|
  Charlemagne|Otto von Bismarck|Benito Mussolini|Vladimir Lenin|Mikhail Gorbachev|Boris Yeltsin|Nikita Khrushchev|
  Peter the Great|Catherine the Great|Ivan the Terrible|Nicholas II|Volodymyr Zelenskyy|Recep Tayyip Erdoğan|
  Mustafa Kemal Atatürk|Suleiman the Magnificent|Benjamin Netanyahu|Golda Meir|Saddam Hussein|Muammar Gaddafi|
  Yasser Arafat|Ruhollah Khomeini|Deng Xiaoping|Sun Yat-sen|Chiang Kai-shek|Qin Shi Huang|Kublai Khan|Kim Il-sung|
  Kim Jong-il|Shinzo Abe|Hirohito|Ho Chi Minh|Pol Pot|Aung San Suu Kyi|Lee Kuan Yew|Benazir Bhutto|
  Muhammad Ali Jinnah|Imran Khan|Sheikh Hasina|Sheikh Mujibur Rahman|Che Guevara|Hugo Chávez|Simón Bolívar|
  Justin Trudeau|Jacinda Ardern|Martin Luther King Jr.|Haile Selassie|Kwame Nkrumah|Robert Mugabe|Idi Amin|
  Gamal Abdel Nasser|Augustus|Nero|Caligula|Marcus Aurelius|Constantine the Great|Ramesses II|Tutankhamun|
  Attila the Hun|Tamerlane|Saladin|Babur|Shah Jahan|Aurangzeb|Chandragupta Maurya|Tipu Sultan|
  Sardar Vallabhbhai Patel|Subhas Chandra Bose|B. R. Ambedkar|A. P. J. Abdul Kalam|Droupadi Murmu|Pope Francis|
  Pope John Paul II|Kofi Annan|Mohammed bin Salman|Maharana Pratap|Rani Lakshmibai|Ranjit Singh|Cyrus the Great|
  Hannibal|Montezuma|Kamala Harris|Andrew Jackson|John Adams|Ulysses S. Grant|Ram Nath Kovind|Pratibha Patil|
  Sarvepalli Radhakrishnan|Zakir Husain|Charan Singh|V. P. Singh|H. D. Deve Gowda|Bahadur Shah Zafar|Hyder Ali|
  Ahilyabai Holkar|Bajirao I|Porus|Alauddin Khalji|Oliver Cromwell|King John|Mark Antony|Pompey|King Sejong|
  Shah Abbas I|Nader Shah|Reza Shah|Muhammad Yunus|J. D. Vance|James Monroe|John Quincy Adams|Herbert Hoover|
  Calvin Coolidge|William McKinley|Grover Cleveland|Andrew Johnson|James K. Polk|William Howard Taft|
  Ahmad Shah Durrani|Eleanor of Aquitaine|Frederick Barbarossa|Edward the Confessor|Harold Godwinson|King David|
  King Solomon|Queen Nzinga|Yaa Asantewaa|Ahmed al-Sharaa|Ebrahim Raisi|Masoud Pezeshkian|Hillary Clinton|
  Tenzin Gyatso|Seneca|Richard Feynman|Alexander Lukashenka|Arnold Schwarzenegger|William Butler Yeats|
  Umar ibn Al-Khattāb|Catherine II of Russia|Florence Nightingale|John Stuart Mill|Eleanor Roosevelt|Tacitus|Chanakya|
  Henry Kissinger|Mikhail Bakunin|Bernie Sanders|Michel de Montaigne|Joseph Goebbels|Michelle Obama|Clint Eastwood|
  Thomas Paine|Al Gore|Malcolm X|Samuel Johnson|Jean-Auguste-Dominique Ingres|Valentina Tereshkova|Thucydides|
  Thomas More|John McCain|Wangari Muta Maathai|Mario Vargas Llosa|Guglielmo Marconi|Abu Bakr|Antonio Gramsci|
  Pierre-Simon Laplace|Emma Goldman|Louis XVI of France|Theodor Mommsen|Bjørnstjerne Bjørnson|Edmund Burke|
  Giosuè Carducci|Kuan Yew Lee|Francis Drake|Octavio Paz|Peter Kropotkin|Garry Kasparov|Ivo Andrić|Mike Pence|
  Mikhail Sholokhov|Marine Le Pen|Alfred Tennyson|Alexis de Tocqueville|Pierre de Coubertin|Haile Selassie I|
  Condoleezza Rice|Ronaldinho|Abdullah Gül|Andrei Sakharov|Irène Joliot-Curie|Shirin Ebadi|Mohammad Reza I of Iran|
  Giorgio Napolitano|Fridtjof Nansen|Charles I of England|Grigori Rasputin|Mikhail Lomonosov|Hermann Göring|
  Clara Zetkin|Madeleine Albright|Mohammad Ali Jinnah|Pablo Escobar|Alphonse de Lamartine|Alessandro Manzoni|
  Uthman ibn Affan|Washington Irving|Edgar de Wahl|Gabriele D'Annunzio|Pierre-Joseph Proudhon|Empedocles|John Kerry|
  Nancy Pelosi|Georgy Zhukov|George III of Great Britain|Joseph Smith|Maria Theresa of Austria|Alexander Hamilton|
  Nancy Reagan|Rita Levi-Montalcini|Abd al-Aziz Boutafliqa|Sarah Palin|George Marshall|Edward Gibbon|Mitt Romney|
  Theodor Herzl|Mohammed VI of Morocco|Joseph-Louis Lagrange|Salman bin Abdulaziz Al Saud|Martti Ahtisaari|Doris Day|
  Miguel Ángel Asturias|Imelda Marcos|Sergey Lavrov|Pliny the Younger|John Donne|Aurobindo Ghosh|Jacinto Benavente|
  James Brown|Robert F. Kennedy|Franz Joseph I of Austria|William Ewart Gladstone|Claude Lévi-Strauss|
  Giuseppe Mazzini|John Amos Comenius|Wilhelm von Humboldt|José Martí|Ambrose|William Thomson, 1st Baron Kelvin|
  André Malraux|Slavoj Žižek|Joachim Gauck|Pontius Pilatus|Megawati Soekarnoputri|Vyacheslav Molotov|Camilo José Cela|
  Oscar Niemeyer|Charles II of England|David Ricardo|Shirley Temple|Pierre-Augustin de Beaumarchais|Prosper Mérimée|
  Horst Köhler|Klemens von Metternich|Ravi Shankar|Cecil John Rhodes|Frederick Douglass|Rigoberta Menchú|
  Jacques-Louis David|John William Strutt|Laurence Olivier|Tawakkol Karman|Philippe of Belgium|Laura Bush|
  P. T. Barnum|Hasan Nasrallah|Eugenio Montale|Dan Quayle|Julian|Adolf Eichmann|Hugo Grotius|Santiago Ramón y Cajal|
  Leymah Gbowee|Anne of Great Britain|George IV of the United Kingdom|Boethius|Hassanal Bolkiah I of Brunei|
  Juan Domingo Perón|Joseph Priestley|Francis I of France|Christian Wulff|Herman Van Rompuy|Galba|Ernst Mach|
  Radovan Karadžić|Wilhelm Wundt|Primo Levi|Germaine de Staël|Ismail Haniyeh|Georges Danton|José Rizal|Henri Barbusse|
  Miloš Zeman|Anatoly Karpov|Mu'awiya I|Louis XVIII of France|Albert II, Prince of Monaco|Alexander Van der Bellen|
  Robert Fico|Angela Davis|Sonia Gandhi|William III of England|Donald Rumsfeld|Salome Zourabichvili|Ahmet Davutoğlu|
  Joachim von Ribbentrop|Bronisław Komorowski|James II of England|Joseph Addison|Colin Powell|Süleyman Demirel|
  José Echegaray|Andy Burnham|Mihai Eminescu|Jean-Marie Le Pen|Edward I of England|Karl Dönitz|Glenda Jackson|
  Nikos Kazantzakis|Boris Nemtsov|Otho|Ron Paul|Norodom Sihamoni|Anders Fogh Rasmussen|Dalia Grybauskaitė|Petronius|
  Rudolf Hess|Jean-Paul Marat|Henry V of England|A. Kollontaĭ|Abigail Adams|Jefferson Davis|Marco Rubio|
  Michael Bloomberg|Francesco Cossiga|Charles X of France|Richard von Weizsäcker|Fyodor Tyutchev|Mohamed ElBaradei|
  Christopher Wren|Georges Cuvier|John Rawls|Girolamo Savonarola|Emmeline Pankhurst|Elizabeth I of Russia|
  Benedetto Croce|Ramzan Kadyrov|Sadiq Khan|Ivan Franko|Elagabalus|Heinz Fischer|Louis XI of France|Louis Aragon|
  Vitellius|Michael D. Higgins|John III Sobieski|Alexander Herzen|José Ortega y Gasset|Ahmad ibn Billah|
  Bernard Montgomery|Nadezhda Krupskaya|George I of Great Britain|Ivanka Trump|Nerva|François Fillon|
  Catherine of Siena|Sallust|Satyendra Nath Bose|Sergei Shoigu|Cardinal Mazarin|Karl Liebknecht|
  Joseph Louis Gay-Lussac|Nicholas of Cusa|Charles IV|Mairead Maguire|Albert Szent-Györgyi|John Glenn|Steve Biko|
  King Faisal bin Abdulaziz Al Saud|Edi Rama|Jacob Grimm|Ségolène Royal|Sylvester II|Hermione Granger|Yun Ch'iho|
  Jill Biden|Zhores Alferov|Nigel Farage|Severus Alexander|Snorri Sturluson|Traian Băsescu|Rodrigo Díaz de Villarreal|
  Gore Vidal|Lavrentiy Beria|Tansu Çiller|Jean Jaurès|Macrinus|Leopold I of Belgium|Walter Mondale|Yoshihiko Noda|
  Charles XIV John of Sweden|Ed Asner|Hussein I of Jordan|Romário|Robert Owen|Henry Morton Stanley|Gregory XIV|
  Dzhokhar Dudayev|Adrian III|Borut Pahor|Frédéric Joliot-Curie|Camillo Golgi|Andrzej Wajda|Barbara Bush|Jorge Amado|
  Didius Julianus|Decius|Carlo Azeglio Ciampi|Trygve Lie|Jarosław Kaczyński|Yasuo Fukuda|Richard Attenborough|
  Teodoro Obiang|Ahmad Shah Massoud|Joseph Lister|Philip V of Spain|Urban III|Abdelkader El Djezairi|Steven Chu|
  Joseph Pulitzer|Olympe de Gouges|Claude Bernard|Paul Éluard|Gunnar Myrdal|Stepan Bandera|Mary II of England|
  Isabel Martínez de Perón|Fahd bin Abdulaziz Al Saud|Jeremy Corbyn|Moshe Dayan|Pertinax|Manuel Valls|
  Kurt Georg Kiesinger|Nikki Haley|Johannes Rau|Guy Fawkes|Hamad II of Bahrain|János Áder|Ali Bongo Ondimba|
  Hayreddin Barbarossa|Rudolf Virchow|Dominique de Villepin|Martin I|Leo V|Benedict III|Sergius III|Franz von Papen|
  Ferdinand I, Holy Roman Emperor|Patrice de MacMahon|William Morris|Janet Yellen|José Ramos-Horta|Pierre Nkurunziza|
  Óscar Arias Sánchez|Saul|Nestor Makhno|Oriana Fallaci|Charles VIII of France|Celâl Bayar|Anna I of Russia|
  Zbigniew Brzezinski|W. E. B. Du Bois|Louis Althusser|Cassius Dio|Nikolai Bukharin|Mikhail Ivanovich Kalinin|
  Philip the Arab|Henri I, Grand Duke of Luxembourg|Salva Kiir Mayardit|Nikolay Basov|John Evans Atta Mills|
  Frederick III, German Emperor|Władysław II Jagiełło|Tomislav Nikolić|Constantius II|Jorge Rafael Videla|
  Constantius Chlorus|Aaron Burr|Urban VI|Joachim Murat|Honorius|Henry VI of England|Henry III of England|Alva Myrdal|
  Zviad Gamsakhurdia|Frédéric Passy|Vandana Shiva|John Kenneth Galbraith|Lucius Verus|Robert Schuman|
  Almazbek Atambaev|Toomas Hendrik Ilves|Samuel de Champlain|Hashim Thaçi|Vladimir Zhirinovsky|Charles V of France|
  Ben Bernanke|Wilhelm Keitel|Aristide Briand|Geert Wilders|Hubert Humphrey|Theodosius II|Hunter S. Thompson|
  Belisarius|Cemal Gürsel|Ruslana Lyzhychko|Georgi Plekhanov|Charles G. Dawes|Patrick Blackett|Carlos Menem|
  Frantz Fanon|Alexander Kolchak|Nawal El Saadawi|Nelson Rockefeller|Boyko Borissov|Erich Ludendorff|Han Fei|
  Valentinian I|Valerian|Vitali Klitschko|Armen Sarkissian|Alfred Rosenberg|François Arago|Georgi Dimitrov|
  John C. Calhoun|Peter II of Russia|Emperor Taishō|Ahmet Necdet Sezer|Rosalynn Carter|Arcadius|Bud Spencer|
  Marcus Licinius Crassus|Victor Chernomyrdin|Martha Washington|Gavrila Derzhavin|Tadeusz Kościuszko|
  Nasir al-Din al-Tusi|Muhammad Ali|Andrei Gromyko|Kliment Voroshilov|Cai Lun|Maximinus Thrax|Roman Herzog|
  Frédéric Bastiat|Laura Chinchilla|Sali Berisha|Zoran Milanović|Jóhanna Sigurðardóttir|Abd al-Malik ibn Marwan|
  Fredrik Reinfeldt|Henry II of France|Ted Kennedy|Conon|Theodore II|Clement IV|John Grisham|Spiro Agnew|
  Walter Raleigh|Benito Pérez Galdós|Joseph McCarthy|Betty Ford|Upton Sinclair|Kenan Evren|Edward Bulwer-Lytton|
  Ingrida Šimonytė|Adolf Butenandt|Quintus Curtius Rufus|Martin Schulz|Janez Janša|Felix Klein|Charles I of Austria|
  Helmuth von Moltke the Elder|Kemal Kılıçdaroğlu|Gustav I of Sweden|Aníbal Cavaco Silva|Tulsi Gabbard|
  Urbain Le Verrier|Ahmed III|August Bebel|Stjepan Mesić|Helena Augusta|Hilarius|Henry A. Wallace|Joseph de Maistre|
  Mitch McConnell|Jean-Marc Ayrault|Sandro Pertini|Leopold III of Belgium|Ivo Josipović|Hema Malini|Julius Nepos|
  Filip Vujanović|Milo Đukanović|Jan Peter Balkenende|Paolo Rossi|Charles Albert Gobat|Valens|John XXI|
  Emperor Rudolf II|Leopold II, Holy Roman Emperor|Vidkun Quisling|Ion Iliescu|Bülent Ecevit|Sergei Bubka|
  Ayaan Hirsi Ali|Jesse Jackson|Elizabeth Warren|Joseph Bonaparte|Walter Scheel|Tabaré Vázquez|Gjorge Ivanov|
  Claudius Gothicus|Karl Kautsky|Élie Ducommun|Francis II of France|Eduard Bernstein|Francis I, Holy Roman Emperor|
  Georg Lukács|Bohdan Khmelnytsky|Peter Singer|Mary McAleese|Rudy Giuliani|Madame de Pompadour|Renzo Piano|Umar II|
  Sarojini Naidu|Herbert Simon|Dolores Ibárruri|Gordian III|Alfred Jodl|Jalal Talabani|Yahya Jammeh|
  Sabah Al-Ahmad Al-Jaber Al-Sabah|Helle Thorning-Schmidt|Marat Safin|Benjamin Constant|Philip III of France|
  Ion Antonescu|Svetlana Savitskaya|Bridget of Sweden|George Canning|Jules Bordet|Austen Chamberlain|
  Saud of Saudi Arabia|Keiko Fujimori|Licinius|Aslan Maskhadov|Mohammed Omar|Beji Caid Essebsi|Étienne de La Boétie|
  Winnie Madikizela-Mandela|Edmondo de Amicis|Ivan Vazov|Dominique Strauss-Kahn|Yves Leterme|Alpha Condé|
  Faure Essozimna Gnassingbé|Ólafur Ragnar Grímsson|Ernst Röhm|Bolesław I the Brave|Constantine II|
  Marcus Vipsanius Agrippa|Gallienus|Pietro Badoglio|Heinrich Wilhelm Olbers|Giuliano Amato|Otto von Habsburg|
  Norman Foster|Edward V of England|Grigory Zinoviev|William Pitt, 1st Earl of Chatham|Anastas Mikoyan|Pyotr Stolypin|
  Ivan Mazepa|Gustáv Husák|John Knox|Abdullah Öcalan|Thomas Becket|Simone Veil|Maurice|Lars Løkke Rasmussen|
  Ngozi Okonjo-Iweala|Nicolas Chamfort|Horace Walpole|Gustav Heinemann|Harvey Milk|Karolos Papoulias|
  Maximilian I of Mexico|Werner von Siemens|Thomas Bach|Mieszko I|Bujar Nishani|Mauno Koivisto|Nikolay Semyonov|
  Lev Kamenev|Enver Pasha|Ferdinand Lassalle|Mari Kiviniemi|Zhang Heng|Charles the Bold|Giorgos Papandreou|
  Valentinian III|Siméon Denis Poisson|Yun Po-sun|Andrew Lloyd Webber|Rafiq Hariri|Samuel Adams|Marie de' Medici|
  Ferdinand I of Austria|Alan Greenspan|Ahmad Yasin|Louise Michel|Filippo Tommaso Marinetti|John B. Watson|
  Ilya Ehrenburg|Reza Pahlavi|Alex Salmond|Oscar Luigi Scalfaro|Elio Di Rupo|Kurt von Schleicher|
  Louis Antoine de Saint-Just|Carl Schmitt|Jörg Haider|Theobald von Bethmann Hollweg|Abdrabbuh Mansour Hadi|Maximian|
  Valdas Adamkus|Christian IV of Denmark|Archibald Hill|Irene of Athens|Sergei Kirov|Khalid of Saudi Arabia|
  William Penn|Tzipi Livni|Howard Florey|Yury Luzhkov|Albert Lebrun|Samora Moisés Machel|Jean-Baptiste Colbert|
  Édouard Daladier|Abolhassan Banisadr|Fahri Korutürk|Chang Myon|Oleh Blokhin|Josep Borrell|Ilia Chavchavadze|
  Pupienus|Oleksandr Turchynov|Ollanta Humala|Georgi Parvanov|Ernst Thälmann|Hjalmar Branting|Christa Wolf|
  Anatoly Lunacharsky|Thomas Boni Yayi|Arrian|Juho Kusti Paasikivi|Gottfried Keller|Aemilian|Galerius|Cordell Hull|
  Manuel Azaña|Bebeto|Farah Pahlavi|Victor Ambartsumian|François Guizot|Sayyid Qutb|Randal Cremer|Alcaeus of Mytilene|
  Carlos Filipe Ximenes Belo|Zeno|Kirsty Coventry|Raúl Alfonsín|Emmanuel Joseph Sieyès|Probus|Cesare Borgia|
  Marcus Garvey|Robert Southey|Rex Tillerson|George Herbert|Henry George|Balbinus|Karl Carstens|Engelbert Dollfuss|
  Faustin-Archange Touadéra|Jovian|Otto von Guericke|Tsakhiagiin Elbegdorj|Atifete Jahjaga|Janez Drnovšek|
  Roman Abramovich|Trebonianus Gallus|Frederick I of Prussia|Pierre Laval|J. Edgar Hoover|Symon Petliura|John Brown|
  Shen Kuo|Fredrik Bajer|David Trimble|Klas Pontus Arnoldson|Farouk I of Egypt|Maxentius|Gennady Zyuganov|Justin I|
  Alben W. Barkley|Edward, the Black Prince|Ivan Konev|Quintillus|Feodor I of Russia|Francisco I. Madero|
  Ibrahim Boubacar Keïta|Booker T. Washington|Soh Jaipil|Gordian II|Karl Renner|Giovanni Leone|Guy Verhofstadt|
  Giovanni Schiaparelli|Ivan Gašparovič|Dimitris Christofias|Guido Westerwelle|Morgan Tsvangirai|Princess Leia|
  Zog I of Albania|Werner Faymann|Justinian II|Hans-Dietrich Genscher|Yemelyan Pugachev|Marcian|Robert II of France|
  Bertil Ohlin|Abd el-Krim|Aleksey Nikolayevich Kosygin|George F. Kennan|Lawrence Lessig|Zoran Đinđić|Vincent Auriol|
  Cevdet Sunay|Abu Musab al-Zarqawi|Albert John Mvumbi Luthuli|John Nance Garner|Necmettin Erbakan|Jacques Rogge|
  Igor Kurchatov|Alexandre Millerand|John Hume|Qu Yuan|Joseph Fouché|Edgar Douglas Adrian|Kōnosuke Matsushita|
  Shirley Chisholm|Xanana Gusmão|Heinrich Lübke|Bamir Topi|Andry Rajoelina|Crazy Horse|Augustus II the Strong|
  Abd ar-Rahman I|Massimo D'Alema|Yanis Varoufakis|Numa Pompilius|Archytas|Agrippina the Younger|George Porter|
  Fernando Lugo|Kgalema Motlanthe|John Russell, 1st Earl Russell|Abhisit Vejjajiva|Germanicus|Ibrahim Rugova|
  Tamar of Georgia|Rainier III, Prince of Monaco|Herod Antipas|Cato the Younger|Norman Angell|Le Duc Tho|
  Kunishige Kamamoto|Paul Doumer|Louis Bonaparte|Luigi Einaudi|Enrico de Nicola|Ernst Kaltenbrunner|Wolfgang Schäuble|
  Ivo Sanader|Andrus Ansip|Desi Bouterse|Manuel II Palaiologos|Carl Bildt|Gustav III of Sweden|Göran Persson|
  Ismail Omar Guelleh|Ram Baran Yadav|Vasco Núñez de Balboa|Catherine Ashton|Mohamed Naguib|Enda Kenny|Anton Denikin|
  Mikhail Tukhachevsky|Prince Edward, Duke of Edinburgh|Amadou Toumani Touré|Abul Kalam Azad|Mathieu Kérékou|
  Anastasius I|Charles I of Naples|James IV of Scotland|Pierre Mauroy|Jeb Bush|Léon Bourgeois|Alexander Todd|
  Melina Mercouri|Pat Nixon|Anne Robert Jacques Turgot|Louis I of Spain|Gratian|Reinhold Messner|
  Thomas Stamford Raffles|William H. Seward|Moshe Katsav|Valentina Matviyenko|Ausonius|Adlai Stevenson II|
  Arnold Rüütel|William Randolph Hearst|Klement Gottwald|Armand Fallières|Sebastian Coe|Rashid-al-Din Hamadani|
  Coretta Scott King|Laurent Fabius|Édith Cresson|Bal Gangadhar Tilak|Lady Bird Johnson|Philip Sidney|
  Fakhruddin Ali Ahmed|Lazare Carnot|Mohammad-Ali Rajai|Chuck Schumer|Soong Ching-ling|Joschka Fischer|Mykola Azarov|
  Egor Gajdar|Nikola Gruevski|Otto of Greece|Stephen Báthory|Miguel Hidalgo Y Costilla|Lindsey Graham|
  Deodoro da Fonseca|Domenico Modugno|Auguste Beernaert|Violeta Barrios de Chamorro|Gaspard Monge|Mátyás Rákosi|
  Robert I of France|Víctor Jara|Béla Kun|Matthias, Holy Roman Emperor|László Sólyom|Gherman Titov|Loukas Papademos|
  Sadi Carnot|Vicente Blasco Ibáñez|Fath-Ali Shah Qajar|Abd-ar-Rahman III|R. Venkataraman|Robert McNamara|
  Arthur de Gobineau|Bingu wa Mutharika|Semyon Budyonny|Valdis Zatlers|Barbara Cartland|Leo I|Muhammad Abduh|
  Gaston Doumergue|Jules Grévy|Álvaro Uribe Vélez|Burhanuddin Rabbani|James II of Scotland|Pierre-Jean de Béranger|
  Abd Allah ibn al-Zubayr|Bob Dole|John Roberts|Antonio Segni|Tadeusz Mazowiecki|Danilo Türk|Julius Streicher|
  Bernhard von Bülow|Franco Zeffirelli|Nicolae Timofti|Phocas|John I of Portugal|João Havelange|William Wilberforce|
  Sergey Mikhalkov|Tupou VI of Tonga|Vaira Vīķe-Freiberga|Naser al-Din Shah Qajar|Paul Ryan|Youssou N’Dour|
  Elbridge Gerry|René Coty|Philip Noel-Baker, Baron Noel-Baker|Elihu Root|Akhmad Kadyrov|Kanō Jigorō|Mikhail Frunze|
  Evgeny Primakov|Edgar of England|James Connolly|Gregory Potyomkin|Matti Vanhanen|Newt Gingrich|Jiang Qing|Justin II|
  Hakan Şükür|Bai Juyi|Mohamed Ould Abdel Aziz|Ed Miliband|Sam Houston|Yoshirō Mori|Philip III the Good|
  Jean Anthelme Brillat-Savarin|John Jay|Najib Mikati|Robert Cecil|Jadranka Kosor|Annegret Kramp-Karrenbauer|
  Ante Pavelić|Carrie Lam|Chen Shui-bian|Nikolai Bulganin|Constantine IV|Michael VIII Palaiologos|Rauf Denktaş|
  Nikolai Yezhov|Makarios III|Idris I of Libya|Louis-Antoine de Bougainville|William II of the Netherlands|Sven Hedin|
  Syed Ahmed Khan|Moshe Sharett|Anna Lindh|Hjalmar Schacht|Igor of Kiev|Brigham Young|Yusuf Raza Gilani|
  Rodion Malinovsky|Roger Garaudy|James III of Scotland|Daniel D. Tompkins|Yehudi Menuhin|Lazar Kaganovich|
  Tomás de Torquemada|Iveta Radičová|P. W. Botha|Lázaro Cárdenas segundo|Carinus|Henri La Fontaine|
  Vittorio Emanuele Orlando|Georges-Eugène Haussmann|Semyon Timoshenko|Charles Curtis|Jamal al-Din al-Afghani|
  Thomas R. Marshall|Paul Kruger|Florentino Pérez|Boris Berezovsky|John Bolton|Hannibal Hamlin|Manon Roland|
  Frank B. Kellogg|Ivan I of Moscow|Constans|Alexei Rykov|Jacques Bénigne Bossuet|Patty Duke|Gertrude Bell|
  Prajadhipok|Maurice Barrès|Anthony Trollope|Ali Larijani|Willem Drees|Avempace|Alfred Hermann Fried|Thomas Klestil|
  Henrique Capriles|Soong May-ling|Thubten Gyatso|Mauricio Funes|Avigdor Lieberman|Valdis Dombrovskis|
  Vojislav Koštunica|Wilhelm Frick|Bidzina Ivanishvili|Francesco Guicciardini|Horst Seehofer|Konstantin Simonov|
  João Goulart|Ludwig Uhland|Wilhelm Pieck|Mahamadou Issoufou|Tiberius II Constantine|John II Komnenos|
  Andronikos I Komnenos|Tullus Hostilius|Jozef Tiso|Viktor Zubkov|Paul-Henri Spaak|Buenaventura Durruti|
  Henry Campbell-Bannerman|Jean Monnet|Avitus|Vajiravudh|Sir George Stokes, 1st Baronet|Vytautas|Maurice Druon|
  Henry Morgan|Francisco Macías Nguema Biyoko|Maximinus Daza|François-Noël Babeuf|Nick Clegg|Manuel Zelaya|
  Petronius Maximus|Cassiodorus|Marwan I|Augusto César Sandino|Pál Schmitt|Pittacus of Mytilene|Ewa Kopacz|
  Félix Faure|Konstantin Päts|Giovanni Verga|Raisa Gorbacheva|Sebastian of Portugal|Jonas Malheiro Savimbi|
  Irina Bokova|Amintore Fanfani|Tobias Asser|Mamie Eisenhower|Eugène Pottier|Shankar Dayal Sharma|'Amr ibn al-'As|
  Egils Levits|Tomiichi Murayama|Bart De Wever|Milorad Dodik|Zail Singh|Manuel L. Quezon|Artur Mas|Egon Krenz|
  Giuseppe Saragat|François Bayrou|José Antonio Primo de Rivera|Victor Ponta|Rasul Gamzatov|Vladimir II Monomakh|
  Bolesław Bierut|Valentinian II|Konstantinos IX Monomachos|Antonis Samaras|Samuel Pepys|Tassos Papadopoulos|
  Émile Borel|Iskandar Ali Mirza|Sergei Witte|Agustín I of Mexico|Walther Rathenau|William III of the Netherlands|
  Peleus|Simonetta Sommaruga|Jacques Necker|Christian Lous Lange|Andrej Aleksandroviç Zhdanov|Lamberto Dini|
  Alfonso García Robles|Louis V of France|Robert Clive|Émile Loubet|Frederick III of Denmark|Andrei Tupolev|
  Galeazzo Ciano|Elena Ceaușescu|Nargis|Tiberius Gracchus|James I of Aragon|Wim Kok|Ferenc Gyurcsány|William R. King|
  Algirdas Brazauskas|José Sócrates|Kaarlo Juho Ståhlberg|Menelik II of Ethiopia|Liu Yang|Ferhat Abbas|Basiliscus|
  Carlos Saavedra Lamas|Louis IV of France|Mohammed V of Morocco|Zubayr ibn al-Awwam|Rosen Plevneliev|Chaim Herzog|
  Alexander Karelin|John III of Portugal|Hassan al-Banna|Sergo Ordzhonikidze|Julie Payette|Kim Jong-nam|
  Prem Tinsulanonda|Moncef Marzouki|Sandra Day O'Connor|Andrew Cuomo|Giovanni Gronchi|Gaius Maecenas|
  Marcellin Berthelot|Ali al-Rida|Jyrki Katainen|Andrius Kubilius|Sahra Wagenknecht|Bruno Kreisky|Su Shi|
  David IV of Georgia|Seretse Khama Ian Khama|Jakaya Mrisho Kikwete|Jorge Carlos Fonseca|Numerian|Beppe Grillo|
  Michael I Rangabe|Joseph Kony|João Bernardo Vieira|Constantius III|Volusian|Lennart Meri|Étienne Gnassingbé Eyadéma|
  Micheline Calmy-Rey|Arthur Henderson|Risto Ryti|Leopoldo Galtieri|Karim Massimov|Władysław Gomułka|
  Richard Mentor Johnson|Agatha Barbara|Ramiz Alia|Sirikit|Mohammed Amin al-Husseini|Branko Crvenkovski|
  Mary of Burgundy|John Foster Dulles|Alain Juppé|Philolaus|Antanas Smetona|Georgy Lvov|Leo II|Ahmadou Ahidjo|
  Robert Gates|Nicholas Murray Butler|James Mill|Henry Pelham|Fernando Collor|Festus Mogae|John of Gaunt|E. H. Carr|
  Henry Wilson|Lewis H. Morgan|Ian Douglas Smith|Léon Gambetta|Jean Casimir-Perier|Inigo Jones|Emil Boc|
  Walter Lippmann|Gianni Rivera|John C. Breckinridge|António Egas Moniz|Jacobo Árbenz|Paul Robeson|Bess Truman|
  Victoria Woodhull|Natalia Ginzburg|Agha Mohammad Khan Qajar|Tariq Ali|Tariq Aziz|Paul Lafargue|Ludvík Svoboda|
  Neelam Sanjiva Reddy|Han Yu`,
 rare: `James Madison|Gerald Ford|Clement Attlee|Harold Wilson|Neville Chamberlain|Benjamin Disraeli|William Gladstone|
  Robert Walpole|William Pitt the Younger|Edward Heath|James Callaghan|Harold Macmillan|Anthony Eden|Stanley Baldwin|
  David Lloyd George|John Major|Robert Peel|George V|Edward VII|Edward VIII|George III|William the Conqueror|
  Richard the Lionheart|Alfred the Great|Mary, Queen of Scots|Charles I|Charles II|Henry V|Edward I|Robert the Bruce|
  Boudica|Queen Anne|François Mitterrand|Jacques Chirac|Nicolas Sarkozy|François Hollande|Napoleon III|
  Maximilien Robespierre|Georges Clemenceau|Cardinal Richelieu|Helmut Kohl|Konrad Adenauer|Willy Brandt|
  Helmut Schmidt|Gerhard Schröder|Olaf Scholz|Friedrich Merz|Wilhelm II|Frederick the Great|Paul von Hindenburg|
  Erich Honecker|Dmitry Medvedev|Leonid Brezhnev|Yuri Andropov|Leon Trotsky|Alexander II|Giorgia Meloni|
  Silvio Berlusconi|Giuseppe Garibaldi|Mario Draghi|Victor Emmanuel II|Lorenzo de' Medici|Francisco Franco|
  Juan Carlos I|Felipe VI|Pedro Sánchez|Philip II of Spain|Isabella I of Castile|Josip Broz Tito|Slobodan Milošević|
  Nicolae Ceaușescu|Lech Wałęsa|Václav Havel|Viktor Orbán|Mark Rutte|Ursula von der Leyen|Olof Palme|Margrethe II|
  Éamon de Valera|Michael Collins|Leo Varadkar|Mary Robinson|Leonidas|Pericles|Philip II of Macedon|Tiberius|Claudius|
  Vespasian|Hadrian|Trajan|Diocletian|Justinian I|Maria Theresa|Franz Joseph I|Charles V|Mehmed II|Hammurabi|
  Darius the Great|Xerxes I|Nebuchadnezzar II|Hatshepsut|Akhenaten|Nefertiti|Harun al-Rashid|Mansa Musa|Shaka Zulu|
  Menelik II|Atahualpa|Pachacuti|David Ben-Gurion|Yitzhak Rabin|Shimon Peres|Ariel Sharon|Menachem Begin|Anwar Sadat|
  Hosni Mubarak|Abdel Fattah el-Sisi|Mahmoud Abbas|Ali Khamenei|Hassan Rouhani|Mahmoud Ahmadinejad|
  Mohammad Reza Pahlavi|Hussein of Jordan|Abdullah II of Jordan|Hafez al-Assad|Bashar al-Assad|
  Zayed bin Sultan Al Nahyan|Mohammed bin Rashid Al Maktoum|Ibn Saud|Zhou Enlai|Hu Jintao|Jiang Zemin|Wu Zetian|Puyi|
  Empress Dowager Cixi|Park Chung-hee|Moon Jae-in|Syngman Rhee|Emperor Meiji|Akihito|Naruhito|Tokugawa Ieyasu|
  Oda Nobunaga|Toyotomi Hideyoshi|Hideki Tojo|Junichiro Koizumi|Fumio Kishida|Lee Hsien Loong|Mahathir Mohamad|
  Sukarno|Suharto|Joko Widodo|Ferdinand Marcos|Corazon Aquino|Rodrigo Duterte|Thaksin Shinawatra|Bhumibol Adulyadej|
  Aung San|Zulfikar Ali Bhutto|Nawaz Sharif|Pervez Musharraf|Muhammad Zia-ul-Haq|Ayub Khan|Khaleda Zia|
  Sirimavo Bandaranaike|Mahinda Rajapaksa|Hamid Karzai|Dalai Lama|Raúl Castro|Nicolás Maduro|José de San Martín|
  Juan Perón|Eva Perón|Luiz Inácio Lula da Silva|Jair Bolsonaro|Dilma Rousseff|Augusto Pinochet|Salvador Allende|
  Javier Milei|Benito Juárez|Pancho Villa|Emiliano Zapata|Claudia Sheinbaum|Andrés Manuel López Obrador|
  Pierre Trudeau|Mark Carney|Stephen Harper|John A. Macdonald|Toussaint Louverture|Evo Morales|Manuel Noriega|
  Jomo Kenyatta|Julius Nyerere|Mobutu Sese Seko|Patrice Lumumba|Thomas Sankara|F. W. de Klerk|Thabo Mbeki|Jacob Zuma|
  Cyril Ramaphosa|Paul Kagame|Yoweri Museveni|Ellen Johnson Sirleaf|Olusegun Obasanjo|Muhammadu Buhari|Abiy Ahmed|
  Kenneth Kaunda|John Howard|Bob Hawke|Kevin Rudd|Julia Gillard|Scott Morrison|Anthony Albanese|Robert Menzies|
  Gough Whitlam|Helen Clark|Ban Ki-moon|António Guterres|Pope Benedict XVI|Pope Leo XIV|Morarji Desai|
  P. V. Narasimha Rao|Rajendra Prasad|Pranab Mukherjee|Chandragupta II|Rajaraja Chola|Prithviraj Chauhan|
  Krishnadevaraya|Humayun|Jahangir|Sher Shah Suri|Razia Sultana|Shigeru Ishiba|Sanae Takaichi|Lee Jae-myung|
  Yoon Suk Yeol|Prabowo Subianto|Anwar Ibrahim|Lawrence Wong|Shehbaz Sharif|Ranil Wickremesinghe|
  Anura Kumara Dissanayake|Jigme Khesar Namgyel Wangchuck|Gustavo Petro|Nayib Bukele|Bola Tinubu|William Ruto|
  Samia Suluhu Hassan|Malcolm Turnbull|Paul Keating|John Key|Christopher Luxon|V. V. Giri|K. R. Narayanan|
  Chandra Shekhar|I. K. Gujral|Gulzarilal Nanda|Rana Sanga|Bindusara|Bimbisara|Ajatashatru|Rajendra Chola|
  Muhammad bin Tughlaq|Iltutmish|Qutb ud-Din Aibak|Hemu|H. H. Asquith|Arthur Balfour|William Pitt the Elder|Edward VI|
  Mary I|William III|George I|George II|George IV|William IV|Henry IV|Henry VI|Richard II|Edward IV|Macbeth|
  Louis XIII|Louis XV|Louis XVIII|Francis I|Louis IX|Charles Martel|Catherine de' Medici|Philippe Pétain|
  Friedrich Ebert|Wilhelm I|Ludwig II of Bavaria|Tsar Alexander III|Nicholas I|Vladimir the Great|Rurik|
  Alexander Nevsky|Boris Godunov|Alexander Kerensky|Cosimo de' Medici|Aldo Moro|Matteo Renzi|Giuseppe Conte|
  Victor Emmanuel III|José María Aznar|Mariano Rajoy|Alfonso XIII|Mário Soares|António Costa|Willem-Alexander|Beatrix|
  Leopold II of Belgium|Frederik X|Gustav Vasa|Charles XII|Sauli Niinistö|Alexander Stubb|Harald Hardrada|
  Petro Poroshenko|Viktor Yanukovych|Yulia Tymoshenko|Andrzej Duda|Lech Kaczyński|Jan III Sobieski|Matthias Corvinus|
  Vlad the Impaler|Alexander Dubček|Aleksandar Vučić|Skanderbeg|Solon|Themistocles|Alcibiades|Demosthenes|Osman I|
  Selim I|Abdul Hamid II|Yitzhak Shamir|Ehud Barak|Ehud Olmert|Naftali Bennett|Yair Lapid|Chaim Weizmann|Isaac Herzog|
  Mohammad Mosaddegh|Mohammad Khatami|Faisal of Saudi Arabia|Salman of Saudi Arabia|Qaboos bin Said|
  Tamim bin Hamad Al Thani|Mohamed bin Zayed|Mohamed Morsi|King Farouk|Muhammad Ali of Egypt|Yuan Shikai|Wen Jiabao|
  Li Peng|Lin Biao|Emperor Wu of Han|Liu Bang|Cao Cao|Liu Bei|Zhuge Liang|Yoshihide Suga|Itō Hirobumi|Prince Shōtoku|
  Minamoto no Yoritomo|Taro Aso|Chun Doo-hwan|Yingluck Shinawatra|Paetongtarn Shinawatra|Min Aung Hlaing|Lon Nol|
  B. J. Habibie|Emilio Aguinaldo|Fidel Ramos|Joseph Estrada|Hassanal Bolkiah|Liaquat Ali Khan|Yahya Khan|
  Asif Ali Zardari|Chandrika Kumaratunga|Prithvi Narayan Shah|Gyanendra|Pushpa Kamal Dahal|K. P. Sharma Oli|
  Mohamed Muizzu|Hibatullah Akhundzada|Warren G. Harding|James A. Garfield|Martin Van Buren|William Henry Harrison|
  John Tyler|Zachary Taylor|Millard Fillmore|Franklin Pierce|James Buchanan|Rutherford B. Hayes|Chester A. Arthur|
  Benjamin Harrison|William Lyon Mackenzie King|Pedro II of Brazil|Bernardo O'Higgins|Sebastián Piñera|
  Antonio López de Santa Anna|Miguel Hidalgo|José Mujica|Jean-Jacques Dessalines|Abdelaziz Bouteflika|Ibrahim Traoré|
  Paul Biya|Daniel arap Moi|Mwai Kibaki|Raila Odinga|Emmerson Mnangagwa|George Weah|Charles Taylor|Nnamdi Azikiwe|
  Meles Zenawi|Salva Kiir|Sonni Ali|Askia Muhammad|Tony Abbott|Malcolm Fraser|Narmer|Djoser|Amenhotep III|Seti I|
  Sennacherib|Croesus|Domitian|Titus|Caracalla|Sulla|Scipio Africanus|Cato the Elder|Marcus Junius Brutus|Cincinnatus|
  Pyrrhus of Epirus|Hamilcar Barca|Arminius|Alaric I|Odoacer|Theodoric the Great|Ögedei Khan|Hulagu Khan|Batu Khan|
  Heraclius|Constantine XI Palaiologos|Pope Pius XII|Pope John XXIII|Pope Paul VI|Jacques Delors|Jean-Claude Juncker|
  Kaja Kallas|Thein Sein|Romulus|Jerzy Buzek|Baldur von Schirach|Rudolf Höss|Petr Nečas|Robert Ley|Ignacy Łukasiewicz|
  Khaled Mashal|Al-Mansur|Abdur Rahman Khan|Tony Tan Keng Yam|Tiberios III|Babrak Karmal|Gangnihessou|
  Gyanendra of Nepal|Bertie Ahern|Javier Solana|Ferdinand von Wrangel|Richard Holbrooke|Thomas Wolsey|Ancus Marcius|
  Mikhhail Fradkov|Pehr Evind Svinhufvud|Stilicho|Richard Cromwell|Ingrid Betancourt|
  Charlotte of Mecklenburg-Strelitz|Doris Leuthard|Mirek Topolánek|Anthemius|Charles W. Fairbanks|
  Carloman II of France|Andrew II of Hungary|Camille Desmoulins|Noah Webster|Ōkuma Shigenobu|Seán MacBride|
  Davy Crockett|Ferdinand Buisson|Servius Tullius|Quintus Fabius Maximus Verrucosus|Dean Acheson|Wang Wei|
  Nobusuke Kishi|Tsutomu Hata|Talaat Paşa|Messalina|Álvaro Obregón|Mikhail Suslov|Lyudmila Ocheretnaya|Douglas Hyde|
  Anacharsis|Isabella of Portugal|Louis Auguste Blanqui|Paul Deschanel|Jean-Claude Duvalier|George M. Dallas|
  Pitirim Sorokin|Emperor Gaozu of Tang|Leo von Caprivi|Ivan Cankar|Philipp Scheidemann|Matti Nykänen|Ilona Staller|
  Ludwig Quidde|Friedrich Carl von Savigny|Anton Drexler|Palpatine|Maximilian I Joseph of Bavaria|Wilhelm Marx|
  Joseph Wirth|François Bozizé|Zillur Rahman|Dmitriy Ustinov|Jean-Pierre Raffarin|Konstantinos VI|Hafizullah Amin|
  Georg Forster|Władysław Sikorski|Albrecht von Wallenstein|Dragan Đokanović|Hans Luther|Alexander of Greece|
  Ruud Lubbers|Jean-Victor Poncelet|Adolf Erik Nordenskiöld|Olympias|James Baker|Mike Huckabee|Zoran Zaev|
  Lucius Tarquinius Priscus|Alfred Moisiu|Nizam al-Mulk|Levi P. Morton|Ann Coulter|Robert Fitzroy|
  Sidonius Apollinaris|Ludovico Sforza|John Dalberg-Acton, 1st Baron Acton|Patrick Henry|Édouard Herriot|Olybrius|
  Roger II of Sicily|Inder Kumar Gujral|Rick Perry|Mu'awiya II|Marcel Mauss|Toshiki Kaifu|Jim Mattis|Masoud Barzani|
  Periander|Margaret of Anjou|Bakir Izetbegović|Domingo Faustino Sarmiento|Robert II of Scotland|Lou Henry Hoover|
  Al-Walid I|R. K. Narayan|Kiichi Miyazawa|Abdul Ghani Baradar|Richard Brinsley Sheridan|William A. Wheeler|
  Benjamin Spock|John Marshall|Garret Hobart|Mithun Chakraborty|Charles Maurras|Hermann Müller|Magda Goebbels|
  Gordon Bajnai|Daniel Cohn-Bendit|Leo Strauss|Chilon of Sparta|Meg Whitman|Girma Wolde-Giorgis|Andris Bērziņš|
  David Petraeus|Naim Frashëri|Zhu De|Pescennius Niger|Catiline|James Comey|Lansana Conté|Li Si|Kiro Gligorov|
  Konstantin von Neurath|Milovan Đilas|Léon Jouhaux|Viola Amherd|Sveinn Björnsson|Libius Severus|René Préval|
  José de Espronceda|Thorbjørn Jagland|Béla IV of Hungary|Pasquale Paoli|William Jennings Bryan|Plaek Phibunsongkhram|
  Jorge Sampaio|Louis II of Hungary|Michael Andreas Barclay de Tolly|George Tupou V of Tonga|Katsura Tarō|
  Kseniya Sobchak|Tōgō Heihachirō|Vladimir Voronin|Étienne Geoffroy Saint-Hilaire|Denis I of Portugal|Grzegorz Lato|
  George Grenville|Stauracius|Marina Silva|Ralph Nader|Gabby Giffords|Mevlüt Çavuşoğlu|Trofim Lysenko|
  Talal I of Jordan|Eduardo Duhalde|Georgy Vasil'evič Chicherin|Charles Grey, 2nd Earl Grey|
  John Stuart, 3rd Earl of Bute|Vannevar Bush|Jan Žižka|Mary Kom|Ahmed Hassan al-Bakr|Diosdado Macapagal|
  Alfred Gusenbauer|Sulayman ibn Abd al-Malik|Yuri Dolgorukiy|Abdul Ghaffar Khan|Clara Petacci|Ryutaro Hashimoto|
  Palmiro Togliatti|Saigō Takamori|Schuyler Colfax|Thomas A. Hendricks|Pavlo Skoropadsky|Alpay Özalan|Shang Yang|
  Christian Michelsen|Ricardo Lagos|Gladwyn Jebb|Lutz Graf Schwerin von Krosigk|Gustav Bauer|Artur Rasizade|
  José Maria Neves|Padmé Amidala|Mohamed Hussein Tantawi|Poros|Wilhelm Liebknecht|Amy Klobuchar|Lysimachus|
  Theodora Porphyrogenita|Daniel Webster|Rudolf, Crown Prince of Austria|Genrikh Yagoda|Heinrich Brüning|Gyula Horn|
  Konstantinos Stephanopoulos|Saif al-Islam al-Gaddafi|Victor Amadeus II of Savoy|Carlo Bonaparte|Ninoy Aquino|
  Larry Flynt|Anastasio Somoza Debayle|Miltiades|Charles Lucien Bonaparte|Abbas II|Isma'il Pasha|Humza Yousaf|
  Hipólito Yrigoyen|Kārlis Ulmanis|Kristalina Georgieva|Lothair of France|Luísa Diogo|William Petty|Brian Cowen|
  Fatmir Sejdiu|Emilio Colombo|Keizō Obuchi|George Shultz|Thomas Cromwell|Alexandru Ioan Cuza|Robert III of Scotland|
  Eduard Limonov|Michael Sata|Túpac Amaru II|Dianne Feinstein|Taha Hussein|Muqtada al-Sadr|Herennius Etruscus|
  Jeannette Rankin|Douglas Haig, 1st Earl Haig|Claude Louis Berthollet|Robert Byrd|Park Hon-young|
  Stanislaw Shushkievich|Eutropius|Ľudovít Štúr|John Boyd Orr|Eugène Sue|Manuel Belgrano|Adlai Stevenson I|Mór Jókai|
  Chan Santokhi|Hilaire Belloc|Barry Goldwater|Ghassan Kanafani|Eugene V. Debs|Scipio Aemilianus|Coluche|
  Michel Rocard|Otto Bauer|Alain Poher|John Boehner|Lluís Companys|Erich von Falkenhayn|Walther Funk|
  Malcolm III of Scotland|Pedro Passos Coelho|Prince Maximilian of Baden|Fritz Sauckel|Maximilian II of Bavaria|
  Franz Josef Strauß|Władysław I the Elbow-high|Ingvar Carlsson|Gabriel Narutowicz|Michel Suleiman|Choummaly Sayasone|
  Ernest Bai Koroma|Hifikepunye Pohamba|George Abela|Susan Collins|Ilie Năstase|Lysander|Lepidus|Jérôme Bonaparte|
  Kyösti Kallio|Jan Evangelista Purkyně|Velupillai Prabhakaran|Michele Bachmann|Nero Claudius Drusus|Abdou Diouf|
  Paul Wolfowitz|Louis-Nicolas Davout|Magnus Maximus|Kal Penn|Levy Mwanawasa|Girija Prasad Koirala|Kostas Karamanlis|
  Alice Paul|Alexander I of Serbia|Appius Claudius Caecus|Kakha Kaladze|André Masséna|José Sarney|Sanjay Dutt|
  Hiram Bingham III|Juan Manuel de Rosas meow|Patrick Pearse|Jan Christiaan Smuts|Milan Kučan|Cao Pi|
  Gheorghe Gheorghiu-Dej|Critias|Michael Psellos|Louis Riel|Peter I of Portugal|José López Portillo|Hayato Ikeda|
  Hong Taiji|Dominic Raab|Murray Bookchin|Jeanne d'Albret|Giovanni Gentile|Mir-Hossein Mousavi|Ruth Rendell|
  Clodius Albinus|Carlo Emanuele III of Sardinia|Sophia Alekseyevna of Russia|Hristo Botev|Fredric Jameson|
  Leonardo Bruni|Plutarco Elías Calles|Archibald Wavell, 1st Earl Wavell|Aeschines|Noboru Takeshita|Abdullah Abdullah|
  Tim Kaine|Ahmad Shah Qajar|James S. Sherman|Oswald Mosley|John Buchan|Mohammad Ali Shah Qajar|Italo Balbo|
  Klaus Wowereit|Roman von Ungern-Sternberg|1st Dalai Lama|Árpád Göncz|Camilo Cienfuegos|Thongloun Sisoulith|
  Adolf Dassler|Baldwin I of Jerusalem|Constantin Fehrenbach|Isaac II Angelos|Georg Michaelis|Armin Laschet|
  Haris Silajdžić|Mohammad Hatta|Amenemhat I|Senusret III|Kirsten Gillibrand|Kirill Meretskov|John Zápolya|
  Ivica Dačić|Ueli Maurer|Robert Habeck|Gerry Adams|Kim Yong-nam|Joseph Radetzky von Radetz|Axel Oxenstierna|
  Alejandro Toledo|Nkosazana Dlamini-Zuma|Rafael Alberti|František Palacký|Rafael del Riego|Dimitrie Cantemir|
  Rajesh Khanna|Viktor Dyk|Sigmar Gabriel|Georg von Hertling|Ferenc Mádl|Andrey Vyshinsky|Pedro V of Portugal|
  Georgios Papadopoulos|Antonín Novotný|Eduard Suess|Jorge Semprún|Vasily II of Moscow|Michaëlle Jean|Gilberto Gil|
  Éric Zemmour|Hendrik Frensch Verwoerd|Giovanni Giolitti|Željko Komšić|Yakov Sverdlov|Pisistratus|Bilawal Zardari|
  Hissène Habré|Jill Stein|Rómulo Gallegos|Francisco de Miranda|Pim Fortuyn|Jaap de Hoop Scheffer|Jan Fischer|
  Publius Quinctilius Varus|Nicolae Iorga|Humberto Castelo Branco|Edward Rydz-Śmigły|Takeo Fukuda|Vasily I of Moscow|
  Nino Burjanadze|Věra Čáslavská|Rudolph of France|Tancredo Neves|Roseanne Barr|Arianna Huffington|
  Charles Edward Stuart|Graça Machel|William the Lion|Zhelyu Zhelev|Harry Reid|Ayaz Mutallibov|Valentin Glushko|
  Lew Wallace|Djemal Pasha|Maxim Litvinov|Dries van Agt|Fukuzawa Yukichi|Jeff Sessions|Abulfaz Elchibey|
  Hailemariam Desalegn|Clarence Thomas|Giampiero Boniperti|Didier Burkhalter|Portia Simpson-Miller|
  Houston Stewart Chamberlain|Kane|Wilhelm Cuno|Danilo Medina|Ricardo Martinelli|Boris Shaposhnikov|Chris Watson|
  Jacques Santer|Vsevolod Meyerhold|Bobby Sands|Mary I of Hungary|Costas Simitis|Marc Ravalomanana|
  Luis Alejandro Berthier|Joseph Kasa-Vubu|Émile Lahoud|Gaius Cassius Longinus|Zewditu I of Ethiopia|
  Ivan II of Moscow|Jacques Hébert|Eduard Kokoity|Pedro de Valdivia|Ernest Augustus, King of Hanover|Otto Schmidt|
  Emil Hácha|Margaret of Austria, Queen of Spain|Iajuddin Ahmed|Caiaphas|Ján Kollár|Ezer Weizman|Ken Livingstone|
  S. R. Nathan|Umberto Nobile|Sergey Ilyushin|Dimitrios Vikelas|Al-Mahdi|Yamagata Aritomo|Nikolai Yudenich|Marwan II|
  Ama Ata Aidoo|P. D. James|Vojislav Šešelj|João Figueiredo|Philip the Bold|Lauri Kristian Relander|
  Halide Edib Adıvar|Margot Wallström|Andranik Ozanian|Edith Roosevelt|Isaac Navon|Galla Placidia|
  Ibrahim Pasha of Egypt|Francisco Largo Caballero|Berengar I of Italy|Carly Fiorina|Ernesto Geisel|
  Warren Christopher|Jean de Valette Parisot|Ivanoe Bonomi|Philip III of Macedon|Mykola Pidhornyi|Vicente Guerrero|
  William Henry Fox Talbot|Ian Paisley|Abd al-Karim Qasim|Joseph Chamberlain|Eli Whitney|John Hancock|Laura Esquivel|
  Vito Volterra|John Edwards|José Gervasio Artigas|James Macpherson|Nur ad-Din|Abdul Salam Arif|Han Duck-soo|
  Morihiro Hosokawa|William Parsons, 3rd Earl of Rosse|Kang Youwei|Luis Echeverría|Karl Knutsson|Poggio Bracciolini|
  Richard Leakey|Loránd Eötvös|C. P. Snow|Ichirō Hatoyama|Andrew Marvell|Cesar Chavez|Sergey Sobyanin|Walter Bagehot|
  Benjamin Mkapa|Félicité de La Mennais|Raymond Barre|Jean, Grand Duke of Luxembourg|Prince Henri, Count of Chambord|
  Duncan I of Scotland|Fritz Todt|Jerry Springer|Christian Lindner|Susan Rice|Béla III of Hungary|Taur Matan Ruak|
  Ismail Kemal|Wang Jingwei|Lisa Murkowski|Dost Mohammad Khan|Alain Berset|Johannes R. Becher|Zahi Hawass|
  Eugène de Beauharnais|Koxinga|Kjell Magne Bondevik|Pat Buchanan|Constantine III|Leonel Fernández|
  Sancho II of Portugal|Fouad Mebazaa|Jerry Brown|Maurice of Nassau|Fanny Kaplan|Vytautas Landsbergis|Manuel Roxas|
  President of Latvia|Enrico Berlinguer|Eleanor of Provence|Mamadou Tandja|Joseph-Ignace Guillotin|Yitzhak Ben-Zvi|
  Ban Zhao|Gaius Gracchus|Niketas Choniates|Fred Thompson|Jigme Dorji Wangchuck|John Turner|Reynaldo Bignone|
  Margrethe Vestager|Alfonso XI of Castile and Leon|Kasturba Gandhi|John Hunyadi|Grace Coolidge|David Dacko|
  Arthur Phillip|Suryavarman II|Joseph Liouville|Jim Yong Kim|Choi Kyu-hah|Rexhep Meidani|Canaan Banana|Ross Perot|
  Andrew Fisher|Alexander Lebed|Ciriaco De Mita|Halford Mackinder|Louis Barthou|Silius Italicus|Mariano Rumor|
  Rupiah Banda|Henry Stuart, Lord Darnley|Mikhail Prokhorov|William Petty, 2nd Earl of Shelburne|Inessa Armand|
  Irina Rodnina|Sylvanus Epiphanio Olympio|Robert Adam|Amaziah|Anatolij Sobĉak|Artem Mikoyan|George McGovern|
  Bartolomé Mitre|Abdul Rahman Arif|Jacques Pierre Brissot|Zenkō Suzuki|Hara Takashi|Terauchi Masatake|Allen Dulles|
  Oliver Tambo|Quett Masire|Nikolai Ryzhkov|Tony Benn|Francesco Crispi|Philip Hammond|Richard Steele|Ahmad Sanjar|
  Malcolm I of Scotland|Inukai Tsuyoshi|Lambert II of Spoleto|Henry Clay|Wang Anshi|François Asselineau|Ba Jin|
  Mario Benedetti|Frederick V of the Palatinate|Horst Wessel|Sabine Bergmann-Pohl|Ernst Toller|Sophia of Hanover|
  William Hague|Ernst Moritz Arndt|Béla II of Hungary|Wilhelm, German Crown Prince|Kamla Persad-Bissessar|
  Khalifa bin Salman Al Khalifa|Karl Haushofer|Baldwin II of Jerusalem|Alexey Stakhanov|Heinz-Christian Strache|
  John Lewis|Mikhail Kasianov|Francisco Solano López|Alexander Fadeyev|Johann Gustav Droysen|Alexander I of Scotland|
  Tage Erlander|Ladislaus III of Hungary|Joseph Michel Martelly|Otto Pérez Molina|Petar Stoyanov|Tomasz Frankowski|
  Tigran Sargsyan|Harrison Schmitt|Elvira Nabiullina|Enrico Dandolo|Syagrius|Alexander Pokryshkin|Sergei Ivanov|
  Vicky Leandros|Paul Reynaud|Rick Santorum|Einar Gerhardsen|Stanley Rous|Aden Abdullah Osman Daar|Hans Blix|
  Hisham ibn Abd al-Malik|Rose Francine Rogombe|Rebiya Kadeer|Sokollu Mehmed Paşa|Francis II Rákóczi|
  Bernard Mannes Baruch|Pachacútec|Álvaro Colom|Leon Panetta|Poul Nyrup Rasmussen|Marcelo Caetano|Béla I of Hungary|
  Abba Eban|Li Xiannian|Boris Trajkovski|Elisabeth of France|Edith Bolling Galt Wilson|Alpha Oumar Konaré|
  Demetrius of Phalerum|Gopal Krishna Gokhale|Nikola Pašić|Abdul Razak Hussein|Aristides|David Farragut|
  Gustavo Díaz-Ordaz|Alfonso II of Aragon|Jean-de-Dieu Soult|Manuel Ávila Camacho|Vladislav Tretiak|
  Maria Luisa of Parma|Maria Luisa of Savoy|Agathocles of Syracuse|Alfredo Palacio|Floriano Peixoto|Alina Kabaeva|
  Antoaneta Stefanova|Venceslau Brás|Ghulam Ishaq Khan|Rainis|Masayoshi Ōhira|Causantín mac Cináeda|
  Guy III of Spoleto|George Brinton McClellan|Antonio Negri|Giovanni Spadolini|Motilal Nehru|Leland Stanford|
  Michael Gove|Jeremy Hunt|Horace Greeley|Louis Blanc|Songtsän Gampo|Agrippa d'Aubigné|Porfirio Lobo Sosa|
  Patricio Aylwin|Eduardo Frei Montalva|Sandra Perković|Vinoba Bhave|Franz Jonas|Jean-Luc Dehaene|Otto Neurath|
  Werner von Blomberg|Ngawang Lobzang Gyatso|Rachida Dati|Hans von Seeckt|Rudolf Kirchschläger|Coloman|
  Roland Freisler|Raila A Odinga|Karl Radek|Maurice de Saxe|Karl Brandt|Benjamin Thompson|Demetrius I of Macedon|
  Zinaida Greceanîi|Nambaryn Enkhbayar|Armando Guebuza|Stephen III of Hungary|Anote Tong|Mieszko II|Jack Kevorkian|
  Alexander Haig|Arnold Zweig|Heiko Maas|Sergey Stanishev|Malcolm IV of Scotland|Călin Popescu-Tăriceanu|Said Nursî|
  Halldór Ásgrímsson|Gediminas Kirkilas|Lucien Bonaparte|Friedrich List|Frederic Leighton|Muntadhar al-Zaidi|
  Henri Lefebvre|Karin Keller-Sutter|Ferenc Szálasi|Ásgeir Ásgeirsson|Frederick, Prince of Wales|Władysław Anders|
  Yuly Martov|Kim Ku|Léon Degrelle|Stanislao Cannizzaro|Ferdinand I of León and Castile|Hassan Gouled Aptidon|
  Davíð Oddsson|Rahm Emanuel|Aristides Pereira|George Habash|Mayawati|Peter Benenson|Magnentius|Dick Fosbury|
  Jesse Ventura|Elizabeth of Aragon|Khorloogiin Choibalsan|Fatos Nano|Konstantinos Mitsotakis|Enrique III of Castile|
  Charles Evans Hughes|Gyula Andrássy|Pedro Antonio de Alarcón|Andrés Bonifacio|Joseph P. Kennedy Sr.|George Wallace|
  Daniel of Moscow|Victoriano Huerta|Sōsuke Uno|Andrew I of Hungary|Emil Constantinescu|Juba II|Bessus|
  Gnaeus Julius Agricola|Mehmet Akif Ersoy|Louis de Bonald|Claude of France|Anneli Jäätteenmäki|
  Maria Christina of the Two Sicilies|Leopoldo Calvo-Sotelo|Edward Gierek|Anerood Jugnauth|Andrei Grechko|
  Auguste de Marmont|Anna Jagiellon|Carlos Mesa|Oleg Antonov|Luis Carrero Blanco|John Rackham|Peter, King of Hungary|
  Rómulo Betancourt|Prudentius|Chadli Bendjedid|Daniel O'Connell|Henry L. Stimson|José Paciano Laurel|
  Vladimir Bukovsky|Antoine of Navarre|Takeo Miki|Prudente de Morais|Ignacy Mościcki|Arnaldo Forlani|
  William Blackstone|George Osborne|Ismail Gaspıralı|Corneliu Zelea Codreanu|Miguel López de Legazpi|Peng Dehuai|
  Warren Hastings|Farooq Leghari|Giovanni Goria|Jiaqing Emperor|Nâmık Kemâl|Rodolfo Graziani|Philip Sheridan|
  Mohammed Nadir Shah|Jack Swigert|Sergio Osmeña|Pietro Mennea|Jean Moulin|Willi Stoph|Hanna Suchocka|
  Kazimierz Marcinkiewicz|Erhard Milch|Stephen II of Hungary|Dean Barrow|Pepin of Herstal|Friedrich Kellner|
  Ralf Dahrendorf|Muhammad Rafiq Tarar|Wyatt Earp|Otto, King of Bavaria|John McAfee|Hans Fritzsche|
  Bolesław III Wrymouth|Petra Kelly|Géza II of Hungary|Federico Franco|Vasily Sokolovsky|Fyodor Ivanovich Tolbukhin|
  Berenice IV of Egypt|Maggie Hassan|Pedro Pires|Roosevelt Skerrit|Perdiccas|Geir Haarde|Ephraim Katzir|
  Gregor Strasser|Fernando Belaúnde|Anne of Bohemia|Matthew Gregory Lewis|Guy Parmelin|Elisa Bonaparte|Klaus Kinkel|
  Pauline Bonaparte|Eddie Fenech Adami|Peter Stuyvesant|Eveline Widmer-Schlumpf|Gennady Yanayev|
  Horace Bénédict de Saussure|Abbot Suger|Ignazio Silone|Eleanor of Austria|Albert the Bear|Jean-Baptiste Dumas|
  Franz Vranitzky|Geraldine Ferraro|Janet Napolitano|Rolandas Paksas|Ali Pasha|Frontinus|Charles of Valois|
  Arthur Meighen|William Westmoreland|Boran|Ronald Venetiaan|Giacomo Matteotti|Iva Zanicchi|Earl Warren|
  Maria de Lourdes Pintasilgo|Paul Broca|Rafael Caldera|William II, Prince of Orange|Abulfeda|Georges Bidault|
  Kim Kyu-sik|Moussa Traoré|Meriwether Lewis|Elaine Chao|Kirsan Ilyumzhinov|Wilfried Martens|Gnaeus Pompeius Trogus|
  U Nu|Vladimír Mečiar|Matilda of Boulogne|Agrippina the Elder|Jitō|Fiorello La Guardia|Julius Maada Bio|
  Nawal El Moutawakel|Ernesto Cardenal|Kara Mustafa Paşa|Thomas Wyatt|Malcolm II of Scotland|Nilo Peçanha|
  Ōkubo Toshimichi|Abbé Pierre|Tenji|Donald III of Scotland|Kuniaki Koiso|Leonardo Sciascia|Caetano Veloso|Joannes|
  Vasile Alecsandri|Robert Badinter|Gulbuddin Hekmatyar|Kijūrō Shidehara|Phyllis Schlafly|Ernest Bevin|
  Eduardo De Filippo|Dionysius I of Syracuse|Sabino Arana|Edward Wood, 1st Earl of Halifax|Pavel Milyukov|
  Syed Abul Ala Maududi|Piet de Jong|Adolfo López Mateos|Abū Lahab|Armando Diaz|Ze'ev Jabotinsky|Elpidio Quirino|
  Milan Rastislav Štefánik|Hong Xiuquan|Dadabhai Naoroji|Stephen Breyer|Emperor Wen of Sui|Karl von Habsburg|
  Sonam Gyatso|Letitia Christian Tyler|Sepp Dietrich|Lawrence Gonzi|Markus Söder|Frans Timmermans|
  Karl-Theodor zu Guttenberg|Patrick Leahy|Omar Dokka|Guntis Ulmanis|Lasse Virén|Per Albin Hansson|Thorbjörn Fälldin|
  Emeric, King of Hungary|Klaus Fuchs|Paavo Lipponen|Umberto Bossi|Andrey Yeryomenko|Chris Christie|Radosław Sikorski|
  Hans-Rudolf Merz|Carla Del Ponte|Maxime Weygand|Albrecht von Haller|Kim Seong-su|Joe Lieberman|
  Gaspard II de Coligny|Jean-Claude Trichet|Nicanor Duarte|Shaukat Aziz|Anna of Austria, Queen of Spain|
  Lucius Junius Brutus|François Darlan|Sylvie Kinigi|Simeon of Moscow|Andrew III of Hungary|Yazid III|Suiko|
  Moses Hess|Xiang Yu|Željko Ražnatović|Georgios Papandreou|Afonso Pena|Dean Rusk|Constance Markievicz|Al-Hadi|
  Princess Stéphanie of Monaco|Otto Wille Kuusinen|Jan van Riebeeck|Sergei Stepashin|Zalman Shazar|
  Miguel Alemán Valdés|Léon M'ba|Philibert Tsiranana|Cyrus Vance|Eurico Gaspar Dutra|Ramush Haradinaj|Mazdak|
  Jaber al-Ahmad al-Sabah|Adolfo Rodríguez Saá|Malam Bacai Sanhá|Thurgood Marshall|Julia Grant|Linda McMahon|
  Dawda Kairaba Jawara|Xie Jun|Daniel Inouye|Telamon|Abdul Rashid Dostum|Edgar|Ouyang Xiu|Mircea Snegur|
  Francisco de Paula Rodrigues Alves|Abdel Aziz al-Rantissi|Yazid II|Nikolay Aleksandrovich Tikhonov|Jan Masaryk|
  Thomas Malory|Peter Mandelson|Jânio Quadros|Dennis Kucinich|Hubert Maga|Aga Khan III|Jean-François Marmontel|
  Louis Nicolas Vauquelin|Johan de Witt|Vakhtang Kikabidze|Luigi Cadorna|Michael Dukakis|Vasil Bykaŭ|Enoch Powell|
  Thomas Remengesau Jr.|Mark Kelly|Michel Aflaq|Bill Nelson|Ivan Kozhedub|Zerubbabel|Chen Duxiu|Dobrica Ćosić|
  Alexandr Yakovlev|Tshombé Moïse|Eduardo Frei Ruiz-Tagle|Cem Özdemir|Bertalan Farkas|Anthony Kennedy|Gedun Gyatso|
  Marek Belka|Justin Welby|Paul von Lettow-Vorbeck|Karel Schwarzenberg|Thomas de Maizière|Ahmad Uyahya|Emma Bonino|
  José Gaspar Rodríguez de Francia|Arvind Kejriwal|Ettore Scola|John I Albert|John Kasich|Przemysł II|
  Casimir I the Restorer|Ryszard Kaczorowski|Günter Schabowski|Amenemhat II|Hu Shih|George Reid|Lobsang Sangay|
  Anatoly Chubais|Al-Muqtadir|Oskar Lafontaine|Josip Jelačić|Baldwin III of Jerusalem|Empress Meishō|Pál Teleki|
  Lucas Cranach the Younger|Tadeusz Bór-Komorowski|Sonny Bono|Michael the Brave|Albert I, Prince of Monaco|
  Wesley Clark|Phil McGraw|Mirko Cvetković|Rudolf Schuster|Cimon|Lawrence Eagleburger|Abdullahi Yusuf Ahmed|
  John Abbott|Folke Bernadotte|Anchises|Alexander Ilyich Yegorov|Yury of Moscow|Ferdinando I de' Medici|
  Saionji Kinmochi|François Tombalbaye|Carrie Chapman Catt|Gaius Caesar|Arturo Umberto Illia|Sharif Sheikh Ahmed|
  Giuliano de' Medici|Ajax the Lesser|Lucullus|Johan Rudolph Thorbecke|Julia Gardiner Tyler|Joanna I of Naples|
  Washington Luís|Harri Holkeri|Milka Planinc|Marcus Stephen|Lin Tse-hsu|Joan Laporta|Ernest Solvay|
  Svetlana Ishmouratova|Nancy Astor, Viscountess Astor|Buvaisar Saitiev|Niceto Alcalá-Zamora|Hiero II of Syracuse|
  Polycrates|Étienne Gilson|Gaston Thorn|Bobby Jindal|Luis García|Theodoros Zagorakis|Georgy Gapon|
  Georges Ernest Boulanger|Najat Vallaud-Belkacem|Manuel Godoy|Daniel Boone|Joan II of Navarre|
  Maria Amalia of Naples and Sicily|Melisende|Francis I of the Two Sicilies|Zurab Zhvania|Valeriy Borzov|
  Flora Tristan|Florence Harding|Carlo Levi|F. J. Robinson, 1st Viscount Goderich|Al-Wathiq|Strom Thurmond|
  Sergei Gerasimov|Alexander Rutskoy|Stjepan Radić|William McMahon|John Gorton|Marsilius of Padua|Antoine Gizenga|
  Paul Painlevé|Owain Glyndŵr|Ricimer|Joseph Jenkins Roberts|Louis the Blind|Kristján Eldjárn|
  John I of Castile and Leon|Charles Adolphe Wurtz|Martin Rees|Mihály Vörösmarty|Dick Durbin|Jānis Čakste|
  Louis-Eugène Cavaignac|Chuck Hagel|Ibrahim Khan Lodi|Yigal Allon|József Bozsik|Franco Frattini|Maurice Thorez|
  Cédric Villani|Earle Page|Arturo Frondizi|Marc Wilmots|Paddy Ashdown|James Parkinson|Emilio De Bono|
  Antonio Salandra|Safi of Persia|Henri Konan Bédié|Rigas Velestinlis|Constantine III of Scotland|Abraham Kuyper|
  Clement VII|Shehu Shagari|Orrin Hatch|Jacques Chaban-Delmas|Leo Tindemans|Jorge Batlle Ibáñez|Yonten Gyatso|
  Trinle Gyatso|Erich Mielke|Rupert|Ziya Gökalp|Alfred Hugenberg|Theodor Eicke|Karl Seitz|Vlad Filat|Vladimír Špidla|
  Rudolf Otto|Edmund Stoiber|Otto Grotewohl|Kathy Hochul|Georg V of Hanover|James Michel|Iolu Abil|Johann I of Saxony|
  Sergey Sokolov|S. M. Bruce|Osvaldo Dorticós|Abbas Mirza|Yamamoto Gonnohyōe|Caterina Sforza|Emil Abderhalden|
  Frederick Henry of Orange-Nassau|Caroline of Brunswick|Alfred von Tirpitz|Tanaka Giichi|Joaquín Balaguer|
  René of Anjou|Lucius Cornelius Cinna|Zhang Qian|Marek Edelman|József Mindszenty|Pascal Couchepin|Sejanus|
  Péter Medgyessy|Archduke Franz Karl of Austria|Stephen V of Hungary|Alfred, Duke of Saxe-Coburg and Gotha|
  Virgilijus Alekna|Aigars Kalvītis|Ivan Paskevich|Sixto Durán-Ballén|Al-Musta'sim|Abdulsalami Abubakar|Cleon|
  Richard Bedford Bennett|Margaret Chan|Ramón Mercader|Mikuláš Dzurinda|Abigail Fillmore|Eliza McCardle Johnson|
  Poul Schlüter|José Figueres Ferrer|John Ashcroft|Jennifer Granholm|Artur Bernardes|Julio María Sanguinetti|
  Juan Velasco Alvarado|Dana Rosemary Scallon|Barbara Boxer|Charles III of Naples|Saint Casimir|Pepin of Landen|
  Ali Hassan al-Majid|Nobuyuki Abe|Pedro Lascuráin|Michel Debré|Naruhiko Higashikuni|Yukiya Amano|Valentina Vezzali|
  Robert Stephenson|Mireya Moscoso|John Lubbock, 1st Baron Avebury|Patty Murray|Anastasio Somoza García|
  Isabella II of Jerusalem|Postumus|Angelica Singleton Van Buren|Al-Mu'tamid|Alessandra Mussolini|Jello Biafra|
  Fouad Siniora|César Gaviria|Diori Hamani|Abbas I of Egypt|Lord Randolph Churchill|Mart Laar|Arthur Griffith|
  Sidney Sonnino|Julio Argentino Roca|Agostino Depretis|Marcus Cornelius Fronto|Imre Thököly|Lazar Hrebeljanović|
  Ljudevit Gaj|William Richard Tolbert|Tetsu Katayama|Mesut Yılmaz|Norberto Bobbio|Antoine César Becquerel|
  Pascal Lissouba|Antonio Cánovas del Castillo|Ugyen Wangchuck|Manuel Ferraz de Campos Sales|Tanzan Ishibashi|
  Walter Veltroni|Theodoros Kolokotronis|Isaac Abrabanel|Souphanouvong|Habibullah Khan|
  Archduke Karl Ludwig of Austria|Dmitry Pozharsky|Antoni Martí|Dalai Lama 09 Lungtok Gyatso|Senusret II|Gregor Gysi|
  Wilhelm Miklas|Michael Hainisch|Walter Schellenberg|Franz Miklosich|Mikhail Myasnikovich|Gustav Freytag|
  Andrea Nahles|Rinat Akhmetov|Barthold Georg Niebuhr|George Maxwell Richards|Bo Xilai|Chris Patten|Ruth Dreifuss|
  Georg Herwegh|George Tenet|Emanuele Filiberto I, Duke of Savoy|Nick Griffin|Prince George, Duke of Kent|Lulach|
  Avery Brundage|Andrea Doria|Dawn Fraser|Nicolae Văcăroiu|M. G. Ramachandran|Somchai Wongsawat|Sima Samar|
  Bharrat Jagdeo|Beatrice Webb|Huascar|Alexander Gorchakov|Samak Sundaravej|Ellen Axson Wilson|Epitácio Pessoa|
  Claudio Magris|Víctor Paz Estenssoro|Alexander Ankvab|Émile Augier|Agrippa II|John Sigismund Zápolya|William Bligh|
  Étienne Cabet|Marcus Furius Camillus|Emílio Garrastazu Médici|Basilios Bessarion|Hitoshi Ashida|
  Piero di Cosimo de' Medici|Christiane Taubira|Didier Ratsiraka|Pierre Messmer|Adrian Năstase|Bernardino Rivadavia|
  Valérie Trierweiler|Ana Pauker|Sophia Dorothea of Celle|Artemisia I of Caria|Jane Pierce|Eugenia Charles|
  Emily Donelson|Hina Rabbani Khar|Helen Herron Taft|Martha Jefferson Randolph|Juan Negrín|Anker Jørgensen|Eugenius|
  Taejo of Goryeo|Viktor Bout|Joseph Cook|Abdelilah Benkirane|Michal Kováč|Katō Takaaki|Kåre Willoch|Wellington Koo|
  Nicholas Liverpool|Café Filho|Louis, Grand Condé|Saitō Makoto|Kantarō Suzuki|Miroslav Blažević|Mario Scelba|
  Joop den Uyl|Mark Cuban|Apolinario Mabini|Alexander Jannaeus|Ahmed Shawqi|Khawaja Nazimuddin|José Carlos Mariátegui|
  Barthélemy Boganda|Alan Sugar|Guo Moruo|China Miéville|Valery Gazzaev|Mao Dun|Carlos P. Garcia|Hisham I of Córdoba|
  Roger Williams|Olga Rypakova|David Paterson|CY Leung|Mazie Hirono|Ernst Udet|Hasso von Manteuffel|Adolf Schärf|
  Maria Anna of Neuburg|Theodor Körner|Rowan Williams|Sam Hinds|Sima Guang|Otto Wels|Pascual Jordan|Franz Müntefering|
  António Ramalho Eanes|Shintarō Ishihara|Marco Bellocchio|Dwight Filley Davis Sr.|Ola Ullsten|Eleanor Marx|
  Ladislaus II of Hungary|Franz Mehring|Esko Aho|Pier Luigi Bersani|Arthur Fadden|James Scullin|
  Soraya Sáenz de Santamaría|David Johnston|Mstislav I of Kiev|Serik Akhmetov|Peter O'Neill|Dom Mintoff|Kurt Eisner|
  Frederick I of Württemberg|Behgjet Pacolli|Walter Hallstein|Jaan Kross|Moritz Leuenberger|
  Gustav Krupp von Bohlen und Halbach|John C. Frémont|Ladislaus IV of Hungary|Zofia Nałkowska|Bronisław Geremek|
  France-Albert René|Funmilayo Ransome-Kuti|Martine Aubry|Abd al-Rahman al-Ghafiqi|Kenneth III of Scotland|
  Marion Maréchal|Ibrahim ibn al-Walid|Yuriko Koike|Jeanne Shaheen|Pierre Bérégovoy|Fradique de Menezes|
  José María Arguedas|Lucy Webb Hayes|Cecilia Malmström|Yurii Yekhanurov|Karl Rove|Elizabeth Garrett Anderson|
  Hussein-Ali Montazeri|Janet Reno|Hanan Ashrawi|Jack Straw|Luís Cabral|Hasdrubal the Fair|István Széchenyi|
  Maurice Couve de Murville|Herodes Atticus|Sancho IV of León and Castile|Anna Harrison|Mustafa Abdul Jalil|Ding Ling|
  Yumjaagiin Tsedenbal|Austen Henry Layard|Bertrand Delanoë|Vladislav Ardzinba|John Bercow|Clementine Churchill|
  Juan María Bordaberry|Manuel Pinto da Costa|Roberto Eduardo Viola|B. J. Vorster|Fernando Tambroni|Óscar Carmona|
  Mizan Zainal Abidin of Terengganu|Shulamit Aloni|Takahashi Korekiyo|Parmenion|Quintus Sertorius|
  Francesco I de' Medici|Andrés Pastrana Arango|Hugo Banzer|Josefa Iloilo|Maria Luisa of Spain|Quentin Bryce|
  Joan of Navarre|William V, Prince of Orange|Kubrat|Jenny von Westphalen|Margaret Beckett|
  Lorenzo de' Medici, Duke of Urbino|Yusof bin Ishak|Red Cloud|Janet Jagan|Aneurin Bevan|Pascal Lamy|
  Milan Milutinović|Sejo of Joseon|Magnus IV of Sweden|Edgar Faure|Victor Amadeus I of Savoy|Ange-Félix Patassé|
  Abd al-Mu'min|Mohamed Boudiaf|Giuseppe Pella|Kazys Grinius|Carlos de Borbón y Borbón-Parma|
  François Christophe de Kellermann|Bakili Muluzi|Adil Abdul-Mahdi|Sir Henry Rawlinson, 1st Baronet|
  Konstantin Pobedonostsev|Glafcos Clerides|Marcos Pontes|Natan Sharansky|Carloman|Henri Christophe|Fan S. Noli|
  Francesco Saverio Nitti|Sergei Bulgakov|Nuon Chea|Meral Akşener|Reşat Nuri Güntekin|António de Spínola|Corrado Gini|
  Jean Nicot|Bhaichung Bhutia|Sherrod Brown|Al Franken|Belisario Betancur|Kilij Arslan I|Joseph Lyons|Samir Amin|
  Hussein Kamel of Egypt|Ahmed Tejan Kabbah|Alexandre Kojève|George Cayley|Gerald of Wales|Edmund Muskie|
  Ram Khamhaeng|Eugene McCarthy|Abu'l-Fazl ibn Mubarak|Erki Nool|Jorge Alessandri|Arturo Alessandri|Deval Patrick|
  Dalai Lama 10 Tsultrim Gyatso|Peer Steinbrück|Princess Sophie of Bavaria|Essam Sharaf|Martin McGuinness|
  Hermann Fegelein|Jigme Thinley|Oqil Oqilov|Otto Strasser|Igor Lukšić|Ikililou Dhoinine|Mohamed Waheed Hassan|
  Francis, Duke of Guise|Gianfranco Fini|Petar Mladenov|Ralph Gonsalves|Rudolf Hilferding|Abd al-Malek Selal|
  Guido de Marco|Gabriel Bonnot de Mably|Väinö Tanner|John Hay|Carlos Reutemann|Wim Duisenberg|Alois Jirásek|
  Prince Henry, Duke of Gloucester|Ignazio Cassis|Adolfo de la Huerta|Giric|Albert I of Saxony|Martin O'Malley|
  Pavel Kohout|Alexander Menshikov|Nicolas Oudinot|Napoléon, Prince Imperial|Omar Suleiman|Helen Suzman|
  Ivars Godmanis|Lennart Johansson|Śuddhodana|Antonio Saca|Isabella Clara Eugenia of Spain|Andranik Margaryan|
  Ahmed Nazif|Al-Muhtadi|Surayud Chulanont|Piero the Unfortunate|Géza|Syarhiey Sidorski|Jean-Baptiste Jourdan|
  Annise Parker|Sarah Childress Polk|Vera Zasulich|Patrick Hillery|Titus Labienus|Adolfo Ruiz Cortines|
  Faustina the Younger|Roger Casement|William Rehnquist|Mstislav Keldysh|Zelimkhan Yandarbiyev|Shashi Tharoor|
  Vladimir Shatalov|Kazimira Prunskienė|Danis Tanović|Decimus Junius Brutus Albinus|Robert, King of Naples|
  Goran Hadžić|Sergei Kirienko|Avidius Cassius|Giovanni Agnelli|Louis-Gabriel Suchet|Birger Jarl|Tatyana Lebedeva|
  Go-Sakuramachi|David Miliband|Siv Jensen|Saad Zaghloul|Isabella of Hainault|Artur da Costa e Silva|Joan of Burgundy|
  Marian Lupu|Charlotte of Savoy|Gabriela Szabo|Empress Jingū|Malalai Joya|Pedro Santana Lopes|Frances Perkins|
  Ahhotep I|Gnaeus Domitius Corbulo|Al-Hakam I|Ernest, Duke of Austria|Leopold II of Tuscany|Julio César Romero|
  Huey Long|Erskine Hamilton Childers|Viktor Gorbatko|Bachir Gemayel|Ferdinand III, Grand Duke of Tuscany|
  Charles Stewart Parnell|Daniel François Malan|Ante Marković|Gary Johnson|Pekka Haavisto|Rached Ghannouchi|
  Glenn Beck|Jean François Paul de Gondi|George Galloway|Vasily Tatishchev|Henri Giraud|
  Robert Dudley, 1st Earl of Leicester|Sultan bin Salman Al Saud|Anil Ambani|Vsevolod I of Kiev|
  Francis Borgia, 4th Duke of Gandía|Johann Schneider-Ammann|Boris Savinkov|Roy Jenkins|Moktar Ould Daddah|
  Mihály Károlyi|Mohammad Hamid Ansari|Winfield Scott|Jean-Louis-Ernest Meissonier|Gian Galeazzo Visconti|Kōki Hirota|
  Yunus-bek Yevkurov|Odaenathus|Mustafa Barzani|Pierre Buyoya|William IV, Prince of Orange|Aleksandras Stulginskis|
  Almanzor|Sigfrid Edström|Christopher Loeak|Eliot Spitzer|Audrey Tang|Theopompus|Manfred Weber|Rudi Dutschke|
  Heike Drechsler|Hans-Gert Pöttering|Karl Hermann Frank|Gustav Noske|Baldwin Spencer|Fred Sinowatz|Freundel Stuart|
  Hilla Limann|Colmar Freiherr von der Goltz|Salam Fayyad|Klaus Tschütscher|Prince Rupert of the Rhine|Felix Wankel|
  Friedrich Ludwig Jahn|Friedrich Adler|Oskar Dirlewanger|George Akropolites|Richard Walther Darré|Arno Breker|
  Ferdinand Maria, Elector of Bavaria|Władysław I Herman|Władysław Raczkiewicz|Lothar de Maizière|Tufuga Efi|
  Diponegoro|Filipp Golikov|Tammy Baldwin|Valentín Paniagua|Thilo Sarrazin|Milan Nedić|Guy Scott|
  Hans Martin Sutermeister|Mehmet Shehu|Zhang Zuolin|Rod Blagojevich|Louis IV, Grand Duke of Hesse|
  Maktoum bin Rashid Al Maktoum|Kirron Kher|John Sparrow David Thompson|Lyudmila Alexeyeva|Óscar Berger|
  Diodotus Tryphon|Viktorija Čmilytė-Nielsen|Elena Stasova|Álvaro Cunhal|Caroline Harrison|Harriet Harman|
  Lynne Cheney|Genshō|Nika Gilauri|John Connally|José Antonio Páez|Louis Philippe II, Duke of Orléans|Crispus|
  Uday Hussein|Sviatopolk I of Kiev|Nikola VII Zrinski|Mihai Ghimpu|Ayad Allawi|Lucius Caesar|Sextus Pompey|
  P. G. T. Beauregard|Sultan bin Abdulaziz|Alyattes of Lydia|Nicias|Louis II, Prince of Monaco|Ferdinand II of León|
  Manuel Vázquez Montalbán|Amine Gemayel|Michel Micombero|Aleksei Antonov|Attalus II Philadelphus|Rachel Jackson|
  Ida Saxton McKinley|David Amess|Eduardo Rodríguez|Nikolai Kondratiev|Juhan Parts|Hermes da Fonseca|Robert Zoellick|
  Mahendra I of Nepal|Martín Torrijos|Michael Howard|Milan Babić|Nikolay Gerasimovich Kuznetsov|Igor Smirnov|
  Petru Groza|Muhammad Mian Soomro|Dino Grandi|Nicéphore Soglo|Liu Zongyuan|Ali Fethi Okyar|Nandó dos Santos|
  Lionel Robbins, Baron Robbins|Kumba Ialá|Pat Robertson|Silvia Pinal|Madhav Kumar Nepal|Iziaslav I of Kiev|
  Galeazzo Maria Sforza|Juan Vicente Gómez|Giorgio Bassani|Robert Maxwell|Ahmad Shah Bahadur|John Swinney|
  Philippus II|W. Averell Harriman|Carl Adolph Agardh|Teófilo Braga|Victor Serge|Justo José de Urquiza|
  Luis Alberto Lacalle|Arnaldo Tamayo Méndez|Johan Ferrier|Kálmán Mikszáth|Adam Schiff|Quintus Aurelius Symmachus|
  Mihail Kogălniceanu|Vsevolod III the Big Nest|Thomas E. Dewey|Kaysone Phomvihane|Sergei Mironov|Mark Eyskens|
  Canute V of Denmark|Olha Saladukha|Lluís Llach|Manfred Gerlach|Paul von Rennenkampf|Rodolphe Töpffer|
  José Manuel Balmaceda|Franz Stangl|Stanisław Wojciechowski|Jamphel Gyatso|Kelzang Gyatso|Hans Modrow|
  Manuela Schwesig|Louis Farrakhan|Wu Yi|Odilo Globočnik|Joscelin I, Count of Edessa|Inejirō Asanuma|
  Johann Friedrich Struensee|Albrecht von Roon|Daniel of Galicia|Johann Peter Hebel|Wilhelm Beer|
  Louis de Geer the Elder|Artur Axmann|Leszek Miller|Karl I of Württemberg|Amenemhat IV|Claire McCaskill|
  Silvio Gesell|Viktor Kulikov|Kirill Moskalenko|Giorgos Vasiliou|Kristen Nygaard|Coluccio Salutati|Jhala Nath Khanal|
  John Gavin|Eduard von Böhm-Ermolli|Isa Mustafa|Prince Richard, Duke of Gloucester|Tiridates III of Armenia|
  Eugène Terre'Blanche|Gianni Vattimo|Prince Leopold, Duke of Albany|Adam Michnik|David Duke|François Gérard|
  Edward Seymour, 1st Duke of Somerset|Prince Aimone, 4th Duke of Aosta|Abel Pacheco|Wilhelm Weitling|Nangolo Mbumba|
  Femke Halsema|Mahmoud Jibril|Ar-Radi|Johan Vilhelm Snellman|Helen Zille|Pascoal Ranieri Mazzilli|Santiago Carrillo|
  Camila Vallejo|Maria Spiridonova|Agathe Uwilingiyimana|Natalya Naryshkina|Liamine Zéroual|Jules Armand Dufaure|
  Sophia Palaiologina|Jo Swinson|Henry Paulson|Viviane Reding|Orestes|Carlos Antonio López|Daniel Burley Woolfall|
  Timothy Geithner|Joanna II of Naples|Sandra Kalniete|Jan P. Syse|Michael Ignatieff|Neithotep|Gabriel Bethlen|
  Maaouya Ould Sid'Ahmed Taya|Guillaume Kigbafori Soro|Yvette Cooper|Roberto Micheletti|Alexey Andreevich Arakcheyev|
  Marilyn Waring|Edvard Kardelj|Marouf al-Bakhit|Almeida Garrett|Abbas III|Eunice Kennedy Shriver|Ruth Beitia|
  Louise of Savoy|Eddard Stark|Eric Holder|Carmen Pereira|Manuel Fraga|Ludwig Scotty|Damdin Sükhbaatar|
  Moussa Dadis Camara|René Emilio Barrientos Ortuño|Tokugawa Iemitsu|Duong Van Minh|Trygve Bratteli|József Antall|
  Laurent Gouvion Saint-Cyr|Kenneth Waltz|Gianni Agnelli|Margaret of Parma|Robert Garrett|Abdullah al-Mahdi Billah|
  Artūras Paulauskas|John Hawkins|Malietoa Tanumafili II|Chivu Stoica|Canute VI of Denmark|Walt Whitman Rostow|
  Kuupik Kleist|Shaul Mofaz|Ladislaus of Naples|Khamtai Siphandone|Sidi Ould Cheikh Abdallahi|David Thompson|Pat Cox|
  Huey P. Newton|Shabdrung Ngawang Namgyal|Katō Tomosaburō|Colin Renfrew|Sa'id of Egypt|Stafford Cripps|
  Carlos Arias Navarro|Victor Adler|Themistius|John Bowring|Nicholas Aylward Vigors|Konstantinos Tsatsos|
  Thorvald Stauning|Ieng Sary|Francesc Cambó|Lawrence Summers|Práxedes Mateo Sagasta|Liang Chi-chao|Jigme Wangchuck|
  Valentin Pavlov|Adolph Joffe|Krishna Prasad Bhattarai|Hiranuma Kiichirō|Wee Kim Wee|Louis Poinsot|Midhat Pasha|
  Antiphon of Rhamnus|Elijah Muhammad|Richard Cobden|Odvar Nordli|Donald Dewar|John Bruton|Kang Kek Iew|
  Delfim Moreira|István Tisza|Simeon Bekbulatovich|Richard Petty|Kalevi Sorsa|Mirko Cro Cop|Alu Alkhanov|
  Senjūrō Hayashi|William Clark|Aimo Cajander|Chris Dodd|Henry of Burgundy|Adem Demaçi|Stanislav Gross|
  Mintimer Şäymief|Al Sharpton|Vano Merabishvili|Titus Quinctius Flamininus|Go-Yōzei|Amr Moussa|
  Isabella I, Queen of Armenia|Amata Kabua|Jon Meade Huntsman Jr.|Gaston Eyskens|Donald Tsang|Curtis LeMay|
  Wang Qishan|Erich von dem Bach-Zelewski|Alexandru Averescu|Henry Frederick, Prince of Wales|Pakalitha Mosisili|
  Archduke Otto of Austria|Francesco Morosini|Antonio Inoki|Julia Klöckner|Mario Soldati|Dietrich Eckart|
  Helene Weigel|Alberto Juantorena|Prince Louis of Battenberg|Theodor Morell|Maria Cantwell|Nikolay Ivanovich Krylov|
  Oskar Potiorek|Baburam Bhattarai|Navin Ramgoolam|Raja Pervez Ashraf|Bodo Ramelow|Manfred Rommel|Elias Hrawi|
  Michèle Alliot-Marie|Jusuf Kalla|Adam Malik|Katja Kipping|Diane Abbott|Sviatopolk II of Kiev|
  Francisco Morales Bermúdez|Patrick Tambay|Tom Lantos|Shahbaz Bhatti|Vuk Drašković|Joseph Nye|Elisabeth Domitien|
  John Lyly|Evgenia Radanova|Georges Couthon|Azarmidokht|Rudolf Rocker|Inês de Castro|Seán T. O'Kelly|
  Angelica Balabanoff|Yekaterina Dashkova|Louis Jacques Thénard|Enrique Bolaños|Sophia de Mello Breyner Andresen|
  Jan Brewer|Bill Richardson|Helmut Duckadam|Yelena Kondakova|Publius Sulpicius Quirinius|Aleksandar Stamboliyski|
  Aspazija|Carol Moseley Braun|Thomas the Slav|Ahmed Shafik|Ratnasiri Wickremanayake|Guy Mollet|Mary McLeod Bethune|
  Sebastián Lerdo de Tejada|Stephen Bocskai|Anatoly Serdyukov|Petre Roman|Rosa Mota|Archduchess Gisela of Austria|
  Vitaly Sevastyanov|Marcus Claudius Marcellus|Kaiane Aldorino|Cosimo II de' Medici|Alexander Nikolaevich Yakovlev|
  Rodolphe Seeldrayers|Kay Bailey Hutchison|Barbara Ehrenreich|Al-Musta'in|Antonio Tejero|Debbie Stabenow|
  Peter Minuit|Prince Paul of Yugoslavia|Jay Rockefeller|Prescott Bush|Al-Nasir|Danial Ahmetov|Pierre Augereau|
  Stanisław Konarski|Henri de Baillet-Latour|Dunstan|Clay Aiken|Alexandros Zaimis|Francisco Morazán|Tokugawa Hidetada|
  Eystein I of Norway|Pontiac|Francisco Jiménez de Cisneros|Abdullah ibn Muhammad al-Umawi|Abdullah Yusuf Azzam|
  Han Seung-soo|Joseph Arthur Ankrah|Radu Vasile|Tomás Estrada Palma|Fernando Savater|Vakhtang I of Iberia|
  Gotse Delchev|Bako Sahakyan|Marcus Aurelius Marius|Nayef bin Abdul-Aziz Al Saud|Hans Enoksen|Lü Buwei|
  Wakatsuki Reijirō|Mikhail Alekseyev|Józef Cyrankiewicz|Edward Everett|Gonzalo Sánchez de Lozada|Jules Guesde|
  Sisavang Vatthana|Johnson Aguiyi-Ironsi|Kiyoura Keigo|Liam Cosgrave|Panagiotis Pikrammenos|Edmund Randolph|
  Boniface Alexandre|Mikhail of Tver|André Maginot|Mehdi Bazargan|Christos Sartzetakis|Jon Kyl|André Tardieu|
  Qusay Hussein Kiricocho|García I of León|Robert Todd Lincoln|Damiano Tommasi|Bon-Adrien Jeannot de Moncey|
  Roque Sáenz Peña|Aulus Hirtius|Mahamane Ousmane|Timo Soini|Tokugawa Yoshimune|Sibghatullah Mojaddedi|
  Cearbhall Ó Dálaigh|Emilio Portes Gil|Zac Goldsmith|Harivansh Rai Bachchan|Nitobe Inazō|Gabriel Gonzáles Videla|
  Mari Alkatiri|Leopold Figl|Moctezuma I|Jacqueline Cochran|Viktor Klima|Karl Lueger|Jan Olszewski|
  Joseph von Hammer-Purgstall|Elisabeth Ludovika of Bavaria|Kathleen Sebelius|Kurt Daluege|Herbert Backe|
  Dileita Mohamed Dileita|Alois Brunner|Matthias Erzberger|Gustav Radbruch|Elisabeth Förster-Nietzsche|
  Stanislaw Tillich|Rupprecht, Crown Prince of Bavaria|Heinrich von Treitschke|Karl Gebhardt|Ska Keller|
  Manfred Wörner|Bob Mathias|Konrad I of Masovia|Ernst Curtius|Casimir II the Just|Stephen IV of Hungary|Udo Voigt|
  Victor Klemperer|Johnson Toribiong|Kurt Schumacher|Hans Heinrich Lammers|Henry Morgenthau|Sergey Akhromeyev|
  Olympia Snowe|Grigory Kulik|Ivan Yakubovsky|Kelly Ayotte|Keith Ellison|Josef Terboven|Günther Oettinger|
  Sigurður Ingi Jóhannsson|Alberto Gonzales|Stefan Heym|Paulinus of Nola|Yuan Mei|Prince George of Greece and Denmark|
  William Walker|James R. Schlesinger|Zhang Fei|Cherie Blair|Marcel Dassault|Jiří Paroubek|Radmila Šekerinska|
  Zafarullah Khan Jamali|Aleksandar Ranković|Paul Bremer|Zoltán Tildy|Ramiro II of León|Vasily Alekseyev|
  Charles Tupper|Jehan Sadat|Nexhmije Hoxha|Carl Schurz|Álvaro Enrique Arzú Irigoyen|Svetlana Medvedeva|Teddy Kollek|
  Princess Alice, Countess of Athlone|Claudie Haigneré|Ato Boldon|Titus Pomponius Atticus|Alexandros Papagos|
  Al-Mustakfi|Christopher Stevens|Pierre Werner|David Davis|Zurab Noghaideli|Ibrahim al-Jaafari|Chen Yi|Fevzi Çakmak|
  Cleopatra of Macedon|Taira no Kiyomori|Mona Sahlin|Anne of France|Blanche of Lancaster|Theresa of León|
  Maria Pia of Savoy|Svetlana Khorkina|Nabis|Ranavalona II|Cindy McCain|Jeane Kirkpatrick|Vasily Kuznetsov|
  Nikolai Polikarpov|Karl Nesselrode|Kaj Leo Johannesen|Hypereides|Abbas El Fassi|Petru Lucinschi|Gaius Julius Caesar|
  Muteesa II of Buganda|Mark Felt|Anton Pannekoek|Karl Sverkersson|Owen Arthur|Adam Czartoryski|Héctor José Cámpora|
  Anthony Mamo|Johann II, Prince of Liechtenstein|Neil Kinnock|Yigael Yadin|Pharamond|Johan Nygaardsvold|Mike Gravel|
  Sadao Araki|Philopoemen|Lluís Domènech i Montaner|Brunetto Latini|Imre Madách|John Prescott|Abu Sa'id Bahadur Khan|
  Francisco de Sá Carneiro|Al-Mu'izz li-Din Allah|Juan Carlos Onganía|Andreu Nin|Charles de Freycinet|
  William Howe, 5th Viscount Howe|Gyula Gömbös|Tribhuvan I of Nepal|Ahmed Aboutaleb|John Tukey|Marcus Atilius Regulus|
  Jan Zamoyski|Rashid Ali al-Gaylani|Alejandro Agustín Lanusse|Keith Mitchell|Antoine Thomson d'Abbadie|
  Ernesto Samper|Ion Gheorghe Maurer|Li Zicheng|Grzegorz Schetyna|Antonio Mascarenhas Monteiro|Victorinus|
  Prince Philippe, Count of Paris`,
 deep: `Lord Palmerston|Duke of Wellington|Ramsay MacDonald|James I|Henry VII|Edward III|Richard III|Henry II|King Canute|
  Valéry Giscard d'Estaing|Georges Pompidou|Henri IV|Clovis I|Louis-Philippe I|Walter Ulbricht|
  Frank-Walter Steinmeier|Otto the Great|Konstantin Chernenko|Alexander I of Russia|Ivan III|Mario Monti|Romano Prodi|
  Sergio Mattarella|Camillo Benso di Cavour|Cicero|Commodus|Septimius Severus|Romulus Augustulus|Theodora|Basil II|
  Ferdinand II of Aragon|António de Oliveira Salazar|Marcelo Rebelo de Sousa|Gustavus Adolphus|Christina of Sweden|
  Carl XVI Gustaf|Harald V|Alexis Tsipras|Kyriakos Mitsotakis|Andreas Papandreou|Urho Kekkonen|Sanna Marin|
  Mette Frederiksen|Jens Stoltenberg|Gro Harlem Brundtland|Donald Tusk|Józef Piłsudski|Tomáš Garrigue Masaryk|
  Imre Nagy|Enver Hoxha|Alexander Lukashenko|Nursultan Nazarbayev|Heydar Aliyev|Ilham Aliyev|Eduard Shevardnadze|
  Mikheil Saakashvili|Vercingetorix|Herod the Great|Ashurbanipal|Sargon of Akkad|Thutmose III|Khufu|Ptolemy I Soter|
  Seleucus I Nicator|Mithridates VI|Shapur I|Kanishka|Samudragupta|Harshavardhana|Pulakeshin II|Taizong of Tang|
  Kangxi Emperor|Qianlong Emperor|Hongwu Emperor|Yongle Emperor|Li Keqiang|Liu Shaoqi|Hua Guofeng|Kim Dae-jung|
  Roh Moo-hyun|Lee Myung-bak|Park Geun-hye|Shigeru Yoshida|Yasuhiro Nakasone|Kakuei Tanaka|Norodom Sihanouk|Hun Sen|
  Ne Win|Than Shwe|Chulalongkorn|Mongkut|Vajiralongkorn|Prayut Chan-o-cha|Gloria Macapagal Arroyo|Benigno Aquino III|
  Ferdinand Marcos Jr.|Megawati Sukarnoputri|Susilo Bambang Yudhoyono|Najib Razak|Tunku Abdul Rahman|Goh Chok Tong|
  Ziaur Rahman|Hussain Muhammad Ershad|J. R. Jayewardene|Gotabaya Rajapaksa|Birendra of Nepal|Ashraf Ghani|
  Nur Muhammad Taraki|Mengistu Haile Mariam|Siad Barre|Omar al-Bashir|Jean-Bédel Bokassa|Hastings Banda|Samora Machel|
  Seretse Khama|Jerry Rawlings|Sani Abacha|Goodluck Jonathan|Léopold Sédar Senghor|Félix Houphouët-Boigny|
  Ahmed Sékou Touré|Habib Bourguiba|Hassan II|Mohammed VI|Agostinho Neto|Amílcar Cabral|Sam Nujoma|
  Laurent-Désiré Kabila|Uhuru Kenyatta|John Magufuli|Nana Akufo-Addo|Cetshwayo|Sundiata Keita|Moshoeshoe I|
  Ranavalona I|Getúlio Vargas|Cristina Fernández de Kirchner|Néstor Kirchner|Mauricio Macri|Michelle Bachelet|
  Gabriel Boric|Alberto Fujimori|Álvaro Uribe|Juan Manuel Santos|Rafael Correa|Daniel Ortega|Fulgencio Batista|
  François Duvalier|Rafael Trujillo|Porfirio Díaz|Vicente Fox|Brian Mulroney|Jean Chrétien|Lester B. Pearson|
  Wilfrid Laurier|Liliuokalani|Kamehameha I|Dag Hammarskjöld|U Thant|Kurt Waldheim|Boutros Boutros-Ghali|
  Javier Pérez de Cuéllar|Edmund Barton|John Curtin|Ben Chifley|David Lange|Robert Muldoon|Chris Hipkins|Zhao Ziyang|
  Lee Teng-hui|Tsai Ing-wen|Lai Ching-te|Ma Ying-jeou|Chiang Ching-kuo|Alec Douglas-Home|Bonar Law|Lord Salisbury|
  Lord North|Spencer Perceval|Henry I|Henry III|Edward II|Æthelstan|Kenneth MacAlpin|Llywelyn the Great|Charles X|
  Philip IV of France|Philip II Augustus|Hugh Capet|Pepin the Short|Léon Blum|Adolphe Thiers|Raymond Poincaré|
  Pierre Mendès France|Lionel Jospin|Ludwig Erhard|Gustav Stresemann|Elizabeth Petrovna|Michael Romanov|
  Yaroslav the Wise|Dmitry Donskoy|Georgy Malenkov|Alexei Kosygin|Mikhail Mishustin|Giulio Andreotti|
  Alcide De Gasperi|Bettino Craxi|Felipe González|Adolfo Suárez|José Luis Rodríguez Zapatero|Philip V|
  Manuel I of Portugal|Afonso I of Portugal|William the Silent|Wilhelmina|Albert I of Belgium|Baudouin|Christian IV|
  Haakon VII|Stefan Löfven|Magdalena Andersson|Ulf Kristersson|Jonas Gahr Støre|Erna Solberg|Tarja Halonen|
  Carl Gustaf Emil Mannerheim|Vigdís Finnbogadóttir|Viktor Yushchenko|Leonid Kravchuk|Aleksander Kwaśniewski|
  Casimir III the Great|Wojciech Jaruzelski|Stephen I of Hungary|János Kádár|Miklós Horthy|Lajos Kossuth|
  Stephen the Great|Klaus Iohannis|Todor Zhivkov|Edvard Beneš|Václav Klaus|Alija Izetbegović|Franjo Tuđman|
  Stefan Dušan|Eleftherios Venizelos|Konstantinos Karamanlis|Ioannis Metaxas|Ioannis Kapodistrias|Cleisthenes|Murad I|
  Bayezid I|Mahmud II|İsmet İnönü|Adnan Menderes|Turgut Özal|Levi Eshkol|Akbar Hashemi Rafsanjani|Ismail I|
  Abdullah of Saudi Arabia|Fahd of Saudi Arabia|Faisal I of Iraq|Nouri al-Maliki|Michel Aoun|Rafic Hariri|Zhu Rongji|
  Hu Yaobang|Yongzheng Emperor|Guangxu Emperor|Sun Quan|Tokugawa Yoshinobu|Ashikaga Takauji|Fumimaro Konoe|
  Eisaku Satō|Naoto Kan|Yukio Hatoyama|Kim Young-sam|Roh Tae-woo|Gwanggaeto the Great|Taejo of Joseon|Ngo Dinh Diem|
  Hun Manet|Jayavarman VII|Abdurrahman Wahid|Manuel Quezon|Ramon Magsaysay|Abdullah Ahmad Badawi|Muhyiddin Yassin|
  Yousaf Raza Gilani|S. W. R. D. Bandaranaike|D. S. Senanayake|Ranasinghe Premadasa|Maithripala Sirisena|
  Sher Bahadur Deuba|B. P. Koirala|Jigme Singye Wangchuck|Mohamed Nasheed|Maumoon Abdul Gayoom|Amanullah Khan|
  Mohammed Daoud Khan|Mohammed Zahir Shah|Mohammad Najibullah|Islam Karimov|Shavkat Mirziyoyev|Kassym-Jomart Tokayev|
  Emomali Rahmon|Saparmurat Niyazov|Gurbanguly Berdimuhamedow|Kim Campbell|Paul Martin|Joe Clark|John Diefenbaker|
  Louis St. Laurent|Robert Borden|Juscelino Kubitschek|Fernando Henrique Cardoso|Pedro I of Brazil|Michel Temer|
  Lázaro Cárdenas|Felipe Calderón|Enrique Peña Nieto|Antonio José de Sucre|Óscar Arias|Alfredo Stroessner|
  Omar Torrijos|Jean-Bertrand Aristide|Eric Williams|Michael Manley|Pedro Castillo|Dina Boluarte|Alan García|
  Luis Arce|Daniel Noboa|Iván Duque|Carlos Andrés Pérez|Xiomara Castro|Zine El Abidine Ben Ali|Houari Boumédiène|
  Ahmed Ben Bella|Kais Saied|Idriss Déby|Blaise Compaoré|Assimi Goïta|Macky Sall|Bassirou Diomaye Faye|Abdoulaye Wade|
  Alassane Ouattara|Laurent Gbagbo|Denis Sassou Nguesso|Félix Tshisekedi|Joseph Kabila|Juvénal Habyarimana|
  Milton Obote|Jakaya Kikwete|Hage Geingob|Frederick Chiluba|Hakainde Hichilema|Joyce Banda|Joaquim Chissano|
  José Eduardo dos Santos|Ian Khama|Mswati III|William Tubman|Samuel Doe|John Mahama|John Kufuor|Yakubu Gowon|
  Ibrahim Babangida|Umaru Musa Yar'Adua|Abubakar Tafawa Balewa|Omar Bongo|Modibo Keïta|Isaias Afwerki|
  Hassan Sheikh Mohamud|John Garang|Gaafar Nimeiry|Abdel Fattah al-Burhan|Ezana|Tewodros II|Yohannes IV|Osei Tutu|
  Mzilikazi|Lobengula|Sobhuza II|Radama I|Harold Holt|Billy Hughes|Alfred Deakin|Norman Kirk|Michael Joseph Savage|
  Richard Seddon|Keith Holyoake|Jenny Shipley|Bill English|Frank Bainimarama|Michael Somare|Tiglath-Pileser III|
  Artaxerxes I|Cambyses II|Antoninus Pius|Aurelian|Theodosius I|Julian the Apostate|Gaius Marius|Epaminondas|
  Antiochus III|Masinissa|Jugurtha|Möngke Khan|Alexios I Komnenos|Pope Urban II|Pope Innocent III|Pope Pius IX`,
 aliases: {
  'Gandhi': 'Mahatma Gandhi',
  'Gandhiji': 'Mahatma Gandhi',
  'Bapu': 'Mahatma Gandhi',
  'Mohandas Gandhi': 'Mahatma Gandhi',
  'Mohandas Karamchand Gandhi': 'Mahatma Gandhi',
  'Nehru': 'Jawaharlal Nehru',
  'Pandit Nehru': 'Jawaharlal Nehru',
  'Chacha Nehru': 'Jawaharlal Nehru',
  'Indira': 'Indira Gandhi',
  'Indira Priyadarshini': 'Indira Gandhi',
  'Rajiv': 'Rajiv Gandhi',
  'Churchill': 'Winston Churchill',
  'JFK': 'John F. Kennedy',
  'John Kennedy': 'John F. Kennedy',
  'FDR': 'Franklin D. Roosevelt',
  'Roosevelt': 'Franklin D. Roosevelt',
  'Franklin Roosevelt': 'Franklin D. Roosevelt',
  'Teddy Roosevelt': 'Theodore Roosevelt',
  'LBJ': 'Lyndon B. Johnson',
  'Lyndon Johnson': 'Lyndon B. Johnson',
  'Ike': 'Dwight D. Eisenhower',
  'Dwight Eisenhower': 'Dwight D. Eisenhower',
  'Harry Truman': 'Harry S. Truman',
  'Bush': 'George W. Bush',
  'George Bush': 'George W. Bush',
  'George Bush Sr': 'George H. W. Bush',
  'Abe Lincoln': 'Abraham Lincoln',
  'Ulysses Grant': 'Ulysses S. Grant',
  'Adams': 'John Adams',
  'Queen Elizabeth': 'Queen Elizabeth II',
  'Elizabeth II': 'Queen Elizabeth II',
  'Elizabeth': 'Queen Elizabeth II',
  'Victoria': 'Queen Victoria',
  'King Charles': 'Charles III',
  'King Charles III': 'Charles III',
  'Prince Charles': 'Charles III',
  'Queen Elizabeth I': 'Elizabeth I',
  'King Henry VIII': 'Henry VIII',
  'King George VI': 'George VI',
  'Napoleon': 'Napoleon Bonaparte',
  'Hitler': 'Adolf Hitler',
  'Stalin': 'Joseph Stalin',
  'Mao': 'Mao Zedong',
  'Mao Tse-tung': 'Mao Zedong',
  'Chairman Mao': 'Mao Zedong',
  'Madiba': 'Nelson Mandela',
  'Caesar': 'Julius Caesar',
  'Alexander': 'Alexander the Great',
  'Chinggis Khan': 'Genghis Khan',
  'Genghis': 'Genghis Khan',
  'Akbar the Great': 'Akbar',
  'Ashoka the Great': 'Ashoka',
  'Merkel': 'Angela Merkel',
  'Iron Lady': 'Margaret Thatcher',
  'Xi': 'Xi Jinping',
  'President Xi': 'Xi Jinping',
  'Kim Jong Un': 'Kim Jong-un',
  'Castro': 'Fidel Castro',
  'Shivaji Maharaj': 'Shivaji',
  'Chhatrapati Shivaji': 'Shivaji',
  'Boris': 'Boris Johnson',
  'Rishi': 'Rishi Sunak',
  'De Gaulle': 'Charles de Gaulle',
  'Bismarck': 'Otto von Bismarck',
  'Mussolini': 'Benito Mussolini',
  'Lenin': 'Vladimir Lenin',
  'Gorbachev': 'Mikhail Gorbachev',
  'Yeltsin': 'Boris Yeltsin',
  'Khrushchev': 'Nikita Khrushchev',
  'Tsar Nicholas II': 'Nicholas II',
  'Czar Nicholas II': 'Nicholas II',
  'Zelensky': 'Volodymyr Zelenskyy',
  'Zelenskiy': 'Volodymyr Zelenskyy',
  'Erdogan': 'Recep Tayyip Erdoğan',
  'Ataturk': 'Mustafa Kemal Atatürk',
  'Kemal Ataturk': 'Mustafa Kemal Atatürk',
  'Suleiman': 'Suleiman the Magnificent',
  'Netanyahu': 'Benjamin Netanyahu',
  'Bibi': 'Benjamin Netanyahu',
  'Saddam': 'Saddam Hussein',
  'Gaddafi': 'Muammar Gaddafi',
  'Qaddafi': 'Muammar Gaddafi',
  'Colonel Gaddafi': 'Muammar Gaddafi',
  'Arafat': 'Yasser Arafat',
  'Ayatollah Khomeini': 'Ruhollah Khomeini',
  'Khomeini': 'Ruhollah Khomeini',
  'Deng': 'Deng Xiaoping',
  'Chiang': 'Chiang Kai-shek',
  'Qin Shi Huangdi': 'Qin Shi Huang',
  'Kim Il Sung': 'Kim Il-sung',
  'Kim Jong Il': 'Kim Jong-il',
  'Emperor Hirohito': 'Hirohito',
  'Suu Kyi': 'Aung San Suu Kyi',
  'LKY': 'Lee Kuan Yew',
  'Benazir': 'Benazir Bhutto',
  'Bhutto': 'Benazir Bhutto',
  'Jinnah': 'Muhammad Ali Jinnah',
  'Quaid-e-Azam': 'Muhammad Ali Jinnah',
  'Hasina': 'Sheikh Hasina',
  'Bangabandhu': 'Sheikh Mujibur Rahman',
  'Mujib': 'Sheikh Mujibur Rahman',
  'Che': 'Che Guevara',
  'Ernesto Che Guevara': 'Che Guevara',
  'Chavez': 'Hugo Chávez',
  'Bolivar': 'Simón Bolívar',
  'Trudeau': 'Justin Trudeau',
  'MLK': 'Martin Luther King Jr.',
  'Martin Luther King': 'Martin Luther King Jr.',
  'Selassie': 'Haile Selassie',
  'Nkrumah': 'Kwame Nkrumah',
  'Nasser': 'Gamal Abdel Nasser',
  'Augustus Caesar': 'Augustus',
  'Octavian': 'Augustus',
  'Ramses II': 'Ramesses II',
  'Ramses': 'Ramesses II',
  'King Tut': 'Tutankhamun',
  'Attila': 'Attila the Hun',
  'Timur': 'Tamerlane',
  'Shahjahan': 'Shah Jahan',
  'Chandragupta': 'Chandragupta Maurya',
  'Sardar Patel': 'Sardar Vallabhbhai Patel',
  'Netaji': 'Subhas Chandra Bose',
  'Ambedkar': 'B. R. Ambedkar',
  'Abdul Kalam': 'A. P. J. Abdul Kalam',
  'Pope John Paul': 'Pope John Paul II',
  'MBS': 'Mohammed bin Salman',
  'Rani of Jhansi': 'Rani Lakshmibai',
  'Maharaja Ranjit Singh': 'Ranjit Singh',
  'Moctezuma': 'Montezuma',
  'Moctezuma II': 'Montezuma',
  'Hannibal Barca': 'Hannibal',
  'Pitt the Younger': 'William Pitt the Younger',
  'Disraeli': 'Benjamin Disraeli',
  'Gladstone': 'William Gladstone',
  'Lloyd George': 'David Lloyd George',
  'Kaiser Wilhelm': 'Wilhelm II',
  'Kaiser Wilhelm II': 'Wilhelm II',
  'Richard I': 'Richard the Lionheart',
  'Mary Queen of Scots': 'Mary, Queen of Scots',
  'Boudicca': 'Boudica',
  'Robespierre': 'Maximilien Robespierre',
  'Richelieu': 'Cardinal Richelieu',
  'Hindenburg': 'Paul von Hindenburg',
  'Schroder': 'Gerhard Schröder',
  'Gerhard Schroeder': 'Gerhard Schröder',
  'Garibaldi': 'Giuseppe Garibaldi',
  'Franco': 'Francisco Franco',
  'Tito': 'Josip Broz Tito',
  'Milosevic': 'Slobodan Milošević',
  'Ceausescu': 'Nicolae Ceaușescu',
  'Walesa': 'Lech Wałęsa',
  'Orban': 'Viktor Orbán',
  'De Valera': 'Éamon de Valera',
  'Justinian': 'Justinian I',
  'Franz Joseph': 'Franz Joseph I',
  'Mehmed the Conqueror': 'Mehmed II',
  'Darius': 'Darius the Great',
  'Darius I': 'Darius the Great',
  'Xerxes': 'Xerxes I',
  'Nebuchadnezzar': 'Nebuchadnezzar II',
  'Ben-Gurion': 'David Ben-Gurion',
  'Sadat': 'Anwar Sadat',
  'Mubarak': 'Hosni Mubarak',
  'Sisi': 'Abdel Fattah el-Sisi',
  'Khamenei': 'Ali Khamenei',
  'Ahmadinejad': 'Mahmoud Ahmadinejad',
  'Shah of Iran': 'Mohammad Reza Pahlavi',
  'King Hussein': 'Hussein of Jordan',
  'King Abdullah II': 'Abdullah II of Jordan',
  'Assad': 'Bashar al-Assad',
  'Sheikh Zayed': 'Zayed bin Sultan Al Nahyan',
  'Sheikh Mohammed': 'Mohammed bin Rashid Al Maktoum',
  'Empress Wu': 'Wu Zetian',
  'Cixi': 'Empress Dowager Cixi',
  'Emperor Akihito': 'Akihito',
  'Emperor Naruhito': 'Naruhito',
  'Ieyasu': 'Tokugawa Ieyasu',
  'Nobunaga': 'Oda Nobunaga',
  'Hideyoshi': 'Toyotomi Hideyoshi',
  'Tojo': 'Hideki Tojo',
  'Mahathir': 'Mahathir Mohamad',
  'Jokowi': 'Joko Widodo',
  'Marcos': 'Ferdinand Marcos',
  'Cory Aquino': 'Corazon Aquino',
  'Bongbong Marcos': 'Ferdinand Marcos Jr.',
  'King Bhumibol': 'Bhumibol Adulyadej',
  'Zia-ul-Haq': 'Muhammad Zia-ul-Haq',
  'Musharraf': 'Pervez Musharraf',
  'Sharif': 'Nawaz Sharif',
  'Karzai': 'Hamid Karzai',
  'Raul Castro': 'Raúl Castro',
  'Maduro': 'Nicolás Maduro',
  'San Martin': 'José de San Martín',
  'Peron': 'Juan Perón',
  'Evita': 'Eva Perón',
  'Lula': 'Luiz Inácio Lula da Silva',
  'Lula da Silva': 'Luiz Inácio Lula da Silva',
  'Pinochet': 'Augusto Pinochet',
  'Allende': 'Salvador Allende',
  'Juarez': 'Benito Juárez',
  'AMLO': 'Andrés Manuel López Obrador',
  'Sheinbaum': 'Claudia Sheinbaum',
  'Pierre Elliott Trudeau': 'Pierre Trudeau',
  'Kenyatta': 'Jomo Kenyatta',
  'Nyerere': 'Julius Nyerere',
  'Mobutu': 'Mobutu Sese Seko',
  'Lumumba': 'Patrice Lumumba',
  'Sankara': 'Thomas Sankara',
  'De Klerk': 'F. W. de Klerk',
  'Kagame': 'Paul Kagame',
  'Ardern': 'Jacinda Ardern',
  'Albanese': 'Anthony Albanese',
  'Menzies': 'Robert Menzies',
  'Guterres': 'António Guterres',
  'Annan': 'Kofi Annan',
  'Pope Benedict': 'Pope Benedict XVI',
  'Pope Leo': 'Pope Leo XIV',
  'Narasimha Rao': 'P. V. Narasimha Rao',
  'Dr Rajendra Prasad': 'Rajendra Prasad',
  'Vajpayee': 'Atal Bihari Vajpayee',
  'Raja Raja Chola': 'Rajaraja Chola',
  'Krishnadeva Raya': 'Krishnadevaraya',
  'Razia Sultan': 'Razia Sultana',
  'Wellington': 'Duke of Wellington',
  'Canute': 'King Canute',
  'Cnut': 'King Canute',
  'Giscard': 'Valéry Giscard d\'Estaing',
  'Cavour': 'Camillo Benso di Cavour',
  'Gustav II Adolf': 'Gustavus Adolphus',
  'Pilsudski': 'Józef Piłsudski',
  'Masaryk': 'Tomáš Garrigue Masaryk',
  'Lukashenko': 'Alexander Lukashenko',
  'Nazarbayev': 'Nursultan Nazarbayev',
  'Saakashvili': 'Mikheil Saakashvili',
  'Shevardnadze': 'Eduard Shevardnadze',
  'Kangxi': 'Kangxi Emperor',
  'Qianlong': 'Qianlong Emperor',
  'Sihanouk': 'Norodom Sihanouk',
  'Mengistu': 'Mengistu Haile Mariam',
  'Bokassa': 'Jean-Bédel Bokassa',
  'Houphouet-Boigny': 'Félix Houphouët-Boigny',
  'Senghor': 'Léopold Sédar Senghor',
  'Sekou Toure': 'Ahmed Sékou Touré',
  'Bourguiba': 'Habib Bourguiba',
  'Cristina Kirchner': 'Cristina Fernández de Kirchner',
  'Kirchner': 'Cristina Fernández de Kirchner',
  'Fujimori': 'Alberto Fujimori',
  'Papa Doc': 'François Duvalier',
  'Duvalier': 'François Duvalier',
  'Hammarskjold': 'Dag Hammarskjöld',
  'Queen Liliuokalani': 'Liliuokalani',
  'King Kamehameha': 'Kamehameha I',
  'Kamehameha the Great': 'Kamehameha I',
  'Chola': 'Rajaraja Chola',
  'Medici': 'Lorenzo de\' Medici',
  'Shinawatra': 'Thaksin Shinawatra',
  'Bandaranaike': 'Sirimavo Bandaranaike',
  'Wangchuck': 'Jigme Khesar Namgyel Wangchuck',
  'Martin': 'José de San Martín',
  'Clark': 'Helen Clark',
  'Kabila': 'Laurent-Désiré Kabila',
  'Banda': 'Hastings Banda',
  'Santos': 'Juan Manuel Santos',
  'Khama': 'Seretse Khama',
  'Keita': 'Sundiata Keita',
  'Zakir Hussain': 'Zakir Husain',
  'Deve Gowda': 'H. D. Deve Gowda',
  'Zafar': 'Bahadur Shah Zafar',
  'Ahilyabai': 'Ahilyabai Holkar',
  'Bajirao': 'Bajirao I',
  'Peshwa Bajirao': 'Bajirao I',
  'Alauddin Khilji': 'Alauddin Khalji',
  'Marc Antony': 'Mark Antony',
  'Pompey the Great': 'Pompey',
  'Sejong the Great': 'King Sejong',
  'Sejong': 'King Sejong',
  'Abbas the Great': 'Shah Abbas I',
  'Nadir Shah': 'Nader Shah',
  'Reza Shah Pahlavi': 'Reza Shah',
  'JQA': 'John Quincy Adams',
  'Silent Cal': 'Calvin Coolidge',
  'Ahmad Shah Abdali': 'Ahmad Shah Durrani',
  'Barbarossa': 'Frederick Barbarossa',
  'Harold II': 'Harold Godwinson',
  'Nzinga': 'Queen Nzinga',
  'Pitt the Elder': 'William Pitt the Elder',
  'Mary Tudor': 'Mary I',
  'Bloody Mary': 'Mary I',
  'William of Orange': 'William III',
  'Athelstan': 'Æthelstan',
  'Aethelstan': 'Æthelstan',
  'Saint Louis': 'Louis IX',
  'Mad King Ludwig': 'Ludwig II of Bavaria',
  'Tsar Nicholas I': 'Nicholas I',
  'Alexander III of Russia': 'Tsar Alexander III',
  'Empress Elizabeth': 'Elizabeth Petrovna',
  'Zapatero': 'José Luis Rodríguez Zapatero',
  'Gustav I': 'Gustav Vasa',
  'Vigdis': 'Vigdís Finnbogadóttir',
  'Jonas Gahr Store': 'Jonas Gahr Støre',
  'Casimir the Great': 'Casimir III the Great',
  'Saint Stephen': 'Stephen I of Hungary',
  'Vlad Tepes': 'Vlad the Impaler',
  'Vlad III': 'Vlad the Impaler',
  'Franjo Tudjman': 'Franjo Tuđman',
  'Tudjman': 'Franjo Tuđman',
  'Franjo Tudman': 'Franjo Tuđman',
  'Selim the Grim': 'Selim I',
  'Mossadegh': 'Mohammad Mosaddegh',
  'King Faisal': 'Faisal of Saudi Arabia',
  'King Salman': 'Salman of Saudi Arabia',
  'King Fahd': 'Fahd of Saudi Arabia',
  'Sultan Qaboos': 'Qaboos bin Said',
  'MBZ': 'Mohamed bin Zayed',
  'Emir Tamim': 'Tamim bin Hamad Al Thani',
  'Mursi': 'Mohamed Morsi',
  'Farouk': 'King Farouk',
  'Muhammad Ali Pasha': 'Muhammad Ali of Egypt',
  'Han Wudi': 'Emperor Wu of Han',
  'Emperor Gaozu of Han': 'Liu Bang',
  'Yoritomo': 'Minamoto no Yoritomo',
  'Diem': 'Ngo Dinh Diem',
  'Gus Dur': 'Abdurrahman Wahid',
  'Erap': 'Joseph Estrada',
  'Sultan of Brunei': 'Hassanal Bolkiah',
  'Prachanda': 'Pushpa Kamal Dahal',
  'Oli': 'K. P. Sharma Oli',
  'Turkmenbashi': 'Saparmurat Niyazov',
  'Mackenzie King': 'William Lyon Mackenzie King',
  'Dom Pedro II': 'Pedro II of Brazil',
  'Santa Anna': 'Antonio López de Santa Anna',
  'Father Hidalgo': 'Miguel Hidalgo',
  'Pena Nieto': 'Enrique Peña Nieto',
  'Pepe Mujica': 'José Mujica',
  'Ben Ali': 'Zine El Abidine Ben Ali',
  'Daniel Moi': 'Daniel arap Moi',
  'Dos Santos': 'José Eduardo dos Santos',
  'Tafawa Balewa': 'Abubakar Tafawa Balewa',
  'Tiglath-Pileser': 'Tiglath-Pileser III',
  'Artaxerxes': 'Artaxerxes I',
  'Cambyses': 'Cambyses II',
  'Scipio': 'Scipio Africanus',
  'Cato': 'Cato the Elder',
  'Brutus': 'Marcus Junius Brutus',
  'Pyrrhus': 'Pyrrhus of Epirus',
  'Antiochus the Great': 'Antiochus III',
  'Hamilcar': 'Hamilcar Barca',
  'Alaric': 'Alaric I',
  'Odovacar': 'Odoacer',
  'Hulegu': 'Hulagu Khan',
  'Constantine XI': 'Constantine XI Palaiologos',
  'Alexios Komnenos': 'Alexios I Komnenos',
  'Harrison': 'William Henry Harrison'
 }
};
