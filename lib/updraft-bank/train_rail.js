export default {
 id: 'train_rail',
 title: 'Name a train or railway word',
 icon: '🚆',
 note: 'Trains, stations, tracks, Indian Railways or rail terms.',
 common: `Train|Railway|Track|Tracks|Platform|Station|Ticket|Engine|Locomotive|Coach|Carriage|Bogie|Metro|Subway|
  Tram|Bullet train|Express|Passenger train|Goods train|Freight train|Driver|Conductor|Guard|TTE|Signal|
  Bridge|Tunnel|Level crossing|Timetable|Schedule|Whistle|Horn|Berth|Seat|Window|Luggage|Coolie|Porter|
  Waiting room|Booking counter|Reservation|PNR|IRCTC|Rajdhani|Shatabdi|Vande Bharat`,
 uncommon: `Sleeper|AC coach|First class|Second class|General compartment|Unreserved|Tatkal|Chart|Waiting list|
  RAC|Confirmed|Cancellation|Refund|Platform ticket|Season pass|Smart card|Token|Turnstile|Footbridge|
  Overbridge|Underpass|Concourse|Cloakroom|Retiring room|Pantry car|Dining car|Catering|Tea stall|Chaiwala|
  Upper berth|Middle berth|Lower berth|Side lower|Side upper|Compartment|Cabin|Coupe|Chair car|Vistadome|
  Double decker|Monorail|Light rail|Maglev|High-speed rail|Steam engine|Diesel engine|Electric locomotive|
  Pantograph|Overhead wire|Third rail|Sleeper tie|Ballast|Rail|Gauge|Broad gauge|Metre gauge|Narrow gauge|
  Junction|Terminus|Depot|Yard|Shunting|Switch|Points|Buffer stop|Derailment|Emergency chain|Chain pulling|
  Alarm|Brake|Handbrake|Cowcatcher|Headlight|Flag|Green flag|Red flag`,
 rare: `Duronto|Garib Rath|Tejas|Humsafar|Antyodaya|Gatimaan|Jan Shatabdi|Sampark Kranti|Palace on Wheels|
  Maharajas' Express|Deccan Odyssey|Golden Chariot|Toy train|Darjeeling Himalayan Railway|Kalka-Shimla|
  Nilgiri Mountain Railway|Konkan Railway|Local train|Mumbai local|Suburban rail|EMU|MEMU|DEMU|DMU|
  TGV|Shinkansen|Eurostar|Orient Express|Trans-Siberian|Amtrak|Acela|Tube|Underground|London Underground|
  S-Bahn|U-Bahn|RER|BART|SkyTrain|DLR|RPF|GRP|Station master|Loco pilot|Assistant loco pilot|Motorman|
  Pointsman|Gangman|Keyman|Lineman|Signalman|Signalling|Semaphore|Track circuit|Axle counter|Block section|
  Loop line|Main line|Siding|Spur|Turntable|Roundhouse|Viaduct|Trestle|Embankment|Cutting|Gradient|
  Coupling|Buffer|Wheelset|Flange|Bogie frame|Suspension|Vacuum brake|Air brake|Regenerative braking`,
 deep: `WAG-9|WAP-7|WAP-5|WDM-3A|WDP-4|Fairy Queen|Black Beauty|Catenary|Contact wire|Dropper|Insulator|
  Neutral section|Traction substation|OHE|Overhead equipment|Fishplate|Pandrol clip|Rail fastening|
  Check rail|Guard rail|Frog|Wing rail|Stock rail|Switchblade|Tie plate|Baseplate|Sleeper spacing|
  Cant|Superelevation|Rail creep|Hunting oscillation|Dead man's switch|Vigilance control|AWS|TPWS|ERTMS|
  ETCS|Kavach|Automatic block|Absolute block|Tokenless block|Train protection|Cab signalling|Hotbox|
  Axle box|Journal box|Sand box|Sanding gear|Dynamic brake|Rheostatic brake|Eddy current brake|
  Drawbar|Knuckle coupler|Schaku|Janney coupler|Gangway|Vestibule|Bellows|End wall|Roof ventilator|
  Bio-toilet|Vacuum toilet|Underslung|Wheel flat|Rail grinding|Tamping machine|Ballast regulator|Track renewal|
  Welded rail|CWR|Jointed track|Headway|Dwell time|Deadhead|Light engine|Banker engine|Double heading|
  Push-pull|Distributed power|LHB coach|ICF coach|UTKRISHT|Anubhuti|Executive class|Tejas sleeper`,
 aliases: {
  'Railroad': 'Railway', 'Rail track': 'Track', 'Train track': 'Track', 'Train tracks': 'Tracks',
  'Train station': 'Station', 'Railway station': 'Station', 'Subway station': 'Station', 'Metro station': 'Metro',
  'Train ticket': 'Ticket', 'E-ticket': 'Ticket', 'Railway ticket': 'Ticket', 'Loco': 'Locomotive',
  'Train engine': 'Engine', 'Train driver': 'Loco pilot', 'Travelling ticket examiner': 'TTE',
  'Ticket collector': 'TTE', 'TC': 'TTE', 'Ticket checker': 'TTE', 'Freight': 'Freight train',
  'Cargo train': 'Goods train', 'Subway train': 'Subway', 'Underground train': 'Underground',
  'High speed train': 'High-speed rail', 'High speed rail': 'High-speed rail', 'Bullet': 'Bullet train',
  'Meter gauge': 'Metre gauge', 'Cross tie': 'Sleeper tie', 'Railroad tie': 'Sleeper tie', 'Tie': 'Sleeper tie',
  'Railroad crossing': 'Level crossing', 'Railway crossing': 'Level crossing', 'Phatak': 'Level crossing',
  'Foot overbridge': 'Footbridge', 'FOB': 'Footbridge', 'Pantry': 'Pantry car', 'Dining coach': 'Dining car',
  'Alarm chain': 'Emergency chain', 'Pull chain': 'Chain pulling', 'Chain pull': 'Chain pulling',
  'Reservation against cancellation': 'RAC', 'Waitlist': 'Waiting list', 'WL': 'Waiting list',
  'Rajdhani Express': 'Rajdhani', 'Shatabdi Express': 'Shatabdi', 'Vande Bharat Express': 'Vande Bharat',
  'Duronto Express': 'Duronto', 'Gatimaan Express': 'Gatimaan', 'Tejas Express': 'Tejas',
  'Garib Rath Express': 'Garib Rath', 'Mumbai locals': 'Mumbai local', 'Local': 'Local train',
  'Toy-train': 'Toy train', 'Mountain railway': 'Toy train', 'Railcar': 'Coach', 'Wagon': 'Coach',
  'Car': 'Carriage', 'Passenger car': 'Carriage', 'Steam locomotive': 'Steam engine', 'Diesel locomotive': 'Diesel engine',
  'Electric engine': 'Electric locomotive', 'OHE wire': 'Overhead wire', 'Overhead line': 'Catenary',
  'Railway police': 'RPF', 'Stationmaster': 'Station master', 'ALP': 'Assistant loco pilot',
  'Bumper': 'Buffer stop', 'Turnout': 'Switch', 'Railroad switch': 'Switch', 'Track switch': 'Switch',
  'Coupler': 'Coupling', 'Bio toilet': 'Bio-toilet', 'Double-decker': 'Double decker',
  'Double decker train': 'Double decker', 'Vista dome': 'Vistadome', 'Train whistle': 'Whistle',
  'Train horn': 'Horn', 'Time table': 'Timetable', 'Train schedule': 'Schedule', 'Train yard': 'Yard',
  'Cloak room': 'Cloakroom', 'Wait room': 'Waiting room', 'London Tube': 'Tube'
 }
};
