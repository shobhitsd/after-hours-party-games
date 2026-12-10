export default {
 id: 'calendar_word',
 title: 'Name a month, day or calendar word',
 icon: '📅',
 note: 'Months, weekdays, holidays, eras or calendar units.',
 common: `January|February|March|April|May|June|July|August|September|October|November|December|Monday|Tuesday|
  Wednesday|Thursday|Friday|Saturday|Sunday|Day|Week|Month|Year|Calendar|Date|Today|Tomorrow|Yesterday|
  Weekend|Weekday|Holiday|Birthday|Anniversary|Leap year|Season|Spring|Summer|Autumn|Winter|Monsoon|
  New Year|Century|Decade|Hour|Minute|Second`,
 uncommon: `Millennium|Fortnight|Quarter|Semester|Trimester|Fiscal year|Financial year|Academic year|Gregorian|
  Lunar calendar|Solar calendar|Hindu calendar|Islamic calendar|Hijri|Chinese calendar|Hebrew calendar|
  Panchang|Almanac|Planner|Diary|Schedule|Reminder|Appointment|Deadline|Event|Festival|Public holiday|
  Bank holiday|Long weekend|29 February|Leap day|Ides of March|Equinox|Solstice|Vernal equinox|Autumnal equinox|
  Summer solstice|Winter solstice|Midnight|Noon|Dawn|Dusk|Morning|Afternoon|Evening|Night|AM|PM|BC|AD|BCE|CE|
  Era|Epoch|Chaitra|Vaishakha|Jyeshtha|Ashadha|Shravana|Bhadrapada|Ashwin|Kartika|Margashirsha|Pausha|Magha|Phalguna`,
 rare: `Julian calendar|Vikram Samvat|Saka era|Shaka|Shukla paksha|Krishna paksha|Tithi|Purnima|Amavasya|Ekadashi|
  Sankranti|Muharram|Safar|Rabi al-awwal|Rajab|Shaban|Ramadan|Shawwal|Dhul Hijjah|Tishrei|Nisan|Sabbath|Shabbat|
  Boxing Day|Thanksgiving|Independence Day|Republic Day|Gandhi Jayanti|Christmas|Easter|Good Friday|Halloween|
  Valentine's Day|Mother's Day|Father's Day|Earth Day|Labour Day|May Day|April Fools' Day|New Year's Eve|
  Daylight saving time|DST|Time zone|UTC|GMT|IST|Intercalary|Bissextile|Sidereal year|Tropical year|Synodic month|
  Lunation|Blue moon|Full moon|New moon|Waning|Waxing|Quarter moon|Half moon|Dozen|Score|Jubilee|Silver jubilee|
  Golden jubilee|Diamond jubilee|Centenary|Bicentenary|Annus mirabilis|Fiscal quarter|Q1|Q2|Q3|Q4`,
 deep: `Mayan calendar|Tzolk'in|Haab'|Long Count|Aztec calendar|Ethiopian calendar|Persian calendar|Jalali|Nowruz|
  Coptic calendar|Byzantine calendar|French Republican calendar|Thermidor|Brumaire|Vendémiaire|Metonic cycle|
  Saros cycle|Callippic cycle|Golden number|Epact|Dominical letter|Computus|Paschal full moon|Septuagesima|
  Quadragesima|Pentecost|Advent|Lent|Ash Wednesday|Mardi Gras|Shrove Tuesday|Palm Sunday|Maundy Thursday|
  Ascension Day|Trinity Sunday|Epiphany|Candlemas|Solstice day|Dog days|Michaelmas|Lady Day|Midsummer|
  Lammas|Quarter day|Term day|Yuga|Satya Yuga|Treta Yuga|Dvapara Yuga|Kali Yuga|Kalpa|Manvantara|
  Nakshatra|Karana|Yoga|Vara|Somavara|Mangalavara|Budhavara|Guruvara|Shukravara|Shanivara|Ravivara|
  Kumbh|Adhik Maas|Malmas|Purushottam Maas|Kshaya Maas|Lunar eclipse|Solar eclipse|Perpetual calendar|
  Teardown calendar|Wall calendar|Desk calendar|Pocket calendar|Julian day|Unix epoch|Y2K|Millennium bug`,
 aliases: {
  'Jan': 'January', 'Feb': 'February', 'Mar': 'March', 'Apr': 'April', 'Jun': 'June', 'Jul': 'July',
  'Aug': 'August', 'Sep': 'September', 'Sept': 'September', 'Oct': 'October', 'Nov': 'November', 'Dec': 'December',
  'Mon': 'Monday', 'Tue': 'Tuesday', 'Tues': 'Tuesday', 'Wed': 'Wednesday', 'Thu': 'Thursday', 'Thur': 'Thursday',
  'Thurs': 'Thursday', 'Fri': 'Friday', 'Sat': 'Saturday', 'Sun': 'Sunday',
  'Fall': 'Autumn', 'Sawan': 'Shravana', 'Baisakh': 'Vaishakha', 'Chait': 'Chaitra', 'Jeth': 'Jyeshtha',
  'Asadh': 'Ashadha', 'Bhado': 'Bhadrapada', 'Kartik': 'Kartika', 'Aghan': 'Margashirsha', 'Poos': 'Pausha',
  'Magh': 'Magha', 'Phalgun': 'Phalguna', 'Fagun': 'Phalguna', 'Ramzan': 'Ramadan',
  'Feb 29': '29 February', 'February 29': '29 February', 'Leap-year': 'Leap year', 'Fort-night': 'Fortnight',
  'New Years Eve': "New Year's Eve", 'NYE': "New Year's Eve", 'New Years Day': 'New Year', "New Year's Day": 'New Year',
  'Valentines Day': "Valentine's Day", 'Mothers Day': "Mother's Day", 'Fathers Day': "Father's Day",
  'April Fools': "April Fools' Day", 'Labor Day': 'Labour Day', 'Daylight savings': 'Daylight saving time',
  'Greenwich Mean Time': 'GMT', 'Indian Standard Time': 'IST', 'Coordinated Universal Time': 'UTC',
  'Before Christ': 'BC', 'Anno Domini': 'AD', 'Common Era': 'CE', 'Before Common Era': 'BCE',
  'Midday': 'Noon', 'Weekdays': 'Weekday', 'Weekends': 'Weekend', 'Holidays': 'Holiday', 'Dates': 'Date',
  'Panchangam': 'Panchang', 'Vikrami': 'Vikram Samvat', 'Shaka calendar': 'Saka era', 'Saka': 'Saka era',
  'Full-moon': 'Full moon', 'New-moon': 'New moon', 'Poornima': 'Purnima', 'Somwar': 'Somavara',
  'Mangalwar': 'Mangalavara', 'Budhwar': 'Budhavara', 'Guruwar': 'Guruvara', 'Shukrawar': 'Shukravara',
  'Shaniwar': 'Shanivara', 'Raviwar': 'Ravivara', 'Baisakhi': 'Vaishakha', 'Xmas': 'Christmas',
  'Bikram Sambat': 'Vikram Samvat', 'Hijri calendar': 'Hijri', 'FY': 'Financial year', 'Leap month': 'Adhik Maas'
 }
};
