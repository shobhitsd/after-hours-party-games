export default {
 id: 'emergency_word',
 title: 'Name an emergency or rescue word',
 icon: '🚨',
 note: 'Responders, alarms, disasters, gear or distress calls.',
 common: `Ambulance|Fire truck|Police|Firefighter|Paramedic|Doctor|Nurse|Hospital|911|112|100|101|108|Siren|
  Alarm|Fire|Smoke|Rescue|Help|SOS|Mayday|First aid|First aid kit|Stretchers|Oxygen|CPR|Defibrillator|
  Fire extinguisher|Water hose|Fire hydrant|Ladder|Helicopter|Lifeboat|Life jacket|Lifeguard|
  Accident|Crash|Flood|Earthquake|Landslide|Storm|Evacuation|Emergency exit|Shelter|Flashlight|Torch`,
 uncommon: `Fire engine|Fire brigade|Fire station|Police car|Patrol car|Coast guard|Mountain rescue|Air ambulance|
  Search and rescue|K9 unit|Sniffer dog|Rescue dog|Triage|Paramedics|EMT|First responder|Dispatcher|
  Control room|Helpline|Hotline|Distress signal|Flare|Whistle|Megaphone|Bullhorn|Walkie-talkie|Radio|
  Emergency light|Beacon|Hazard lights|Warning sign|Caution tape|Barricade|Traffic cone|Roadblock|
  Fire escape|Smoke detector|Fire alarm|Sprinkler|Fire blanket|Smoke hood|Breathing apparatus|Oxygen mask|
  Oxygen tank|Gas mask|Hazmat suit|Hard hat|Safety harness|Carabiner|Rope|Life ring|Lifebuoy|Rescue tube|
  Spine board|Neck brace|Cervical collar|Splint|Tourniquet|Bandage|Gauze|Antiseptic|EpiPen|Inhaler|
  Naloxone|Antidote|IV drip|Trauma kit|Jaws of life|Crowbar|Bolt cutter|Axe|Emergency blanket|Power bank`,
 rare: `NDRF|SDRF|FEMA|Red Cross|Red Crescent|MSF|Doctors Without Borders|Civil defence|Bomb squad|SWAT|
  Riot police|Life raft|Inflatable raft|EPIRB|PLB|Transponder|Black box|Crash tender|Foam tender|
  Aerial ladder|Turntable ladder|Pumper|Tanker|Rescue boat|Hovercraft|Airbag|Safety net|Jump cushion|
  Bunker gear|Turnout gear|Fireproof suit|Thermal camera|Heat sensor|Geophone|Sonar|Diving bell|
  Decompression chamber|Hyperbaric chamber|Field hospital|MASH|Mobile clinic|Blood bank|Blood transfusion|
  Air-drop|Relief camp|Ration|Clean water|Water purifier|Generator|Satellite phone|Ham radio|Amateur radio|
  Morse code|Pan-pan|Sécurité|Code red|Code blue|Code black|Lockdown|Curfew|Martial law|State of emergency|
  Tsunami warning|Cyclone warning|Red alert|Orange alert|Evacuation drill|Fire drill|Muster point|
  Assembly point`,
 deep: `Golden hour|ABCs|Airway|Breathing|Circulation|Heimlich manoeuvre|Recovery position|Chest compression|
  Rescue breath|AED|Bag valve mask|Ambu bag|Intubation|Tracheotomy|Cricothyrotomy|Decompression needle|
  Chest seal|Hemostatic dressing|QuikClot|Israeli bandage|CAT tourniquet|SAM splint|KED|Kendrick extrication device|
  Scoop stretcher|Basket stretcher|Stokes litter|Vacuum mattress|Extrication|Breaching|Shoring|Cribbing|
  Urban search and rescue|USAR|Swiftwater rescue|Ice rescue|Confined space rescue|High-angle rescue|
  Rappel|Belay|Z-rig|Mechanical advantage|Throw bag|Reach pole|Shepherd's crook|Torpedo buoy|Davit|
  Chute|Escape slide|Evacuation slide|Life capsule|Submarine escape|Ejection seat|Parachute|Reserve chute|
  Drogue chute|Flare gun|Very pistol|Dye marker|Sea anchor|Storm drogue|Signal mirror|Heliograph|
  GMDSS|Cospas-Sarsat|Navtex|Inmarsat|SAR|Medevac|Casevac|Dustoff|Triage tag|START triage|Black tag|
  Red tag|Yellow tag|Green tag|Decontamination|Decon shower|Geiger counter|Dosimeter|Potassium iodide`,
 aliases: {
  'Fire-truck': 'Fire truck', 'Fireengine': 'Fire engine', 'Fireman': 'Firefighter', 'Firemen': 'Firefighter',
  'Firefighters': 'Firefighter', 'Cops': 'Police', 'Cop': 'Police', 'Police officer': 'Police',
  '999': '911', '102': '108', 'Emergency number': '112', 'Stretcher': 'Stretchers', 'AED machine': 'AED',
  'Automated external defibrillator': 'AED', 'Extinguisher': 'Fire extinguisher', 'Fire hose': 'Water hose',
  'Hydrant': 'Fire hydrant', 'Chopper': 'Helicopter', 'Rescue helicopter': 'Air ambulance', 'Medivac': 'Medevac',
  'Life vest': 'Life jacket', 'PFD': 'Life jacket', 'Life preserver': 'Lifebuoy', 'Ring buoy': 'Lifebuoy',
  'SAR dog': 'Rescue dog', 'Search dog': 'Rescue dog', 'Emergency medical technician': 'EMT',
  'First-aid': 'First aid', 'Medkit': 'First aid kit', 'First-aid kit': 'First aid kit',
  'Walkie talkie': 'Walkie-talkie', 'Two-way radio': 'Walkie-talkie', 'Sat phone': 'Satellite phone',
  'Satphone': 'Satellite phone', 'Space blanket': 'Emergency blanket', 'Mylar blanket': 'Emergency blanket',
  'Foil blanket': 'Emergency blanket', 'Thermal imaging camera': 'Thermal camera', 'SCBA': 'Breathing apparatus',
  'Oxygen cylinder': 'Oxygen tank', 'C-collar': 'Cervical collar', 'Backboard': 'Spine board', 'Spineboard': 'Spine board',
  'Heimlich': 'Heimlich manoeuvre', 'Heimlich maneuver': 'Heimlich manoeuvre', 'Abdominal thrusts': 'Heimlich manoeuvre',
  'Chest compressions': 'Chest compression', 'Mouth to mouth': 'Rescue breath', 'BVM': 'Bag valve mask',
  'Epinephrine': 'EpiPen', 'Narcan': 'Naloxone', 'Triage tags': 'Triage tag', 'Hazmat': 'Hazmat suit',
  'Fire alarm pull': 'Fire alarm', 'Smoke alarm': 'Smoke detector', 'Fire exit': 'Emergency exit',
  'Cone': 'Traffic cone', 'Police tape': 'Caution tape', 'Hazard tape': 'Caution tape',
  'Pan pan': 'Pan-pan', 'Securite': 'Sécurité', 'Morse': 'Morse code', 'Distress call': 'Mayday',
  'S.O.S.': 'SOS', 'S O S': 'SOS', 'Save our souls': 'SOS', 'Assembly area': 'Assembly point',
  'Muster station': 'Muster point', 'Evac': 'Evacuation', 'Quake': 'Earthquake', 'Car crash': 'Crash',
  'Car accident': 'Accident', 'Personal locator beacon': 'PLB', 'EOD': 'Bomb squad',
  'Fire fighter': 'Firefighter', 'Fire-brigade': 'Fire brigade', 'Life-boat': 'Lifeboat', 'Life-raft': 'Life raft'
 }
};
