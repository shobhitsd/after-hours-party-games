export default {
 id: 'art_supply',
 title: 'Name an art or craft supply',
 icon: '🖌️',
 note: 'Paints, brushes, paper, glue, clay or craft tools.',
 common: `Paint|Paintbrush|Brush|Canvas|Paper|Pencil|Eraser|Sharpener|Crayons|Markers|Sketch pen|Colour pencils|
  Watercolour|Acrylic paint|Oil paint|Palette|Easel|Glue|Scissors|Tape|Ruler|Clay|Play-Doh|Chalk|Pastels|
  Charcoal|Ink|Sketchbook|Drawing book|Cardboard|Chart paper|Origami paper|Glitter|Sequins|Beads|Stickers|
  Ribbon|Yarn|Wool|Thread|Needle|Fabric|Felt|Craft knife|Roller`,
 uncommon: `Gouache|Tempera|Poster colour|Fabric paint|Spray paint|Oil pastels|Soft pastels|Chalk pastels|
  Blending stump|Tortillon|Kneaded eraser|Graphite pencil|Coloured chalk|Calligraphy pen|Fountain pen|Dip pen|
  Nib|India ink|Fine liner|Highlighter|Brush pen|Paint pen|Posca|Permanent marker|Whiteboard marker|
  Tracing paper|Tissue paper|Crepe paper|Construction paper|Craft paper|Cardstock|Bristol board|
  Watercolour paper|Canvas board|Sketch pad|Drawing board|Palette knife|Sponges|Stamp|Ink pad|Stencil|
  Washi tape|Masking tape|Double-sided tape|Hot glue gun|Glue stick|Fevicol|Super glue|Mod Podge|Modge podge|
  Varnish|Gesso|Primer|Turpentine|Linseed oil|Polymer clay|Sculpey|Air-dry clay|Plasticine|Pottery clay|
  Potter's wheel|Wire|Pipe cleaners|Popsicle sticks|Googly eyes|Pom-poms|Buttons|Lace|Embroidery floss|
  Embroidery hoop|Crochet hook|Knitting needles`,
 rare: `Encaustic|Casein paint|Fresco|Spray adhesive|Fixative|Matte medium|Gloss medium|Retarder|Impasto|
  Modeling paste|Molding paste|Gilding|Gold leaf|Silver leaf|Foil|Resin|Epoxy resin|Silicone mould|
  Lino cutter|Linoleum block|Woodcut|Brayer|Baren|Printing press|Screen printing|Squeegee|Emulsion|
  Etching needle|Burin|Chisel|Gouge|Mallet|Armature wire|Plaster of Paris|Papier-mâché|Resin clay|
  Terracotta|Kiln|Glaze|Slip|T-square|French curve|Compass|Protractor|Set square|Cutting mat|Rotary cutter|
  X-Acto knife|Scoring tool|Bone folder|Quilling paper|Quilling needle|Punch|Paper punch|Hole punch|
  Corner rounder|Embossing powder|Heat gun|Die cutter|Cricut|Laminator|Beading needle|Crimp beads|
  Jump rings|Charms|Macrame cord|Jute twine|Raffia|Balsa wood|Foam board|Corrugated cardboard|MDF|
  Thermocol|Pith|Sandpaper|Wood stain|Lacquer|Shellac`,
 deep: `Sumi ink|Walnut ink|Iron gall ink|Bistre|Sepia ink|Reed pen|Quill|Bamboo pen|Rigger brush|Fan brush|
  Filbert brush|Flat brush|Round brush|Mop brush|Hake brush|Sable brush|Hog bristle|Synthetic brush|
  Mahlstick|Pochade box|Wet palette|Stay-wet palette|Porcelain palette|Glass palette|Muller|Glass muller|
  Pigment|Dry pigment|Binder|Gum arabic|Ox gall|Rabbit skin glue|Size|Stand oil|Poppy oil|Walnut oil|
  Cold wax|Mineral spirits|Odourless solvent|Dammar varnish|Mastic|Vellum|Parchment|Cotton rag paper|
  Hot-pressed paper|Cold-pressed paper|Rough paper|Toned paper|Rice paper|Mulberry paper|Washi|Lokta paper|
  Yupo|Mylar|Acetate|Vellum paper|Pounce wheel|Transfer paper|Carbon paper|Graphite paper|Silverpoint|
  Conté crayon|Sanguine|Red chalk|Charcoal pencil|Willow charcoal|Vine charcoal|Compressed charcoal|
  PanPastel|Sooft tool|Airbrush|Compressor|Masking fluid|Frisket|Liquid frisket|Dotting tool|Stylus|
  Loop tool|Ribbon tool|Fettling knife|Needle tool|Rib|Chamois|Bat|Banding wheel|Extruder|Clay gun`,
 aliases: {
  'Paint brush': 'Paintbrush', 'Watercolor': 'Watercolour', 'Watercolors': 'Watercolour', 'Water colour': 'Watercolour',
  'Water colours': 'Watercolour', 'Acrylic': 'Acrylic paint', 'Acrylics': 'Acrylic paint', 'Oils': 'Oil paint',
  'Poster paint': 'Poster colour', 'Poster color': 'Poster colour', 'Color pencils': 'Colour pencils',
  'Colored pencils': 'Colour pencils', 'Colouring pencils': 'Colour pencils', 'Coloring pencils': 'Colour pencils',
  'Sketch pens': 'Sketch pen', 'Felt tip': 'Markers', 'Felt-tip pens': 'Markers', 'Crayon': 'Crayons',
  'Pastel': 'Pastels', 'Oil pastel': 'Oil pastels', 'Soft pastel': 'Soft pastels', 'White glue': 'Glue',
  'PVA glue': 'Glue', 'Craft glue': 'Glue', 'Glue gun': 'Hot glue gun', 'Adhesive tape': 'Tape',
  'Sellotape': 'Tape', 'Scotch tape': 'Tape', 'Cello tape': 'Tape', 'Utility knife': 'Craft knife',
  'Exacto knife': 'X-Acto knife', 'Xacto': 'X-Acto knife', 'Box cutter': 'Craft knife', 'Playdoh': 'Play-Doh',
  'Play dough': 'Play-Doh', 'Modelling clay': 'Polymer clay', 'Fimo': 'Polymer clay', 'Art clay': 'Clay',
  'Rubber': 'Eraser', 'Putty eraser': 'Kneaded eraser', 'Putty rubber': 'Kneaded eraser',
  'Paper stump': 'Blending stump', 'Smudge stick': 'Blending stump', 'Scissor': 'Scissors', 'Scale': 'Ruler',
  'Drawing pad': 'Sketch pad', 'Art book': 'Sketchbook', 'Chart': 'Chart paper', 'Glaze paper': 'Origami paper',
  'Craft sticks': 'Popsicle sticks', 'Ice cream sticks': 'Popsicle sticks', 'Chenille stems': 'Pipe cleaners',
  'Pompoms': 'Pom-poms', 'Pom pom': 'Pom-poms', 'Bead': 'Beads', 'Sticker': 'Stickers', 'Sequin': 'Sequins',
  'Embossing gun': 'Heat gun', 'Linocut': 'Lino cutter', 'Linocutter': 'Lino cutter', 'Lino': 'Linoleum block',
  'Printmaking ink': 'Ink', 'Stamp pad': 'Ink pad', 'Papier mache': 'Papier-mâché', 'Paper mache': 'Papier-mâché',
  'Plaster': 'Plaster of Paris', 'POP': 'Plaster of Paris', 'Styrofoam': 'Thermocol', 'Polystyrene': 'Thermocol',
  'Foam core': 'Foam board', 'Sketching pencil': 'Graphite pencil', 'Drawing pencil': 'Graphite pencil',
  'Watercolor paper': 'Watercolour paper', 'Card stock': 'Cardstock', 'Conte': 'Conté crayon',
  'Conte crayon': 'Conté crayon', 'Pottery wheel': "Potter's wheel", 'Woollen yarn': 'Yarn',
  'Embroidery thread': 'Embroidery floss', 'Floss': 'Embroidery floss', 'Knitting needle': 'Knitting needles',
  'Fibre tip': 'Markers', 'Fineliner': 'Fine liner', 'Sharpie': 'Permanent marker', 'Odorless solvent': 'Odourless solvent'
 }
};
