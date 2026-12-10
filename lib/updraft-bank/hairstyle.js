export default {
 id: 'hairstyle',
 title: 'Name a hairstyle or haircut',
 icon: '💇',
 note: 'Ponytail, bob, braid, buzz cut, fade, bun…',
 common: `Ponytail|Braid|Bun|Bob|Pixie cut|Crew cut|Buzz cut|Mohawk|Fringe|Layers|Bald|Pigtails|Afro|Dreadlocks|Mullet|
  Bowl cut|Undercut|Fade|Spiky hair`,
 uncommon: `Side part|Messy bun|Top knot|Half-up half-down|French braid|Fishtail braid|Cornrows|Box braids|Comb over|Quiff|
  Pompadour|Slicked back|Man bun|Feather cut|Step cut|Perm|Updo|Shaved head|Flat top|Side ponytail|Curtain bangs|
  Blowout|Twin braids|Low bun|High ponytail|Low ponytail|Layered bob|Long bob|Taper|Side-swept bangs|Blunt bangs|
  Baby bangs|Shoulder-length cut|Messy ponytail|Sleek ponytail|Sleek bun|Ballerina bun|Sock bun|Donut bun|
  Half ponytail|Braided ponytail|Braided bun|Bubble ponytail|Space bun|High bun|Curly bob|Wavy bob|Pin-straight|
  Long layers|Short layers|Face-framing layers|Waves|Half-up top knot|Sadhana cut|Katora cut`,
 rare: `Dutch braid|High and tight|Caesar cut|French crop|Ivy League|Skin fade|Shag|Wolf cut|Butterfly cut|A-line bob|
  Blunt cut|U cut|V cut|The Rachel|Beehive|Bouffant|Beach waves|Ringlets|French twist|Chignon|Space buns|Bantu knots|
  Waterfall braid|Crown braid|Faux hawk|Emo hair|Pageboy|Middle part|Hime cut|Hi-top fade|Shingle bob|Jheri curl|
  Spiral perm|Crimped hair|Feathered hair|Mod cut|Ducktail|Line up|Low fade|High fade|Mid fade|Burst fade|Drop fade|
  Textured crop|Sidecut|Bubble braid|Rope braid|Rattail|Italian bob|French bob|Micro bob|Bixie|Mixie|
  Textured bob|Graduated bob|Inverted bob|Stacked bob|Asymmetrical bob|Choppy bob|Clavicut|Wedge cut|
  Edgar cut|Temple fade|Razor fade|Shadow fade|Induction cut|Burr cut|Butch cut|Brush cut|Princeton cut|
  Modern shag|70s shag|Octopus cut|Hush cut|Kitty cut|C-cut|Wispy bangs|Micro bangs|Birkin bangs|
  Bottleneck bangs|Bardot bangs|Knotless braids|Feed-in braids|Stitch braids|Lemonade braids|Goddess braids|
  Bohemian braids|Passion twists|Spring twists|Marley twists|Kinky twists|Two-strand twists|Butterfly locs|
  Soft locs|Goddess locs|Micro locs|Freeform locs|Hollywood waves|S-waves|Corkscrew curls|Spiral curls|
  Digital perm|Body wave|Pouf|Silk press|Brazilian blowout|Bedhead|360 waves|Finger coils|Comb coils|
  Tere Naam cut|Gajra bun|Paranda braid`,
 deep: `Victory rolls|Finger waves|Pin curls|Marcel wave|Twist out|Sisterlocks|Faux locs|Senegalese twists|Fulani braids|
  Crochet braids|Micro braids|Milkmaid braid|Liberty spikes|Devilock|Tonsure|Shikha|Queue|Chonmage|Bro flow|Hard part|
  Jellyfish cut|Eton crop|Bettie bangs|Gibson girl|Poodle cut|Mop top|Flat twist|Garconne|Flapper bob|
  Boyfriend bob|Bubble bob|Wob|Tapered pixie|Undercut pixie|Deathhawk|Reverse mohawk|Bi-hawk|Skullet|Shullet|
  Scene hair|Goth hair|E-boy hair|Surfer hair|Braid out|Wash and go|TWA|Teen weeny afro|Afro puff|High puff|
  Pineapple updo|Gibson tuck|Gibson roll|Banana clip updo|Claw clip updo|Hot rollers|Roller set|Flexi rod set|
  Perm rod set|Wet look|Four-strand braid|Five-strand braid|Pull-through braid|Infinity braid|Corset braid|
  Snake braid|Zipper braid|Dragon braid|Mohawk braid|Viking braids|Tribal braids|Havana twists|Distressed locs|
  Barrel twists|Conk|S-curl|Mundan|Jata|Kesh|Odango|Twin tails|Ahoge|Shimada|Mage|Oiran|Princess cut|
  Farrah cut|Ghost layers|Zigzag part|Deep side part|Side-shave|Temple undercut|Nape undercut|Drop mullet|
  Mini mullet|Wolf mullet|Zero cut|Regulation cut|Half-moon bangs|Clip-on bangs|Faux bangs|
  Wavy lob|Curly shag|Long shag|Pixie bob|Choppy pixie|Messy quiff|Textured quiff|Classic pompadour|
  Temple taper|Low taper fade|High taper fade|Burst taper|Comb-over fade|Slicked-back undercut|
  Blunt lob|Curly bangs|Wispy layers|V-shaped layers|U-shaped layers`,
 aliases: {
  'Pony tail': 'Ponytail', 'Pony': 'Ponytail', 'Plait': 'Braid', 'Plaits': 'Braid', 'Choti': 'Braid', 'Chotti': 'Braid', 'Braids': 'Braid',
  'Plaited hair': 'Braid', 'Juda': 'Bun', 'Jooda': 'Bun', 'Hair bun': 'Bun', 'Bob cut': 'Bob', 'Pixie': 'Pixie cut', 'Military cut': 'Crew cut',
  'Army cut': 'Crew cut', 'Buzzcut': 'Buzz cut', 'Mohican': 'Mohawk', 'Bangs': 'Fringe', 'Layer cut': 'Layers', 'Layered cut': 'Layers',
  'Layered hair': 'Layers', 'Bald head': 'Bald', 'Bunches': 'Pigtails', 'Two ponytails': 'Pigtails', 'Dreads': 'Dreadlocks', 'Locs': 'Dreadlocks',
  'Locks': 'Dreadlocks', 'Mushroom': 'Bowl cut', 'Mushroom cut': 'Bowl cut', 'Spikes': 'Spiky hair', 'Spiked hair': 'Spiky hair',
  'Side parting': 'Side part', 'Topknot': 'Top knot', 'Half up half down': 'Half-up half-down', 'Half up': 'Half-up half-down',
  'French plait': 'French braid', 'Fishtail': 'Fishtail braid', 'Fishtail plait': 'Fishtail braid', 'Fish braid': 'Fishtail braid',
  'Combover': 'Comb over', 'Slick back': 'Slicked back', 'Slicked-back hair': 'Slicked back', 'Feathered cut': 'Feather cut',
  'Permanent wave': 'Perm', 'Permed hair': 'Perm', 'Up do': 'Updo', 'Shaved': 'Shaved head', 'Flattop': 'Flat top', 'Curls': 'Ringlets',
  'Curtain fringe': 'Curtain bangs', 'Curtains': 'Curtain bangs', 'Blow dry': 'Blowout', 'Double braids': 'Twin braids', 'Two braids': 'Twin braids',
  'Boxer braids': 'Twin braids', 'Lob': 'Long bob', 'Taper fade': 'Taper', 'Tapered haircut': 'Taper', 'Dutch plait': 'Dutch braid',
  'Caesar': 'Caesar cut', 'Ivy League cut': 'Ivy League', 'Harvard clip': 'Ivy League', 'Bald fade': 'Skin fade', 'Zero fade': 'Skin fade',
  'Shag cut': 'Shag', 'Shaggy': 'Shag', 'Rachel': 'The Rachel', 'Rachel cut': 'The Rachel', 'Beachy waves': 'Beach waves',
  'French roll': 'French twist', 'Double buns': 'Space buns', 'Crown plait': 'Crown braid', 'Halo braid': 'Crown braid', 'Fohawk': 'Faux hawk',
  'Emo fringe': 'Emo hair', 'Center part': 'Middle part', 'Centre parting': 'Middle part', 'Middle parting': 'Middle part', 'Hi top': 'Hi-top fade',
  'Jerry curl': 'Jheri curl', 'Crimped': 'Crimped hair', 'Duck tail': 'Ducktail', 'DA': 'Ducktail', 'Line-up': 'Line up', 'Edge up': 'Line up',
  'Shape up': 'Line up', 'Rat tail': 'Rattail', 'Twist braid': 'Rope braid', 'Twistout': 'Twist out', 'Faux dreads': 'Faux locs',
  'Milkmaid braids': 'Milkmaid braid', 'Tonsured head': 'Tonsure', 'Mop-top': 'Mop top', 'Beatles cut': 'Mop top', 'Marcel': 'Marcel wave',
  'Farrah Fawcett hair': 'Feathered hair', 'Bob with bangs': 'Bob', 'Flat-top': 'Flat top', 'Bun hairstyle': 'Bun',
  'Bangs cut': 'Fringe', 'Baby fringe': 'Baby bangs', 'Choppy layers': 'Layers', 'Razor cut': 'Layers',
  'Tapered cut': 'Taper', 'Mid taper': 'Taper', 'Low taper': 'Taper', 'High taper': 'Taper',
  'Temp fade': 'Temple fade', 'Braid-out': 'Braid out', 'Choti': 'Braid', 'South Indian braid': 'Braid',
  'Ballet bun': 'Ballerina bun', 'Doughnut bun': 'Donut bun', 'High pony': 'High ponytail', 'Low pony': 'Low ponytail',
  'Side pony': 'Side ponytail', 'Messy pony': 'Messy ponytail', 'Sleek pony': 'Sleek ponytail',
  'Slickback': 'Slicked back', 'Slicked back hair': 'Slicked back', 'Shaved sides': 'Sidecut',
  'Half shaved': 'Sidecut', 'Undercut fade': 'Undercut', 'Bohemian locs': 'Goddess locs', 'Boho braids': 'Bohemian braids',
  'Boho locs': 'Goddess locs', 'Box braid': 'Box braids', 'Cornrow': 'Cornrows', 'Pigtail': 'Pigtails',
  'Twin tail': 'Twin tails', 'Twintails': 'Twin tails', 'Wavy hair': 'Beach waves', 'Curly hair': 'Spiral curls',
  'Crimp': 'Crimped hair', 'Waffle hair': 'Crimped hair', 'Katori cut': 'Bowl cut', 'Short bob': 'Micro bob',
  'Angled bob': 'Asymmetrical bob', 'A line bob': 'A-line bob', 'Layered shag': 'Modern shag',
  'Samurai bun': 'Top knot', 'Choti bun': 'Bun', 'Top-knot': 'Top knot', 'Afro hair': 'Afro',
  'Mini afro': 'Teen weeny afro', 'Curly afro': 'Afro', 'Clean shave': 'Shaved head', 'Bald cut': 'Shaved head',
  'Zero trim': 'Zero cut', 'Buzz': 'Buzz cut', 'Mohawk fade': 'Mohawk', 'Rat-tail': 'Rattail'
 }
};
