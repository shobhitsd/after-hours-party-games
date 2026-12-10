export default {
 id: 'taste_flavour',
 title: 'Name a taste, flavour or food texture',
 icon: '👅',
 note: 'From sweet, salty and spicy to crispy, creamy and umami.',
 common: `Sweet|Salty|Sour|Bitter|Spicy|Umami|Crispy|Crunchy|Creamy|Chewy|Soft|Hard|Juicy|
  Tangy|Savory|Acidic|Hot|Mild|Rich|Smooth|Fluffy|Tender|Dry|Moist|Soggy|Sticky|
  Minty|Fruity|Chocolatey|Nutty|Smoky|Garlicky|Cheesy|Buttery|Zesty|Bland`,
 uncommon: `Astringent|Pungent|Tart|Peppery|Fiery|Earthy|Floral|Herbal|Woody|Citrusy|
  Caramelized|Toasted|Roasted|Charred|Velvety|Silky|Flaky|Crumbly|Gooey|Melty|
  Brittle|Rubbery|Tough|Stringy|Mushy|Watery|Grainy|Gritty|Chalky|
  Powdery|Spongy|Airy|Light|Heavy|Dense|Greasy|Oily|Fatty|Succulent|
  Refreshing|Cooling|Warming|Numbing|Tingly|Metallic|Briny|Fishy|Gamey|Meaty|
  Bitter-sweet|Sweet and sour|Sweet and spicy|Tangy and spicy|Peppermint|Vanilla|
  Cinnamon|Ginger|Cardamom|Saffron|Honey|Maple|Caramel|Toffee|Butterscotch`,
 rare: `Piquant|Sharp|Mellow|Subtle|Complex|Robust|Bold|Full-bodied|Light-bodied|Clean|
  Crisp|Snappy|Bouncy|Springy|Elastic|Gelatinous|Slimy|Mucilaginous|Viscous|Syrupy|
  Thick|Thin|Runny|Lumpy|Chunky|Pulpy|Fibrous|Mealy|Starchy|Floury|
  Pasty|Doughy|Bready|Yeasty|Malted|Fermented|Pickled|Vinegary|Funky|Barnyard|
  Musky|Rancid|Stale|Soapy|Acrid|Burnt|Scorched|Ashen|Resinous|Piney|Camphoraceous|
  Mentholated|Eucalyptus|Anise|Licorice|Fennel|Clove|Nutmeg|Allspice|Mace|
  Turmeric|Cumin|Coriander|Fenugreek|Asafoetida|Mustard|Horseradish|Wasabi|
  Tamarind|Kokum|Amchur|Sumac|Yuzu|Bergamot|Hibiscus|Rose|Jasmine|Lavender|
  Matcha|Umami-rich|Kokumi|Savory-sweet|Salty-sweet|Saline|Brackish|Mineral|
  Flinty|Stony|Oaky|Vanillin|Tannic|Off-dry|Semi-sweet|Cloying|Saccharine|
  Syrupy-sweet|Honeyed|Molasses|Treacle|Brown sugar|Butter|Ghee|Cream|Yogurt|
  Lactic|Curdy|Buttermilk|Whey|Waxy|Tallowy|Lardy|Marrowy`,
 deep: `Mouthfeel|Al dente|Melt-in-your-mouth|Fork-tender|Fall-off-the-bone|Crispy-crunchy|
  Crackly|Shatteringly crisp|Crusty|Leathery|Rindy|Gristly|Sinewy|Cartilaginous|
  Bony|Flocculent|Curdled|Coagulated|Frothy|Foamy|Effervescent|Fizzy|Sparkling|
  Carbonated|Flat|Still|Creamy-smooth|Emulsified|Velvet|Satiny|Glossy|Glazed|
  Gummy|Tacky|Taffy-like|Pulling|Doughy-dense|Sodden|Waterlogged|Steamed|Boiled|
  Poached|Braised|Stewed|Simmered|Blanched|Sauteed|Seared|Griddled|Blackened|
  Barbecued|Cured|Brined|Salted|Smoked|Kippered|Dried|Dehydrated|Freeze-dried|
  Crystallized|Candied|Glace|Infused|Macerated|Marinated|Cured-salty|Khatta|
  Meetha|Teekha|Chatpata|Namkeen|Karela-bitter|Kasaila|Turta|Charcharahat|
  Mala|Numby|Sichuan peppercorn|Capsaicin heat|Piperine heat|Allyl isothiocyanate|
  Lactose sweet|Fructose sweet|Maltose|Sucrose|Stevia|Aspartame|Aftertaste|
  Finish|Lingering|Fleeting|Bright|Vibrant|Dull|Muting|Flat-tasting|One-note|
  Layered|Balanced|Harmonious|Discordant|Overpowering|Delicate|Nuanced|
  Perfumed|Aromatic|Fragrant|Pungent-sweet|Sour-bitter|Salty-sour|Umami-salty|
  Peaty|Briny-peaty|Medicinal|Phenolic|Tarry|Creosote|Sulfurous|Eggy|
  Cabbagey|Sulfuric|Allium|Onion-like|Scallion|Chive|Leek|Shallot|Truffle|
  Mushroomy|Umami-brothy|Brothy|Meaty-brothy|Bone-broth|Dashi|Kombu|Katsuobushi|
  Miso|Soy sauce|Fish sauce|Shrimp paste|Anchovy|Worcestershire|Marmite|Vegemite|
  Balsamic|Molasses-dark|Burnt sugar|Toasted marshmallow|Graham cracker|Biscuity|
  Brioche|Nut-brown|Hazelnut|Almond|Marzipan|Pistachio|Walnut|Pecan|Peanut|
  Coconut|Tropical|Stone fruit|Berry|Melon|Orchard fruit|Candied peel|Marmalade|
  Jammy|Stewed fruit|Dried fruit|Raisin|Fig|Date|Prune|Tamarind-sour`,
 aliases: {
  'Savoury': 'Savory', 'Hot and spicy': 'Spicy', 'Pungency': 'Pungent', 'Spice': 'Spicy',
  'Sweetness': 'Sweet', 'Saltiness': 'Salty', 'Sourness': 'Sour', 'Bitterness': 'Bitter',
  'Spiciness': 'Spicy', 'Crispiness': 'Crispy', 'Crunchiness': 'Crunchy', 'Creaminess': 'Creamy',
  'Chewiness': 'Chewy', 'Softness': 'Soft', 'Juiciness': 'Juicy', 'Tanginess': 'Tangy',
  'Acidity': 'Acidic', 'Richness': 'Rich', 'Smoothness': 'Smooth', 'Fluffiness': 'Fluffy',
  'Tenderness': 'Tender', 'Dryness': 'Dry', 'Moisture': 'Moist', 'Stickiness': 'Sticky',
  'Fruity flavour': 'Fruity', 'Chocolate': 'Chocolatey', 'Chocolaty': 'Chocolatey',
  'Nutty flavour': 'Nutty', 'Smoke': 'Smoky', 'Smokey': 'Smoky', 'Garlic': 'Garlicky',
  'Cheese': 'Cheesy', 'Buttery flavour': 'Buttery', 'Zest': 'Zesty', 'Citrus': 'Citrusy',
  'Mint': 'Minty', 'Peppermint flavour': 'Peppermint', 'Vanilla flavour': 'Vanilla',
  'Herby': 'Herbal', 'Herbaceous': 'Herbal', 'Woodsy': 'Woody', 'Floral note': 'Floral',
  'Caramelised': 'Caramelized', 'Toast': 'Toasted', 'Roast': 'Roasted', 'Char': 'Charred',
  'Velvet texture': 'Velvety', 'Silk': 'Silky', 'Flake': 'Flaky', 'Crumb': 'Crumbly',
  'Goo': 'Gooey', 'Melt': 'Melty', 'Rubber': 'Rubbery', 'Mush': 'Mushy', 'Grain': 'Grainy',
  'Grit': 'Gritty', 'Chalk': 'Chalky', 'Powder': 'Powdery', 'Sponge': 'Spongy',
  'Air': 'Airy', 'Grease': 'Greasy', 'Oil': 'Oily', 'Fat': 'Fatty', 'Brine': 'Briny',
  'Fish': 'Fishy', 'Meat': 'Meaty', 'Earth': 'Earthy', 'Sharpness': 'Sharp',
  'Astringency': 'Astringent', 'Tannins': 'Tannic', 'Bitter sweet': 'Bitter-sweet',
  'Bittersweet': 'Bitter-sweet', 'Sweet & sour': 'Sweet and sour', 'Sweet & spicy': 'Sweet and spicy',
  'Sweet-salty': 'Salty-sweet', 'Salty sweet': 'Salty-sweet', 'Pepper': 'Peppery',
  'Vinegar': 'Vinegary', 'Ferment': 'Fermented', 'Pickle': 'Pickled', 'Tingle': 'Tingly',
  'Numb': 'Numbing', 'Mala numbing': 'Mala', 'Teekha spicy': 'Teekha', 'Khatta sour': 'Khatta',
  'Meetha sweet': 'Meetha', 'Chatpata tangy': 'Chatpata', 'Umami taste': 'Umami',
  'Al-dente': 'Al dente', 'Bubbly': 'Fizzy', 'Effervescence': 'Effervescent',
  'Foam': 'Foamy', 'Froth': 'Frothy', 'Starch': 'Starchy', 'Flour': 'Floury',
  'Paste': 'Pasty', 'Dough': 'Doughy', 'Bread': 'Bready', 'Yeast': 'Yeasty',
  'Malt': 'Malted', 'Heat': 'Hot', 'Mildness': 'Mild', 'Cool': 'Cooling', 'Warm': 'Warming'
 }
};
