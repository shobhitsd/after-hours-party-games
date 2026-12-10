export default {
 id: 'summer_word',
 title: 'Name something linked to summer',
 icon: '☀️',
 note: 'Heat, holidays, beach, drinks, fruit or cooling gear.',
 common: `Sun|Sunshine|Heat|Hot|Sweat|Sunscreen|Sunglasses|Beach|Swimming|Pool|Swimming pool|Ice cream|Popsicle|
  Cold drink|Lemonade|Watermelon|Mango|Fan|Air conditioner|AC|Shorts|T-shirt|Flip-flops|Sandals|Hat|Cap|
  Umbrella|Vacation|Holiday|Summer camp|Water|Ice|Ice cubes|Juice|Coconut water|Mosquito|Sunburn|Tan|Shade|
  June|July|August|May|April|Cricket|Picnic`,
 uncommon: `Heatwave|Humidity|Loo|Drought|Dust storm|Sunny|UV rays|Sunblock|Suntan|Sunhat|Straw hat|Swimsuit|Bikini|
  Swimming trunks|Towel|Cooler|Desert cooler|Ceiling fan|Table fan|Fridge|Freezer|Cold water|Matka|Earthen pot|
  Nimbu pani|Shikanji|Lassi|Chaas|Buttermilk|Aam panna|Rooh Afza|Sharbat|Falooda|Kulfi|Gola|Ice gola|Chuski|
  Sugarcane juice|Kokum|Sattu|Watermelon juice|Muskmelon|Kharbooja|Lychee|Jamun|Plum|Peach|Apricot|Cherry|
  Pineapple|Cucumber|Mint|Pudina|Curd|Dahi|Raita|Salads|Barbecue|BBQ|Grill|Camping|Road trip|Water park|
  Surfing|Snorkelling|Splash|Sprinkler|Garden hose|Cotton clothes|Linen|Sleeveless|Tank top|Sundress`,
 rare: `Solstice|Summer solstice|Longest day|Dog days|Indian summer|Heat stroke|Sunstroke|Dehydration|ORS|
  Electrolytes|Prickly heat|Heat rash|Talcum powder|Deodorant|Antiperspirant|Wet wipes|Facial mist|Aloe vera|
  After-sun|Goggles|Floaties|Armbands|Beach ball|Sandcastle|Hammock|Lawn chair|Patio|Balcony|Terrace|Roof|
  Power cut|Load shedding|Inverter|Generator|Blinds|Curtains|Exhaust fan|Cross ventilation|Khas|Khus|
  Vetiver|Misting fan|Ice pack|Slushie|Milkshake|Smoothie|Iced tea|Iced coffee|Cold brew|Mojito|Margarita|
  Sangria|Pina colada|Beer|Tonic|Soda|Fanta|Limca|Thums Up|Maaza|Frooti|Slice|Rasna|Tang|Glucon-D|
  Bael|Wood apple|Tadgola|Ice apple|Palm fruit|Jackfruit|Karonda|Phalsa|Falsa|Berries|Strawberry|Blueberry`,
 deep: `Aestivation|Heliotropism|Photoperiod|Aphelion|Tropic of Cancer|Midsummer|St. John's Eve|Litha|Dog days of summer|
  Sirius|Dog Star|Humidex|Heat index|Wet-bulb temperature|Urban heat island|Microclimate|Thermal expansion|
  Mirage|Shimmer|Haze|Smog|Ozone|Pollen|Hay fever|Sunspot|Solar flare|UV index|SPF|UVA|UVB|Melanin|
  Freckles|Peeling|Blister|Calamine lotion|Rose water|Gulab jal|Chandan|Sandalwood paste|Multani mitti|
  Gond katira|Tragacanth gum|Sabja seeds|Basil seeds|Tukmaria|Subza|Nannari|Sarsaparilla|Pana|Jaljeera|
  Kanji|Sol kadhi|Neera|Toddy|Thandai|Bhang|Aamras|Kairi|Raw mango|Amchur|Dahi vada|Panta bhat|Poita bhat|
  Pakora|Chaat|Sattu drink|Bel sharbat|Khus sharbat|Brahmi|Sandalwood|Khas curtains|Evaporative cooling|
  Thermostat|Chilled|Frosty|Scorcher|Sweltering|Sultry|Muggy|Arid|Parched|Sizzling|Blistering`,
 aliases: {
  'Sunlight': 'Sunshine', 'Sunny day': 'Sunny', 'Hot weather': 'Heat', 'Heat wave': 'Heatwave',
  'Air conditioning': 'Air conditioner', 'A/C': 'AC', 'Swamp cooler': 'Desert cooler', 'Air cooler': 'Cooler',
  'Shades': 'Sunglasses', 'Sunnies': 'Sunglasses', 'Sun cream': 'Sunscreen', 'Suntan lotion': 'Sunscreen',
  'Sun hat': 'Sunhat', 'Beach hat': 'Sunhat', 'Chappals': 'Flip-flops', 'Sliders': 'Flip-flops',
  'Bathing suit': 'Swimsuit', 'Swimming costume': 'Swimsuit', 'Swimwear': 'Swimsuit', 'Trunks': 'Swimming trunks',
  'Tee': 'T-shirt', 'Tee shirt': 'T-shirt', 'Popsicles': 'Popsicle', 'Ice lolly': 'Popsicle', 'Ice pop': 'Popsicle',
  'Chuski': 'Chuski', 'Barf ka gola': 'Ice gola', 'Shaved ice': 'Gola', 'Soft drink': 'Cold drink',
  'Soda pop': 'Soda', 'Fizzy drink': 'Cold drink', 'Nimbu paani': 'Nimbu pani', 'Lemon water': 'Nimbu pani',
  'Nariyal pani': 'Coconut water', 'Tender coconut': 'Coconut water', 'Ganne ka ras': 'Sugarcane juice',
  'Cantaloupe': 'Muskmelon', 'Kharbuja': 'Muskmelon', 'Tarbooz': 'Watermelon', 'Aam': 'Mango', 'Kheera': 'Cucumber',
  'Litchi': 'Lychee', 'Lichi': 'Lychee', 'Java plum': 'Jamun', 'Barbeque': 'Barbecue', 'Cookout': 'Barbecue',
  'Summer break': 'Vacation', 'Summer holiday': 'Holiday', 'Summer vacation': 'Vacation', 'Camp': 'Summer camp',
  'Swim': 'Swimming', 'Waterpark': 'Water park', 'Sun stroke': 'Sunstroke',
  'Heatstroke': 'Heat stroke', 'Ghamori': 'Prickly heat', 'Talc': 'Talcum powder', 'Cooling powder': 'Talcum powder',
  'Yogurt': 'Curd', 'Yoghurt': 'Curd', 'Yogurt drink': 'Lassi', 'Sherbet': 'Sharbat',
  'Roohafza': 'Rooh Afza', 'Cold coffee': 'Iced coffee', 'Ice tea': 'Iced tea', 'Slush': 'Slushie',
  'Ice-cream': 'Ice cream', 'Earthenware pot': 'Matka', 'Clay pot': 'Matka', 'Ghada': 'Matka', 'Surahi': 'Matka',
  'Perspiration': 'Sweat', 'Sweating': 'Sweat', 'Sun bathing': 'Suntan', 'Tanning': 'Tan',
  'Snorkeling': 'Snorkelling', 'Water wings': 'Armbands',
  'Blackout': 'Power cut', 'Power outage': 'Power cut', 'Bael juice': 'Bel sharbat',
  'Sabja': 'Sabja seeds',
  'Sweat': 'Sweat', 'Loo wind': 'Loo'
 }
};
