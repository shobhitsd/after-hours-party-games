export default {
 id: 'zodiac',
 title: 'Name a zodiac sign or astrology term',
 icon: '♈',
 note: 'Sun signs, planets, houses, tarot or Jyotish terms.',
 common: `Aries|Taurus|Gemini|Cancer|Leo|Virgo|Libra|Scorpio|Sagittarius|Capricorn|Aquarius|Pisces|Horoscope|
  Astrology|Zodiac|Sun sign|Moon sign|Rising sign|Ascendant|Birth chart|Kundali|Star sign|Planet|Sun|Moon|
  Mercury|Venus|Mars|Jupiter|Saturn|Uranus|Neptune|Pluto|Retrograde|Mercury retrograde|Compatibility|
  Matchmaking|Fortune|Tarot|Palm reading|Palmistry`,
 uncommon: `Rashi|Nakshatra|Lagna|Manglik|Mangal dosha|Kundli milan|Guna|Ashtakoot|Panchang|Muhurat|Rahu|Ketu|
  Shani|Sade Sati|Dasha|Mahadasha|Jyotish|Vedic astrology|Western astrology|Chinese zodiac|Rat|Ox|Tiger|
  Rabbit|Dragon|Snake|Horse|Goat|Monkey|Rooster|Dog|Pig|Element|Fire sign|Earth sign|Air sign|Water sign|
  Cardinal|Fixed|Mutable|House|First house|Seventh house|Tenth house|Twelfth house|Cusp|Natal chart|
  Transit|Conjunction|Opposition|Square|Trine|Sextile|Eclipse|Solar eclipse|Lunar eclipse|Full moon|New moon|
  Ophiuchus|Astrologer|Pandit|Numerology|Crystal ball|Aura|Chakra`,
 rare: `Mesh|Vrishabha|Mithun|Karka|Simha|Kanya|Tula|Vrishchika|Dhanu|Makara|Kumbha|Meena|Surya|Chandra|Mangal|
  Budha|Guru|Shukra|Brihaspati|Navagraha|Graha|Dosha|Kaal Sarp|Pitra dosha|Nadi|Gotra|Vashya|Varna|Yoni|
  Tara|Gana|Bhakoot|Ashwini|Bharani|Krittika|Rohini|Mrigashira|Ardra|Punarvasu|Pushya|Ashlesha|Magha|
  Purva Phalguni|Uttara Phalguni|Hasta|Chitra|Swati|Vishakha|Anuradha|Jyeshtha|Mula|Purva Ashadha|
  Uttara Ashadha|Shravana|Dhanishta|Shatabhisha|Purva Bhadrapada|Uttara Bhadrapada|Revati|Midheaven|MC|
  Imum Coeli|IC|Descendant|Chiron|Lilith|North Node|South Node|Synastry|Composite chart|Solar return|
  Lunar return|Progression|Ephemeris|Zodiacal|Precession|Equinox|Age of Aquarius|Saturn return`,
 deep: `Vimsottari dasha|Antardasha|Pratyantardasha|Ashtakavarga|Shadbala|Navamsa|D9 chart|Dasamsa|D10|Divisional chart|
  Varga|Hora|Drekkana|Chaturthamsa|Saptamsa|Dwadasamsa|Trimsamsa|Shashtiamsa|Bhava|Kendra|Trikona|Dusthana|
  Upachaya|Maraka|Yogakaraka|Rajayoga|Gajakesari yoga|Panch Mahapurusha|Budhaditya yoga|Neechabhanga|
  Exalted|Debilitated|Combust|Vargottama|Digbala|Ayanamsa|Lahiri ayanamsa|Sidereal|Tropical|Placidus|
  Whole sign|Equal house|Koch|Porphyry|Regiomontanus|Quincunx|Inconjunct|Semi-sextile|Quintile|Biquintile|
  Septile|Novile|Yod|Finger of God|Grand trine|Grand cross|T-square|Kite|Mystic rectangle|Stellium|
  Void of course|Cazimi|Under the beams|Stationary|Direct|Antiscia|Fixed stars|Algol|Regulus|Spica|
  Aldebaran|Antares|Fomalhaut|Pleiades|Decan|Term|Face|Triplicity|Dignity|Detriment|Fall|Rulership|
  Horary|Electional|Mundane astrology|Aries point|Vertex|Part of Fortune|Surya Siddhanta|Brihat Parashara`,
 aliases: {
  'Ram': 'Aries', 'Bull': 'Taurus', 'Twins': 'Gemini', 'Crab': 'Cancer', 'Lion': 'Leo', 'Virgin': 'Virgo',
  'Scales': 'Libra', 'Scorpion': 'Scorpio', 'Archer': 'Sagittarius', 'Centaur': 'Sagittarius',
  'Sea-goat': 'Capricorn', 'Water bearer': 'Aquarius', 'Fish': 'Pisces',
  'Kundli': 'Kundali', 'Janam kundali': 'Kundali', 'Janampatri': 'Kundali', 'Janam patri': 'Kundali',
  'Birthchart': 'Birth chart', 'Natal': 'Natal chart', 'Rising': 'Rising sign', 'Lagna chart': 'Lagna',
  'Gun milan': 'Kundli milan', 'Guna milan': 'Kundli milan', 'Match making': 'Matchmaking',
  'Sadhesati': 'Sade Sati', 'Shani sade sati': 'Sade Sati', 'Mangal dosh': 'Mangal dosha',
  'Kaal sarp dosha': 'Kaal Sarp', 'Kaal sarp dosh': 'Kaal Sarp', 'Pitra dosh': 'Pitra dosha',
  'Mesha': 'Mesh', 'Vrishabh': 'Vrishabha', 'Mithuna': 'Mithun', 'Kark': 'Karka', 'Karkata': 'Karka',
  'Singh': 'Simha', 'Tula rashi': 'Tula', 'Vrishchik': 'Vrishchika', 'Dhanus': 'Dhanu', 'Makar': 'Makara',
  'Kumbh': 'Kumbha', 'Meen': 'Meena', 'Budh': 'Budha', 'Brihaspati': 'Brihaspati', 'Shani dev': 'Shani',
  '9 planets': 'Navagraha', 'Stars': 'Nakshatra', 'Constellation': 'Zodiac', 'Signs': 'Zodiac',
  'Sun signs': 'Sun sign', 'Moon signs': 'Moon sign', 'Chinese year': 'Chinese zodiac',
  'Tarot cards': 'Tarot', 'Tarot reading': 'Tarot', 'Chiromancy': 'Palmistry', 'Hand reading': 'Palmistry',
  'Retrograde Mercury': 'Mercury retrograde', 'Astrological house': 'House', '1st house': 'First house',
  '7th house': 'Seventh house', '10th house': 'Tenth house', '12th house': 'Twelfth house',
  'Medium Coeli': 'Midheaven', 'Black Moon Lilith': 'Lilith', 'Serpent bearer': 'Ophiuchus',
  'Jyotishi': 'Astrologer', 'Jyotish shastra': 'Jyotish', 'Muhurta': 'Muhurat', 'Auspicious time': 'Muhurat',
  'Sheep': 'Goat', 'Boar': 'Pig', 'Hare': 'Rabbit', 'Cat': 'Rabbit'
 }
};
