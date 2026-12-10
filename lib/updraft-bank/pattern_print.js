export default {
 id: 'pattern_print',
 title: 'Name a fabric pattern or print',
 icon: '🎨',
 note: 'Stripes, checks, florals, traditional or weave patterns.',
 common: `Stripes|Polka dots|Checks|Plaid|Floral|Plain|Solid|Camouflage|Animal print|Leopard print|Zebra print|
  Tie-dye|Bandhani|Batik|Paisley|Geometric|Abstract|Heart|Stars|Glitter|Sequins|Embroidery|Lace|Patchwork|
  Tartan|Gingham|Pinstripe|Chevron|Zigzag|Herringbone|Houndstooth`,
 uncommon: `Checkerboard|Grid|Windowpane|Tattersall|Madras|Glen check|Argyle|Diamond|Harlequin|Dots|Pin dots|
  Speckled|Mottled|Marbled|Ombre|Gradient|Colour block|Tribal|Aztec|Navajo|Ikat|Kalamkari|Block print|
  Bagru|Sanganeri|Ajrakh|Leheriya|Mothra|Chikankari|Phulkari|Kantha|Zardozi|Brocade|Jacquard|Damask|
  Toile|Chintz|Liberty print|Ditsy|Botanical|Tropical|Palm print|Camo|Tiger print|Snake print|Snakeskin|
  Crocodile print|Cow print|Dalmatian|Cheetah print|Butterfly|Feather|Scale|Fish scale|Honeycomb|Hexagon|
  Swirl|Spiral|Wave|Scroll|Greek key|Meander|Fleur-de-lis|Crown|Anchor|Nautical|Skull`,
 rare: `Chalk stripe|Candy stripe|Bengal stripe|Awning stripe|Breton stripe|Barber pole|Ticking stripe|
  Shadow stripe|Barcode|Moire|Watered|Wave pattern|Flame stitch|Bargello|Chevron weave|Twill|Bird's eye|
  Sharkskin|Nailhead|Pinpoint|Pick-and-pick|Puppytooth|Dogtooth|Prince of Wales|Houndstooth check|Buffalo check|
  Lumberjack|Gingham check|Vichy|Madras check|Lungi check|Ogee|Trellis|Lattice|Moroccan|Arabesque|Quatrefoil|
  Trefoil|Celtic knot|Mandala|Rangoli|Henna|Mehendi|Peacock|Buti|Buta|Kairi|Mango motif|Lotus|Chinar|
  Shikargah|Jamawar|Pichwai|Patola|Pochampally|Sambalpuri|Bomkai|Kutch|Mirror work|Shisha|Gota patti|
  Aari|Mukaish|Kamdaani|Tulle|Eyelet|Broderie anglaise|Swiss dot|Flocked|Crushed|Pleated|Smocked|Quilted`,
 deep: `Foulard|Madder|Millefleurs|Verdure|Chinoiserie|Japonisme|Art Deco|Art Nouveau|Bauhaus|Memphis|Op art|
  Pop art|Psychedelic|Kaleidoscope|Fractal|Tessellation|Escher|Voronoi|Penrose|Terrazzo|Splatter|Drip|
  Brushstroke|Watercolour|Woodgrain|Faux bois|Trompe l'oeil|Rorschach|Inkblot|Barcode stripe|Morse code|
  Binary|Pixel|8-bit|Glitch|Holographic|Iridescent|Metallic|Foil|Lame|Lurex|Tinsel|Boucle|Slub|Heathered|
  Melange|Marl|Nep|Tweed|Donegal|Harris tweed|Salt and pepper|Peppercorn|Hopsack|Basketweave|Waffle|Honeycomb weave|
  Pique|Matelasse|Seersucker|Plisse|Cloque|Puckered|Devore|Burnout|Laser cut|Cutwork|Richelieu|Guipure|
  Macrame|Crochet|Cable knit|Fair Isle|Nordic|Norwegian|Intarsia|Jacquard knit|Hawaiian|Aloha|Tapestry|
  Gobelin|Aubusson|Kilim|Suzani|Beni Ourain|Dhurrie|Kashan|Heriz|Isfahan`,
 aliases: {
  'Stripe': 'Stripes', 'Striped': 'Stripes', 'Polka dot': 'Polka dots', 'Spotted': 'Dots', 'Spots': 'Dots',
  'Checkered': 'Checks', 'Check': 'Checks', 'Checked': 'Checks', 'Plaid check': 'Plaid',
  'Flower': 'Floral', 'Flowers': 'Floral', 'Flower print': 'Floral', 'Floral print': 'Floral',
  'Camo print': 'Camouflage', 'Military print': 'Camouflage', 'Army print': 'Camouflage',
  'Tie dye': 'Tie-dye', 'Tie and dye': 'Tie-dye', 'Bandhej': 'Bandhani', 'Bandhni': 'Bandhani',
  'Ambi': 'Paisley', 'Mango print': 'Paisley', 'Kairi print': 'Paisley', 'Mankolam': 'Paisley',
  'Zebra': 'Zebra print', 'Leopard': 'Leopard print', 'Tiger': 'Tiger print', 'Cheetah': 'Cheetah print',
  'Cow': 'Cow print', 'Snake': 'Snake print', 'Python': 'Snake print', 'Croc': 'Crocodile print',
  'Color block': 'Colour block', 'Colorblock': 'Colour block', 'Colourblock': 'Colour block',
  'Pin stripe': 'Pinstripe', 'Pinstripes': 'Pinstripe', 'Chalkstripe': 'Chalk stripe',
  'Zig zag': 'Zigzag', 'Zig-zag': 'Zigzag', 'Herring bone': 'Herringbone', 'Hounds tooth': 'Houndstooth',
  'Dogs tooth': 'Dogtooth', 'Glen plaid': 'Glen check', 'Buffalo plaid': 'Buffalo check',
  'Checkboard': 'Checkerboard', 'Chessboard': 'Checkerboard', 'Chess board': 'Checkerboard',
  'Brick': 'Grid', 'Crosshatch': 'Grid', 'Fleur de lis': 'Fleur-de-lis', 'Fleurdelis': 'Fleur-de-lis',
  'Toile de Jouy': 'Toile', 'Ditsy floral': 'Ditsy', 'Watercolor': 'Watercolour',
  'Polka': 'Polka dots', 'Star': 'Stars', 'Hearts': 'Heart', 'Sequin': 'Sequins', 'Sparkle': 'Glitter',
  'Embroidered': 'Embroidery', 'Chikan': 'Chikankari', 'Shisha work': 'Mirror work', 'Abhla': 'Mirror work',
  'Gota': 'Gota patti', 'Mukesh': 'Mukaish', 'Broderie': 'Broderie anglaise', 'Fairisle': 'Fair Isle',
  'Mariner stripe': 'Breton stripe', 'Sailor stripe': 'Breton stripe', 'Solid color': 'Solid', 'Monochrome': 'Plain',
  'Marble': 'Marbled', 'Ombré': 'Ombre', 'Two-tone': 'Gradient', 'Aloha print': 'Aloha', 'Hawaiian print': 'Hawaiian',
  'Dabu': 'Block print', 'Hand block': 'Block print', 'Ikkat': 'Ikat', 'Pochampally ikat': 'Pochampally',
  'Animal': 'Animal print', 'Snake skin': 'Snakeskin', 'Birds eye': "Bird's eye"
 }
};
