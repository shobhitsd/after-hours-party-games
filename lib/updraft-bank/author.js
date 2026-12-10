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
  Kathryn Stockett|Søren Kierkegaard|Octave Mirbeau|François Rabelais|William Somerset Maugham|Elias Canetti|
  Carrie Fisher|Whoopi Goldberg|Bertha von Suttner|Władysław Reymont|Giacomo Casanova|Marquis de Sade|Paul Heyse|
  Olga Tokarczuk|Jean-Marie Gustave Le Clézio|Isabelle de Charrière|Julie Andrews|Martina Navratilova|
  Shmuel Yosef Agnon|Henry Miller|Anthony Bourdain|Ronald Ross|Anaïs Nin|Karl Adolph Gjellerup|Claude Simon|
  Hilary Duff|Théophile Gautier|Johannes V. Jensen|Henrik Pontoppidan|André Breton|Gene Hackman|Eyvind Johnson|
  Frans Eemil Sillanpää|Harry Martinson|George Santayana|Heinrich Mann|Francisco Quevedo|Hugh Laurie|Ethan Hawke|
  William Shatner|Alfred de Vigny|Aleister Crowley|Julia Kristeva|William S. Burroughs|Elif Şafak|
  Nikolay Chernyshevsky|Aleksandr Kuprin|André Maurois|Jon Fosse|Bella Thorne|Yevgeny Yevtushenko|Guillermo del Toro|
  Harry Mulisch|Chrétien de Troyes|Jean Paul|Friedrich Schlegel|Ramon Llull|Jules Renard|Arthur Koestler|
  William Godwin|Gérard de Nerval|William Saroyan|Alejo Carpanter|Samuel Butler|Nellie Bly|Jean Renoir|
  Marie von Ebner-Eschenbach|Mickey Rooney|Edward O. Wilson|Alan Moore|Mircea Eliade|Mikhail Saltykov-Shchedrin|
  Cyrano de Bergerac|Nora Ephron|John Henry Newman|Richard Dreyfuss|David Niven|Ivana Trump|Carlos Castañeda|
  Romain Gary|Henry Adams|Jean Giraudoux|Yayoi Kusama|Aleksey Tolstoy|Mary Astor|James Sie|Erica Jong|
  Georges Bernanos|Oliver Wendell Holmes|Ludwig Achim von Arnim|Klaus Mann|Bolesław Prus|Nikolai Leskov|Isla Fisher|
  Alex Morgan|Gene Roddenberry|Paul Bourget|Italo Svevo|Khloé Kardashian|Pierre de Marivaux|Ludwig Tieck|
  Alfred Döblin|Joan Collins|Andrea Dworkin|Joris-Karl Huysmans|Mercè Rodoreda|Aleksis Kivi|Ludvig Holberg|
  Thomas Wolfe|Bettina von Arnim|Richard Matheson|Waris Dirie|Joseph von Eichendorff|George Meredith|Božena Němcová|
  Eric Idle|Rupert Everett|Antoine François Prévost|Bernard-Henri Lévy|Nick Cave|Pierre Choderlos de Laclos|Max Brod|
  Charlotte Perkins Gilman|Rebecca West|Joss Whedon|L. Ron Hubbard|J. G. Ballard|A. J. Cronin|Madeleine de Scudéry|
  Pierre Loti|Elisabeth of Wied|Ravindra Prabhat|Georges Duhamel|Jean Giono|Sofi Oksanen|Alain Robbe-Grillet|
  Alexander Radishchev|Anna Karina|Frédéric Beigbeder|Laura Mancinelli|Victoria Amelina|Alfred Jarry|Bulat Okudzhava|
  Carroll Baker|Harriet Martineau|Pío Baroja|Andrei Platonov|José Maria de Eça de Queirós|Makoto Shinkai`,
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
  Martin Wickramasinghe|Fatima Bhutto|Kevin Kwan|Tan Twan Eng|F. Sionil José|Nick Joaquin|Gustav Meyrink|
  Dubravka Ugrešić|Brian Aldiss|Pierre Boulle|Éric Rohmer|Frances Marion|Henry de Montherlant|Lin Yutang|Karin Boye|
  Madame de Lafayette|Curzio Malaparte|Richard Aldington|Remy de Gourmont|Jules Amédée Barbey d'Aurevilly|
  Gottfried Benn|Cees Nooteboom|Harry Harrison|Felix Salten|Monique Wittig|Chris Colfer|Nathalie Sarraute|
  Alain-Fournier|Thomas Mayne Reid|Natalie Clifford Barney|Inca Garcilaso de la Vega|Zelda Fitzgerald|Frank Miller|
  Alexander Grin|Lauren Graham|Tobias Smollett|Anna de Noailles|Blaise Cendrars|Alain-René Lesage|Djuna Barnes|
  Éric-Emmanuel Schmitt|Lucía Etxebarria|Russell Brand|Christopher Isherwood|Branislav Nušić|Dmitry Merezhkovsky|
  Christopher Tolkien|Giovanni Battista Belzoni|Betti Alver|George Steiner|Alex Haley|Katherine Anne Porter|
  Erskine Caldwell|Dalton Trumbo|Leonora Carrington|John Berger|Wilhelm Raabe|Pierre Louÿs|Jens Peter Jacobsen|
  Jean-Baptiste Alphonse Karr|Arto Paasilinna|Ramón María del Valle-Inclán|James Hadley Chase|Josep Pla|James Agee|
  Robert Shaw|Marcel Aymé|Raymond Radiguet|Irène Némirovsky|Martha Gellhorn|Maurice de Vlaminck|Frances Burney|
  Simon Newcomb|Edward Bellamy|Molly Ringwald|Mori Ōgai|Peter Ackroyd|François Coppée|E. L. James|Ricarda Huch|
  Charles Nodier|Maria Dąbrowska|Michel Tournier|Edna Ferber|Anna Gavalda|Michel Butor|Ethel Lilian Voynich|Ed Wood|
  Edogawa Ranpo|Khachatur Abovian|Hector Malot|Annette von Droste-Hülshoff|Robert Sheckley|Giovannino Guareschi|
  Elsa Triolet|Daniel Keyes|Eleanor H. Porter|H.D.|Vita Sackville-West|Yasmina Reza|Carl Van Vechten|Leopoldo Alas|
  Camilla Läckberg|David Lodge|Edward Abbey|Vasily Aksyonov|Marion Zimmer Bradley|Jerzy Kosiński|Paul Morand|
  Fazil Iskander|María Elena Walsh|Amber Benson|Hugo Gernsback|Robert Bloch|Robert Harris|John Barth|Eugène Scribe|
  Sterling Hayden|Jakob Wassermann|Irving Stone|Edmond François Valentin About|J. B. Priestley|MacKenzie Scott|
  Juan Carlos Onetti|Friedrich Heinrich Jacobi|Ilse Aichinger|Theodore Sturgeon|Marie d'Agoult|Daniel Handler|
  Jeppe Aakjær|Julien Gracq|Fernando Arrabal|Marceline Desbordes-Valmore|Adam Zagajewski|Irwin Shaw|John Fante|
  Chico Buarque|B. Traven|Miguel Delibes|William Goldman|Patrick Moore|David Mamet|Anita Loos|
  Friedrich Maximilian von Klinger|Emilia Pardo Bazán|Virginie Despentes|Jimmy Buffett|Jack Vance|Panait Istrati|
  Richard Brautigan|Martin Walser|Valentin Kataev|Paul Scarron|Craig Ferguson|Jenny Erpenbeck|Herbert Lom|
  Madame d'Aulnoy|Józef Ignacy Kraszewski|David Benioff|Mário de Andrade|Marie NDiaye|Philip José Farmer|Li Yu|
  Lydia Davis|Billy Dee Williams|Robert Merle|Carl Jonas Love Almqvist|Léon Bloy|Hanif Kureishi|Georges Rodenbach|
  Elizabeth Strout|Amy Sedaris|Eleanor Farjeon|Andrew Lang|Kathy Acker|Pascal Quignard|Richard Brooks|Fred Vargas|
  Jules de Goncourt|Brian O'Nolan|Max Beerbohm|C. Northcote Parkinson|Robert Anton Wilson|Robert Silverberg|
  Jonathan Littell|Sait Faik Abasıyanık|Ignacy Krasicki|Conrad Aiken|Emil Ludwig|Lilli Palmer|Fredric Brown|
  Robin Morgan|Vera Brittain|Santiago Rusiñol i Prats|George Gissing|Rod Serling|Silvina Ocampo|Hiba Abu Nada|
  Viktor Suvorov|Jeremias Gotthelf|Mary McCarthy|Gabriela Zapolska|Ichiyō Higuchi|Per Olov Enquist|Alizé Cornet|
  Juhani Aho|Walter Pater|Meg Cabot|Juan Goytisolo|Jeffrey Kent Eugenides|Mohsen Makhmalbaf|A. E. van Vogt|Greg Bear|
  Edwin Abbott Abbott|Yury Olesha|James Hilton|Tristan Bernard|Antony Beevor|Sessue Hayakawa|Georg Heym|Ivan Klíma|
  Ben Hecht|E. P. Thompson|Jessica Jung|Alex Garland|Will Eisner|Francisco Ayala|Elio Vittorini|Dag Solstad|
  Nicolas-Edme Rétif|Bruce Chatwin|Jean Moréas|Bruce Sterling|Howard Fast|Régis Debray|Mark Gatiss|al-Tayyib Salih|
  Lydia Maria Child|May Ziadeh|Anthony Doerr|Mick Foley|Israel Zangwill|Ouida|Joanna Russ|John Barrowman|
  John W. Campbell|Richard Ford|Alexander Knox|Fernanda Torres|Bernardo Atxaga|Jeanne Marie Leprince de Beaumont|
  Frederick Marryat|Vítězslav Nezval|Gerald Gardner|Vladimir Bartol|Neil Jordan|Jack Williamson|Émile Gaboriau|
  Philippe Sollers|Mikhail Artsybashev|Robert M. Pirsig|Evan Hunter|Fujiwara no Teika|Gary Gygax|
  Eduardo Mendoza Garriga|Karl Gutzkow|Siri Hustvedt|J. Michael Straczynski|Gloria Vanderbilt|Samuel Fuller|
  Claribel Alegría|Raymond Williams|Nina Berberova|Robert Crumb|C. J. Cherryh|Fernán Caballero|Fatma Aliye Topuz|
  Donna Leon|Edgar Lee Masters|Joe Haldeman|Robin Cook|Donald Barthelme|Honoré d'Urfé|Jeff Lindsay|Helen Wills|
  John Cleland|R. A. Salvatore|Mateo Alemán|Ayşe Kulin|Philippe Soupault|Gordon Parks|Nathanael West|
  Heimito von Doderer|Geraldine Brooks|Candace Bushnell|Barbara Barrie|Rosa Montero|Ruth Chatterton|
  Catherine Breillat|Beryl Bainbridge|Leigh Brackett|Radclyffe Hall|Nelson Algren|Jurji Zaydan|Tab Hunter|
  Rebecca Walker|Eric Bogosian|Bruce Boxleitner|William Dean Howells|Georges Courteline|Mustafa Balel|James Jones|
  James Doohan|Neale Donald Walsch|Anne Wiazemsky|Corrado Alvaro|Thomas Love Peacock|Stefano Benni|Pierre Lemaitre|
  Zabel Yesayan|Selma Rıza|James M. Cain|Daína Chaviano|Rita Mae Brown|Anne Desclos|Marie Corelli|Vera Panova|
  James Blish|Jean Marsh|D. B. Weiss|Hiromi Kawakami|Dawn French|Juan Marsé|Hugh Walpole|William Boyd|John O'Hara|
  Nicole Krauss|Gregory Corso|Philippe Claudel|Tracy Chevalier|Jean Echenoz|Stephen Baxter|Alexandre Astruc|
  Kader Abdolah|Tarjei Vesaas|Alfred Andersch|Peter Benchley|Mendele Mocher Sforim|Muhammad Asad|
  Jean-Pierre Claris de Florian|Clark Ashton Smith|Charles Maturin|Willem Frederik Hermans|Jonathan Lethem|
  Thomas Nashe|Dinah Craik|Janosch|Margaret Drabble|Penelope Lively|Richard Powers|Paul Theroux|Juliette Adam|
  Arthur Golden|Dorothy Allison|John Scalzi|Miloš Crnjanski|Amadou Hampâté Bâ|Inger Christensen|Nella Larsen|
  Mamoru Oshii|Dave Barry|Tom Robbins|Abanindranath Tagore|Mary Renault|Andre Norton|Lady Caroline Lamb|Jean Webster|
  Katie Price|Issei Sagawa|Charles Brockden Brown|Washington Allston|Walter Tevis|William Harrison Ainsworth|
  Jonathan Stroud|Winston Groom|John Hersey|Matilde Serao|Quim Monzó|Antonio Muñoz Molina|John Dickson Carr|
  Chris Elliott|Stephen Collins|John D. MacDonald|Mary Mapes Dodge|Florian Zeller|Leo Perutz|Cécile Aubry|
  Sébastien Japrisot|Judith Godrèche|Uladzimir Karatkievich|Jean-Philippe Toussaint|Paolo Bacigalupi|Hal Clement|
  Noah Gordon|Jean de Meun|Ennio Flaiano|Adalet Ağaoğlu|Mohammed Dib|George Moore|William Inge|DBC Pierre|Gerard Reve|
  Jean Raspail|Ahlam Mosteghanemi|Colin Wilson|Joe Orton|John Brunner|Peter Matthiessen|Fernando del Paso|Zoe Sugg|
  Sanu Sharma|Elizabeth von Arnim|Fritz Reuter|Paula von Preradović|Ludwig Anzengruber|Annie Dillard|Sylvie Testud|
  Tobias Wolff|Andrew Robinson|Jean-Jacques Beineix|Kwame Anthony Appiah|Alfred Austin|Léo Taxil|V. C. Andrews|
  Isabelle Carré|Harry Turtledove|Anne Perry|Alice Bradley Sheldon|Kerstin Ekman|Nancy Huston|Laurent Gaudé|
  James Oliver Curwood|David Storey|Aleksey Pisemsky|Paul Féval|Marcel Schwob|Robert T. Bakker|Charlaine Harris|
  Joseph Kessel|Cornelius Ryan|Wendell Berry|Pascal Bruckner|Shere Hite|Charles Paul de Kock|Peter Farrelly|
  Roger Peyrefitte|Roland Topor|Aksel Sandemose|Cyril M. Kornbluth|Gloria E. Anzaldúa|Ann Leckie|Futabatei Shimei|
  César Aira|Akosua Busia|Paddy Chayefsky|Jacqueline Susann|Jacques Cazotte|Ellen Glasgow|Louis Pergaud|Horatio Alger|
  Janis Ian|Stella Gibbons|Eric Temple Bell|James Branch Cabell|Muhsin al-Ramli|Veniamin Kaverin|Svatopluk Čech|
  Pierre Schoendoerffer|Giulio Angioni|Daniil Granin|Lord Alfred Douglas|Mikhail Kuzmin|Michael Nesmith|
  L. Sprague de Camp|Sholem Asch|Gunnar Gunnarsson|Wyndham Lewis|Lars Saabye Christensen|Hubert Selby Jr.|Yoko Tawada|
  Enrique Vila-Matas|William Hope Hodgson|Tom Sharpe|Mary Elizabeth Braddon|Leo Buscaglia|Susan Abulhawa|
  Frances Ellen Watkins Harper|Roxane Gay|Brigitte Fontaine|Russell Kirk|Gonzalo Torrente Ballester|
  Yrsa Sigurðardóttir|Nadine Trintignant|Yvonne Mitchell|Raicho Hiratsuka|Jeff VanderMeer|Takeo Arishima|
  Takiji Kobayashi|Concepción Arenal Ponte|Marmaduke Pickthall|Cristina Peri Rossi|William Gaddis|Felix Timmermans|
  Yasushi Inoue|Grace Aguilar|Marie-Claire Blais|Nancy Kress|Sherman Alexie|Edmund White|N. Scott Momaday|
  Victor Erofeyev|Oskar Maria Graf|Thomas Bailey Aldrich|Kjell Westö|Dick Francis|Antonine Maillet|
  Juan Gabriel Vásquez|Catulle Mendès|Kafū Nagai|Damon Knight|Marie Luise Kaschnitz|Jim Carroll|Elinor Glyn|
  Paul Petersen|Tim Powers|Robert James Waller|Murray Leinster|Letitia Elizabeth Landon|John Edward Williams|
  Hank Green|Henry Kuttner|Christophe Honoré|Timur Vermes|Jan Wolkers|Louis Hémon|Ben Bova|Pierre Daninos|
  George Borrow|Lidija Dimkovska|David Lagercrantz|Han Suyin|Julio Baghy|Lauren Weisberger|Louis Bromfield|
  Elizabeth Goudge|Roberto Arlt|Karin Fossum|John Varley|Gypsy Rose Lee|Ivar Lo-Johansson|Eric Ambler|Zhou Weihui|
  August Derleth|Jane Asher|Lajos Zilahy|Marina Lewycka|Marilyn French|Michel Verne|Alison Lurie|Jim Thompson|
  Timothy Zahn|Alice Hoffman|Lester del Rey|Chris Abani|Erri De Luca|Marija Jurić Zagorka|Ronald Harwood|Frank Norris|
  David Simon|Algis Budrys|Aleksandar Hemon|Herbert Achternbusch|Walter M. Miller|M. John Harrison|Monica Ali|
  Dennis Miller|Miho Mosulishvili|Marcel Arland|Donald E. Westlake|C. L. R. James|Sophie von La Roche|Arnon Grunberg|
  Earl Derr Biggers|Georges Ohnet|Yury Tynyanov|Caroline Norton|Jean-Christophe Grangé|Piers Anthony|Ian Stewart|
  Tahar Djaout|Jane Smiley|Charles Fort|James Anthony Froude|Cyril Connolly|Maria Teresa Horta|Justine Musk|
  Djaïli Amadou Amal|Ottessa Moshfegh|Tess Gerritsen|Fritz Mauthner|Hilde Domin|Paula Fox|Jorge Edwards|
  Elizabeth Kostova|Alice Sebold|Liane de Pougy|Robert Pinget|Will Self|Delphine de Vigan|Katherine Applegate|
  Fumiko Enchi|Karin Michaëlis|L. P. Hartley|Giovanni Francesco Straparola|Larry Kramer|Shaun Tan|
  Gabriela Adameșteanu|Victoria Benedictsson|Lauren Beukes|Gilles Leroy|Chariton|Gertrudis Gómez de Avellaneda|
  Patrick Leigh Fermor|Bessie Emery Head|Thomas M. Disch|Kate O'Mara|Leyla Erbil|Grant Allen|Susan Glaspell|
  Claude Prosper Jolyot de Crébillon|Mel Tormé|Atsushi Nakajima|Johan Borgen|Miodrag Bulatović|Christopher Morley|
  Carolina Coronado|Julius Zeyer|Sefi Atta|Félicien Marceau|Roger Vailland|Takizawa Bakin|Paul Goodman|
  Marjorie Kinnan Rawlings|Paul Adam|Paul Andreu|Stephen Vincent Benét|Robert W. Chambers|Jean-Paul Dubois|
  James Montgomery Flagg|Edward Everett Hale|Halid Ziya Uşaklıgil|Sarah Orne Jewett|Gordon R. Dickson|
  Robert van Gulik|Cristina Comencini|Scott Turow|James Salter|Robert B. Parker|Lars Norén|Klaus Rifbjerg|
  Oswald de Andrade|Amelia Edwards|René Barjavel|Ann Bannon|Lucy Hawking|Ayesha Al-Taymuriyya|
  Robert Michael Ballantyne|Nicholas Meyer|Rafik Schami|Edward Elmer Smith|Dion Fortune|Antonia Fraser|Anne Golon|
  Tanith Lee|Naja Marie Aidt|Caroline Graham|Ana Maria Machado|Oscar Hijuelos|Charlotte Mary Yonge|
  Nicholas Patrick Stephen Wiseman|Angus Wilson|Cecily von Ziegesar|Tsubouchi Shōyō|Fernando Vallejo|
  Étienne Pivert de Senancour|Edith Pargeter|Cornell Woolrich|Louis Adamic|Norman Douglas|Federigo Tozzi|
  Andrée Chedid|Charles-Louis Philippe|Alfredo Bryce Echenique|Robert Coover|Darren O'Shaughnessy|
  Eleanor Hallowell Abbott|Thor Vilhjálmsson|André Pieyre de Mandiargues|Malcolm Bradbury|Tom Rob Smith|Kōji Suzuki|
  Heinz G. Konsalik|Sara Shepard|Botho Strauss|Uwe Timm|Fumiko Hayashi|Denis Johnson|Ben Elton|George Adamski|
  Sunetra Gupta|Jane Yolen|Marguerite Abouet|Lesley Lokko|Karen Joy Fowler|Ghada al-Samman|Jokha al-Harthi|
  Penn Jillette|Noah Hawley|Saša Stanišić|Humphrey Carpenter|Robert Charles Wilson|Scott Westerfeld|Kate Wilhelm|
  Charles Reade|Herbjørg Wassmo|Michael Frayn|Sandra Brown|Alfred Capus|S. S. Van Dine|Lorrie Moore|
  Carmen Martín Gaite|Reki Kawahara|Edith Bruck|Alan Dean Foster|Marge Piercy|Édouard Glissant|Winston Graham|
  Marc Connelly|Sarah Josepha Hale|Remco Campert|John P. Marquand|Vasily Belov|Giannina Braschi|Peter S. Beagle|
  Tōson Shimazaki|Leonard Woolf|Stephen R. Donaldson|João Ubaldo Ribeiro|Paul Gallico|James Gunn|Ernest Dowson|
  Sabine Baring-Gould|Mona Simpson|Kjell Askildsen|Nicholas Evans|Léon Werth|Stephen J. Cannell|Jonathan Coe|
  Gustave Aimard|Margaret Weis|Max Aub|Matthew Weiner|Leslie Feinberg|Moacyr Scliar|Helen Dunmore|René Daumal|
  Naomi Mitchison|Marco Casagrande|Jean Rouaud|Marcel Prévost|Ron Ely|Eugenie Marlitt|Sony Lab'ou Tansi|Helle Helle|
  Horace McCoy|John Gardner|James Dickey|W. W. Jacobs|Mohammad-Ali Jamalzadeh|Anny Duperey|Jo Walton|Rose Wilder Lane|
  Padma Sachdev|Tony Robinson|David Szalay|Ayobami Adebayo|Forrest J Ackerman|Rudy Rucker|Vonda N. McIntyre|
  Elizabeth Moon|Catherine Lucile Moore|Joan Aiken|Lawrence Block|Tanella Boni|Mercedes de Acosta|Ariel Dorfman|
  Patricia Bredin|Marie Adelaide Belloc Lowndes|Margit Kaffka|Alba de Céspedes|Ian McDonald|James Herbert|
  Fyodor Gladkov|David Almond|Warren Ellis|Christopher Priest|Laurell K. Hamilton|Calixthe Beyala|Alifa Rifaat|
  Françoise Mallet-Joris|Gardner Dozois|John Braine|Enrique Jardiel Poncela|Marguerite Audoux|James Rollins|
  Gabrielle-Suzanne de Villeneuve|Elizabeth Inchbald|Yusuf Idris|Anne Michaels|Jan Kjærstad|Edmond Hamilton|
  Shūji Terayama|Theodore Roszak|Gunnar Staalesen|André Salmon|James Lipton|André Theuriet|Michael Herr|
  Helen Hunt Jackson|George du Maurier|Mary Augusta Ward|Stella Rimington|Jorge Ibargüengoitia|James Frey|René Maran|
  Ingrid Noll|John Norman|Richard Hell|Dorothy Richardson|Bernice Rubens|Roy Jacobsen|Chester Himes|
  Catherynne M. Valente|Sheri S. Tepper|Steven Pressfield|Kama Sywor Kamanda|Arsène Arnaud Claretie|
  Einar Már Guðmundsson|Tommaso Landolfi|Claudine Guérin de Tencin|Frédéric Dard|Judith Gautier|Marilyn Quayle|
  Lionel Trilling|Véronique Tadjo|Eka Kurniawan|Varsha Adalja|Stephen Gaghan|Margaret Oliphant|Carmen de Burgos|
  Esteban Navarro|Lucinda Riley|Meena Alexander|Ingo Schulze|Ferdinand von Schirach|Dorothea von Schlegel|
  Willibald Alexis|Jack Finney|Thomas Brezina|Brigitte Reimann|Sion Sono|Gertrude Atherton|Richard K. Morgan|
  Lionel Shriver|Lucius Shepard|Pat Cadigan|Nobuko Yoshiya|Nalo Hopkinson|Sanjay Gupta|Nh. Dini|Antoine Furetière|
  Jerry Pournelle|Laila Lalami|Walter Abish|Andy McNab|Werewere Liking|Derrick Jensen|Polly Samson|Émile Souvestre|
  Norman Manea|Sven Delblanc|Michael Swanwick|Constantin Virgil Gheorghiu|Katherine Pancol|Ingvar Ambjørnsen|Yiyun Li|
  Helen Churchill Candee|Sydney, Lady Morgan|Sanmao|Helene Hanff|Lucía Puenzo|Ömer Seyfettin|Latifa al-Zayyat|
  Mike Mignola|Daniel Quinn|Zona Gale|Carl Hiaasen|Steve Berry|Tim O'Brien|Thomas Lennon|Mark Aldanov|Jules Janin|
  Michael Blake|Naoya Shiga|Laurens van der Post|Clorinda Matto de Turner|Renate Dorrestein|Pierre Jean Jouve|
  James Aldridge|Auguste Maquet|Peter Berling|Paul Goma|Taylor Caldwell|Alexandre Jardin|R. A. Lafferty|Michel Faber|
  Jim Butcher|Bernardo Guimarães|Martin Cruz Smith|Yvonne Vera|Johnston McCulley|Doppo Kunikida|Israel Joshua Singer|
  Mike Resnick|Thomas Lodge|Sonallah Ibrahim|Anna Katharine Green|Mariana Enriquez|Taos Amrouche|Gilbert Cesbron|
  Rosie Malek-Yonan|Megan Abbott|Valeria Luiselli|Ruth Ozeki|Ango Sakaguchi|Brigitte Kronauer|José Giovanni|
  Virginie Ancelot|Martin Suter|Marianne Fredriksson|Edouard Rod|Anchee Min|Anthony Boucher|Peter Stamm|
  Robert Hugh Benson|Nélida Piñon|Mike Hodges|Walter Mosley|Edward Bunker|Leena Lehtolainen|Rebecca Miller|Sax Rohmer|
  Charles Portis|Amy Levy|Glen A. Larson|Kelly Link|William Kennedy|Amma Darko|Evelyn Underhill|Norman Spinrad|
  May Sinclair|Andrew Sean Greer|Edmond Jaloux|Brian Herbert|Shirley Ann Grau|Marthe Bibesco|Sakyo Komatsu|
  Mike Mullane|William H. Gass|Abdellah Taïa|Henry Darger|Nathacha Appanah|Zoé Valdés|Juan José Millás|
  Georges Eekhoud|Gamal El-Ghitani|Ramón J. Sender|Gabriel Chevallier|Frederick Rolfe|Lawrence Wright|
  Leslie Charteris|Oliver La Farge|Cordwainer Smith|Glen Cook|Terry Bisson|Tom Tryon|Cottin|William Tenn|Ozaki Kōyō|
  John R. Pierce|Tony Duvert|J. P. Donleavy|Edward Frederic Benson|Mark Frost|Joseph Wambaugh|William Henry Hudson|
  Eric Frank Russell|Uwe Tellkamp|Gilbert Adair|Richard Price|Clara Reeve|Fito Páez|Emilie Flygare-Carlén|
  George Alec Effinger|Lee Falk|Dee Brown|Vitaliano Brancati|Camille Lemonnier|John Antoine Nau|Michel Tremblay|
  Ring Lardner|Charlotte Turner Smith|Adam Johnson|Jane Taylor|María Dueñas|Jim Harrison|Bel Kaufman|
  José Manuel Caballero|Vernon Lee|Maxine Kumin|Laurie Halse Anderson|Enrique Gaspar|Pasquale Festa Campanile|
  Patrick Ness|Valerie Plame|Ruta Sepetys|Alki Zei|Yulia Latynina|Lola Shoneyin|Lauren Groff|Gaël Faye|Curt Siodmak|
  Jenő Rejtő|Maja Haderlap|Francisco Coloane|Justin Cronin|Lars Ahlin|Alexandra Ripley|Meera Syal|Jean Desmarets|
  Trudi Canavan|Ferenc Karinthy|Susanna Kaysen|Elizabeth Bear|Armando Palacio Valdés|Ntozake Shange|Yervant Odian|
  Agustina Bessa-Luís|Kyōka Izumi|André Schwarz-Bart|Jean Van Hamme|Sakutarō Hagiwara|Terry Southern|David Ignatius|
  Virginia Hamilton|Klementyna Hoffmanowa|Dorota Masłowska|Elizabeth Hand|Nina Bawden|Fannie Flagg|Ellen Kushner|
  Alexander Prokhanov|Russell Banks|Mary Woronov|Francis Marion Crawford|Chiung Yao|Ramsey Campbell|Jean Stafford|
  Catharine Trotter|David Garnett|Masuji Ibuse|Phyllis A. Whitney|Julia Navarro|Arthur Laurents|Jane Dieulafoy|
  Daniel Clowes|MacKinlay Kantor|Jack McDevitt|Yasutaka Tsutsui|Kim Newman|Radwa Ashour|John Jakes|Dan Abnett|
  James Morrow|Jean Aicard|Dahlia Ravikovitch|Eliza Haywood|Owen Wister|Tracy Hickman|Douglas Preston|Philippe Delerm|
  Attilâ İlhan|Shinichi Hoshi|Janet Asimov|Radka Denemarková|Kim Thúy|Edward P. Jones|Helen Oyeyemi|
  Jorge Icaza Coronel|Jorge de Montemor|Yuriko Miyamoto|Jessie Redmon Fauset|Elvira Dones|John Mortimer|P. H. Newby|
  Jean Ray|Mary Darby Robinson|Emmanuel Bove|George Nader|Shōhei Ōoka|Arthur Quiller-Couch|Rebecca Goldstein|
  Frank Schätzing|Avram Davidson|Oscar Micheaux|Abraham Grace Merritt|Abraham Polonsky|Nicola Griffith|
  Philippe Besson|Hermann Kesten|Nino Haratischwili|Hans Hellmut Kirst|Wolfgang Koeppen|Hampton Fancher|Nat Hentoff|
  Heather Hunter|Mahmoud Dowlatabadi|Kim Leine|Rupert Holmes|Françoise de Graffigny|Robert de Flers|Kenjirō Tokutomi|
  Robert B. Sherman|Robert Aickman|Tim LaHaye|Ann-Marie MacDonald|J. Slauerhoff|Corín Tellado|Jo Brand|Alvah Bessie|
  Jean Vautrin|Joaquin Miller|Sylvain Tesson|Tatiana de Rosnay|William Gilmore Simms|Lucie Delarue-Mardrus|Hall Caine|
  Jane Porter|Philippe Hériat|Richard Doddridge Blackmore|Al Roker|Sara Coleridge|Júlia Lopes de Almeida|
  Seanan McGuire|Ana Teresa Parra Sanojo|Lydie Salvayre|Brian Stableford|Sigrid Nunez|Josefina Molina|
  Pauline Pfeiffer|Dolores Redondo|J. Bernlef|Sybille Bedford|Wilhelm Genazino|Edgar Hilsenrath|Zaynab Alkali|
  Victor Cherbuliez|Lazar Ristovski|Adolphe d'Ennery|Tony Hillerman|Betje Wolff|Sibylle Lewitscharoff|Kim Myung-sun|
  Lilian Jackson Braun|Rosemary Sutcliff|Fred Saberhagen|William Monahan|Margaret Truman|Zeruya Shalev|
  Sibylle Riquetti de Mirabeau|Andrew Vachss|Joan D. Vinge|Francis Carco|Vénus Khoury-Ghata|Daniel-Rops|David Weber|
  Jerome Bixby|Paco Ignacio Taibo II|Irvin S. Cobb|Edmund Clerihew Bentley|David Gerrold|Mary Eleanor Wilkins Freeman|
  Randall Garrett|Hitomi Kanehara|Linda Woolverton|Kate Bornstein|Joan Lindsay|Madeleine Thien|Albert Sánchez Piñol|
  Alyson Noël|Susanna Rowson|Pascal Lainé|Rex Beach|Jaime Bayly|Barry Unsworth|Richard Hughes|Helen DeWitt|
  Pierre Souvestre|Bella Rosenfeld|Giovanni Battista Giraldi|Louis Henri Boussenard|Frances Brooke|Jô Soares|
  Stanley Middleton|Philippe Djian|Mina Loy|Jeff Noon|Joseph Joffo|Champfleury|Rudolfo Anaya|
  Manuel Antônio de Almeida|Gary Shteyngart|Lloyd C. Douglas|Stefan Molyneux|Helen Maria Williams|Mo Hayder|
  Hamlin Garland|R. C. Sherriff|Lois Duncan|Mark Z. Danielewski|Violet Keppel Trefusis|George MacDonald Fraser|
  Stanley G. Weinbaum|Sylvia Townsend Warner|Albert Robida|Michael Bishop|Walter Besant|Macedonio Fernández|
  Emmanuel Roblès|John Wain|Peter Cheyney|Ferenc Móra|Peter David|Russell Hoban|Marion Chesney|Stephen Hunter|
  Henrik Nordbrandt|Rhoda Broughton|Julio Ramón Ribeyro|Roland Dorgelès|Lídia Jorge|José Mauro de baskonseloz|
  Albert Cossery|Louis Guilloux|Margaret Kennedy|Luisa Valenzuela|Ibrāhīm Kūnī|Donald A. Wollheim|Abdulla Qodiriy|
  Jean Cau|Alexander Bek|Paula Gunn Allen|Geoffrey A. Landis|Brigitte Giraud|Sarat Chandra Das|
  Barbara Taylor Bradford|Sara Paretsky|Michelle Paver|Percival Everett|Leila Abouzeid|Katarina Mazetti|
  Charlie Jane Anders|Yaba Badoe|Ananda Devi|DuBose Heyward|Yambo Ouologuem|Isabel Briggs Myers|Dominique Bona|
  Matthew Nable|María de Zayas|Edwin Atherstone|Francis de Miomandre|Laura Riding|Alexander Amfiteatrov|
  Mari Jungstedt|Mazo de la Roche|Xavier de Montépin|Mike Gold|Ajit Cour|Adam Darius|Robert Fulghum|Panas Myrnyi|
  Kunzang Choden|Paul Arène|Hugh Howey|Nadifa Mohamed|G. Willow Wilson|Martha Wells|Clementina Black|Kathleen Norris|
  Mariya Stepanova|Mariam Petrosyan|Sophie Hannah|Swarnakumari Devi|Sakina Akhundzadeh|Çiler İlhan|Amor Towles|
  Ayesha Harruna Attah`,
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
