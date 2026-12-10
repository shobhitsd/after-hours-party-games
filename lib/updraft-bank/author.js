export default {
 id: 'author',
 title: 'Name an author or poet',
 icon: '✍️',
 note: 'Novelists, poets, playwrights. Surnames work.',
 people: true,
 common: `William Shakespeare|J. K. Rowling|Charles Dickens|Jane Austen|Mark Twain|Agatha Christie|Rabindranath Tagore|
  Chetan Bhagat|Ruskin Bond|R. K. Narayan|Premchand|Leo Tolstoy|Ernest Hemingway|George Orwell|Roald Dahl|Dr. Seuss|
  Enid Blyton|Arthur Conan Doyle|Stephen King|Dan Brown|Paulo Coelho|J. R. R. Tolkien|C. S. Lewis|William Wordsworth|
  Robert Frost|Oscar Wilde|Homer|Fyodor Dostoevsky|Harper Lee|Mary Shelley|Edgar Allan Poe|Lewis Carroll|
  Rudyard Kipling|Sidney Sheldon|Jeffrey Archer|John Green|Rick Riordan|Amish Tripathi|Sudha Murty|Kalidasa|Valmiki|
  Ved Vyasa|Tulsidas|Kabir|Mirza Ghalib|Harivansh Rai Bachchan|Gulzar|Sarojini Naidu|Salman Rushdie|Arundhati Roy|
  Khushwant Singh|Vikram Seth|Jhumpa Lahiri|Amitav Ghosh|Charlotte Brontë|Emily Brontë|Victor Hugo|Jules Verne|
  H. G. Wells|Robert Louis Stevenson|Lord Byron|John Keats|Percy Bysshe Shelley|Emily Dickinson|Walt Whitman|
  Maya Angelou|Rumi|Kahlil Gibran|Anne Frank|George R. R. Martin|Suzanne Collins|Stephenie Meyer|Colleen Hoover|
  Durjoy Datta|Ravinder Singh|A. P. J. Abdul Kalam|Robin Sharma|Yuval Noah Harari`,
 uncommon: `Virginia Woolf|James Joyce|F. Scott Fitzgerald|John Steinbeck|William Faulkner|Herman Melville|Nathaniel Hawthorne|
  Louisa May Alcott|L. M. Montgomery|Frances Hodgson Burnett|Thomas Hardy|George Eliot|Anne Brontë|Daniel Defoe|
  Jonathan Swift|Geoffrey Chaucer|John Milton|William Blake|Samuel Taylor Coleridge|Alfred, Lord Tennyson|T. S. Eliot|
  W. B. Yeats|Sylvia Plath|Langston Hughes|Pablo Neruda|Gabriel García Márquez|Franz Kafka|Anton Chekhov|
  Alexandre Dumas|Gustave Flaubert|Honoré de Balzac|Émile Zola|Albert Camus|Jean-Paul Sartre|Miguel de Cervantes|
  Dante Alighieri|Johann Wolfgang von Goethe|Hans Christian Andersen|Brothers Grimm|Aesop|Antoine de Saint-Exupéry|
  Aldous Huxley|Ray Bradbury|Isaac Asimov|Arthur C. Clarke|Frank Herbert|Kurt Vonnegut|J. D. Salinger|Toni Morrison|
  Margaret Atwood|Khaled Hosseini|Haruki Murakami|Kazuo Ishiguro|Ian McEwan|Neil Gaiman|Terry Pratchett|Douglas Adams|
  Philip Pullman|John Grisham|James Patterson|Michael Crichton|Tom Clancy|Lee Child|Ken Follett|Frederick Forsyth|
  Danielle Steel|Nicholas Sparks|Jojo Moyes|Sally Rooney|Gillian Flynn|Paula Hawkins|Delia Owens|Taylor Jenkins Reid|
  Madeline Miller|Cassandra Clare|Veronica Roth|Jeff Kinney|R. L. Stine|Beatrix Potter|A. A. Milne|Eric Carle|
  Judy Blume|E. B. White|Mitch Albom|Malcolm Gladwell|Stephen Hawking|Dale Carnegie|Napoleon Hill|James Clear|
  Mark Manson|Morgan Housel|Robert Kiyosaki|Michelle Obama|Bankim Chandra Chattopadhyay|Sarat Chandra Chattopadhyay|
  Mahadevi Varma|Ramdhari Singh Dinkar|Jaishankar Prasad|Suryakant Tripathi Nirala|Sumitranandan Pant|
  Maithili Sharan Gupt|Surdas|Mirabai|Faiz Ahmad Faiz|Muhammad Iqbal|Sahir Ludhianvi|Javed Akhtar|Amrita Pritam|
  Mahasweta Devi|Kamala Das|Anita Desai|Kiran Desai|Rohinton Mistry|Shashi Tharoor|Devdutt Pattanaik|Anuja Chauhan|
  Preeti Shenoy|Ashwin Sanghi|Savi Sharma|Manu Joseph|Aravind Adiga|Arun Shourie|Ramachandra Guha|Kiran Nagarkar|
  Satyajit Ray|Sunil Gangopadhyay|Vijay Tendulkar|Girish Karnad|Mulk Raj Anand|Raja Rao|Kazi Nazrul Islam|
  Subramania Bharati|Thiruvalluvar|Kumar Vishwas|Dushyant Kumar|Bhisham Sahni|Rahul Sankrityayan|Phanishwar Nath Renu|
  Harishankar Parsai|Mario Puzo|Margaret Mitchell|Pearl S. Buck|Jodi Picoult|Nora Roberts|Mary Higgins Clark|
  Michael Connelly|Arthur Hailey|Irving Wallace|Harold Robbins|Erich Segal|Leon Uris|James A. Michener|
  Colleen McCullough|Diana Gabaldon|Patricia Cornwell|Alistair MacLean|Bernard Cornwell|Fredrik Backman|Matt Haig|
  Richard Bach|Spencer Johnson|Og Mandino|Rhonda Byrne|Deepak Chopra|Walter Isaacson|Viktor Frankl|Elie Wiesel|
  Nelson Mandela|Malala Yousafzai|Helen Keller|Karl Marx|Friedrich Nietzsche|Charles Darwin|Sigmund Freud|
  Barack Obama|Beverly Cleary|Eoin Colfer|Dav Pilkey|R. J. Palacio|Laura Ingalls Wilder|Hergé|René Goscinny|
  Carolyn Keene|Franklin W. Dixon|Mary Pope Osborne|Devaki Nandan Khatri|Sharadindu Bandyopadhyay|
  Surender Mohan Pathak|Ibne Safi|Avvaiyar|Kannadasan|Vairamuthu|Sane Guruji|Winston Churchill|Gerald Durrell|
  James Herriot|Amy Tan|Jerome K. Jerome|H. Rider Haggard|Baroness Orczy|Harriet Beecher Stowe|James Fenimore Cooper|
  John Kennedy Toole|Ken Kesey|John Fowles|Thomas Harris|Ira Levin|William Peter Blatty|Clive Barker|Joe Hill|
  Jack Higgins|Desmond Bagley|Nevil Shute|C. S. Forester|Patrick O'Brian|John Wyndham|Len Deighton|Jackie Collins|
  Kathryn Stockett|Donald Trump|Albert Einstein|Leonardo da Vinci|Abraham Lincoln|Julius Caesar|Joe Biden|The Buddha|
  Socrates|George Washington|Pablo Picasso|Charlie Chaplin|Martin Luther|Michelangelo|Immanuel Kant|
  Martin Luther King Jr.|Mustafa Kemal Atatürk|John F. Kennedy|Salvador Dalí|Mao Zedong|Augustine of Hippo|
  Thomas Jefferson|Bill Clinton|Otto von Bismarck|Walt Disney|Marco Polo|Nicolaus Copernicus|Pythagoras|
  Thomas Aquinas|Gottfried Wilhelm Leibniz|Richard Wagner|Henry Ford|Euclid|Jimmy Carter|Friedrich Engels|
  Le Corbusier|Paul the Apostle|Georg Wilhelm Friedrich Hegel|Theodore Roosevelt|Sarah Bernhardt|Avicenna|Madonna|
  Dwight D. Eisenhower|Leonhard Euler|Noam Chomsky|Roald Amundsen|Woodrow Wilson|Alfred Hitchcock|Johannes Kepler|
  Francis Bacon|John Adams|Leon Trotsky|Bob Dylan|Muammar Gaddafi|John Lennon|Michael Faraday|Giuseppe Verdi|
  Louis Armstrong|Frank Lloyd Wright|Akira Kurosawa|James Madison|Charles III|Arthur Schopenhauer|Narendra Modi|
  Indira Gandhi|Hernán Cortés|Saddam Hussein|Steven Spielberg|Aung San Suu Kyi|Bruce Lee|Ibn Khaldun|Ibn Battuta|
  John Quincy Adams|Ingmar Bergman|Federico Fellini|Herbert Hoover|Abu Nuwas|Mahathir Mohamad|Ali Khamenei|
  Kwame Nkrumah|Octave Mirbeau|Stanley Kubrick|Ulysses S. Grant|James Monroe|Marlon Brando|Richard Feynman|
  Woody Allen|Erasmus|Linus Torvalds|William Butler Yeats|Ban Ki-moon|Brigitte Bardot|Florence Nightingale|
  Eleanor Roosevelt|Epicurus|Giordano Bruno|James A. Garfield|Elizabeth Taylor|William Howard Taft|Martin Van Buren|
  Heraclitus|Sima Qian|Sean Connery|Tacitus|Grover Cleveland|Henry Kissinger|Mikhail Bakunin|Zoroaster|
  Alexander von Humboldt|Michel de Montaigne|Alain Delon|Ptolemy|Henri Bergson|Taras Shevchenko|Ada Lovelace|
  Julian Assange|Tom Hanks|Oprah Winfrey|Clint Eastwood|Benjamin Harrison|Will Smith|Al Gore|John Calvin|
  Hector Berlioz|Al Pacino|George Lucas|Giuseppe Garibaldi|Auguste Comte|François Rabelais|Thomas More|Zhu Xi|
  John McCain|Maurice Maeterlinck|Averroes|Robert Schumann|Henri Poincaré|Titus Livius|Ellen Johnson Sirleaf|
  Jack Nicholson|Tom Cruise|Antoine Lavoisier|Serena Williams|Napoleon III|Emma Goldman|Shimon Peres|Antonio Gramsci|
  Hannah Arendt|Pierre-Simon Laplace|Xenophon|Amitabh Bachchan|George Clooney|Franz Liszt|Pliny the Elder|John Paul I|
  Bjørnstjerne Bjørnson|Theodor Mommsen|William James|Dag Hammarskjöld|Nagarjuna|Russell Crowe|Quentin Tarantino|
  Sully Prudhomme|Frédéric Mistral|Felix Mendelssohn|Keanu Reeves|Edmund Burke|Jane Fonda|Bing Crosby|Giosuè Carducci|
  Tycho Brahe|Hassan Rouhani|Anthony Hopkins|Nostradamus|John Wayne|Peter Kropotkin|Nicolas Cage|Garry Kasparov|
  Herbert Spencer|Justinian I|James Cameron|Jet Li|Humphrey Bogart|Mel Gibson|Vladimir Vysotsky|Epictetus|
  Bruce Willis|John Travolta|Bobby Fischer|Liu Xiaobo|Solon|Hypatia|Pierre de Coubertin|Strabo|
  Jean Le Rond d'Alembert|Leo XIII|Condoleezza Rice|Ronaldinho|William Somerset Maugham|Matt Damon|
  Hildegard of Bingen|Sheikh Hasina|Martin Scorsese|Anaxagoras|Charles Babbage|Orson Welles|Amerigo Vespucci|
  Alex Ferguson|Shirin Ebadi|Johann Gottlieb Fichte|Mohammad Khatami|Fridtjof Nansen|George Berkeley|Gregory I|
  Demosthenes|Parmenides|Elias Canetti|Anaximander|Mary, Queen of Scots|John Dewey|Moshe ben Maimon|Mae West|
  Stephen Harper|Al-Biruni|Helmut Schmidt|Roman Polanski|Mikhail Lomonosov|Clara Zetkin|David Lloyd George|
  Madeleine Albright|Chuck Norris|Barbra Streisand|Claudius|Ludwig Feuerbach|Jean-Baptiste de Lamarck|James Watson|
  Eddie Murphy|Thomas Henry Huxley|Teresa of Ávila|Alphonse de Lamartine|Paul Newman|Carl von Clausewitz|
  Whoopi Goldberg|Harriet Tubman|Carrie Fisher|Mencius|Pierre-Joseph Proudhon|Bertha von Suttner|Erick Fromm|
  Nelly Sachs|Empedocles|John Chrysostom|Jeremy Bentham|Władysław Reymont|Nancy Pelosi|Thomas Robert Malthus|
  Henry Dunant|Julianne Moore|Plautus|Amartya Sen|Alexander Hamilton|Cato the Elder|Alfred Russel Wallace|
  Alexandre Dumas fils|David Lynch|Giacomo Casanova|Jan Hus|Ignatius of Loyola|Ernst Haeckel|Menander|Janet Jackson|
  Marquis de Sade|Lucian of Samosata|Simon Pegg|George Soros|Tomas Tranströmer|Paul Heyse|George Carlin|
  Jacqueline Kennedy Onassis|Edward Gibbon|Joseph-Louis Lagrange|Konstantin Tsiolkovsky|Theodor Herzl|Plotinus|
  Alexander Blok|Theodor W. Adorno|Peter Abelard|Francis Ford Coppola|Sándor Petőfi|Jean-Marie Gustave Le Clézio|
  Viswanathan Anand|Wassily Kandinsky|Peter O'Toole|Lauren Bacall|Olga Tokarczuk|Alfred the Great|
  Rudolf Christoph Eucken|David Livingstone|Mary Pickford|Jacques Derrida|Humphry Davy|Aurobindo Ghosh|
  Johann Gottfried Herder|Pliny the Younger|Peter Jackson|Jacques Cousteau|Jacinto Benavente|Sidney Poitier|
  Kirk Douglas|Gene Wilder|Buster Keaton|Roger Martin du Gard|Roger Ebert|Henry Fonda|Cary Grant|Robert F. Kennedy|
  Sean Penn|Zhuang Zhou|Xenophanes|Huldrych Zwingli|Alfred North Whitehead|Tertullian|Claude Lévi-Strauss|
  Giuseppe Mazzini|Jane Addams|William Ewart Gladstone|John Amos Comenius|Charles Aznavour|Ambrose|Walter Benjamin|
  Wilhelm von Humboldt|William Thomson, 1st Baron Kelvin|Stan Lee|James Stewart|Simone Weil|
  François de La Rochefoucauld|Louis de Funès|Martina Navratilova|Karl Jaspers|William of Ockham|
  Samuel Finley Breese Morse|Zeno of Elea|Oscar Niemeyer|Osho|Terence|Isabelle de Charrière|Ādi Shankara|
  David Ricardo|Theophrastus|Josephine Baker|Julie Andrews|Abu Bakr al-Razi|Yanka Kupala|Tiger Woods|James VI and I|
  Shirley MacLaine|Pierre-Augustin de Beaumarchais|Charles Bronson|Gary Cooper|Shmuel Yosef Agnon|Francis Crick|
  Luke the Evangelist|Margaret Mead|Henry Miller|Tomáš Garrigue Masaryk|Tim Burton|Klemens von Metternich|
  Pedro Almodóvar|Shota Rustaveli|Paul Samuelson|Innocent III|Frederick Douglass|Steven Weinberg|Rigoberta Menchú|
  Lesya Ukrainka|Carl Spitteler|Donald Knuth|Luis Buñuel|Konrad Lorenz|Daniel Ortega|Edward VI of England|
  Laurence Olivier|Leo I|Pär Lagerkvist|Anna Politkovskaya|Sheikh Mujibur Rahman|Jaroslav Seifert|
  Verner von Heidenstam|Camillo Benso di Cavour|Laura Bush|P. T. Barnum|Venus Williams|Julian|Anselm of Canterbury|
  Vitruvius|Albertus Magnus|Josephus|Peter Sellers|Roger Bacon|Robert Duvall|Hugo Grotius|Charlton Heston|
  Dennis M. Ritchie|Basil of Caesarea|Saint-John Perse|Adam Sandler|Boethius|Sofia Kovalevskaya|Susan B. Anthony|
  T. E. Lawrence|Joseph Priestley|Frederick II, Holy Roman Emperor|Alan Rickman|Boutros Boutros-Ghali|Max Stirner|
  Benedict of Nursia|James Cagney|Wilhelm Wundt|Polybius|Germaine de Staël|Zeno of Citium|Matthew Perry|Anaïs Nin|
  Henri Barbusse|Anaximenes of Miletus|Karl Adolph Gjellerup|Claude Simon|Anatoly Karpov|Gregory VII|
  Théophile Gautier|Julius Nyerere|Mu'awiya I|Bernard of Clairvaux|Judith Butler|Gisele Bündchen|Carl Reiner|
  Emma Thompson|Wilhelm Ostwald|Arthur Balfour|Martial|John Ford|Jolin Tsai|Yoweri Museveni|Ibn Arabi|Sally Ride|
  Pius II|Urban VIII|Omar Sharif|Ashraf Ghani|Johannes V. Jensen|Francis Xavier|Angela Davis|Marshall McLuhan|
  B.F. Skinner|Henrik Pontoppidan|Charles Lindbergh|Peter Ustinov|Mark Ruffalo|Ahmet Davutoğlu|Thor Heyerdahl|
  Mihai Eminescu|Alec Baldwin|Piet Mondrian|José Echegaray|Giorgio Vasari|Sergio Leone|André Breton|Joseph Addison|
  John Frederick William Herschel|Pierre Trudeau|Bernardo Bertolucci|Danny DeVito|Gilles Deleuze|Syngman Rhee|
  Emmanuel Swedenborg|Thérèse of Lisieux|Nikolay Nekrasov|U Thant|Jean Gabin|Gene Kelly|Petronius|Ben Stiller|
  Masiela Lusha|Giulio Andreotti|Paul Krugman|Erik Axel Karlfeldt|Boniface VIII|Bill Cosby|Gene Hackman|Alexander III|
  Antisthenes|A. Kollontaĭ|Joan Rivers|Jefferson Davis|Alexey Leonov|Bede|Hürrem Sultan|Abigail Adams|
  Michael Bloomberg|Justus von Liebig|Joseph Stiglitz|Charles the Bald|Christina of Sweden|Rudolf Steiner|
  Athanasius of Alexandria|Klaus Ebner|Eyvind Johnson|Alexander Alekhine|Leo III|Keith Richards|Nikolay Karamzin|
  Gregory II|Benedetto Croce|Lorenzo de' Medici|Fuzuli|Georges Cuvier|John Wycliffe|Gregory IX|Girolamo Savonarola|
  Emmeline Pankhurst|Jerry Lewis|Ivan Franko|Debbie Reynolds|Adolphe Thiers|Louis Aragon|Tristan Tzara|Frank Capra|
  Michael D. Higgins|Barbara Stanwyck|Frans Eemil Sillanpää|Alberto Fujimori|Puyi|Larry King|Ice Cube|
  Nadezhda Krupskaya|Dante Gabriel Rossetti|Alexander Herzen|Nicolas Boileau-Despréaux|Aaron Swartz|
  Bernard Montgomery|Colin Firth|José Ortega y Gasset|Gelasius I|Arnold Schoenberg|Ivanka Trump|Stephen Hillenburg|
  France Prešeren|Anthony Quinn|Damasus I|Harry Martinson|Gregory III|Andreas Vesalius|Origen|Mikhail Botvinnik|
  Viggo Mortensen|Dean Martin|Roland Barthes|Võ Nguyên Giáp|Lucan|Ang Lee|Burt Lancaster|Isidore of Seville|
  George Santayana|Catherine of Siena|Vittorio De Sica|Georg Christoph Lichtenberg|Heinrich Mann|Hugh Laurie|Julius I|
  Honorius I|Jamie Foxx|Charles IV|John XII|Ernest Renan|Akbar Hashemi Rafsanjani|Steve Biko|Ismail I|
  Francisco Quevedo|Robert Zemeckis|Emily Greene Balch|James Franco|Nicholas of Cusa|Emil Cioran|Rajendra Prasad|
  Gregory IV|Jacob Grimm|Baron d'Holbach|Katherine Johnson|Jacques Brel|Billy Wilder|Elia Kazan|Bob Hope|
  Ginger Rogers|Peter Drucker|Terry Gilliam|Benoit Mandelbrot|John of the Cross|Germaine Greer|Vissarion Belinsky|
  Anacreon|John VIII|Sylvester II|Lisa Kudrow|Leonard Bernstein|Tony Curtis|Carl Maria von Weber|Tina Fey|
  D. W. Griffith|Michelangelo Antonioni|Jamie Lee Curtis|Báb|Dennis Hopper|Bartolomé Esteban Murillo|Paul I|Liberius|
  Snorri Sturluson|Mikhail Tal|Isaiah|Hormisdas|Ted Kaczynski|Benedict II|Hugh Hefner|Martin V|Christine de Pizan|
  William Shatner|Jean Jaurès|John of Damascus|Gregory VIII|Mel Brooks|Henry Morton Stanley|Hussein I of Jordan|
  Emilio G. Segrè|Lester B. Pearson|Eusebius of Caesarea|Francis Fukuyama|Robert Owen|Thaksin Shinawatra|Pelagius II|
  John I|Gilbert Gottfried|Quintilian|David Letterman|Dian Fossey|Leo IV|Leonard Nimoy|Bonaventure|Joan Fontaine|
  Ludwig von Mises|Martin Buber|Gregory V|John III|Paschal I|Boniface II|Aleksey Tolstoy|Boniface V|Formosus|
  Abdelkader El Djezairi|John XXII|Paul Éluard|Celestine I|Emilio Estevez|Elias Lönnrot|Felix IV|John II|
  Alfred de Vigny|Olympe de Gouges|Jean de La Bruyère|Hippolyte Taine|Patti Smith|Nikki Haley|Subhas Chandra Bose|
  Xuanzang|Billie Jean King|Rudolf Virchow|Werner Herzog|Alfonso X of Castile and Leon|Errol Flynn|John Mahama|
  Dominique de Villepin|Cnut the Great|Helena Blavatsky|Giovanni Pico della Mirandola|Danny Boyle|John Duns Scotus|
  Alija Izetbegović|Leo II|Leo VI|Pelagius I|Anthony the Great|Benedict III|Martin I|Aleister Crowley|Julia Kristeva|
  Frederick Banting|Tigran Petrosian|William S. Burroughs|Will Ferrell|Benedict I|Ramsay MacDonald|Thomas à Kempis|
  Sophie Marceau|Ramana Maharshi|Jean Marais|Paul Rudd|Marinus I|Leo VIII|Larry David|John Cleese|Edith Stein|Leo IX|
  Karl Barth|Nestor Makhno|John Logie Baird|Brooke Shields|Leo VII|John James Audubon|Claude Adrien Helvétius|
  Adeodatus II|Tommaso Campanella|Nikolay Chernyshevsky|John Wesley|Nicholas I|Benedict IX|Callixtus II|Alexander II|
  Ammianus Marcellinus|Max Euwe|W. E. B. Du Bois|David Copperfield|John VII|John IV|Harold Urey|Nikolai Bukharin|
  Charles Fourier|Ugo Foscolo|Theocritus|Boniface I|Owen Wilson|Eugene III|Aleksandr Kuprin|André Maurois|John X|
  John IX|Robert Mitchum|Fritz Lang|Eric Hobsbawm|Warren Beatty|Hassan II|Agatho|Imhotep|Banksy|Benedict IV|
  Anastasius I|Philo of Alexandria|Sor Juana Inés|Celestine III|Simone Signoret|Clement VI|Felix III|Zachary|
  John Kenneth Galbraith|Antonin Artaud|Burt Reynolds|John Cage|Clement of Alexandria|Zviad Gamsakhurdia|
  Guillermo del Toro|Alva Myrdal|Agapetus I|Gregory X|Vandana Shiva|Bella Thorne|Paul Claudel|Yevgeny Yevtushenko|
  A. C. Bhaktivedanta Swami Prabhupada|Chrétien de Troyes|Harry Mulisch|Léon Blum|Jean Paul|Nikita Mikhalkov|
  Takeshi Kitano|Harold Lloyd|George Takei|Georgi Plekhanov|Charles G. Dawes|Christopher Walken|Michael Moore|
  Abdülaziz|Friedrich Schlegel|Aristide Briand|Saint Patrick|Vladimir Kramnik|Ramon Llull|Marcus Terentius Varro|
  Angela Lansbury|Lily Collins|Gerardus Mercator|Jonathan Winters|Sidney Lumet|Heinrich Schliemann|Clement II|
  Erich Ludendorff|Karl Kraus|Steve Buscemi|John XI|Lucius III|Francis Galton|Gloria Estefan|Boniface IV|Clement III|
  Orpheus|Benedict VI|Nasir al-Din al-Tusi|Ahmed I|Jay Leno|Rosalynn Carter|Isocrates|Bud Spencer|François Arago|
  Alan García|Francis de Sales|Mani|Jules Michelet|John C. Calhoun|Jules Renard|Garry Marshall|Jim Varney|Paschal II|
  Gavrila Derzhavin|Luchino Visconti|Frédéric Bastiat|Propertius|Heinz Guderian|Arthur Koestler|Leopold von Ranke|
  Abbas Kiarostami|John XIII|Walter Raleigh|Yul Brynner|Gérard de Nerval|Nicholas II|Innocent II|Mehmed V|
  Laurent Gbagbo|Charles Richet|Pierre Bayle|William Godwin|Akira Toriyama|Betty Ford|Raquel Welch|William Saroyan|
  Sam Harris|Edward Bulwer-Lytton|John XV|Quintus Curtius Rufus|August Bebel|Mary Harris Jones|Godfrey of Bouillon|
  Helmuth von Moltke the Elder|Henry IV|Friedrich Max Müller|Jean Renoir|Urbain Le Verrier|Amanda Peet|
  Philip W. Anderson|Constantine|Marinus II|Marsilio Ficino|Kenneth Arrow|Lucius II|Sam Neill|Hilarius|Chulalongkorn|
  Richard Francis Burton|Anastasius IV|Benedict VII|Nicholas Roerich|Steve Carell|Peter Fonda|Mark Hamill|
  Alejo Carpanter|Rob Reiner|Nellie Bly|Henry A. Wallace|Joseph de Maistre|François Fénelon|Rouget de Lisle|
  Catherine O'Hara|Elizabeth Blackwell|Samuel Butler|John XIX|Jean-Philippe Rameau|John Huston|Roberto Rossellini|
  Robert Altman|Ernst Jünger|Marie von Ebner-Eschenbach|Mickey Rooney|Pierre Teilhard de Chardin|Ion Iliescu|
  Bülent Ecevit|Jennifer Love Hewitt|Celestine II|John XVIII|Ayaan Hirsi Ali|Sofia Coppola|Al-Mas'udi|
  Georges Bataille|Betty Friedan|Rudaki|Konstantinos VII|Mircea Eliade|David Cronenberg|Wilhelm Reich|Karl Kautsky|
  Isaak Babel|Eduard Bernstein|Mohammad Mosaddegh|Fred Hoyle|Nestorius|Agapetus II|Eudoxus of Cnidus|Mary McAleese|
  Georg Lukács|Honorius II|Anna Komnene|Procopius|Julia Child|Gelasius II|Agostinho Neto|James McNeill Whistler|
  Margaret of Valois|Joshua Reynolds|Peter Singer|Rudy Giuliani|Cao Cao|Alan Moore|Leonid Andreyev|
  Bartolomé de las Casas|Enheduanna|Victor III|Melissa McCarthy|Cecil B. DeMille|Ansel Adams|John Henry Newman|
  Martin Lawrence|Muhammad ibn Jarir al-Tabari|Gregory of Nyssa|Tom Waits|Montgomery Clift|Maurice Chevalier|
  Cyrano de Bergerac|Juscelino Kubitschek|Benjamin Constant|Vasily Zhukovsky|Nora Ephron|Daniel Dennett|J. J. Abrams|
  Nicolas Louis de Lacaille|William Tecumseh Sherman|Svetlana Savitskaya|George Canning|Emile Verhaeren|
  Adelbert von Chamisso|Attar of Nishapur|Mikhail Saltykov-Shchedrin|Élisabeth Louise Vigée Le Brun|Jean Dubuffet|
  Naomi Klein|Amy Poehler|Don Cheadle|Bridget of Sweden|Ivan Vazov|Charles Nicolle|Étienne de La Boétie|Will Durant|
  Alpha Condé|Otto von Habsburg|Michael Haneke|Marcus Vipsanius Agrippa|Jordanes|David Niven|Brian De Palma|John Knox|
  Margaret of Valois-Angoulême|Abdullah Öcalan|Harvey Keitel|Mikhail Bakhtin|Zygmunt Bauman|Archilochus of Paros|
  Sarah Michelle Gellar|Geoffrey of Monmouth|Vuk Karadžić|Porphyry|Anastas Mikoyan|Nikolai Ostrovsky|Greta Gerwig|
  Veronica Guerin|Nicolas Chamfort|Anne Baxter|Harvey Milk|Theo Walcott|M. Night Shyamalan|Bjarne Stroustrup|
  Manfred Eigen|Friedrich Schleiermacher|Simon Wiesenthal|Lou Andreas-Salomem|Ferdinand Lassalle|Cyprian|John Cusack|
  Zakir Husain|Lothair I|Michael Servetus|Paulo Freire|Ivana Trump|Lev Kamenev|Enver Pasha|Louise Michel|Osamu Tezuka|
  Alan Greenspan|Filippo Tommaso Marinetti|Alan Alda|André Chénier|Ilya Ehrenburg|Reza Pahlavi|Tipu Sultan|
  Friedrich Hebbel|Charles Laughton|Louis Antoine de Saint-Just|George Gamow|Jonathan Demme|Louis Agassiz|
  Benvenuto Cellini|Appian|Callimachus|Pausanias|Anthony Perkins|Roman Jakobson|Jan Neruda|Giorgio de Chirico|
  Teri Hatcher|Christiaan Barnard|James George Frazer|Vincent Price|Juliusz Słowacki|Multatuli|
  Friedrich Gottlieb Klopstock|William Penn|Andrzej Sapkowski|Abolhassan Banisadr|Eleftherios Venizelos|Willie Nelson|
  Rabia of Basri|Ilia Chavchavadze|Wes Craven|Vladimir Solovyov|Anatoly Lunacharsky|Ricky Gervais|Arrian|Phaedrus|
  Arthur Ashe|Leopold von Sacher-Masoch|Alexander Litvinenko|Saxo Grammaticus|Muhammad ibn Abd al-Wahhab|
  Alberto Sordi|Nadar|Vasily Smyslov|Jim Jarmusch|Alexander Ostrovsky|Otto III|Otto II|Richard Owen|Felipe González|
  François Guizot|Romain Gary|Carlos Castañeda|Jeremiah|Tim Cahill|Shelley Winters|Ronald Coase|Farah Pahlavi|
  Hecataeus of Miletus|Percival Lowell|John Denver|Alcuin|Pocahontas|Sayyid Qutb|Robert Southey|Timothy Leary|
  Jon Stewart|Alcaeus of Mytilene|Angelique Kidjo|Simonides of Ceos|al-Ma'arri|Jean Giraudoux|Emmanuel Joseph Sieyès|
  Manuel Azaña|Bernard Le Bovier de Fontenelle|Penny Marshall|Joseph Campbell|Camille Flammarion|Ram Mohan Roy|
  Henry George|Margaret Sanger|Vladimir Korolenko|Jean-Baptiste Say|Steve Martin|Ernesto Teodoro Moneta|
  Tsakhiagiin Elbegdorj|Candice Bergen|David Lean|Dionysius of Halicarnassus|George Grosz|Roland Emmerich|
  Fredrik Bajer|Polycarp|Apollonius of Rhodes|Janez Drnovšek|Mansur Al-Hallaj|David Hockney|Josemaría Escrivá|
  David Hasselhoff|Evliya Çelebi|Abay Kunanbaiuly|Robert Capa|John Lithgow|Jean-François Lyotard|Francisco I. Madero|
  Symon Petliura|David Brewster|Zeami Motokiyo|Eugène Viollet-le-Duc|Mary Astor|Janet Leigh|Varg Vikernes|
  Booker T. Washington|P. V. Narasimha Rao|Alvin Toffler|Burgess Meredith|Shen Kuo|Sasha Grey|Lindsey Vonn|
  Santa Faustina Kowalska|Moses Mendelssohn|Siegbert Tarrasch|Guido Westerwelle|Gustav Fechner|
  Rainer Werner Fassbinder|Guido of Arezzo|Manetho|Wendell Meredith Stanley|Pierre Boulez|George F. Kennan|
  Zoran Đinđić|John Wilkes Booth|Abd el-Krim|Publius Papinius Statius|Kelsey Grammer|Bella Akhmadulina|Erica Jong|
  Fernando Henrique Cardoso|Georges Bernanos|Oliver Wendell Holmes|Cesare Beccaria|François Quesnay|
  Julien Offray de La Mettrie|Ernst Mayr|Xanana Gusmão|Sue Gardner|Ludwig Achim von Arnim|Pietro Metastasio|
  Klaus Mann|Johann Joachim Winckelmann|Stan Laurel|Ivar Andreas Aasen|Ulrike Meinhof|Hilary of Poitiers|Rajinikanth|
  Walther von der Vogelweide|Yanis Varoufakis|Germanicus|Ibrahim Rugova|Johannes Scotus Eriugena|Bilbo Baggins|
  Ales Bialiatski|Bolesław Prus|Mário Soares|Ferdinand I of Bulgaria|John Russell, 1st Earl Russell|Abhisit Vejjajiva|
  Louise Bourgeois|Boris Akunin|Billy Crystal|Max Beckmann|Jean Arp|Maximilian Kolbe|Nikolai Leskov|Cato the Younger|
  Piri Reis|James I of Scotland|Norman Angell|Adolfo Pérez Esquivel|Hippolytus|bell hooks|Jon Favreau|Alex Morgan|
  Vittorio Alfieri|Stanisław Ulam|Wes Anderson|William H. Macy|Svetlana Alliluyeva|Isla Fisher|Lily Tomlin|
  Jeffrey Sachs|David Rockefeller|Charles Lyell|Louis Bonaparte|Karen Horney|Carl Bildt|Françoise Hardy|Ludwig Tieck|
  Alfred Döblin|Kösem Sultan|Anton LaVey|Heinrich Cornelius Agrippa|Friedrich Fröbel|Adolf Loos|Manuel II Palaiologos|
  Pierre de Marivaux|Douglas Fairbanks|Anton Denikin|Reinhold Messner|Gene Roddenberry|Tomaso Albinoni|Catherine Parr|
  Darren Aronofsky|Alberto Giacometti|Paul Bourget|Alfred Kinsey|Ayumi Hamasaki|Vladimir Dal|Christoph Martin Wieland|
  Gabriel Marcel|Jeb Bush|Anne Robert Jacques Turgot|Till Lindemann|Ferdinand de Lesseps|Jeremy Clarkson|Italo Svevo|
  Baldassarre Castiglione|Abul Kalam Azad|George Gurdjieff|Stephen Colbert|Bal Gangadhar Tilak|Joseph of Anchieta|
  William Jones|Coretta Scott King|Khloé Kardashian|Charles Marie René Leconte de Lisle|Nicolas Malebranche|
  Jagadish Chandra Bose|Korney Chukovsky|Severo Ochoa|William H. Seward|Ausonius|Melina Mercouri|
  Algernon Charles Swinburne|Joachim du Bellay|Wolfram von Eschenbach|Marie de France|Ernst Lubitsch|Anna Freud|
  Bettina von Arnim|Clive Dunn|Thorstein Veblen|Larry Hagman|Bernardo O'Higgins|Athanasius Kircher|Chris Columbus|
  Cornelius Nepos|Henri-Frédéric Amiel|Johann Heinrich Lambert|Feodor Chaliapin|Robert McNamara|Pierre Gassendi|
  Nikolay Przhevalsky|Livius Andronicus|Lorenzo Valla|Víctor Jara|Álvaro Uribe Vélez|Andrea Dworkin|Semyon Budyonny|
  Theo van Doesburg|Vicente Blasco Ibáñez|Gherman Titov|Ludvig Holberg|Joris-Karl Huysmans|Muhammad Abduh|
  Aleksis Kivi|Sextus Empiricus|Proclus|Madame de Sévigné|Lina Kostenko|Kristen Wiig|Thomas Wolfe|Maria Konopnicka|
  Liev Schreiber|Robert Bellarmine|Arthur de Gobineau|Pierre-Jean de Béranger|Richard Matheson|Murray Rothbard|
  Mercè Rodoreda|Priscilla Presley|Jane Lynch|Valery Bryusov|Charles Péguy|Ferdinand Tönnies|John Belushi|Jakob Böhme|
  Joseph von Eichendorff|Tadeusz Mazowiecki|August Wilhelm von Schlegel|John Carpenter|Henry III|Waris Dirie|Ulfilas|
  Robert Rodriguez|Yusuf al-Qaradawi|Erich von Däniken|Newt Gingrich|George Meredith|Božena Němcová|Brian Mulroney|
  Portia de Rossi|Johan Ludvig Runeberg|Zack Snyder|Posidonius|Cole Porter|Cesare Lombroso|James Naismith|
  Emmanuel Levinas|Seth Rogen|Antoine François Prévost|James Mason|Rupert Everett|Eric Idle|Christiane Amanpour|
  Padmasambhava|Seneca the Elder|Al-Jahiz|Comte de Lautréamont|Athenaeus|George Vancouver|William Wilberforce|
  Sergey Mikhalkov|Alejandro Jodorowsky|Robert Fogel|Asa Akira|Mirza Ghulam Ahmad|Jean Anthelme Brillat-Savarin|
  Bernard-Henri Lévy|Maureen O'Hara|Chinmoy Kumar Ghose|James Hopwood Jeans|Wilhelm Grimm|Chen Shui-bian|Susan Polgar|
  George A. Romero|Baron Munchausen|Oliver Hardy|Jadranka Kosor|Dziga Vertov|Oleksandr Dovzhenko|Fred Zinnemann|
  Paul Thomas Anderson|Otto Weininger|Max Brod|Wilhelm Hauff|Daniel Brühl|Velimir Khlebnikov|Adrien-Marie Legendre|
  Nick Cave|Eric Kandel|Henry VI|Herbert C. Brown|Rauf Denktaş|Merlin|Stanisław Jerzy Lec|Roger Garaudy|A. J. Ayer|
  John Turturro|Oskar Kokoschka|Louis-Antoine de Bougainville|L. Ron Hubbard|Chrysippus of Soli|
  Pierre Choderlos de Laclos|Charlotte Perkins Gilman|Viktor Korchnoi|Manon Roland|Rebecca West|Gertrude Bell|
  Natalie Cole|Jacques Bénigne Bossuet|James Randi|Rodion Malinovsky|Claudian|Iamblichus|Alain Badiou|Margaret Fuller|
  Maurice Barrès|Jamal al-Din al-Afghani|Thomas R. Marshall|Carlos Saura|Pietro Aretino|Joss Whedon|Heather Graham|
  Larry the Cable Guy|Hryhorii Skovoroda|Vegetius|Josef Stefan|Avempace|Gregory of Tours|Jacques Tati|Hans Morgenthau|
  Alfred Hermann Fried|Peter Lorre|Elisabeth of Wied|Friedrich Rückert|Ludwig Uhland|Sarah Ferguson|Thubten Gyatso|
  Francesco Guicciardini|Konstantin Simonov|James Gosling|François-Noël Babeuf|Nick Clegg|Cassiodorus|Danny Kaye|
  John Millington Synge|Adam Weishaupt|Zach Braff|J. G. Ballard|A. J. Cronin|Guillaume de Machaut|Howard Zinn|
  Carl Larsson|Fatema Mernissi|Photios I of Constantinople|Vajiravudh|Emil Nolde|Nikolay Dobrolyubov|Lactantius|
  Pierre Loti|Marie Dressler|Chelsea Clinton|Ninon de Lenclos|Pola Negri|Madeleine de Scudéry|Estelle Harris|
  Peter Finch|Angus Deaton|Charles Spurgeon|Edith Cavell|Claude Lelouch|Mamie Eisenhower|Solomon ibn Gabirol|
  Guy Debord|Eugène Pottier|Maurice Druon|Samantha Smith|Jonah Hill|Theognis of Megara|Denis Fonvizin|Mary Somerville|
  Sławomir Mrożek|Georges Duhamel|Élisée Reclus|Guido van Rossum|Sam Peckinpah|Howard Hawks|Blake Edwards|
  Stefan George|al-Jazari|John Barrymore|Vladimir II Monomakh|Ivan Illich|Matthias Jacob Schleiden|Wilhelm Dilthey|
  Christian Morgenstern|Rasul Gamzatov|John VI Kantakouzenos|Zinaida Gippius|Franka Potente|Jacques Necker|
  Ferenc Gyurcsány|Amílcar Cabral|Jean Giono|Samuel Pepys|Ludwig Börne|Ida Lupino|Vasily Vereshchagin|
  Walther Rathenau|Anthony Minghella|Mungo Park|William Tyndale|Alain Robbe-Grillet|Ryszard Kapuściński|Glenn Gould|
  Alexander Radishchev|Lena Dunham|Hassan al-Banna|Lydia Koidula|Ani Lorak|Mayim Bialik|Anna Karina|Roald Hoffmann|
  Ellen G. White|Alfonso García Robles|Robert Fisk|Apollodorus of Athens|Johnny Carson|Theo van Gogh|
  Christian Lous Lange|Thomas Browne|Albert Uderzo|Frédéric Beigbeder|Nick Vujicic|Marcel Achard|Chaim Herzog|
  Nur Muhammad Taraki|Tirso de Molina|Anton Makarenko|Bob Woodward|Julie Walters|Jimmy Fallon|Mykhailo Hrushevskyi|
  Andy Dick|Louis C.K.|Moncef Marzouki|Alfred Jarry|Gaius Maecenas|Erich von Stroheim|Clemens Brentano|
  Jorge Carlos Fonseca|Magnus Hirschfeld|Barbara W. Tuchman|Beppe Grillo|Pyrrho|Sébastien Le Prestre de Vauban|
  Clément Marot|Adam of Bremen|Dorothy Day|Ethel Merman|Edward Burnett Tylor|Buffalo Bill|Gayatri Chakravorty Spivak|
  Allan Kardec|Sirikit|Julian Huxley|Lennart Meri|Pío Baroja|Udo Jürgens|Apelles|Philolaus|Walter Lippmann|
  Victoria Woodhull|Paul Lafargue|Carol Burnett|Mary-Louise Parker|Nicholas Murray Butler|Fernando Collor|James Mill|
  Étienne Bonnot de Condillac|E. H. Carr|António Egas Moniz|Antonio Tabucchi|Rem Koolhaas|Ludvík Svoboda|Tariq Ali|
  Konstantin Balmont|William Hanna|David Spade|Aaron Sorkin|Antanas Smetona|Carroll Baker|Bulat Okudzhava|
  Erasmus Darwin|Rosalind Russell|Maria Mitchell|Harriet Martineau|Martha Stewart|Johan Huizinga|Henry Wilson|
  Lewis H. Morgan|Andrei Platonov|Han Yu|Ray Kroc|Vasily Shukshin|José Maria de Eça de Queirós|Makoto Shinkai`,
 rare: `Sophocles|Euripides|Aeschylus|Aristophanes|Virgil|Ovid|Horace|Sappho|Plato|Aristotle|Confucius|Sun Tzu|Lao Tzu|
  Omar Khayyam|Hafez|Saadi|Ferdowsi|Murasaki Shikibu|Matsuo Bashō|Giovanni Boccaccio|Petrarch|Niccolò Machiavelli|
  Christopher Marlowe|Ben Jonson|John Donne|Andrew Marvell|Alexander Pope|Samuel Johnson|Henry Fielding|
  Laurence Sterne|Samuel Richardson|Walter Scott|Robert Burns|Elizabeth Barrett Browning|Robert Browning|
  Christina Rossetti|Matthew Arnold|Gerard Manley Hopkins|Wilfred Owen|Rupert Brooke|Siegfried Sassoon|W. H. Auden|
  Dylan Thomas|Ted Hughes|Seamus Heaney|Philip Larkin|Ezra Pound|E. E. Cummings|Wallace Stevens|
  William Carlos Williams|Allen Ginsberg|Jack Kerouac|Charles Bukowski|Henry David Thoreau|Ralph Waldo Emerson|
  Henry Wadsworth Longfellow|Washington Irving|Henry James|Edith Wharton|Willa Cather|Jack London|Upton Sinclair|
  Sinclair Lewis|Theodore Dreiser|Zora Neale Hurston|Ralph Ellison|James Baldwin|Richard Wright|Truman Capote|
  Tennessee Williams|Arthur Miller|Eugene O'Neill|Joseph Heller|Norman Mailer|Saul Bellow|Philip Roth|John Updike|
  Cormac McCarthy|Don DeLillo|Thomas Pynchon|Vladimir Nabokov|Ayn Rand|Alice Walker|Joan Didion|Ursula K. Le Guin|
  Philip K. Dick|Robert A. Heinlein|Orson Scott Card|William Gibson|Octavia E. Butler|Brandon Sanderson|Robert Jordan|
  Patrick Rothfuss|Terry Goodkind|Christopher Paolini|Anne Rice|Bram Stoker|H. P. Lovecraft|Shirley Jackson|
  Dean Koontz|Raymond Chandler|Dashiell Hammett|Patricia Highsmith|Ian Fleming|John le Carré|Graham Greene|
  Evelyn Waugh|P. G. Wodehouse|E. M. Forster|D. H. Lawrence|Joseph Conrad|Somerset Maugham|Daphne du Maurier|
  Dorothy L. Sayers|Muriel Spark|Iris Murdoch|Doris Lessing|William Golding|Anthony Burgess|Kingsley Amis|Martin Amis|
  Julian Barnes|Zadie Smith|Hilary Mantel|Kate Atkinson|Nick Hornby|Helen Fielding|Sophie Kinsella|Marian Keyes|
  Cecelia Ahern|Alexander McCall Smith|Ian Rankin|Val McDermid|Ruth Rendell|P. D. James|Anthony Horowitz|
  Michael Morpurgo|Jacqueline Wilson|David Walliams|Julia Donaldson|Maurice Sendak|Shel Silverstein|Lemony Snicket|
  Kate DiCamillo|Lois Lowry|Madeleine L'Engle|Louis Sachar|Gary Paulsen|S. E. Hinton|Markus Zusak|John Boyne|
  Mark Haddon|Yann Martel|Chimamanda Ngozi Adichie|Chinua Achebe|Wole Soyinka|Ngũgĩ wa Thiong'o|Nadine Gordimer|
  J. M. Coetzee|Naguib Mahfouz|Orhan Pamuk|Elif Shafak|Isabel Allende|Jorge Luis Borges|Julio Cortázar|
  Mario Vargas Llosa|Octavio Paz|Carlos Fuentes|Umberto Eco|Italo Calvino|Elena Ferrante|Primo Levi|Thomas Mann|
  Hermann Hesse|Günter Grass|Bertolt Brecht|Friedrich Schiller|Rainer Maria Rilke|Heinrich Heine|Erich Maria Remarque|
  Patrick Süskind|Marcel Proust|Molière|Voltaire|Jean-Jacques Rousseau|Charles Baudelaire|Arthur Rimbaud|
  Simone de Beauvoir|Guy de Maupassant|Stendhal|Ivan Turgenev|Nikolai Gogol|Alexander Pushkin|Mikhail Bulgakov|
  Boris Pasternak|Aleksandr Solzhenitsyn|Maxim Gorky|Henrik Ibsen|August Strindberg|Selma Lagerlöf|Astrid Lindgren|
  Stieg Larsson|Jo Nesbø|Tove Jansson|Yukio Mishima|Yasunari Kawabata|Kenzaburō Ōe|Lu Xun|Mo Yan|Samuel Beckett|
  George Bernard Shaw|Harold Pinter|Tom Stoppard|Noël Coward|Neil Simon|Edward Lear|Hilaire Belloc|Kenneth Grahame|
  J. M. Barrie|L. Frank Baum|Anna Sewell|Johanna Spyri|Carlo Collodi|Charles Perrault|Mary Norton|Michael Bond|
  Richard Adams|Philippa Pearce|Dodie Smith|Rosamunde Pilcher|Barbara Cartland|Catherine Cookson|Wilbur Smith|
  Clive Cussler|Robert Ludlum|David Baldacci|Harlan Coben|Karin Slaughter|Lisa Gardner|Tana French|Liane Moriarty|
  Kristin Hannah|Celeste Ng|Ann Patchett|Donna Tartt|Jonathan Franzen|Ocean Vuong|Rupi Kaur|Amanda Gorman|Mary Oliver|
  Billy Collins|Carol Ann Duffy|Simon Armitage|Leigh Bardugo|Sarah J. Maas|Rebecca Yarros|Ali Hazelwood|Emily Henry|
  R. F. Kuang|V. E. Schwab|Holly Black|Rainbow Rowell|Jenny Han|Karen M. McManus|Holly Jackson|Andy Weir|Blake Crouch|
  Ernest Cline|Pierce Brown|N. K. Jemisin|Joe Abercrombie|Steven Erikson|Robin Hobb|Raymond E. Feist|David Eddings|
  Terry Brooks|Anne McCaffrey|Mercedes Lackey|Bill Bryson|Richard Dawkins|Carl Sagan|Oliver Sacks|Jared Diamond|
  Simon Sinek|Brené Brown|Ryan Holiday|Eckhart Tolle|Stephen Covey|Daniel Kahneman|Rachel Carson|Jawaharlal Nehru|
  Mahatma Gandhi|B. R. Ambedkar|Swami Vivekananda|Paramahansa Yogananda|Sri Aurobindo|Toru Dutt|Nissim Ezekiel|
  A. K. Ramanujan|Jayanta Mahapatra|Dom Moraes|Keki Daruwalla|Arun Kolatkar|Agha Shahid Ali|Vikram Chandra|
  Upamanyu Chatterjee|Shashi Deshpande|Nayantara Sahgal|Manju Kapur|Chitra Banerjee Divakaruni|Bharati Mukherjee|
  Jeet Thayil|Perumal Murugan|Geetanjali Shree|Banu Mushtaq|U. R. Ananthamurthy|Kuvempu|Shivaram Karanth|
  S. L. Bhyrappa|Vaikom Muhammad Basheer|M. T. Vasudevan Nair|Thakazhi Sivasankara Pillai|O. V. Vijayan|
  Kalki Krishnamurthy|Sujatha|Jayakanthan|Akilan|Bharathidasan|Sri Sri|Gurajada Apparao|Viswanatha Satyanarayana|
  Pu La Deshpande|V. S. Khandekar|Kusumagraj|Shivaji Sawant|Narmad|Zaverchand Meghani|Fakir Mohan Senapati|
  Lakshminath Bezbaroa|Jibanananda Das|Michael Madhusudan Dutt|Bibhutibhushan Bandyopadhyay|Tarashankar Bandyopadhyay|
  Manik Bandopadhyay|Sukumar Ray|Ashapurna Devi|Shirshendu Mukhopadhyay|Samaresh Majumdar|Humayun Ahmed|
  Taslima Nasrin|Nirmal Verma|Mohan Rakesh|Krishna Sobti|Yashpal|Agyeya|Ismat Chughtai|Saadat Hasan Manto|
  Krishan Chander|Rajinder Singh Bedi|Qurratulain Hyder|Firaq Gorakhpuri|Majrooh Sultanpuri|Kaifi Azmi|Jaun Elia|
  Ahmad Faraz|Nida Fazli|Bashir Badr|Rahat Indori|Mir Taqi Mir|Amir Khusrau|Bulleh Shah|Waris Shah|Surjit Patar|
  Shiv Kumar Batalvi|Vikram Sampath|William Dalrymple|Pankaj Mishra|Sonia Faleiro|Anand Neelakantan|Ashok Banker|
  Kavita Kané|Twinkle Khanna|Nandan Nilekani|Raghuram Rajan|Judith Krantz|Jean M. Auel|Debbie Macomber|Kathy Reichs|
  Sue Grafton|Janet Evanovich|Lisa Jewell|Ruth Ware|Shari Lapena|Freida McFadden|Lucy Foley|Alex Michaelides|
  Riley Sager|Dennis Lehane|Jeffery Deaver|Brad Thor|Vince Flynn|Daniel Silva|Hammond Innes|Conn Iggulden|
  Philippa Gregory|Alison Weir|Edward Rutherfurd|James Clavell|Betty Smith|Sue Monk Kidd|Gail Honeyman|Rachel Joyce|
  Norman Vincent Peale|Louise Hay|Don Miguel Ruiz|Wayne Dyer|Tony Robbins|Brian Tracy|Zig Ziglar|John C. Maxwell|
  Cal Newport|Charles Duhigg|Adam Grant|Daniel Pink|Marie Kondo|Héctor García|Jordan Peterson|Steven Pinker|
  Nassim Nicholas Taleb|Michael Lewis|Siddhartha Mukherjee|Atul Gawande|Paul Kalanithi|Tara Westover|Trevor Noah|
  Benjamin Franklin|Thomas Paine|Adam Smith|Darren Shan|Cornelia Funke|Rachel Renée Russell|Mo Willems|Oliver Jeffers|
  Margaret Wise Brown|H. A. Rey|Arnold Lobel|Chris Van Allsburg|Robert Munsch|Allan Ahlberg|Shirley Hughes|
  Raymond Briggs|Quentin Blake|Lauren Child|Michael Rosen|Roger Hargreaves|Wilbert Awdry|Norman Bridwell|
  E. L. Konigsburg|Katherine Paterson|Jerry Spinelli|Scott O'Dell|Wilson Rawls|Sharon Creech|Kwame Alexander|
  Jacqueline Woodson|Brandon Mull|Erin Hunter|Ann M. Martin|Francine Pascal|Gertrude Chandler Warner|Richmal Crompton|
  Arthur Ransome|W. E. Johns|Noel Streatfeild|Hugh Lofting|P. L. Travers|Michael Ende|Erich Kästner|Jostein Gaarder|
  Larry Niven|Dan Simmons|Iain M. Banks|Kim Stanley Robinson|Lois McMaster Bujold|Connie Willis|Ted Chiang|
  Neal Stephenson|Frederik Pohl|Harlan Ellison|Gene Wolfe|Roger Zelazny|Michael Moorcock|Robert E. Howard|
  Edgar Rice Burroughs|Tad Williams|Guy Gavriel Kay|Brent Weeks|Scott Lynch|Naomi Novik|Susanna Clarke|
  Erin Morgenstern|Tamora Pierce|Garth Nix|Diana Wynne Jones|Eva Ibbotson|Lloyd Alexander|Susan Cooper|Alan Garner|
  T. H. White|James Dashner|Kiera Cass|Marie Lu|Marissa Meyer|Tahereh Mafi|Victoria Aveyard|Sabaa Tahir|Angie Thomas|
  Jason Reynolds|Adam Silvera|Becky Albertalli|Stephen Chbosky|Jay Asher|Gayle Forman|Jennifer Niven|E. Lockhart|
  Maggie Stiefvater|Richelle Mead|Alice Oseman|Casey McQuiston|Ana Huang|Lucy Score|Elle Kennedy|Tessa Bailey|
  Abby Jimenez|Christina Lauren|Lauren Asher|Anna Todd|Beth O'Leary|Lisa Kleypas|Julia Quinn|Johanna Lindsey|
  Jude Deveraux|Georgette Heyer|Peter Straub|Grady Hendrix|Susan Hill|M. R. James|Sheridan Le Fanu|Ann Radcliffe|
  Horace Walpole|Charles Kingsley|Anthony Hope|Rafael Sabatini|John Buchan|Lew Wallace|Booth Tarkington|
  Lawrence Durrell|Laurie Lee|Alan Sillitoe|Malcolm Lowry|Ford Madox Ford|Arnold Bennett|John Galsworthy|H. E. Bates|
  Nancy Mitford|Rose Tremain|Pat Barker|Graham Swift|Alan Hollinghurst|Sebastian Faulks|Louis de Bernières|
  David Mitchell|Bernardine Evaristo|Douglas Stuart|Shehan Karunatilaka|Paul Lynch|Damon Galgut|Anna Burns|
  Eleanor Catton|Marlon James|Keri Hulme|Thomas Keneally|Anita Brookner|J. G. Farrell|Paul Scott|James Kelman|
  Howard Jacobson|Paul Beatty|Samantha Harvey|Louise Erdrich|Sandra Cisneros|Julia Alvarez|Viet Thanh Nguyen|
  Min Jin Lee|Yaa Gyasi|Brit Bennett|Ta-Nehisi Coates|Hanya Yanagihara|Jeffrey Eugenides|Michael Cunningham|
  Richard Russo|Wallace Stegner|Larry McMurtry|Louis L'Amour|Zane Grey|John Irving|Pat Conroy|Barbara Kingsolver|
  Audrey Niffenegger|Elizabeth Gilbert|Cheryl Strayed|Jeannette Walls|Frank McCourt|David Sedaris|Jon Krakauer|
  Erik Larson|Laura Hillenbrand|Rebecca Skloot|Susan Sontag|Gertrude Stein|Dorothy Parker|James Thurber|
  Robert Penn Warren|Walker Percy|William Styron|Rita Dove|Ogden Nash|Joyce Kilmer|John Greenleaf Whittier|Amy Lowell|
  Sara Teasdale|Robinson Jeffers|Theodore Roethke|John Berryman|Frank O'Hara|John Ashbery|Sharon Olds|Charles Simic|
  Joy Harjo|Nikki Giovanni|Amiri Baraka|Audre Lorde|Lucille Clifton|Warsan Shire|Lang Leav|John Betjeman|Stevie Smith|
  Edward Thomas|Isaac Rosenberg|Robert Graves|Louis MacNeice|Stephen Spender|Cecil Day-Lewis|Benjamin Zephaniah|
  Roger McGough|Spike Milligan|Pam Ayres|Wendy Cope|Andrew Motion|John Clare|George Herbert|Robert Herrick|Thom Gunn|
  Jackie Kay|Grace Nichols|John Agard|Lemn Sissay|Eavan Boland|Patrick Kavanagh|Paul Muldoon|Novoneel Chakraborty|
  Nikita Singh|Sudeep Nagarkar|Ajay K. Pandey|Christopher C. Doyle|R. K. Laxman|Nirad C. Chaudhuri|Ved Mehta|
  Ruth Prawer Jhabvala|Gita Mehta|Shobhaa De|Namita Gokhale|Manjula Padmanabhan|Githa Hariharan|Kamala Markandaya|
  Bhawani Prasad Mishra|Sarveshwar Dayal Saxena|Dhoomil|Ashok Chakradhar|Kaka Hathrasi|Munawwar Rana|Wasim Barelvi|
  Jigar Moradabadi|Hasrat Mohani|Shakeel Badayuni|Shahryar|Majaz|Makhdoom Mohiuddin|Ahmad Nadeem Qasmi|
  Acharya Chatursen|Vrindavan Lal Verma|Amritlal Nagar|Bhagwati Charan Verma|Jainendra Kumar|Rangeya Raghav|
  Rahi Masoom Raza|Kashinath Singh|Gulshan Nanda|Ved Prakash Sharma|Divya Prakash Dubey|Neelesh Misra|
  Upendrakishore Ray Chowdhury|Leela Majumdar|Buddhadeb Guha|Buddhadeva Bose|Syed Mujtaba Ali|Premendra Mitra|
  Narayan Gangopadhyay|Hemendra Kumar Roy|Shakti Chattopadhyay|Joy Goswami|Nabaneeta Dev Sen|Bani Basu|
  Suchitra Bhattacharya|Bimal Mitra|Samaresh Basu|Shamsur Rahman|Zahir Raihan|Muhammed Zafar Iqbal|Anisul Hoque|
  Jasimuddin|Begum Rokeya|Ishwar Chandra Vidyasagar|Lalon|Ranjit Desai|Narayan Surve|Bahinabai Chaudhari|
  Shanta Shelke|Vinda Karandikar|Mangesh Padgaonkar|Durga Bhagwat|Vyankatesh Madgulkar|G. D. Madgulkar|Narayan Dharap|
  Ratnakar Matkari|Achyut Godbole|Vishwas Patil|Bhalchandra Nemade|Keshavsut|Umashankar Joshi|Pannalal Patel|
  K. M. Munshi|Govardhanram Tripathi|Suresh Dalal|Dhumketu|Raghuveer Chaudhari|Chandrakant Bakshi|Dalpatram|Kalapi|
  D. R. Bendre|Masti Venkatesha Iyengar|V. K. Gokak|Chandrashekhara Kambara|Purnachandra Tejaswi|P. Lankesh|
  Devanur Mahadeva|Vivek Shanbhag|Triveni|Gopalakrishna Adiga|Siddalingaiah|Jayant Kaikini|Kumaran Asan|
  Vallathol Narayana Menon|Changampuzha Krishna Pillai|G. Sankara Kurup|S. K. Pottekkatt|Uroob|P. Kesavadev|
  M. Mukundan|Lalithambika Antharjanam|N. S. Madhavan|Benyamin|Sugathakumari|O. N. V. Kurup|Akkitham|K. R. Meera|
  Paul Zacharia|Sarah Joseph|Punathil Kunjabdulla|Pudhumaipithan|Ashokamitran|Sundara Ramaswamy|Indira Parthasarathy|
  Jeyamohan|S. Ramakrishnan|Bama|Salma|Ki. Rajanarayanan|Thi. Janakiraman|Balakumaran|Charu Nivedita|
  C. Rajagopalachari|Tikkana|Bammera Pothana|Nannaya|Vemana|Kandukuri Veeresalingam|Gurram Jashuva|
  Devulapalli Krishnasastri|C. Narayana Reddy|Yandamuri Veerendranath|Yaddanapudi Sulochana Rani|
  Gudipati Venkata Chalam|Malladi Venkata Krishna Murthy|Kaloji Narayana Rao|Gopinath Mohanty|Sitakant Mahapatra|
  Pratibha Ray|Radhanath Ray|Upendra Bhanja|Gangadhar Meher|Sarala Das|Indira Goswami|Birendra Kumar Bhattacharya|
  Homen Borgohain|Jyoti Prasad Agarwala|Nilmani Phookan|Bhai Vir Singh|Nanak Singh|Gurdial Singh|Puran Singh|Pash|
  Ajeet Cour|Dalip Kaur Tiwana|Mahjoor|Rahman Rahi|Dina Nath Nadim|Shah Abdul Latif Bhittai|Sachal Sarmast|
  Mushtaq Ahmad Yusufi|Patras Bokhari|Bano Qudsia|Ashfaq Ahmed|Umera Ahmed|Nimra Ahmed|Mustansar Hussain Tarar|
  Abdullah Hussain|Ibn-e-Insha|Habib Jalib|Mohsin Naqvi|Wasi Shah|Panini|Patanjali|Kalhana|Somadeva|Ashvaghosha|
  Dandin|Bharavi|Magha|Sriharsha|Laxmi Prasad Devkota|Bhanubhakta Acharya|Parijat|B. P. Koirala|Carl Muller|
  Martin Wickramasinghe|Fatima Bhutto|Kevin Kwan|Tan Twan Eng|F. Sionil José|Nick Joaquin|Éric Rohmer|Lina Wertmüller|
  Gustav Meyrink|Samuel Goldwyn|Frank Wedekind|Alexander Gottlieb Baumgarten|Robert Ley|Baldur von Schirach|
  Dieter Bohlen|Karl Mannheim|Peter Brook|Hans Küng|George Arliss|Lev Gumilev|Matilde Camus|Richard Holbrooke|
  Max Jacob|Milorad Pavić|Leszek Kołakowski|Joseph Dalton Hooker|Gus Grissom|Noah Webster|Ingrid Betancourt|
  Pierre Boulle|Maharishi Mahesh Yogi|César Cui|Aubrey Plaza|Bob Geldof|Alexander Berkman|Ibn Tufayl|Paul Deschanel|
  Ulpian|Charles I, Duke of Orléans|Aulus Gellius|Wallace Shawn|Davy Crockett|Raymond Kurzweil|Dubravka Ugrešić|
  Ruth Gordon|Douglas Hyde|Brian Aldiss|Hélène Cixous|Georges Sorel|Pitirim Sorokin|Lin Yutang|Georg Brandes|
  Emmanuel Petit|Henry de Montherlant|George Burns|Charles W. Fairbanks|Ivan Cankar|Jason Lee|Philipp Scheidemann|
  Otto Jespersen|Gottfried Benn|Andrew S. Tanenbaum|Milutin Milanković|Georg Forster|Else Lasker-Schüler|
  Friedrich Carl von Savigny|Bruno Bauer|Dmitriy Ustinov|Xenocrates|Adolf Erik Nordenskiöld|Władysław Szpilman|
  Peter Bogdanovich|Mike Huckabee|Sergei Dovlatov|Alexander Khalifman|Richard Rorty|Sidonius Apollinaris|
  Paul the Deacon|Simon Cowell|Shōkō Asahara|Endre Ady|Patrick Henry|John Dalberg-Acton, 1st Baron Acton|
  Jérôme Lalande|Uzeyir Hajibeyov|Domingo Faustino Sarmiento|Andrei Voznesensky|Madame de Lafayette|Rosie O'Donnell|
  Ann Coulter|Alphonsus Maria de Liguori|Bruce Campbell|Periander|Edward I of Portugal|John Marshall|Persius|
  Lorenzo Ghiberti|Nizam al-Mulk|Jules Amédée Barbey d'Aurevilly|Karin Boye|Dolley Madison|Nestor the Chronicler|
  Curzio Malaparte|Faxian|Jean-Henri Fabre|Giovanni da Pian del Carpine|William of Rubruck|Amalasuntha|
  Remy de Gourmont|Bourvil|Charles Maurras|Jennette McCurdy|Eduard Uspensky|Dario Argento|Chilon of Sparta|
  Natalie Clifford Barney|Franz Halder|Axel Munthe|Jacques Maritain|Naim Frashëri|Eduard Mörike|Graham Chapman|
  Christoph Schönborn|Vicki Baum|Hrant Dink|Johann Kaspar Lavater|Ralph Nader|Clark Gregg|Cees Nooteboom|
  Errico Malatesta|Clara Barton|Harland Sanders|Eric S. Raymond|Li Si|Milovan Đilas|David Garrick|Felix Salten|
  Orosius|José de Espronceda|Cantinflas|Chris Colfer|Kseniya Sobchak|Peter III of Aragon|Denis I of Portugal|
  János Arany|Benedict Anderson|Tatian|Lorenzo Da Ponte|William Jennings Bryan|John Reed|Schuyler Colfax|
  Epiphanius of Salamis|Monique Wittig|Phillis Wheatley|Andy Samberg|Alain-Fournier|Saul Kripke|Tony Jaa|
  Robert Burton|Émile Bernard|Nathalie Sarraute|Mary Baker Eddy|Théodore de Banville|John Smith|Rosario Dawson|
  Lafcadio Hearn|Lisa Edelstein|Marcus Velleius Paterculus|Friedrich Reinhold Kreutzwald|Peter Christen Asbjørnsen|
  Inca Garcilaso de la Vega|Abraham ibn Ezra|Asima Chatterjee|Adolphe Quetelet|Wilhelm Liebknecht|Amy Klobuchar|
  Rudolf Bultmann|Augustine of Canterbury|William Baffin|David O. Selznick|Hans-Ulrich Rudel|Brian Greene|
  Pope Shenouda III of Alexandria|René Clair|Hans Magnus Enzensberger|Kevin James|Norbert Elias|Cory Doctorow|
  Elisabeth Kübler-Ross|Charles Boyer|Alexander Grin|Isma'il Pasha|Daniel Webster|Julius Fučík|Zelda Fitzgerald|
  Shonda Rhimes|Carl Spitzweg|Gregory Palamas|Marie Under|Henri Troyat|Viktor Shklovsky|Andriyan Nikolayev|
  Taraji P. Henson|Marie Bashkirtseva|Suzanne Vega|Alexandra David-Néel|Elvira Lindo|Caroline Kennedy|Louise Labé|
  Lyudmila Ulitskaya|Marie Leszczyńska|Asia Argento|Nasir Khusraw|David Arquette|Dick Van Dyke|J. Cole|Francesco Redi|
  Karen Armstrong|Eutropius|Rob Zombie|Harold Bloom|Charles M. Schulz|Aaron Nimzovich|Eduard Limonov|Philip Zimbardo|
  Janelle Monáe|Ida B. Wells|Laurie Anderson|Erykah Badu|Columella|Vladimir Propp|Lauren Graham|Eugène Sue|
  Ľudovít Štúr|Ibn al-Nafis|Hideo Kojima|Alan Watts|Bruno Latour|Park Hon-young|Eugene V. Debs|Valerius Maximus|
  Anna de Noailles|Arnaut Daniel|Otto Bauer|Carl Barks|William Caxton|Nikolaus Lenau|Jerzy Stuhr|Theodore II Laskaris|
  Subhash Kak|Frei Otto|Carl Friedrich von Weizsäcker|Charles Ferdinand Ramuz|Robert Walser|Blaise Cendrars|
  Andrey Korotayev|Alma Mahler|Merton Miller|David Irving|Jan Evangelista Purkyně|William Lyon Mackenzie King|CM Punk|
  Jan Christiaan Smuts|Seth Green|Armin Mueller-Stahl|José Sarney|Dmitry Merezhkovsky|Giorgio Agamben|William of Tyre|
  Mir-Hossein Mousavi|Éric-Emmanuel Schmitt|Nicolas Flamel|Aeschines|Martha Nussbaum|Lucía Etxebarria|Fran Drescher|
  Hiram Bingham III|Patrick Pearse|Alain-René Lesage|Critias|Cleanthes|Gerard Way|Michael Psellos|
  Christopher Isherwood|Manuel Castells|Lysias|Antonio Pigafetta|Louis Riel|Aelian|Nikolay Gumilev|John Osborne|
  Fareed Zakaria|Ralph Vaughan Williams|Oksana Zabuzhko|Leonardo Bruni|Hristo Botev|Judah Halevi|Fredric Jameson|
  Frank Darabont|Temple Grandin|Randolph Scott|Anne Applebaum|Russell Brand|Gabriel Byrne|Britt Ekland|Jean Buridan|
  Eliza Orzeszkowa|Djuna Barnes|Appius Claudius Caecus|Kumārajīva|Roger Corman|Cao Pi|Charles Taze Russell|
  Alexander Kielland|Kim Yuna|Branislav Nušić|Jeanne d'Albret|William James Sidis|Nicholas I of Montenegro|
  José López Portillo|Murray Bookchin|Masanobu Fukuoka|Kirsten Gillibrand|Johann Martin Schleyer|
  Coenraad Jacob Temminck|John Zonaras|Lothair III|Matthias Claudius|Traudl Junge|David Strauss|Peter Weiss|
  Christopher Tolkien|James L. Brooks|Wilhelm Raabe|Joseph Cotten|Vsevolod Pudovkin|Roberto Saviano|1st Dalai Lama|
  August Schleicher|Peter Altenberg|Nikolai Marr|Robert Habeck|Viktor Dyk|Árpád Göncz|Antonín Novotný|Lynn Redgrave|
  Jorge Semprún|Eduard Suess|Dimitrie Cantemir|František Palacký|Queen Noor of Jordan|Henry van de Velde|Einhard|
  Francisco de Miranda|Pim Fortuyn|Rachel Corrie|Harold Ramis|Joel McHale|Aulus Cornelius Celsus|Éric Zemmour|
  Betti Alver|Mack Sennett|Julia Margaret Cameron|Katherine Anne Porter|Violeta Parra|Alain|Roseanne Barr|
  Carice van Houten|Erskine Caldwell|Leo Africanus|Vsevolod Garshin|Michel Fokine|Ned Kelly|Bret Harte|
  Leonora Carrington|David Morse|Arianna Huffington|Edward Rydz-Śmigły|Louisa Adams|Alex Haley|Ferenc Molnár|
  Dalton Trumbo|Mary Wortley Montagu|Avvakum|Nicolae Iorga|Mirza Fatali Akhundov|Jens Peter Jacobsen|Burl Ives|
  Ken Saro-Wiwa|Fukuzawa Yukichi|Yaqut al-Hamawi|Julien Green|Valentin Glushko|James Boswell|Thomas Merton|Vātsyāyana|
  Valerie Solanas|Felix Hausdorff|Totò|William Friedkin|RZA|August von Kotzebue|Mihrimah Sultan|Sebastian Brant|
  Tony Hoare|Alexander Sokurov|Peter Greenaway|Ödön von Horváth|Houston Stewart Chamberlain|Johann Nestroy|
  Gottfried August Bürger|Wenceslaus II of Bohemia|Jean-Baptiste Alphonse Karr|Aratus|Philip Kotler|Zygmunt Krasiński|
  Ján Kollár|Isaac Navon|Jacques Hébert|Peter Abrahams|Arto Paasilinna|Mike Epps|John Edwards|Stanisław Wyspiański|
  James Macpherson|Guido Cavalcanti|Camille Paglia|Olivia Munn|Dionysius Exiguus|Olivia Williams|Natalia Goncharova|
  Warren Christopher|Jan Baptist van Helmont|Tobin Bell|Louis Gossett Jr.|Kunal Nayyar|Robert Shaw|
  Ramón María del Valle-Inclán|C. P. Snow|Raymond Radiguet|René Char|Jean Froissart|Corey Taylor|Nurbanu Sultan|
  Ellen Key|George Sanders|Dev Anand|Vincent D'Onofrio|Dimitrios Vikelas|Halide Edib Adıvar|Vojislav Šešelj|
  James Hadley Chase|Pseudo-Dionysius the Areopagite|Marcel Aymé|Scott Carpenter|Poggio Bracciolini|
  Socrates of Constantinople|Alex Jones|David Byrne|Rush Limbaugh|Tyrtaeus|Félicité de La Mennais|James Agee|
  Antoni Grabowski|Hans Sachs|Christian Lindner|Marcel Reich-Ranicki|Hildegard Knef|Angelus Silesius|Ricarda Huch|
  Johann Reuchlin|Brian Kernighan|John Schlesinger|Erwin Panofsky|Milarepa|Johannes R. Becher|E. L. James|
  Georges Feydeau|Apollodorus of Damascus|Ban Zhao|Leslie Howard|Ernst Barlach|Yitzhak Ben-Zvi|Saint Sava|
  Martha Gellhorn|Maurice de Vlaminck|Simon Newcomb|Vytautas Landsbergis|Leonel Fernández|Arrigo Boito|Louise Brooks|
  Theodosius Dobzhansky|Brendan the Navigator|Elliott Smith|John Skylitzes|Gnaeus Naevius|Megasthenes|
  Michiel de Ruyter|Irène Némirovsky|Jacques Rivette|John Desmond Bernal|Fredrika Bremer|Louis Barthou|
  Agnolo Poliziano|Molly Ringwald|Aubrey Beardsley|Edith Nesbit|Kristin Chenoweth|Ben Barnes|Robert Englund|
  Bacchylides|George Fox|Nigel Short|Richard Steele|Afanasy Fet|Lev Shestov|Krysten Ritter|Alcman|Frances Burney|
  Tom Kenny|Barbara Bel Geddes|Andy Kaufman|Agathias|Miroslav Krleža|Sun Myung Moon|Niketas Choniates|Pomponius Mela|
  Yannis Ritsos|Joost van den Vondel|Jiří Menzel|Zosimus|Michael Redgrave|Charles Nodier|Tony Benn|Alexander Payne|
  Ion Luca Caragiale|Sergey Aksakov|Ğabdulla Tuqay|Pavel Florensky|Peter Ackroyd|Wang Anshi|Hara Takashi|Henry Clay|
  Vasubandhu|Silius Italicus|Francis Hutcheson|Marcus Manilius|Jules Romains|Adam de la Halle|Hertha Ayrton|
  Héloïse d’Argenteuil|King Vidor|Alan J. Pakula|Ernst Toller|Annette von Droste-Hülshoff|Ernst Moritz Arndt|
  Ed Sullivan|Thomas Szasz|Heinrich Harrer|Tsangyang Gyatso|William Hague|Berthold Auerbach|Karl Haushofer|
  Johann Gustav Droysen|Alexander Fadeyev|Eric Berne|Eugène François Vidocq|Bent Larsen|Arthur Adamov|
  Nikolai Trubetzkoy|Wilfrid Laurier|René Girard|Maria Dąbrowska|Abba Eban|Stéphane Hessel|Jane Alexander|
  Michel Tournier|Ray Romano|Ed Wood|Kurt Schwitters|Andy Griffith|Anna Gavalda|Charles Trenet|Ephraim Kishon|
  LeVar Burton|Childebert II|Theodoret|Ève Curie|Baz Luhrmann|Julian of Norwich|Lucretia Mott|Bonnie Hunt|
  Michel Butor|Rod Taylor|Crispin Glover|George Brinton McClellan|Giambattista Marino|Antonio Negri|Thomas Friedman|
  Robert Sheckley|Macrobius|David O. Russell|Gregory Bateson|Carlo Gozzi|Mel Ferrer|Sokollu Mehmed Paşa|Ada Negri|
  Hector Malot|Edith Sitwell|Anoushka Shankar|Anna Atkins|Edogawa Ranpo|B. H. Liddell Hart|John Philip Sousa|
  Songtsän Gampo|Marie Laforêt|Theophanes the Confessor|Thomas Nagel|Rainis|Lon Chaney|Novatian|Nonnus of Panopolis|
  Abu al-Faraj al-Isfahani|Gaius|Gopal Krishna Gokhale|Khachatur Abovian|Benjamin of Tudela|Catherine of Valois|
  Lee Iacocca|Maurice Blanchot|Edna Ferber|David Suzuki|Louis Blanc|William Whewell|Giovanni Battista Piranesi|
  Pietro Bembo|Antonín Zápotocký|Agrippa d'Aubigné|W. C. Fields|Donald Crisp|Vinoba Bhave|Elsa Triolet|Tibor Sekelj|
  Bernard Werber|Arnold Zweig|Hugo Ball|James Blake|Bret Hart|Victoria of Baden|Rose Marie|Hermann Broch|
  Nambaryn Enkhbayar|Natascha Kampusch|Ngawang Lobzang Gyatso|Ruth Westheimer|Johann Christoph Gottsched|
  Johann Georg Hamann|Hans-Hermann Hoppe|Johann Peter Eckermann|Maurice de Saxe|Kaspar Hauser|Otfried Preußler|
  Peter Sloterdijk|Benjamin Thompson|Janeane Garofalo|Christine Nöstlinger|Adam Ferguson|Daniel Keyes|
  Lucien Bonaparte|Léon Degrelle|Friedrich List|John Hanning Speke|Athalaric|Henri Michaux|Adalbert of Prague|
  Johan Galtung|Nichiren|Berossus|Mehmet Akif Ersoy|Louis de Bonald|Farah Khan|Adrienne Barbeau|Eleanor H. Porter|
  Vita Sackville-West|H.D.|G. E. M. Anscombe|Hedda Hopper|Amy Lawrence Lowell|Camilla Läckberg|Anna May Wong|
  William Blackstone|James Taylor|George Osborne|Muntadhar al-Zaidi|Auguste Escoffier|Jesse Ventura|Mortimer J. Adler|
  Shane Dawson|James Gregory|Chadli Bendjedid|Daniel O'Connell|Prudentius|Mariano José de Larra|Dositej Obradović|
  Lillian Hellman|Vladimir Sorokin|Ctesias|Diane Ladd|Augusta, Lady Gregory|Panaetius|Yasmina Reza|Chantal Akerman|
  Davíð Oddsson|Milena Jesenská|W. S. Gilbert|Leopoldo Alas|Carlos Mesa|Carl Van Vechten|Frank Leboeuf|William Carey|
  David McCallum|Rainn Wilson|David Lodge|Bob Kane|Karl Polanyi|Ismail Gaspıralı|John Toland|Matthew Gray Gubler|
  Henry Rollins|Pedro Antonio de Alarcón|Jewel|Vasily Aksyonov|Roscoe Arbuckle|Juba II|Phutthaloetla Naphalai|
  Jerzy Kosiński|Mike Leigh|Alphonse Allais|Philip Sheridan|Thomas Reid|Gene Autry|José-Maria de Heredia|
  Alexander Bogdanov|Francis Jammes|Paul Morand|Guillaume IX|Eduard von Hartmann|Ludwig Beck|Cheech Marin|
  Alfred Brendel|Jakob Wassermann|Leslie Lamport|Mario Adorf|Ugo Tognazzi|Friedrich Kellner|Robert Benton|
  Randy Pausch|Richard Armitage|Matthew Gregory Lewis|Johann Christoph Adelung|Pavel Jozef Šafařík|Abbot Suger|
  Alexander Mackenzie|Fazil Iskander|Inayat Khan|María Elena Walsh|Péter Esterházy|Adolf von Harnack|
  Manfred, King of Sicily|Anne Bradstreet|Evgeny Kissin|Rabanus Maurus|Flinders Petrie|Abulfeda|Hugo Gernsback|
  Haing S. Ngor|U Nu|Vazha-Pshavela|A. S. Neill|Ignazio Silone|Adalbert Stifter|Ivana Brlić-Mažuranić|
  Cosmas of Prague|Alejandra Pizarnik|Bernadette Peters|Jitō|Athenagoras of Athens|Caetano Veloso|Eduardo De Filippo|
  Sabino Arana|John Cassian|Robert Harris|Väinö Linna|Thomas Wyatt|John Waters|Pachomius the Great|
  Gaius Julius Hyginus|Baldwin I of Constantinople|Natalya Estemirova|Tite Kubo|Ze'ev Jabotinsky|Atish Dipankar|
  Frontinus|Minna Canth|Henrik Wergeland|Vasile Alecsandri|Robert Badinter|Theophylact Simocatta|
  Joseph Justus Scaliger|Geraldine Ferraro|Charles De Coster|Chaim Topol|Guru Arjan|Thomas Harriot|John Houseman|
  Syed Abul Ala Maududi|Eugène Scribe|John Barth|Columbanus|Victorien Sardou|Gaius Valerius Flaccus|Kara Mustafa Paşa|
  Gnaeus Pompeius Trogus|Andrew Wyeth|Umberto Saba|Henry Winkler|A. H. Tammsaare|Charles of Valois|Savitri Devi|
  Juan Carlos Onetti|Miep Gies|Thomas Jane|Paavo Lipponen|Richard von Krafft-Ebing|Ernst Gombrich|Pandita Ramabai|
  Fritjof Capra|Nino Manfredi|Sonam Gyatso|Richard Avenarius|Radosław Sikorski|D. T. Suzuki|Johann Ludwig Burckhardt|
  Ilse Aichinger|Władysław Tarnowski|Moses Hess|Albrecht von Haller|Anatoly Fomenko|Clement of Ohrid|
  Alfred Thayer Maan|Ellen Terry|Jean Gaston Darboux|Joe Lieberman|Marie Bonaparte|John Hughes|Bahram Chobin|
  Kim Seong-su|Alfred Brehm|Priscus|Jeppe Aakjær|Dacia Maraini|Silas|Marie d'Agoult|Friedrich Heinrich Jacobi|
  Vincent Ferrer|Kōgyoku|Harpo Marx|Donovan|Fabiola of Belgium|Papias of Hierapolis|Fernando Arrabal|G. Stanley Hall|
  Jean-Louis Barrault|Thomas Malory|Burt Young|Stephen Wolfram|Tadeusz Różewicz|Enoch Powell|Lawrence Ferlinghetti|
  Chico Buarque|Sylvia Pankhurst|Theobald I of Navarre|Libanius|Patrick McGoohan|Henri Charrière|Zalman Shazar|
  Liberace|Lothair II of Lotharingia|Naomi Wolf|Genmei|Alexandre Benois|Giacomo Barozzi da Vignola|Theodore Sturgeon|
  Julien Gracq|Věra Chytilová|Charlie Kaufman|Howard Stern|Adam Zagajewski|Alfred Edward Housman|Herodian|
  John Webster|Jonathan Edwards|Vasil Bykaŭ|Johan de Witt|Otto Wille Kuusinen|Chen Duxiu|Terry Eagleton|Irwin Shaw|
  Yakubu Gowon|Matteo Maria Boiardo|John Fante|Adamantios Korais|Michel Aflaq|Ouyang Xiu|George Chapman|
  Dio Chrysostom|Antonio Labriola|Alexandr Yakovlev|Lucy Stone|Gig Young|Ibn Khordadbeh|Laurent Fignon|
  Nicolaus Zinzendorf|Paul von Lettow-Vorbeck|Martin Walser|John Kasich|Gedun Gyatso|Dezső Kosztolányi|Hermann Lotze|
  Wilhelm Müller|Heinrich Barth|Hu Shih|Henry Gray|Friedrich Maximilian von Klinger|Mentor|Hans von Bülow|
  Luitzen Egbertus Jan Brouwer|Olive Schreiner|Miguel Delibes|Conrad Ferdinand Meyer|Conradin|Zachris Topelius|
  Ono no Komachi|Gilad Shalit|Mary Daly|Stefan Wyszyński|Philipp Otto Runge|Musa Cälil|Josip Jelačić|Rudolf Schuster|
  Michael Rosenbaum|Jacque Fresco|Giovanni Battista Riccioli|Epicharmus of Kos|William Thomas Stead|
  Voltairine de Cleyre|Flora Tristan|Martin Andersen Nexø|Mary Kingsley|Joanna Lumley|Aelia Eudocia|Ana Blandiana|
  Radegund|Anita Loos|Patrick Moore|Charaka|Antoine de Rivarol|Phil McGraw|Steve Davis|Mihály Vörösmarty|Stesichorus|
  Simeon Stylites|David Icke|Tom Regan|Longus|David Brin|Stjepan Radić|Bobby Jindal|Virginie Despentes|
  Saffron Burrows|Mike Wallace|Léo Ferré|Tadamichi Kuribayashi|Emilia Pardo Bazán|Nadezhda Mandelstam|Jack Vance|
  Martianus Capella|Benjamin Graham|Carlo Levi|Knud Rasmussen|Susannah York|Joseph Needham|
  Bernard Germain de Lacépède|Georgie Henley|Kevin Sorbo|Sozomen|Celsus|Sun Ra|Josef Dobrovský|Marsilius of Padua|
  Rigas Velestinlis|Valentin Kataev|Cosmas Indicopleustes|Richard Curtis|David Mamet|Panait Istrati|
  Carrie Chapman Catt|Mary the Jewess|Jenny Erpenbeck|Hermann of Reichenau|Sergey Lukyanenko|Adolph Diesterweg|
  Craig Ferguson|Caterina Sforza|Christian Thomasius|Ziya Gökalp|Christian Fürchtegott Gellert|Ivan Yefremov|
  Karl Seitz|István Szabó|Don Rosa|Yonten Gyatso|Franco Battiato|Matt Hardy|Afanasy Nikitin|Venantius Fortunatus|
  Peter Rosegger|Ansgar|Sergio Badilla Castillo|Joaquín Balaguer|Primož Trubar|Jayant Narlikar|Mário de Andrade|
  Herbert Lom|Mart Laar|Norman Finkelstein|Dionysios Solomos|Hanif Kureishi|Pierre Drieu La Rochelle|Zbigniew Herbert|
  Isaac Stern|Julio María Sanguinetti|Gaston Maspero|Charles Taylor|André Grétry|Zoe Kazan|Francisco de Vitoria|
  Carl Jonas Love Almqvist|Lucius Annaeus Florus|Isabella Bird|Peggy Lipton|Ryan Murphy|María Zambrano|Chiara Lubich|
  Anderson Cooper|Adam Oehlenschläger|Marcus Cornelius Fronto|Józef Ignacy Kraszewski|Anna Maria van Schurman|
  Alice Miller|Shulamith Firestone|Álvar Núñez Cabeza de Vaca|Joseba Sarrionandia|Marie NDiaye|Sarah Miles|
  Vincenzo Scamozzi|Saadia Gaon|Mihály Babits|Ahmed Deedat|Norberto Bobbio|Li Yu|William L. Shirer|Ephorus|Ibycus|
  Nicolaus of Damascus|Gene Sharp|Madame d'Aulnoy|Barbara Boxer|Ani DiFranco|Philip José Farmer|Lucien Lévy-Bruhl|
  Judd Apatow|Richard Hammond|Ruy López de Segura|Mylène Demongeot|K’naan|Gaspar Noé|Eddie Cantor|Daniel Goleman|
  Richard Réti|Felix Yusupov|Yasmina Khadra|José Zorrilla|Jacobus de Voragine|Vladimir Arsenyev|Carlo Maria Martini|
  Antonio Cánovas del Castillo|Walter Veltroni|Gary Snyder|Robert Merle|Daniel Bell|John Latham|Arthur Griffith|
  Ljudevit Gaj|Gildas|Dionysius Thrax|Timur Bekmambetov|Jean d'Ormesson|Seth Meyers|Ellen Swallow Richards|
  Geoffrey of Villehardouin|Hartmann von Aue|Daniel Tammet|Chris Patten|Paul Reuter|Adèle Haenel|Golo Mann|
  Andreas Gryphius|Samuel von Pufendorf|Karl Rahner|Markus Wolf|Andrea Petkovic|Barthold Georg Niebuhr|
  Engelbert Humperdinck|Krzysztof Zanussi|Max Ophüls|Michael Hainisch|Dalai Lama 11 Khedrub Gyatso|Georg Herwegh|
  Walter Schellenberg|Julius Wellhausen|Emil Ludwig|Gustav Freytag|Gertrude the Great|Jaron Lanier|
  August von Platen-Hallermünde|Franz Miklosich|Lillian Moller Gilbreth|Gregor Gysi|Anastasius Bibliothecarius|
  Yılmaz Güney|Hrotsvitha|Eddie Jordan|Amanda Palmer|Agnès Jaoui|Chen Kaige|Emma Lazarus|Corinna|Beatrice Webb|
  Suzanne Somers|Alois Senefelder|Géza Gárdonyi|Pherecydes of Syros|Carl Michael Bellman|Helen Thomas|
  Sextus Julius Africanus|Ivan Gundulić|Amy Sedaris|Jimmy Hoffa|Robert Desnos|Vittoria Colonna|Rue McClanahan|
  Valérie Trierweiler|Fred Vargas|Adrian Năstase|Amber Tamblyn|Sarah Kane|Claudio Magris|Eudokia Makrembolitissa|
  Pope Dionysius of Alexandria|James Connolly|Erlend Loe|Mas Oyama|Vladimir Nemirovich-Danchenko|Craig T. Nelson|
  Pierre Larousse|Émile Augier|John Vanbrugh|Elizabeth Strout|Robert Anton Wilson|William of Malmesbury|Dee Wallace|
  Tim Rice|Robert Silverberg|Jonathan Littell|Asa Gray|Eleanor Farjeon|Gaius Lucilius|Rita Lee|Nigella Lawson|
  Basilios Bessarion|Dulce María|Carl Bernstein|John of Ávila|Marilyn vos Savant|Jeremy Brett|Martin Seligman|
  Étienne Cabet|Morris|Joop den Uyl|Shihab al-Din Suhrawardi|Pietro Pomponazzi|Sait Faik Abasıyanık|Art Buchwald|
  George Gissing|China Miéville|Hitoshi Ashida|Olaus Magnus|Charles Bell|Christiane Taubira|Arnobius|
  C. Northcote Parkinson|Santiago Rusiñol i Prats|Kathy Acker|Mazie Hirono|Franz Mehring|Sima Guang|
  Karl Richard Lepsius|Raoul Walsh|David Johnston|James Hilton|Mohsen Makhmalbaf|Maria Schell|Henri Verneuil|
  Margarethe von Trotta|Charles Marie de La Condamine|Kurt Eisner|Caroline Matilda of Great Britain|Wolfgang Borchert|
  Thea von Harbou|Bruno Taut|Jorge Guillén|Ric Flair|Romano Guardini|Eleanor Marx|Georg Heym|Shintarō Ishihara|
  Hermann Bahr|Viktor Suvorov|Jeremias Gotthelf|Nikephoros I of Constantinople|Valery Larbaud|Rudolf Erich Raspe|
  Johann Matthäus Bechstein|Tōru Takemitsu|Bronisław Geremek|Jiří Wolker|Albert Cohen|Charles Bonnet|
  Harriet Taylor Mill|Aisha Tyler|Irshad Manji|Stephen Foster|Princess Märtha Louise of Norway|Edwin Arnold|
  Jaan Kross|Edgar Faure|Ryan Nelsen|Per Olov Enquist|Jack Klugman|Jean-Claude Pascal|Aristarchus of Samothrace|Arion|
  Zofia Nałkowska|Jean Rostand|Tristan Corbière|František Kupka|Theano|Jean-Marie Lustiger|Greg Bear|
  Elizabeth Garrett Anderson|Marcos Pontes|John Philoponus|Catherine Tate|Candace Cameron Bure|John C. Frémont|
  Mabel Normand|Dora Maar|Princess Stéphanie of Belgium|Ding Ling|Ida Tarbell|Sophia Tolstaya|Shulamit Aloni|
  Austen Henry Layard|Magda Szabó|Meg Cabot|Sir Henry Rawlinson, 1st Baronet|Mary McCarthy|István Széchenyi|
  Jean Gerson|John Russell Hind|Bill O'Reilly|Hussein-Ali Montazeri|King Camp Gillette|Óscar Carmona|Indro Montanelli|
  Alessandro Allori|Robert Christgau|Calouste Gulbenkian|Belisario Betancur|Mohamed Boudiaf|Evelyn Beatrice Hall|
  Theodore Beza|A. E. van Vogt|Michael Lonsdale|Lois Maxwell|Ichiyō Higuchi|Rhea Perlman|Saskia Sassen|Hayley Kiyoko|
  Francis Scott Key|Philippa Foot|Janet Jagan|Bessie Love|Erland Josephson|David Starr Jordan|Juhani Aho|
  Anthony de Mello|John Wesley Powell|Emmanuel Mounier|Ram Khamhaeng|Heliodorus of Emesa|Guru Ram Das|
  Abubakar Tafawa Balewa|Pu Songling|Vincent d'Indy|Renny Harlin|Péter Nádas|António de Spínola|Al Franken|
  Meša Selimović|Percy Fawcett|Bernal Díaz del Brawl|William Morris Davis|Du Mu|Jack Welch|Samir Amin|
  Bernardino of Siena|Alberto Granado|Abu'l-Fazl ibn Mubarak|Lee Ranaldo|Walter Pater|Sergei Ivanovich Taneyev|
  William Beveridge|Yurii Andrukhovych|Juan Goytisolo|Yury Olesha|Avan Jogia|Antony Beevor|Eugene Kaspersky|Wace|
  Boris Kolker|Emanuel Geibel|Hardy Krüger|Victoria Ocampo|Dominik Duka|Erich Auerbach|Felix Steiner|Callisthenes|
  Bruno Bettelheim|Erich Fried|Dalai Lama 10 Tsultrim Gyatso|Ellie Kemper|Rudolf Hilferding|Otto Strasser|
  Joachim Meisner|André Vingt-Trois|Karl Lehmann|Katja Riemann|Carl Peter Thunberg|Ermanno Olmi|
  Jean Charles Léonard de Sismondi|Hans Urs von Balthasar|John Hay|Angela Gossow|Jean-Claude Brialy|Gilles Binchois|
  Gabriel Bonnot de Mably|Julia Ward Howe|Helen Suzman|Alois Jirásek|Gottfried von Strassburg|Lucius Accius|
  Pavel Kohout|Timothy Garton Ash|Common|Auguste Mariette|Roger Casement|Eugene Levy|Bruno of Cologne|Go-Toba|
  Malalai Joya|Carlo Carrà|Ágnes Heller|Ally Sheedy|Marlene Dumas|Frances Perkins|Caesar Baronius|Avetik Isahakyan|
  Pekka Haavisto|Kostis Palamas|Meg Tilly|Ben Hecht|Will Eisner|Glenn Beck|Karel van Mander the Elder|
  Francis Beaumont|Francisco Ayala|Ben McKenzie|Mihály Károlyi|Wil Wheaton|Sonia Rykiel|Tony Buzan|Edward Whymper|
  Artie Shaw|Jessica Jung|Jane Jacobs|Delmira Agustini|Vera Zasulich|William A. Wellman|Bruce Chatwin|Yōzei|
  Bruce Sterling|Peter Shaffer|Ray Harryhausen|Vladimir Shatalov|Zelimkhan Yandarbiyev|Brad Garrett|Facundo Cabral|
  Danny McBride|Simon Sebag Montefiore|Sulpicius Severus|Marcus Minucius Felix|Peter Coyote|Kenneth Clark|Ibn Hawqal|
  Jean Moréas|Jean François Paul de Gondi|Howard Fast|Theopompus|Mick Foley|Anne Hutchinson|Matteo Bandello|
  Philipp Mainländer|Paul Gerhardt|Tod Browning|Friedrich Ludwig Jahn|Friedrich de la Motte Fouqué|Rudi Dutschke|
  Gustav Noske|William Stern|Ludwig Büchner|Alexander Kluge|Rose Ausländer|Ira Gershwin|Nicholas Negroponte|
  Michael Powell|Neil Jordan|Damiano Damiani|John Barrowman|Colmar Freiherr von der Goltz|
  Gotthelf Fischer von Waldheim|Reinhard Marx|Adolf Bastian|Richard Walther Darré|George Akropolites|Erika Mann|
  Ferdinand Raimund|Friedrich Adler|Israel Zangwill|Cosima Wagner|Lyudmila Petrushevskaya|Sri Krishnadevaraya|
  Mervyn LeRoy|Egon Friedell|Hans Martin Sutermeister|Svetozar Gligorić|Heinrich Wölfflin|Arkady Gaidar|Arnold Wesker|
  Jeanette Jerome|Jacques Paul Migne|Bernardo Atxaga|Bedřich Hrozný|Adelard of Bath|Oscar Montelius|Lilya Brik|
  Felix von Weingartner|Remedios Varo|Jack Williamson|Manuel Vázquez Montalbán|Jacopone da Todi|Juliette Récamier|
  Ethel Smyth|Álvaro Cunhal|Maria Shriver|Wanda Sykes|Annette Kellermann|Lyudmila Alexeyeva|Elizabeth Magie|
  Nikola VII Zrinski|George Lakoff|Paul Adelstein|P. G. T. Beauregard|James Ussher|Vladislav Volkov|Robert Maxwell|
  James May|Ouida|Teófilo Braga|Joanna Russ|Koo Hye-sun|Virginia Satir|Philippe Sollers|William Laud|Thomas E. Dewey|
  Bethany Hamilton|Renée Vivien|Norma Aleandro|Kálmán Mikszáth|Lynne Cheney|Emily Carr|Gerald Gardner|Adam Schiff|
  Vladimir Bartol|Dámaso Alonso|Georgi Markov|Mark Eyskens|Jake LaMotta|Giorgio Bassani|Fernando Fernán Gómez|
  Marko Marulić|Ralph Bakshi|Douglas Hofstadter|Jan Guillou|Guru Angad Dev|Christian Krohg|Giambattista della Porta|
  Michael Dummett|Philo of Byzantium|Eunapius|David Koepp|Jan Potocki|Saint Remigius|Ibn Jubayr|Paul Mazursky|
  Harvey Williams Cushing|Antoine Arnauld|Rodolphe Töpffer|Lluís Llach|Gary Gygax|Robert Siodmak|Henri Murger|
  Louis de Geer the Elder|Carl Friedrich Philipp von Martius|Robert Hübner|Eduardo Mendoza Garriga|
  Arthur Moeller van den Bruck|Anton Praetorius|Kurt Koch|Karl Heinrich Ulrichs|Jean Ferrat|Helen Wills|
  Eduard Hanslick|Constanze Mozart|Mario Bava|Ursula Karven|Jamphel Gyatso|Kelzang Gyatso|Nicolai Hartmann|
  Karl Gutzkow|Johannes Tauler|Kirill Moskalenko|Coluccio Salutati|Johann Peter Hebel|Charles Wilkes|
  J. Michael Straczynski|Zenodotus|Anatole Litvak|Jean-Baptiste Tavernier|Leszek Engelking|Johan Vilhelm Snellman|
  Gianni Vattimo|Wilhelm Weitling|Albert Lortzing|Adam Michnik|David Duke|Michael Ignatieff|Henry Fairfield Osborn|
  Abel Pacheco|Sibilla Aleramo|R. A. Salvatore|Femke Halsema|Mateo Alemán|Almeida Garrett|Samuel Fuller|Euhemerus|
  Parvin E'tesami|Katie Couric|Ken Wilber|Gheorghe Zamfir|Ion Creangă|John Bowring|Richard Cobden|Vincent Schiavelli|
  Miranda July|Milton H. Erickson|Vanderlei Luxemburgo|Debbie Allen|John of Salisbury|Tin Ujević|Siri Hustvedt|
  Joe Haldeman|Santiago Carrillo|Gloria Vanderbilt|Olga Bergholz|Claude Perrault|Donna Leon|Juana de Ibarbourou|
  Margaret Bourke-White|Lukas Moodysson|C. J. Cherryh|Thietmar of Merseburg|Moa Martinson|Nina Berberova|Manuel Fraga|
  Asmaa Mahfouz|Yvette Cooper|Fernán Caballero|Robin Cook|Lucas Radebe|Jeff Lindsay|Sami Frashëri|Menander Protector|
  Philippe Soupault|Neil Peart|Carl Andre|Nicola Abbagnano|Russ Meyer|Jules Breton|Shawn Wayans|Aimo Cajander|
  Nathanael West|Ari Þorgilsson|Adem Demaçi|Sándor Kőrösi Csoma|Francesco Maria Piave|John Evelyn|Marilyn Waring|
  Philodemus|Joseph Losey|Gertrude Jekyll|Bogd Khan|Arne Næss|Donald Barthelme|Huineng|Pierre Gamarra|Jerry Siegel|
  David D. Friedman|Gerard of Cremona|Claribel Alegría|Alain of Lille|William Auld|Annemarie Schimmel|
  Detlev von Liliencron|Robert Brasillach|Georges Courteline|Karlheinz Deschner|Antonio Inoki|
  Prince Louis of Battenberg|James Roday Rodriguez|Hermann Sudermann|Erwin Piscator|William Dieterle|Per Petterson|
  Carl Djerassi|Ida Laura Pfeiffer|Baburam Bhattarai|Richard Dehmel|Eugen Dühring|Hugo Münsterberg|Manfred Rommel|
  Engelbert Kaempfer|Max Klinger|Mario Soldati|Leo von Klenze|Dietrich Eckart|Jacob L. Moreno|Ernst Jandl|
  Theodor Körner|Heimito von Doderer|Joy Adamson|Salomon Gessner|Thespis|Rudolf Rocker|Ferdinand Freiligrath|
  Adolph Freiherr Knigge|Kim Gordon|Jovan Dučić|Angie Stone|Lewis Gilbert|Yevgenia Ginzburg|Art Spiegelman|Max Linder|
  György Konrád|Aelius Donatus|Achilles Tatius|Anton Delvig|Bill Richardson|Justin Hartley|Jens Fink-Jensen|
  Ruth Chatterton|Isabella Beeton|Jules Lemaître|Karel Reisz|Yekaterina Dashkova|Angelica Balabanoff|Fernando Savater|
  Candace Bushnell|John Lyly|Liutprand of Cremona|Hannah Szenes|Anne Catherine Emmerich|
  Sophia de Mello Breyner Andresen|Sandra Bernhard|Courtney Thorne-Smith|Isabelle Eberhardt|Diablo Cody|
  Beryl Bainbridge|Janice Dickinson|Marlène Jobert|Roy Chapman Andrews|Barbara Barrie|Pauley Perrette|Isabel Coixet|
  Anna Laetitia Barbauld|Valentinus|Hella Haasse|Jean de Joinville|Al-Maqrizi|Anacletus II|Mustafa Balel|
  Pierre Alechinsky|Stanisław Konarski|Edward Burns|George Whitefield|Aspazija|Leigh Brackett|Pacuvius|
  Geraldine Brooks|Anthony Quayle|Susan Strasberg|Radclyffe Hall|Halina Konopacka|Ryan White|Annie M.G. Schmidt|
  Felicia Day|Maria Gripe|Fay Weldon|Germaine Dulac|Alice Hamilton|Brit Marling|Milan Hodža|Catherine Breillat|
  Franco Alfano|Leandro Fernández de Moratong|Mary McLeod Bethune|David S. Goyer|William Heinesen|
  Abu al-Ghazi Bahadur|Francisco Morazán|Georgios Pachymeres|Dunstan|Pierre d'Ailly|Neale Donald Walsch|
  Jean-Charles de Borda|Frans Sammut|Epimenides of Crete|Barbara Ehrenreich|Carol Gilligan|Aulus Hirtius|Al-Nasir|
  Đorđe Balašević|Corrado Alvaro|Francisco Jiménez de Cisneros|Alain Mabanckou|Masaru Ibuka|Eric Bogosian|
  Eugène Fromentin|Christos Sartzetakis|Ron Moody|Lucio Fulci|Francis Younghusband|Anne Wiazemsky|Henri de Lubac|
  Comtesse de Die|Pyotr Vyazemsky|Nitobe Inazō|Jakob Michael Reinhold Lenz|Jan Olszewski|Elisabeth Förster-Nietzsche|
  Jack Warner|James M. Cain|Kitarō Nishida|Heiner Müller|Victor Klemperer|Rochus Misch|Alice Schwarzer|
  Alice Herz-Sommer|Georg Kaiser|Alfred Andersch|Christian Dietrich Grabbe|Ernst Curtius|Gerda Lerner|
  Mikhail Pavlovich Shishkin|Carl Ditters von Dittersdorf|Alexander von Zemlinsky|Stefan Heym|Matthias Erzberger|
  Egon Erwin Kisch|Christiane F.|Johannes Trithemius|Joseph von Hammer-Purgstall|Maria Antonia Walpurgis of Bavaria|
  Heinrich von Treitschke|Friedrich August Wolf|Paulinus of Nola|Johann Jakob Bachofen|Alexander Agassiz|
  Casimir Delavigne|Daína Chaviano|Emanuel Schikaneder|Rudolf Arnheim|Vilhelm Thomsen|Yuan Mei|Mina Witkojc|
  Mumia Abu-Jamal|Salima Ghezali|Carl Schurz|Annemarie Schwarzenbach|Bart D. Ehrman|Alexander Bestuzhev|Leah Goldberg|
  Didymus the Blind|Geraldine Farrar|Danica McKellar|Rita Mae Brown|Anton Reicha|Gustave Charpentier|
  Philippe de Vitry|Titus Pomponius Atticus|Pete Doherty|Hiromi Kawakami|William Walker|Jehan Sadat|Ian Kershaw|
  Joseph Butler|Ricardo Bofill|Henriett Seth F.|Daniel Burnham|Hélène Grimaud|Anne Desclos|Zecharia Sitchin|
  Zeb-un-Nisa|Johann Friedrich Overbeck|Abel Ferrara|Andreu Nin|Charles de Freycinet|Dawn French|Jean Marsh|
  James Blish|Yves Bonnefoy|Corinne Griffith|Linda Maria Baros|Patricia Wettig|Rebecca Mader|Joanna Angel|
  Olha Kobylianska|Tracy Chevalier|Louise Bryant|Abraham Cowley|Peter Benchley|Vera Panova|Harry Shearer|
  Stephen Baxter|Marie Corelli|Sarah Kirsch|Pippa Middleton|Valerie Harper|Ninette de Valois|
  Michael Morris, 3rd Baron Killanin|Dom DeLuise|Sisebut|Adam Asnyk|Feofan Prokopovich|Antoine Destutt de Tracy|
  Perez Hilton|Eric Kripke|Bjørn Lomborg|Northrop Frye|Robert Culp|Aelius Aristides|Prince Philippe, Count of Paris|
  Thomas of Celano|Jean Mabillon|Muhammad Asad|Atahualpa Yupanqui|Antoine Thomson d'Abbadie|Ambrose Burnside|
  Mike Gravel|Karel Jaromír Erben|Adam Czartoryski|Jean Chapelain|Sebastiano Serlio|Gennadiy Aygi|
  Seymour Martin Lipset|Thomas Middleton|Edward Schillebeeckx|Aleksandr Aleksandrov|Bernardino de Sahagún|
  Adam Olearius|Renaud|Miloš Crnjanski|Rickard Sandler|Janosch|Gustav Schwab|Hamza Hakimzade Niyazi|Thomas Abbt|
  Juliane Koepcke|André Gorz|Aldo Fabrizi|Ann Druyan|Siegfried Kracauer|Carl Vogt|Franz Oppenheimer|Franz Rosenzweig|
  Constantin von Tischendorf|Matvei Zakharov|Miguel Torga|Gustav Landauer|Friederike Mayröcker|Paul Watzlawick|
  Nennius|Jean Ziegler|Pavel Bazhov|Richard Hakluyt|Hugo Riemann|Johann Most|Jim Beaver|Christian Kracht|
  Albert O. Hirschman|David Ogilvy|Anita Bryant|Tom Conti|Issei Sagawa|Lana Wood|Abd al-Aziz Ibn Baz|Abbie Hoffman|
  Johann Jakob Bodmer|Cheryl Ladd|Norbert of Xanten|Claude Cahun|George Tabori|Ahmet İzzet Furgaç|Julien Benda|
  Émile Littré|Sara Lidman|Mary Renault|Nancy Meyers|Lady Caroline Lamb|Penelope Lively|Andre Norton|Táhirih|
  Antoine Busnois|Chelsea Handler|Elizabeth Fry|Clara Morgane|Álex de la Iglesia|Erinna|Wolfgang von Kempelen|
  Emilie Autumn|Krystyna Janda|Felicia Hemans|Rosalía Arteaga Serrano|Emma Andiyevska|Viveca Lindfors|Dorothy Allison|
  Francesca Caccini|John Scalzi|Michael Foot|Alex D. Linz|Isaac Titsingh|Justine Greening|Linn Ullmann|
  Egill Skallagrímsson|Quim Monzó|Thomas S. Monson|Kristi Yamaguchi|Louise-Victorine Ackermann|Katie Price|
  Jean Webster|Amerie|Uri Avnery|Margaret Drabble|Iris Chang|Eva Dahlbeck|Marie-France Pisier|Cornelia|Saint Naum|
  Ahmet Tevfik Okday|J. Allen Hynek|Christian Rakovsky|Brandon T. Jackson|Marguerite Durand|Charles Wesley|
  Gaetano Mosca|Zsigmond Móricz|Jean Metzinger|Wei Jingsheng|Thomas Dekker|Gaius Asinius Pollio|Oscar Hammerstein II|
  Russell Means|Inger Christensen|Justus Lipsius|Josef Škvorecký|Tom Green|Quintus Tullius Cicero|Mamoru Oshii|
  Giuseppe Giacosa|Theodore of Mopsuestia|Vincas Kudirka|Ahmad ibn Rustah|Amadou Hampâté Bâ|Tom Robbins|Dorothea Dix|
  Julius Firmicus Maternus|Bernie Taupin|Yacine Kateb|Juliette Adam|Rick Warren|Bruce Schneier|Olga Rozanova|
  Elin Wägner|Spencer Fullerton Baird|Jaufré Rudel|Kálmán Kalocsay|Sonja Lang|Gaius Cornelius Gallus|Walter Bonatti|
  Jurij Brězan|Peter Cornelius|Theodor Nöldeke|Ferdinand Christian Baur|Gustav Hermann Nachtigal|Bernhard Grzimek|
  Abraham a Sancta Clara|Elisabeth of the Palatinate|Ritwik Ghatak|Innokenty Annensky|Paolo Bacigalupi|
  Wilhelm Filchner|Alma Karlin|Alberto Lattuada|Emin Paşa|Jef Raskin|Erich Mühsam|Egon Bahr|Paul Henreid|Leo Perutz|
  Oriol Junqueras|Johann Mattheson|Arnold Bax|Gleb Uspensky|Gershom Scholem|Alice Babette Toklas|Corrie ten Boom|
  Anyte of Tegea|Matthew Fontaine Maury|Claudia Christian|Leah Remini|Antoine-Henri Jomini|Maximus Planudes|
  Camilla Collett|Sébastien Japrisot|Ennio Flaiano|Reid Hoffman|Alice Bailey|Aino Kallas|AnnaLynne McCord|
  Kathy Ireland|Alexandra Marinina|Salo Flohr|Rose Cleveland|Adrienne Clarkson|Rebecca Latimer Felton|Liza Marklund|
  Marianne North|Denise Levertov|Farkas Bolyai|Vera Figner|Sandra Milo|Anne Marie Louise d'Orléans|
  Al-Khalil ibn Ahmad al-Farahidi|Li Shangyin|Max Aitken, 1st Baron Beaverbrook|Sidney Webb|Arsen Kotsoyev|
  Oleguer Presas|Salmaan Taseer|Fanny Crosby|August Šenoa|Mara Wilson|Jerzy Andrzejewski|Stan Winston|
  Kristen Johnston|Anna Leonowens|Kirsten Vangsness|Georg Henrik von Wright|Emil Aarestrup|Étienne Jodelle|
  Adalet Ağaoğlu|Julius von Payer|Benedetto Marcello|Rupert Sheldrake|M. N. Roy|Julian Fellowes|DBC Pierre|
  Notker the Stammerer|Henry Mintzberg Storch|Hosius of Corduba|Đura Jakšić|Mariano Azuela|Titu Maiorescu|Dicaearchus|
  Tim Russ|Arthur Tedder, 1st Baron Tedder|Antiphanes|Danielle Mitterrand|Philip Massinger|Vilayanur S. Ramachandran|
  Emperor Gaozong of Song|Fulcher of Chartres|Elizabeth von Arnim|Arno Schmidt|Johann Gottfried Seume|Jacob Cats|
  Paul Johnson|Khushal Khan Khattak|Tadeusz Borowski|Philipp Bouhler|Bob Rafelson|Hermann von Keyserling|Paul Wegener|
  Robert Bolt|Fritz Reuter|Robert Menasse|Bernhard Wicki|Willi Hennig|Johann Adam Schall von Bell|Loriot|
  Paula von Preradović|Rahel Varnhagen|Friedrich Albert Lange|Johann Heinrich Voss|Kondraty Ryleyev|Guido von List|
  Maria von Trapp|Ludwig Anzengruber|Hermann Paul|Konrad Duden|Antipater of Sidon|Yuki Kajiura|Etty Hillesum|
  Zeng Guofan|Nikolay Danilevsky|Timaeus of Locri|Aubrey de Grey|Annie Dillard|Ferdinand Hiller|
  Georg Ritter von Schönerer|Karl Leonhard Reinhold|Dean Reed|Johannes Itten|Ammonius Hermiae|Henry Cabot Lodge|
  Marlen Haushofer|Moses the Black|Bedivere|Alma Reville|Leopoldo Lugones|André Kertész|Anna Louise Strong|
  Sylvie Testud|Liberty Hyde Bailey|Clarence Zener|Mongo Beti|Zülfü Livaneli|Abu al-Hariri|Anne Perry|Peter Eisenman|
  Calpurnia|Connie Stevens|Ismail al-Azhari|Vesna Parun|Mary Parker Follett|Grażyna Bacewicz|Gérard Genette|
  Margaret Mazzantini|Kazimierz Nowak|A. R. Penck|Masaru Emoto|Ivan Meštrović|Rita|Vladimir Kovalyonok|Kerstin Ekman|
  Charlaine Harris|Lee Chang-dong|Emmanuelle Arsan|Izumi Shikibu|V. C. Andrews|Isabelle Carré|Felice Romani|
  Alice Bradley Sheldon|Isser Harel|Octavian Goga|Caecilius Statius|Saint Cyril the Philosopher|Naoki Urasawa|Saigyō|
  Immanuel Velikovsky|Abraham ibn Daud|Bo Carpelan|Wadih Saadeh|James Bryce, 1st Viscount Bryce|
  Gaspar Melchor de Jovellanos|Brassaï|Sergey Gorshkov|Aksel Sandemose|Henry Howard, Earl of Surrey|Margarita Aliger|
  Mechthild of Magdeburg|Timaeus|Milena Pavlović-Barili|Elisaveta Bagryana|Ignacy Daszyński|Jean Améry|
  Futabatei Shimei|Michael S. Hart|Alexander Gode|Paul Otlet|Fran Lebowitz|Ibn Khallikan|Michael Stifel|
  Henryk IV Probus, Duke of Wrocław|Helen Jacobs|Sebastian Haffner|Walter Hasenclever|Georg Ebers|Johannes Althusius|
  Elisabeth Noelle-Neumann|Günter Eich|Hermann Burmeister|Karl Theodor von Dalberg|Roberta Williams|Jernej Kopitar|
  Johannes Mario Simmel|Glauber Rocha|Marianne Hainisch|Esther Vilar|Hannah More|August Kubizek|Clemens Krauss|
  Johann Bernhard Basedow|P. K. Koshevoĭ|Robert Stolz|Eduard Zeller|Robert Cailliau|Henry Koster|Carl Gustav Carus|
  Winona LaDuke|Michael Attaleiates|Akosua Busia|Karl Christian Friedrich Krause|Karl Lachmann|Siegfried Wagner|
  Gitta Sereny|C. N. Annadurai|Karl Philipp Moritz|Heinrich Hoffmann|Judith Kerr|Paddy Chayefsky|
  Ferdinand Georg Waldmüller|Saint Gall|Jacqueline Susann|Imany|César Aira|David Gemmell|Hydatius|Muhsin al-Ramli|
  Jan Karski|Widukind of Corvey|Edith Durham|Neal Cassady|Olivier Weber|Antjie Krog|Janis Ian|Sam Brownback|
  Deborah Lipstadt|Busy Philipps|Lauren Conrad|Tatyana Tolstaya|Evgeny Shvarts|Praxilla|Kate Greenaway|Jozef Tomko|
  Paul Scheuring|Sophie Calle|Laura Marx|Tim O'Reilly|Fatou Diome|Maj Sjöwall|Françoise d'Eaubonne|
  Laonikos Chalkokondyles|Pattie Boyd|Alexandros Papadiamantis|Susanna Agnelli|Cai Yan|Vizma Belševica|Ram Dass|
  Israel Kirzner|Zuhayr|Derek Jarman|Graham Hancock|Giulio Angioni|Harry Morgan|Roman Ingarden|Antiochus Kantemir|
  Feng Menglong|Yoko Tawada|L. Sprague de Camp|Usama ibn Munqidh|Gioachino Greco|Menippus|Catherine de Bourbon|
  Sarah Fuller Flower Adams|John Julius Norwich|Nodar Dumbadze|Edvard Kocbek|Cao Yu|Paolo Soleri|Albert of Aix|
  Jean Bodel|George Mikes|Walter Andreas Schwarz|Bernhard Kellermann|Otto of Bamberg|Simon Dach|Charles Koechlin|
  Johannes Bobrowski|Hans Pfitzner|Karl Valentin|Gertrud von Le Fort|Rosa von Praunheim|Günther Anders|Kuno Fischer|
  Emeric Pressburger|Pupi Avati|Edith Hamilton|Günter Wallraff|Guan Hanqing|Franz Xaver von Baader|Andre Gunder Frank|
  Günther Rall|Oskar Maria Graf|Zlata Filipović|Abraham Gotthelf Kästner|Paul Graham|Nikolaus Pevsner|
  Oswald von Wolkenstein|Yury Vlasov|Ignaz von Döllinger|Karl Otfried Müller|Marie Luise Kaschnitz|Maurice Benyovszky|
  Daniel Solander|Johann Wilhelm Ludwig Gleim|Ramón de Campoamor|Arno Holz|Denis de Rougemont|
  Johann Jakob von Tschudi|Zeno of Verona|Aristides de Sousa Mendes|Galaktion Tabidze|Ulrich Seidl|
  Minamoto no Sanetomo|Terpander|Marcel L'Herbier|Russell Kirk|Francisco de Sá de Miranda|Adomnán|Johann Hermann|
  Ibn al-Farid|Fazu Aliyeva|Abd al-Latif al-Baghdadi|Abd ar-Rahman al-Bazzaz|Manuel de Arriaga|Robert Kirkman|
  George Seaton|Érik Orsenna|Rosa Liksom|Lanfranc|Aratus of Sicyon|Yrsa Sigurðardóttir|Mara Santangelo|
  Nadine Trintignant|Wanda Wasilewska|Vera Inber|John Morley|Frédéric Mitterrand|Sulpicia|Veronica Franco|
  Marie-Claire Blais|Dick Francis|Arnošt Lustig|Al-Mu'tamid ibn Abbad|Viivi Luik|Nancy Kress|David Foenkinos|
  Evelyn Fox Keller|Adrienne Shelly|Grace Aguilar|Leopold Staff|Cristina Peri Rossi|Riaz Ahmed Gohar Shahi|
  Len Wiseman|Willard Scott|Zulfiya|Azmi Bishara|Józef Wybicki|Edvard Radzinsky|Laura Betti|Amado Nervo|
  Fulgentius of Ruspe|Michel Audiard|Han Suyin|Julio Baghy|Carl Ludwig Koch|Leonhard Frank|Ales Adamovich|
  Armin T. Wegner|Otto Ludwig|Marianne Koch|Paul Fleming|John Lloyd Stephens|Herbert Achternbusch|Caroline Link|
  Conrad Celtes|Johannes Valentinus Andreae|Friedrich Adolf Trendelenburg|Wolfhart Pannenberg|Christine Kaufmann|
  Volker Zotz|Raoul Hausmann|Mykola Khvylovyi|Saul Alinsky|John Argyropoulos|Winifred Wagner|
  Princess Louise Auguste of Denmark|Marcel Arland|Slobodan Jovanović|John Nettles|Johanna Schopenhauer|Heinrich Kuhl|
  Cyril of Turaw|Kent Beck|Götz von Berlichingen|Julia Franck|Sophie von La Roche|Rudolf Spielmann|Dorothee Sölle|
  Vilgot Sjöman|Boris Parygin|Peter Bichsel|Lauren Weisberger|Gerard of Csanád|Philippe Néricault Destouches|
  Karl Leberecht Immermann|Raul Hilberg|Ernst Krenek|John Guillermin|Vilém Flusser|Joseph Görres|Mascha Kaléko|
  Charles Coughlin|Roberto Arlt|Alda Merini|Tipper Gore|Elizabeth Goudge|Eduardo Paolozzi|Ernest Mandel|Peter Bieri|
  Nicholas of Japan|Ion of Chios|Theodoros Metochites|Louis Ferdinand, Prince of Prussia|Francisco Umbral|
  Émile de Girardin|Zhang Chunqiao|Zhou Weihui|Zofia Posmysz|Susan Faludi|Margherita Sarfatti|Helen Gurley Brown|
  Abdullah bin Abdul Kadir|Harriet Walter|Donella Meadows|Tamzin Merchant|Marilyn French|Louise Weiss|
  Eliška Krásnohorská|Penelope Delta|Édouard René Lefèbvre de Laboulaye|Bronisława Wajs|Alison Lurie|Gypsy Rose Lee|
  Ivar Lo-Johansson|Lajos Zilahy|Skeeter Davis|Jane Asher|E. D. Morel|Mark Sykes|Thomas Hughes|Anne Holt|Karin Fossum|
  Charles Stross|E-type|Oton Župančič|Katherine Jackson|Candice Night|Diane Cilento|Kat Von D|Steen Steensen Blicher|
  Marija Jurić Zagorka|Edward Hyde, 1st Earl of Clarendon|Doyle Brunson|Axayacatl|Abdülhak Hâmit Tarhan|
  Alessandro Marcello|Denis Healey|Ole Nydahl|Baltasar Garzón|Jacques Copeau|Roméo Dallaire|Ian Stewart|Kim Tu-bong|
  Amadeo Bordiga|Sophia Jex-Blake|Pedro Arrupe|Jim Garrison|Alice Hoffman|E. C. Segar|Mackenzie Crook|Marina Lewycka|
  Mark Millar|Lidia Zamenhof|Guibert of Nogent|Tomaž Šalamun|Fran Levstik|Fritz Mauthner|Tess Gerritsen|
  Francis Marrash|Gudrun Pausewang|Maurice Genevoix|Marcellin Marbot|Unsuri|Christoph von Schmid|Rituparno Ghosh|
  Anita Augspurg|Julius Klaproth|Friedrich Spee|Waldemar Bonsels|Peter Gay|Barbara von Krüdener|
  Wilhelm Heinrich Wackenroder|Jan Arnošt Smoler|Hans Blumenberg|Léon Daudet|Wolfgang Staudte|John Mandeville|
  Agnes Miegel|Hester Stanhope|Hilde Domin|Friedrich von Bodenstedt|Josef Ressel|Dora|Hans Hass|Jérôme Ferrari|
  Julius von Sachs|Friedrich Christian Diez|Agus Salim|Martin Fowler|Urs Widmer|Paula Fox|Tomás de Iriarte|Avianus|
  Hakuin Ekaku|Birgitta Jónsdóttir|Jorge Edwards|Ricardo Flores Magón|József Katona|Dawid Jung|Robert Pinget|
  Maximus the Greek|Philippe Jaccottet|John Gray|Joey Bishop|Delphine de Vigan|Cleitarchus|Esteban Echeverría Mamani|
  Aasmund Olavsson Vinje|Caesarius of Arles|Liane de Pougy|Gjergj Fishta|Margaret Lindsay Huggins|Maciej Rataj|
  Cennino Cennini|Susan Blackmore|Émile Ollivier|Nikolay Morozov|Dugald Stewart|Aurélie Filippetti|Andrés de Urdaneta|
  Katherine Applegate|Phrynichus|Fish|Will Self|Abdurrauf Fitrat|Bat Ye'or|Maria of Cleves|Lajos Bíró|
  Victoria Benedictsson|Anne Isabella Byron|Karin Michaëlis|Lina Bo Bardi|Eva Le Gallienne|Joan Wallach Scott|
  Abdolkarim Soroush|Chūya Nakahara|Richard de Bury|Ibn al-Banna' al-Marrakushi|Rory Stewart|Herrad of Landsberg|
  Blaise de Vigenère|Sara Stridsberg|Priscillian|Archelaus of Cappadocia|Fumiko Enchi|Adriano Banchieri|
  Marta Kauffman|Jessie Cave|Herman Gorter|Karl Shuker|Ai Yazawa|Dorothy Thompson|Elizabeth Kostova|Alice Sebold|
  Egeria|Alejandro Casona|Thomas Robert Bugeaud|Abel Bonnard|Asadi Tusi|Muhammad Sayyid Tantawi|
  Gertrudis Gómez de Avellaneda|Brad Falchuk|Sun Bin|Scott Turow|Saburō Sakai|Charles Colson|Ariwara no Narihira|
  Paul de Man|Bertus Aafjes|Alan Bullock|Diagoras of Melos|Bronisław Huberman|Tove Ditlevsen|John Barrow|Mr. Lawrence|
  Dietrich von Hildebrand|Nicholas Meyer|Handrij Zejler|Jurek Becker|Justinus Kerner|Karl Harrer|Friedrich Wolf|
  Tibor Déry|Anselm Grün|Karl Lamprecht|Wilhelm Marr|Theodor Busse|Heinz G. Konsalik|C. W. Ceram|Botho Strauss|
  Bertha Pappenheim|Heinrich Zschokke|Reiner Kunze|Petra Schürmann|Luise Rinser|Hedwig Dohm|Hanns Heinz Ewers|
  Kurt Diemberger|Ernst Haas|Arthur Balder|Rafik Schami|Otto Gross|Herman Heijermans|Wilhelm Gesenius|
  Ferdinand Gregorovius|Uwe Timm|Sebastian Kneipp|Donald Norman|Emilie Schindler|Ernie Pyle|John Henry Mackay|
  Günter Kunert|Henrik Steffens|Charles Francis Adams Sr.|Türkan Saylan|Gideon Levy|Eva Schloss|Edward Elmer Smith|
  Johann Karl August Musäus|James Gleick|Michel Déon|Cesare Cantù|Adolf Muschg|Michael Drayton|Ruan Ji|Alain Ducasse|
  Yamabe no Akahito|Yoani Sánchez|Valeriya|Owen Barfield|Abbas el-Akkad|Antonia Fraser|Franz Danzi|Yasser Al-Habib|
  Ahmad Zahir|Angus Wilson|Zofia Kossak-Szczucka|Katrina Leskanich|Blixa Bargeld|Catherine Asaro|Michael Jackson|
  Elio Sgreccia|Noe Itō|Dion Fortune|Zdeněk Svěrák|Tanith Lee|Rachel Dratch|Helena Noguerra|Anton Buttigieg|
  Edith Pargeter|Angelica Agurbash|Mahsati|Éliette Abécassis|James Best|Sylvia Chang|Dina Rubina|Harold Nicolson|
  Walter Bedell Smith|Lydia Cacho|Åsne Seierstad|José Luís Peixoto|Naja Marie Aidt|Caroline Graham|
  Eve Kosofsky Sedgwick|Princess Elizabeth of Serbia|Ana Maria Machado|Anne Golon|Nadine Dorries|Peter Englund|
  François Cavanna|Kate Smith|Cecily von Ziegesar|Étienne Pivert de Senancour|Katie Boyle|Wojciech Bogusławski|
  Misuzu Kaneko|Jeannot Szwarc|Johannes Tinctoris|Helvius Cinna|Tomáš Špidlík|John Campbell, 9th Duke of Argyll|
  Debby Boone|Tim Krabbé|Michelle McLean|Guan Daosheng|Joseph Victor von Scheffel|Friedrich Theodor Vischer|
  William Bartram|Cleopatra the Alchemist|Franzl Lang|Vasili Eroshenko|Anita Berber|Pat Martino|Teofilo Folengo|
  Lily Braun|Mechtilde|Malwida Freiin von Meysenbug|Lope de Rueda|Mario Camerini|Jakub Bart-Ćišinski|Saša Stanišić|
  Kazimierz Sabbat|H. C. Artmann|Leopold Schefer|Olga Chekhova|Eugenie Marlitt|Julius Oppert|Hermann von François|
  Karl-Maria Kertbeny|Wolfgang Wagner|Seyran Ateş|Heide Simonis|Dieter Baumann|Wolfgang Iser|Klabund|
  Prince Maximilian of Wied-Neuwied|Gabriel Biel|Ludwig Bechstein|August Ludwig von Schlözer|Johann Fischart|
  Conor Maynard|Sonja Ziemann|Jacek Kuroń|Irmgard Keun|Henry of Latvia|Vasily Belov|Franz Schreker|Andreas Maislinger|
  Max Brooks|Wilhelm Stekel|Richard David Precht|Ernst Hanfstaengl|Louis-Claude de Saint-Martin|Willy Puchner|
  Arnold Ruge|Leonard Mlodinow|Salih al-Fawzan|Theodor Lessing|Kurd Lasswitz|Felix Dahn|Hans Staden|Yuri Rytkheu|
  Hermann, Fürst von Pückler-Muskau|Georg Gottfried Gervinus|Jacques Vallée|Humphrey Carpenter|Max von Gallwitz|
  Michel de Ghelderode|Rolf Singer|Johann David Wyss|Emerich de Vattel|Abolqasem Lahouti|Randolph Churchill|
  Zeinab Badawi|Nigidius Figulus|Yelü Chucai|Àngel Guimerà|Charlotte Salomon|Judith Malina|Paul Frère|Robert Garnier|
  Joan Coromines|Mother Goose|Bertrand de Orléans e Bragança|Helge Ingstad|Lewis Black|Zeki Müren|
  Robert Charles Wilson|Mohammad Ali Foroughi|Scott Westerfeld|Edith Bruck|Rockwell Kent|Karel Kryl|Abbo of Fleury|
  Marcel Prévost|Charles Reade|George S. Kaufman|Harry Reems|Archestratus of Gela|Frederik van Eeden|Telesilla|
  Diane Farr|Žemaitė|Venceslaus Ulricus Hammershaimb|Bharata Muni|Zhou Zuoren|Alfred Capus|Eudokia Ingerina|
  Karin Alvtegen|André Clot|Debra Monk|Kate Wilhelm`,
 deep: `Hesiod|Pindar|Herodotus|Thucydides|Plutarch|Lucretius|Catullus|Seneca|Cicero|Juvenal|Apuleius|Marcus Aurelius|
  Li Bai|Du Fu|Wang Wei|Sei Shōnagon|Cao Xueqin|Rabelais|Montaigne|Pierre Corneille|Jean Racine|Jean de La Fontaine|
  Edmund Spenser|Philip Sidney|John Bunyan|John Dryden|Aphra Behn|Thomas Gray|Oliver Goldsmith|
  Richard Brinsley Sheridan|William Makepeace Thackeray|Anthony Trollope|Elizabeth Gaskell|Wilkie Collins|
  Thomas De Quincey|Charles Lamb|William Hazlitt|John Ruskin|Thomas Carlyle|A. E. Housman|Walter de la Mare|
  John Masefield|G. K. Chesterton|Saki|E. Nesbit|Katherine Mansfield|Jean Rhys|Elizabeth Bowen|Ivy Compton-Burnett|
  Anthony Powell|Barbara Pym|Angela Carter|Penelope Fitzgerald|A. S. Byatt|Ali Smith|Jeanette Winterson|Sarah Waters|
  Rachel Cusk|Anne Enright|Colm Tóibín|John Banville|Roddy Doyle|Flann O'Brien|Brendan Behan|Sean O'Casey|J. M. Synge|
  Lady Gregory|Herman Wouk|Ambrose Bierce|O. Henry|Stephen Crane|Kate Chopin|Sherwood Anderson|John Dos Passos|
  Carson McCullers|Flannery O'Connor|Eudora Welty|Raymond Carver|Richard Yates|John Cheever|Thornton Wilder|
  Edward Albee|Sam Shepard|August Wilson|Lorraine Hansberry|Robert Lowell|Elizabeth Bishop|Anne Sexton|Adrienne Rich|
  Gwendolyn Brooks|Hart Crane|Marianne Moore|Hilda Doolittle|Carl Sandburg|Edna St. Vincent Millay|Countee Cullen|
  Paul Laurence Dunbar|Louise Glück|Derek Walcott|V. S. Naipaul|Kamau Brathwaite|Jamaica Kincaid|Edwidge Danticat|
  Junot Díaz|Colson Whitehead|Jesmyn Ward|George Saunders|David Foster Wallace|Michael Chabon|Jonathan Safran Foer|
  Dave Eggers|Jennifer Egan|Marilynne Robinson|Annie Proulx|Anne Tyler|Joyce Carol Oates|E. L. Doctorow|Paul Auster|
  Chuck Palahniuk|Bret Easton Ellis|Hunter S. Thompson|Tom Wolfe|Gore Vidal|James Ellroy|Elmore Leonard|
  Ross Macdonald|Rex Stout|Ellery Queen|Erle Stanley Gardner|Mickey Spillane|Georges Simenon|Ngaio Marsh|
  Margery Allingham|Josephine Tey|Edgar Wallace|Henning Mankell|Arnaldur Indriðason|Keigo Higashino|Seichō Matsumoto|
  Ryūnosuke Akutagawa|Natsume Sōseki|Kōbō Abe|Banana Yoshimoto|Yōko Ogawa|Sayaka Murata|Han Kang|Ha Jin|Yu Hua|
  Eileen Chang|Gao Xingjian|Liu Cixin|Pramoedya Ananta Toer|José Rizal|Ben Okri|Buchi Emecheta|Tsitsi Dangarembga|
  Nuruddin Farah|Tayeb Salih|Assia Djebar|Mahmoud Darwish|Adonis|Nizar Qabbani|Sadegh Hedayat|Forough Farrokhzad|
  Nazim Hikmet|Yaşar Kemal|Amos Oz|David Grossman|S. Y. Agnon|Isaac Bashevis Singer|Sholem Aleichem|Bruno Schulz|
  Czesław Miłosz|Wisława Szymborska|Stanisław Lem|Henryk Sienkiewicz|Witold Gombrowicz|Milan Kundera|Václav Havel|
  Jaroslav Hašek|Karel Čapek|Bohumil Hrabal|Imre Kertész|Sándor Márai|László Krasznahorkai|Ismail Kadare|Ivo Andrić|
  Danilo Kiš|Nikos Kazantzakis|C. P. Cavafy|Giorgos Seferis|Odysseas Elytis|Fernando Pessoa|José Saramago|
  Luís de Camões|Eça de Queirós|Machado de Assis|Jorge Amado|Clarice Lispector|Juan Rulfo|Roberto Bolaño|
  César Vallejo|Gabriela Mistral|Rubén Darío|Federico García Lorca|Antonio Machado|Juan Ramón Jiménez|
  Benito Pérez Galdós|Carlos Ruiz Zafón|Arturo Pérez-Reverte|Javier Marías|Luigi Pirandello|Alessandro Manzoni|
  Giacomo Leopardi|Gabriele D'Annunzio|Alberto Moravia|Natalia Ginzburg|Cesare Pavese|Dino Buzzati|
  Giuseppe Tomasi di Lampedusa|Georges Perec|Marguerite Duras|Marguerite Yourcenar|Colette|André Gide|Jean Genet|
  Louis-Ferdinand Céline|Michel Houellebecq|Annie Ernaux|Patrick Modiano|Paul Verlaine|Stéphane Mallarmé|
  Guillaume Apollinaire|Jacques Prévert|Paul Valéry|E. T. A. Hoffmann|Theodor Fontane|Novalis|Friedrich Hölderlin|
  Robert Musil|Stefan Zweig|Joseph Roth|Arthur Schnitzler|Elfriede Jelinek|Peter Handke|W. G. Sebald|Heinrich Böll|
  Christa Wolf|Mikhail Lermontov|Ivan Goncharov|Mikhail Sholokhov|Anna Akhmatova|Marina Tsvetaeva|Osip Mandelstam|
  Vladimir Mayakovsky|Joseph Brodsky|Yevgeny Zamyatin|Isaac Babel|Knut Hamsun|Sigrid Undset|Halldór Laxness|
  Karl Ove Knausgård|Hans Fallada|Mika Waltari|Peter Carey|Tim Winton|Patrick White|Richard Flanagan|Les Murray|
  Janet Frame|Alice Munro|Michael Ondaatje|Robertson Davies|Mordecai Richler|Leonard Cohen|Thomas King|Edward Said|
  Bhartrihari|Bhasa|Banabhatta|Jayadeva|Bhavabhuti|Shudraka|Vishnu Sharma|Chanakya|Ilango Adigal|Kamban|Andal|Basava|
  Akka Mahadevi|Pampa|Ranna|Tukaram|Dnyaneshwar|Namdev|Eknath|Ramdas|Narsinh Mehta|Vidyapati|Chandidas|Krittibas Ojha|
  Sankardev|Lal Ded|Habba Khatun|Guru Nanak|Raskhan|Rahim|Bihari|Keshavdas|Bharatendu Harishchandra|Shrilal Shukla|
  Manohar Shyam Joshi|Uday Prakash|Vinod Kumar Shukla|Kedarnath Singh|Kunwar Narayan|Muktibodh|Nagarjun|
  Raghuvir Sahay|Mannu Bhandari|Usha Priyamvada|Chitra Mudgal|Mridula Garg|Shivani|Dharamvir Bharati|Kamleshwar|
  Rajendra Yadav|Amarkant|Gyanranjan|Hazari Prasad Dwivedi|Ramchandra Shukla|Mahavir Prasad Dwivedi|
  Subhadra Kumari Chauhan|Makhanlal Chaturvedi|Sohanlal Dwivedi|Gopaldas Neeraj|Ashok Vajpeyi|Ali Sardar Jafri|
  Josh Malihabadi|Akbar Allahabadi|Daagh Dehlvi|Momin Khan Momin|Zauq|Bahadur Shah Zafar|Parveen Shakir|
  Intizar Husain|Mohammed Hanif|Kamila Shamsie|Mohsin Hamid|Bapsi Sidhwa|Nadeem Aslam|Daniyal Mueenuddin|
  Romesh Gunesekera|Shyam Selvadurai|Tahmima Anam|Abdulrazak Gurnah|Avni Doshi|Megha Majumdar|Deepa Anappara|
  Tishani Doshi|Arundhathi Subramaniam|Meena Kandasamy|Sharanya Manivannan|Easterine Kire|Temsula Ao|Mamang Dai|
  Siddhartha Deb|Amit Chaudhuri|Allan Sealy|Mukul Kesavan|Tabish Khair|Altaf Tyrewala|Raj Kamal Jha|Neel Mukherjee|
  Anuradha Roy|Janice Pariat|Tanuj Solanki|Jerry Pinto|Cyrus Mistry|Ravi Subramanian|Ivan Bunin|Vasily Grossman|
  Varlam Shalamov|Andrei Bely|Daniil Kharms|Sergei Yesenin|Fyodor Tyutchev|Ivan Krylov|Alexander Griboyedov|
  Svetlana Alexievich|Victor Pelevin|Dmitry Glukhovsky|Prosper Mérimée|Alfred de Musset|Alphonse Daudet|
  Anatole France|Romain Rolland|François Mauriac|André Malraux|Boris Vian|Raymond Queneau|Françoise Sagan|
  Marcel Pagnol|Jean Cocteau|Eugène Ionesco|Jean Anouilh|Edmond Rostand|Pierre de Ronsard|François Villon|
  Gaston Leroux|Maurice Leblanc|Daniel Pennac|Muriel Barbery|Marc Levy|Guillaume Musso|Joël Dicker|Leïla Slimani|
  Amélie Nothomb|George Sand|Alexis de Tocqueville|Blaise Pascal|René Descartes|Denis Diderot|
  Gotthold Ephraim Lessing|Heinrich von Kleist|Theodor Storm|Gottfried Keller|Wilhelm Busch|Karl May|Bernhard Schlink|
  Daniel Kehlmann|Herta Müller|Lion Feuchtwanger|Kurt Tucholsky|Anna Seghers|Ingeborg Bachmann|Paul Celan|Georg Trakl|
  Gerhart Hauptmann|Max Frisch|Friedrich Dürrenmatt|Thomas Bernhard|Hugo von Hofmannsthal|Franz Werfel|
  Ludovico Ariosto|Torquato Tasso|Carlo Goldoni|Giovanni Verga|Grazia Deledda|Edmondo De Amicis|Emilio Salgari|
  Gianni Rodari|Leonardo Sciascia|Andrea Camilleri|Alessandro Baricco|Niccolò Ammaniti|Paolo Giordano|Elsa Morante|
  Eugenio Montale|Salvatore Quasimodo|Giuseppe Ungaretti|Pier Paolo Pasolini|Dario Fo|Oriana Fallaci|Susanna Tamaro|
  Lope de Vega|Pedro Calderón de la Barca|Francisco de Quevedo|Luis de Góngora|Garcilaso de la Vega|
  Gustavo Adolfo Bécquer|Miguel de Unamuno|Camilo José Cela|Ramón del Valle-Inclán|Rosalía de Castro|Ana María Matute|
  Carmen Laforet|Almudena Grandes|Eduardo Mendoza|Javier Cercas|Rafael Alberti|Miguel Hernández|Vicente Aleixandre|
  Luis Cernuda|Alejo Carpentier|José Martí|Rómulo Gallegos|Ernesto Sábato|Adolfo Bioy Casares|Manuel Puig|
  Ricardo Piglia|Mario Benedetti|Eduardo Galeano|Horacio Quiroga|Juana Inés de la Cruz|Elena Poniatowska|
  Laura Esquivel|Ángeles Mastretta|Rosario Castellanos|José Emilio Pacheco|Jorge Isaacs|Álvaro Mutis|Alfonsina Storni|
  Vicente Huidobro|Nicanor Parra|José Donoso|Luis Sepúlveda|Ciro Alegría|José María Arguedas|Ricardo Palma|
  Augusto Roa Bastos|Miguel Ángel Asturias|Ernesto Cardenal|Gioconda Belli|Reinaldo Arenas|Guillermo Cabrera Infante|
  José Lezama Lima|Nicolás Guillén|Graciliano Ramos|João Guimarães Rosa|Carlos Drummond de Andrade|Cecília Meireles|
  Vinicius de Moraes|Rachel de Queiroz|Érico Veríssimo|Monteiro Lobato|José de Alencar|Lygia Fagundes Telles|
  Rubem Fonseca|António Lobo Antunes|Sophia de Mello Breyner|Florbela Espanca|Mia Couto|José Eduardo Agualusa|
  Pepetela|Paulina Chiziane|Amos Tutuola|Cyprian Ekwensi|Flora Nwapa|Ama Ata Aidoo|Ayi Kwei Armah|Camara Laye|
  Mariama Bâ|Ousmane Sembène|Léopold Sédar Senghor|Aimé Césaire|Frantz Fanon|Alan Paton|Athol Fugard|Zakes Mda|
  Bessie Head|Deon Meyer|Helon Habila|Teju Cole|Chigozie Obioma|Oyinkan Braithwaite|Nnedi Okorafor|Tomi Adeyemi|
  Petina Gappah|NoViolet Bulawayo|Maaza Mengiste|Dinaw Mengestu|Leila Aboulela|Alaa Al Aswany|Nawal El Saadawi|
  Taha Hussein|Tawfiq al-Hakim|Ghassan Kanafani|Elias Khoury|Hanan al-Shaykh|Amin Maalouf|Ahdaf Soueif|Hisham Matar|
  Kamel Daoud|Kateb Yacine|Tahar Ben Jelloun|Mohamed Choukri|Driss Chraïbi|Farid ud-Din Attar|Nizami Ganjavi|Jami|
  Sohrab Sepehri|Ahmad Shamlou|Simin Daneshvar|Shahrnush Parsipur|Marjane Satrapi|Azar Nafisi|Atiq Rahimi|
  Sabahattin Ali|Ahmet Hamdi Tanpınar|Aziz Nesin|Orhan Veli|Yunus Emre|Oğuz Atay|Etgar Keret|Yehuda Amichai|
  Meir Shalev|A. B. Yehoshua|Chaim Potok|Bernard Malamud|Cynthia Ozick|Grace Paley|Ryū Murakami|Jun'ichirō Tanizaki|
  Osamu Dazai|Shūsaku Endō|Kenji Miyazawa|Akiko Yosano|Eiji Yoshikawa|Kōtarō Isaka|Natsuo Kirino|Kanae Minato|
  Mieko Kawakami|Hiro Arikawa|Toshikazu Kawaguchi|Kobayashi Issa|Yosa Buson|Masaoka Shiki|Ihara Saikaku|
  Chikamatsu Monzaemon|Shin Kyung-sook|Hwang Sok-yong|Ko Un|Cho Nam-joo|Hwang Sun-mi|Sohn Won-pyung|Kim Young-ha|
  Wu Cheng'en|Luo Guanzhong|Shi Nai'an|Lao She|Ba Jin|Shen Congwen|Qian Zhongshu|Bei Dao|Jin Yong|Gu Long|Su Tong|
  Yan Lianke|Can Xue|Qiu Xiaolong|Lisa See|Maxine Hong Kingston|Ken Liu|Jung Chang|Su Shi|Tao Yuanming|Bai Juyi|
  Li Qingzhao|Qu Yuan|Nguyễn Du|Thich Nhat Hanh|Sam Selvon|George Lamming|Earl Lovelace|Claude McKay|Andrea Levy|
  Caryl Phillips|Maryse Condé|Carol Shields|Miriam Toews|Mavis Gallant|Timothy Findley|Farley Mowat|Stephen Leacock|
  Robert W. Service|Gabrielle Roy|Anne Hébert|Louise Penny|Esi Edugyan|Lawrence Hill|Emily St. John Mandel|
  Joseph Boyden|Douglas Coupland|Banjo Paterson|Henry Lawson|Miles Franklin|Ruth Park|Morris West|David Malouf|
  Kate Grenville|Christos Tsiolkas|Trent Dalton|Kate Morton|Graeme Simsion|Hannah Kent|Jane Harper|May Gibbs|Mem Fox|
  Graeme Base|Andy Griffiths|Paul Jennings|John Marsden|Judith Wright|Oodgeroo Noonuccal|A. D. Hope|Witi Ihimaera|
  Margaret Mahy|Lynley Dodd|Maeve Binchy|Edna O'Brien|William Trevor|Frank O'Connor|Liam O'Flaherty|Brian Friel|
  Martin McDonagh|Sebastian Barry|Colum McCann|Emma Donoghue|Claire Keegan|Maria Edgeworth|John Connolly|Irvine Welsh|
  Iain Banks|Alasdair Gray|Lewis Grassic Gibbon|Hugh MacDiarmid|Liz Lochhead|James Hogg|George MacDonald|
  A. L. Kennedy|Denise Mina|R. S. Thomas|Richard Llewellyn|Jan Morris|Jasper Fforde|Ben Aaronovitch|Joanne Harris|
  Victoria Hislop|Kate Mosse|C. J. Sansom|S. J. Watson|Clare Mackintosh|B. A. Paris|Richard Osman|Elly Griffiths|
  Peter James|Mark Billingham|Martina Cole|Lynda La Plante|Ann Cleeves|Colin Dexter|Reginald Hill|Elizabeth George|
  Minette Walters|Jilly Cooper|Joanna Trollope|Sue Townsend|David Nicholls|Tony Parsons|Mike Gayle|Bonnie Garmus|
  Stephen Fry|Michael Palin|Alain de Botton|Bertrand Russell|Christopher Hitchens|Mary Beard|Peter Frankopan|
  Niall Ferguson|David Attenborough|Jane Goodall|Thomas Hobbes|John Locke|David Hume|Mary Wollstonecraft|
  John Stuart Mill|Mary Stewart|Poul Anderson|Clifford D. Simak|Alfred Bester|Samuel R. Delany|Fritz Leiber|
  Vernor Vinge|Greg Egan|Alastair Reynolds|Peter F. Hamilton|Mark Lawrence|Mervyn Peake|Lord Dunsany|William Morris|
  Lauren Oliver|P. C. Cast|L. J. Smith|Lauren Kate|Becca Fitzpatrick|TJ Klune|Penelope Douglas|Kennedy Ryan|
  Mhairi McFarlane|Julie Garwood|Mary Balogh|Paul Tremblay|Stephen Graham Jones|Algernon Blackwood|Kevin Henkes|
  Ludwig Bemelmans|Martin Waddell|Mick Inkpen|Jean Craighead George|Fred Gipson|Avi|Christopher Paul Curtis|
  Mildred D. Taylor|Kathryn Lasky|Lauren Tarshis|Angela Duckworth|Gretchen Rubin|Ichiro Kishimi|Steven Levitt|
  Thomas Piketty|Francesc Miralles`,
 aliases: {
  'Shakespeare': 'William Shakespeare',
  'The Bard': 'William Shakespeare',
  'Bard of Avon': 'William Shakespeare',
  'JK Rowling': 'J. K. Rowling',
  'Rowling': 'J. K. Rowling',
  'Joanne Rowling': 'J. K. Rowling',
  'Robert Galbraith': 'J. K. Rowling',
  'Tagore': 'Rabindranath Tagore',
  'Rabindranath Thakur': 'Rabindranath Tagore',
  'Gurudev': 'Rabindranath Tagore',
  'Dr Seuss': 'Dr. Seuss',
  'Theodor Geisel': 'Dr. Seuss',
  'Seuss': 'Dr. Seuss',
  'Munshi Premchand': 'Premchand',
  'Prem Chand': 'Premchand',
  'Dhanpat Rai': 'Premchand',
  'RK Narayan': 'R. K. Narayan',
  'Narayan': 'R. K. Narayan',
  'Lev Tolstoy': 'Leo Tolstoy',
  'Tolstoi': 'Leo Tolstoy',
  'Dostoyevsky': 'Fyodor Dostoevsky',
  'Fyodor Dostoyevsky': 'Fyodor Dostoevsky',
  'Conan Doyle': 'Arthur Conan Doyle',
  'Sir Arthur Conan Doyle': 'Arthur Conan Doyle',
  'Tolkien': 'J. R. R. Tolkien',
  'JRR Tolkien': 'J. R. R. Tolkien',
  'CS Lewis': 'C. S. Lewis',
  'Poe': 'Edgar Allan Poe',
  'Edgar Allen Poe': 'Edgar Allan Poe',
  'Samuel Clemens': 'Mark Twain',
  'Twain': 'Mark Twain',
  'Kipling': 'Rudyard Kipling',
  'Ghalib': 'Mirza Ghalib',
  'Vyasa': 'Ved Vyasa',
  'Vyas': 'Ved Vyasa',
  'Veda Vyasa': 'Ved Vyasa',
  'Maharishi Valmiki': 'Valmiki',
  'Kalidas': 'Kalidasa',
  'Goswami Tulsidas': 'Tulsidas',
  'Tulsi Das': 'Tulsidas',
  'Kabir Das': 'Kabir',
  'Sant Kabir': 'Kabir',
  'Kabirdas': 'Kabir',
  'Surdas ji': 'Surdas',
  'Meerabai': 'Mirabai',
  'Meera Bai': 'Mirabai',
  'Meera': 'Mirabai',
  'HG Wells': 'H. G. Wells',
  'RL Stevenson': 'Robert Louis Stevenson',
  'Byron': 'Lord Byron',
  'Shelley': 'Percy Bysshe Shelley',
  'Percy Shelley': 'Percy Bysshe Shelley',
  'Tennyson': 'Alfred, Lord Tennyson',
  'Alfred Tennyson': 'Alfred, Lord Tennyson',
  'TS Eliot': 'T. S. Eliot',
  'WB Yeats': 'W. B. Yeats',
  'Yeats': 'W. B. Yeats',
  'Scott Fitzgerald': 'F. Scott Fitzgerald',
  'Fitzgerald': 'F. Scott Fitzgerald',
  'Hemingway': 'Ernest Hemingway',
  'Orwell': 'George Orwell',
  'Eric Blair': 'George Orwell',
  'GRRM': 'George R. R. Martin',
  'George RR Martin': 'George R. R. Martin',
  'Abdul Kalam': 'A. P. J. Abdul Kalam',
  'APJ Abdul Kalam': 'A. P. J. Abdul Kalam',
  'Kalam': 'A. P. J. Abdul Kalam',
  'Marquez': 'Gabriel García Márquez',
  'Gabo': 'Gabriel García Márquez',
  'Cervantes': 'Miguel de Cervantes',
  'Dante': 'Dante Alighieri',
  'Goethe': 'Johann Wolfgang von Goethe',
  'Andersen': 'Hans Christian Andersen',
  'Grimm Brothers': 'Brothers Grimm',
  'Saint Exupery': 'Antoine de Saint-Exupéry',
  'Exupery': 'Antoine de Saint-Exupéry',
  'JD Salinger': 'J. D. Salinger',
  'LM Montgomery': 'L. M. Montgomery',
  'Lucy Maud Montgomery': 'L. M. Montgomery',
  'RL Stine': 'R. L. Stine',
  'AA Milne': 'A. A. Milne',
  'EB White': 'E. B. White',
  'Bankim Chandra': 'Bankim Chandra Chattopadhyay',
  'Bankim Chandra Chatterjee': 'Bankim Chandra Chattopadhyay',
  'Sarat Chandra': 'Sarat Chandra Chattopadhyay',
  'Sarat Chandra Chatterjee': 'Sarat Chandra Chattopadhyay',
  'Dinkar': 'Ramdhari Singh Dinkar',
  'Nirala': 'Suryakant Tripathi Nirala',
  'Maithili Sharan Gupta': 'Maithili Sharan Gupt',
  'Allama Iqbal': 'Muhammad Iqbal',
  'Iqbal': 'Muhammad Iqbal',
  'Faiz': 'Faiz Ahmad Faiz',
  'Faiz Ahmed Faiz': 'Faiz Ahmad Faiz',
  'Sahir': 'Sahir Ludhianvi',
  'Bharathiyar': 'Subramania Bharati',
  'Bharathi': 'Subramania Bharati',
  'Subramanya Bharathi': 'Subramania Bharati',
  'Nazrul': 'Kazi Nazrul Islam',
  'Gandhi': 'Mahatma Gandhi',
  'Nehru': 'Jawaharlal Nehru',
  'Ambedkar': 'B. R. Ambedkar',
  'Vivekananda': 'Swami Vivekananda',
  'Manto': 'Saadat Hasan Manto',
  'Basheer': 'Vaikom Muhammad Basheer',
  'MT Vasudevan Nair': 'M. T. Vasudevan Nair',
  'Pu La': 'Pu La Deshpande',
  'P L Deshpande': 'Pu La Deshpande',
  'Khusrau': 'Amir Khusrau',
  'Amir Khusro': 'Amir Khusrau',
  'Rumi Jalaluddin': 'Rumi',
  'Khalil Gibran': 'Kahlil Gibran',
  'PG Wodehouse': 'P. G. Wodehouse',
  'Wodehouse': 'P. G. Wodehouse',
  'EM Forster': 'E. M. Forster',
  'DH Lawrence': 'D. H. Lawrence',
  'Le Carre': 'John le Carré',
  'Lovecraft': 'H. P. Lovecraft',
  'HP Lovecraft': 'H. P. Lovecraft',
  'PD James': 'P. D. James',
  'JM Barrie': 'J. M. Barrie',
  'Barrie': 'J. M. Barrie',
  'Frank Baum': 'L. Frank Baum',
  'WH Auden': 'W. H. Auden',
  'EE Cummings': 'E. E. Cummings',
  'Ursula Le Guin': 'Ursula K. Le Guin',
  'Octavia Butler': 'Octavia E. Butler',
  'Philip Dick': 'Philip K. Dick',
  'Heinlein': 'Robert A. Heinlein',
  'SE Hinton': 'S. E. Hinton',
  'Adichie': 'Chimamanda Ngozi Adichie',
  'JM Coetzee': 'J. M. Coetzee',
  'Ngugi': 'Ngũgĩ wa Thiong\'o',
  'Sartre': 'Jean-Paul Sartre',
  'Camus': 'Albert Camus',
  'Kafka': 'Franz Kafka',
  'Chekhov': 'Anton Chekhov',
  'Tchekhov': 'Anton Chekhov',
  'Dumas': 'Alexandre Dumas',
  'GB Shaw': 'George Bernard Shaw',
  'Bernard Shaw': 'George Bernard Shaw',
  'Shaw': 'George Bernard Shaw',
  'Moliere': 'Molière',
  'Basho': 'Matsuo Bashō',
  'Murakami': 'Haruki Murakami',
  'RF Kuang': 'R. F. Kuang',
  'VE Schwab': 'V. E. Schwab',
  'NK Jemisin': 'N. K. Jemisin',
  'Sarah Maas': 'Sarah J. Maas',
  'Nesbo': 'Jo Nesbø',
  'Jo Nesbo': 'Jo Nesbø',
  'Brontë': 'Charlotte Brontë',
  'Charlotte Bronte': 'Charlotte Brontë',
  'Emily Bronte': 'Emily Brontë',
  'Anne Bronte': 'Anne Brontë',
  'Mary Ann Evans': 'George Eliot',
  'Sudha Murthy': 'Sudha Murty',
  'Amish': 'Amish Tripathi',
  'Bachchan': 'Harivansh Rai Bachchan',
  'Machiavelli': 'Niccolò Machiavelli',
  'Petrarca': 'Petrarch',
  'Virgil Maro': 'Virgil',
  'Vergil': 'Virgil',
  'Laozi': 'Lao Tzu',
  'Lao Tse': 'Lao Tzu',
  'Sunzi': 'Sun Tzu',
  'Kautilya': 'Chanakya',
  'Thiruvalluvar ji': 'Thiruvalluvar',
  'Tiruvalluvar': 'Thiruvalluvar',
  'Sant Tukaram': 'Tukaram',
  'Sant Dnyaneshwar': 'Dnyaneshwar',
  'Gyaneshwar': 'Dnyaneshwar',
  'Jnaneshwar': 'Dnyaneshwar',
  'Basavanna': 'Basava',
  'Agyeya Vatsyayan': 'Agyeya',
  'Ajneya': 'Agyeya',
  'Sachchidananda Vatsyayan': 'Agyeya',
  'Abdul Rahim Khan-i-Khanan': 'Rahim',
  'Rahim Das': 'Rahim',
  'O Henry': 'O. Henry',
  'Kalki': 'Kalki Krishnamurthy',
  'Ananthamurthy': 'U. R. Ananthamurthy',
  'SL Bhyrappa': 'S. L. Bhyrappa',
  'AK Ramanujan': 'A. K. Ramanujan',
  'OV Vijayan': 'O. V. Vijayan',
  'Bibhutibhushan Banerjee': 'Bibhutibhushan Bandyopadhyay',
  'Neeraj': 'Gopaldas Neeraj',
  'Rahat Indori sahab': 'Rahat Indori',
  'Tripathi': 'Amish Tripathi',
  'Martin': 'George R. R. Martin',
  'Meyer': 'Stephenie Meyer',
  'Joyce': 'James Joyce',
  'Swift': 'Jonathan Swift',
  'Blake': 'William Blake',
  'Clarke': 'Arthur C. Clarke',
  'Herbert': 'Frank Herbert',
  'Child': 'Lee Child',
  'Flynn': 'Gillian Flynn',
  'Clare': 'Cassandra Clare',
  'Hill': 'Napoleon Hill',
  'Obama': 'Michelle Obama',
  'Joseph': 'Manu Joseph',
  'Adiga': 'Aravind Adiga',
  'Guha': 'Ramachandra Guha',
  'Nagarkar': 'Kiran Nagarkar',
  'Gangopadhyay': 'Sunil Gangopadhyay',
  'Kumar': 'Dushyant Kumar',
  'Johnson': 'Samuel Johnson',
  'Scott': 'Walter Scott',
  'Burns': 'Robert Burns',
  'Thomas': 'Dylan Thomas',
  'Irving': 'Washington Irving',
  'Ellison': 'Ralph Ellison',
  'Wright': 'Richard Wright',
  'Lawrence': 'D. H. Lawrence',
  'Lessing': 'Doris Lessing',
  'Lowry': 'Lois Lowry',
  'Oliver': 'Mary Oliver',
  'Weir': 'Andy Weir',
  'Sagan': 'Carl Sagan',
  'Mahapatra': 'Jayanta Mahapatra',
  'Moraes': 'Dom Moraes',
  'Pillai': 'Thakazhi Sivasankara Pillai',
  'Ahmed': 'Humayun Ahmed',
  'Verma': 'Nirmal Verma',
  'Mishra': 'Pankaj Mishra',
  'Gray': 'Thomas Gray',
  'Trollope': 'Anthony Trollope',
  'O\'Brien': 'Flann O\'Brien',
  'Gregory': 'Lady Gregory',
  'Anderson': 'Sherwood Anderson',
  'O\'Connor': 'Flannery O\'Connor',
  'Wilder': 'Thornton Wilder',
  'Lowell': 'Robert Lowell',
  'Egan': 'Jennifer Egan',
  'Robinson': 'Marilynne Robinson',
  'Wolfe': 'Tom Wolfe',
  'Macdonald': 'Ross Macdonald',
  'Chang': 'Eileen Chang',
  'Grossman': 'David Grossman',
  'Jimenez': 'Juan Ramón Jiménez',
  'Mehta': 'Narsinh Mehta',
  'Joshi': 'Manohar Shyam Joshi',
  'Chaudhuri': 'Amit Chaudhuri',
  'Eric Arthur Blair': 'George Orwell',
  'Charles Dodgson': 'Lewis Carroll',
  'H. H. Munro': 'Saki',
  'William Sydney Porter': 'O. Henry',
  'Kaviguru': 'Rabindranath Tagore',
  'Puzo': 'Mario Puzo',
  'Michener': 'James A. Michener',
  'James Michener': 'James A. Michener',
  'Pearl Buck': 'Pearl S. Buck',
  'Rev. W. Awdry': 'Wilbert Awdry',
  'Reverend Awdry': 'Wilbert Awdry',
  'Captain W. E. Johns': 'W. E. Johns',
  'Herge': 'Hergé',
  'Georges Remi': 'Hergé',
  'Goscinny': 'René Goscinny',
  'Ibn-e-Safi': 'Ibne Safi',
  'Ibn e Safi': 'Ibne Safi',
  'Surendra Mohan Pathak': 'Surender Mohan Pathak',
  'Devki Nandan Khatri': 'Devaki Nandan Khatri',
  'Avvai': 'Avvaiyar',
  'Kaviyarasu Kannadasan': 'Kannadasan',
  'Kaviperarasu Vairamuthu': 'Vairamuthu',
  'Pandurang Sadashiv Sane': 'Sane Guruji',
  'Churchill': 'Winston Churchill',
  'Herriot': 'James Herriot',
  'Alf Wight': 'James Herriot',
  'Rider Haggard': 'H. Rider Haggard',
  'Emma Orczy': 'Baroness Orczy',
  'Marx': 'Karl Marx',
  'Nietzsche': 'Friedrich Nietzsche',
  'Darwin': 'Charles Darwin',
  'Freud': 'Sigmund Freud',
  'Malala': 'Malala Yousafzai',
  'Ben Franklin': 'Benjamin Franklin',
  'Jordan B. Peterson': 'Jordan Peterson',
  'Taleb': 'Nassim Nicholas Taleb',
  'Rajaji': 'C. Rajagopalachari',
  'Pothana': 'Bammera Pothana',
  'Nannayya': 'Nannaya',
  'Yogi Vemana': 'Vemana',
  'Veeresalingam': 'Kandukuri Veeresalingam',
  'Jashuva': 'Gurram Jashuva',
  'CiNaRe': 'C. Narayana Reddy',
  'Yandamuri': 'Yandamuri Veerendranath',
  'Chalam': 'Gudipati Venkata Chalam',
  'Kaloji': 'Kaloji Narayana Rao',
  'Mamoni Raisom Goswami': 'Indira Goswami',
  'Avtar Singh Pash': 'Pash',
  'Avtar Singh Sandhu': 'Pash',
  'Ghulam Ahmad Mahjoor': 'Mahjoor',
  'Shah Latif': 'Shah Abdul Latif Bhittai',
  'Ibn Insha': 'Ibn-e-Insha',
  'Ibne Insha': 'Ibn-e-Insha',
  'Lalon Fakir': 'Lalon',
  'Lalon Shah': 'Lalon',
  'Vidyasagar': 'Ishwar Chandra Vidyasagar',
  'Rokeya Sakhawat Hossain': 'Begum Rokeya',
  'Jasim Uddin': 'Jasimuddin',
  'Pu. La. Deshpande': 'Pu La Deshpande',
  'Bahinabai': 'Bahinabai Chaudhari',
  'Vinda': 'Vinda Karandikar',
  'Krishnaji Keshav Damle': 'Keshavsut',
  'Kanaiyalal Munshi': 'K. M. Munshi',
  'Bendre': 'D. R. Bendre',
  'Ambikasutanaya Datta': 'D. R. Bendre',
  'Masti': 'Masti Venkatesha Iyengar',
  'Kambar': 'Chandrashekhara Kambara',
  'Tejaswi': 'Purnachandra Tejaswi',
  'Lankesh': 'P. Lankesh',
  'Asan': 'Kumaran Asan',
  'Vallathol': 'Vallathol Narayana Menon',
  'Changampuzha': 'Changampuzha Krishna Pillai',
  'ONV': 'O. N. V. Kurup',
  'ONV Kurup': 'O. N. V. Kurup',
  'Pottekkatt': 'S. K. Pottekkatt',
  'Zacharia': 'Paul Zacharia',
  'Pudumaipithan': 'Pudhumaipithan',
  'Ki Ra': 'Ki. Rajanarayanan',
  'Thi Janakiraman': 'Thi. Janakiraman',
  'Majaz Lucknawi': 'Majaz',
  'Asrar ul Haq Majaz': 'Majaz',
  'Munawar Rana': 'Munawwar Rana',
  'Ahmed Nadeem Qasmi': 'Ahmad Nadeem Qasmi',
  'Yusufi': 'Mushtaq Ahmad Yusufi',
  'Mustansar Tarar': 'Mustansar Hussain Tarar',
  'Chatursen': 'Acharya Chatursen',
  'Rahi Masoom Reza': 'Rahi Masoom Raza',
  'Kalhan': 'Kalhana',
  'Dandi': 'Dandin',
  'Ashvagosha': 'Ashvaghosha',
  'Devkota': 'Laxmi Prasad Devkota',
  'Bhanubhakta': 'Bhanubhakta Acharya',
  'Sionil Jose': 'F. Sionil José',
  'Thich Nhat Hahn': 'Thich Nhat Hanh',
  'Lady Murasaki': 'Murasaki Shikibu',
  'Bashō': 'Matsuo Bashō',
  'Issa': 'Kobayashi Issa',
  'Buson': 'Yosa Buson',
  'Shiki': 'Masaoka Shiki',
  'Louis Cha': 'Jin Yong',
  'Wu Chengen': 'Wu Cheng\'en',
  'Sor Juana': 'Juana Inés de la Cruz',
  'Calderón': 'Pedro Calderón de la Barca',
  'Quevedo': 'Francisco de Quevedo',
  'Gongora': 'Luis de Góngora',
  'Unamuno': 'Miguel de Unamuno',
  'Drummond': 'Carlos Drummond de Andrade',
  'Guimarães Rosa': 'João Guimarães Rosa',
  'Attar': 'Farid ud-Din Attar',
  'Nizami': 'Nizami Ganjavi',
  'Banjo': 'Banjo Paterson',
  'Robert Service': 'Robert W. Service',
  'Leblanc': 'Maurice Leblanc',
  'Laura Ingalls': 'Laura Ingalls Wilder'
 }
};
