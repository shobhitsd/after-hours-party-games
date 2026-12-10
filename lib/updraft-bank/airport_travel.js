export default {
 id: 'airport_travel',
 title: 'Name something at an airport or train station',
 icon: '🛫',
 note: 'Terminals, security, platforms, signs, bags or staff.',
 common: `Ticket|Boarding pass|Luggage|Suitcase|Passport|Security check|Gate|Platform|Train|Aeroplane|Plane|Baggage|
  Trolley|Counter|Check-in|Waiting room|Lounge|Announcement|Schedule|Timetable|Clock|Escalator|Elevator|Lift|
  Toilets|Restroom|Cafe|Restaurant|Shop|Duty-free|Bookstore|Police|Guard|Pilot|Driver|Conductor|Porter|Coolie|
  Bench|Chair|Seat|Queue|Line|Departure|Arrival|Delay|Baggage claim|Conveyor belt`,
 uncommon: `Metal detector|X-ray machine|Scanner|Tray|Customs|Immigration|Visa|Visa stamp|Control tower|Runway|Tarmac|
  Apron|Hangar|Jet bridge|Aerobridge|Bus|Shuttle|Cab|Taxi|Auto-rickshaw|Parking|Ticket counter|Kiosk|
  Vending machine|Water fountain|Drinking water|Charging station|Wi-Fi|Display board|Flight board|Departure board|
  Pigeon|Track|Rail|Sleeper|Overbridge|Footbridge|Subway|Underpass|Turnstile|Ticket barrier|Ticket collector|TTE|
  Station master|Air hostess|Flight attendant|Cabin crew|Ground staff|Security guard|Sniffer dog|CCTV|Signboard|
  Exit|Entrance|Baggage tag|Luggage tag|Bag wrap|Lock|Wheelchair|Lost and found|Information desk|Help desk|Currency exchange`,
 rare: `Lounge access|Priority pass|Business lounge|First class lounge|VIP lounge|Boarding gate|Final call|
  Oversize baggage|Carry-on|Cabin bag|Checked bag|Hand luggage|Duffel bag|Backpack|Neck pillow|Eye mask|Earplugs|
  Travel adapter|Power bank|SIM card|Forex card|ATM|Bookstall|Wheeler|A.H. Wheeler|Tea stall|Chaiwala|Samosa|
  Food court|Fast track|Clearance|Biometric scanner|DigiYatra|E-gate|Passport control|Emigration|Baggage handler|
  Marshal|Follow-me car|Baggage cart|Tug|Fuel truck|Catering truck|De-icing truck|Staircase truck|Airside|Landside|
  Transit area|Transfer desk|Layover|Connecting flight|Red-eye|Standby|Upgrade|Seat map|Window seat|Aisle seat|
  Middle seat|Overhead bin|Life vest|Oxygen mask|Black box|Wind sock|Radar|Beacon|Signal|Semaphore|Crossing|
  Level crossing|Buffer stop|Shunting yard|Coach|Compartment|Berth|AC coach|Sleeper class|General compartment|
  Unreserved ticket|Tatkal|PNR|Chart|Reservation chart|Waiting list`,
 deep: `Air traffic control|ATC|Flight information display|FIDS|Carousel|Sorters|Baggage reconciliation|Weight and balance|
  Manifest|Load sheet|Slot|Gate agent|Ramp agent|Loadmaster|Purser|Skycap|Redcap|Stationmaster's office|
  Booking office|Parcel office|Cloakroom|Left luggage|Retiring room|Dormitory|Waiting hall|Ladies waiting room|
  First class waiting room|Executive lounge|IRCTC|UTS|ATVM|Token|Smart card|Platform ticket|Season pass|
  Concession|Senior citizen counter|Divyangjan counter|RPF|GRP|CISF|CRPF|Customs officer|Sniffer|K9 unit|
  Narcotics dog|Explosive trace detector|Swab|Full-body scanner|Millimetre wave scanner|Walkthrough detector|
  Wand|Pat-down|Secondary screening|Liquids bag|TSA lock|Barcode scanner|QR code|RFID tag|Boarding group|
  Zone|Priority boarding|Pre-boarding|Deplaning|Disembarkation|Turnaround|Jetway|Blast deflector|Taxiway|
  Holding point|Threshold|Approach lights|PAPI|ILS|Glide slope|Runway markings|Fire station|Crash tender|
  Bird scarer|Deadhead|Layover hotel|Crew rest|Transit visa|Schengen|APIS|Advance passenger information`,
 aliases: {
  'Airplane': 'Aeroplane', 'Aircraft': 'Aeroplane', 'Flight': 'Aeroplane', 'Bag': 'Luggage', 'Bags': 'Luggage',
  'Baggage carousel': 'Carousel', 'Luggage carousel': 'Carousel', 'Belt': 'Conveyor belt', 'Luggage belt': 'Conveyor belt',
  'Luggage trolley': 'Trolley', 'Cart': 'Trolley', 'Check in': 'Check-in',
  'Check-in counter': 'Counter', 'Check in desk': 'Counter', 'Ticketing counter': 'Ticket counter',
  'Self check-in': 'Kiosk', 'Kiosks': 'Kiosk', 'Washroom': 'Restroom', 'Bathroom': 'Toilets', 'Lavatory': 'Toilets',
  'Loo': 'Toilets', 'WC': 'Toilets', 'Duty free': 'Duty-free', 'Duty free shop': 'Duty-free',
  'Boarding': 'Boarding pass', 'Air ticket': 'Ticket', 'Train ticket': 'Ticket', 'E-ticket': 'Ticket',
  'Travelling ticket examiner': 'TTE', 'TC': 'Ticket collector', 'Ticket checker': 'Ticket collector',
  'Stewardess': 'Flight attendant', 'Steward': 'Flight attendant', 'Airhostess': 'Air hostess',
  'Auto': 'Auto-rickshaw', 'Rickshaw': 'Auto-rickshaw', 'Wifi': 'Wi-Fi', 'Wireless': 'Wi-Fi',
  'FOB': 'Footbridge', 'Foot overbridge': 'Overbridge', 'Foot over bridge': 'Overbridge', 'Bridge': 'Overbridge',
  'Railway track': 'Track', 'Tracks': 'Track', 'Rails': 'Rail', 'Info desk': 'Information desk',
  'Forex': 'Currency exchange', 'Money exchange': 'Currency exchange', 'Bureau de change': 'Currency exchange',
  'Hand baggage': 'Hand luggage', 'Cabin baggage': 'Cabin bag', 'Carry on': 'Carry-on', 'Checked luggage': 'Checked bag',
  'Check-in bag': 'Checked bag', 'Chai stall': 'Tea stall', 'Tea vendor': 'Chaiwala', 'Chai wala': 'Chaiwala',
  'Boarding bridge': 'Jet bridge', 'Airbridge': 'Aerobridge', 'Digi Yatra': 'DigiYatra', 'eGate': 'E-gate',
  'Passport stamp': 'Visa stamp', 'Stamp': 'Visa stamp', 'Arrival board': 'Display board', 'Flight schedule': 'Timetable',
  'Train timetable': 'Timetable', 'PA system': 'Announcement', 'Loudspeaker': 'Announcement',
  'Security': 'Security check', 'Frisking': 'Pat-down', 'Metal wand': 'Wand', 'Luggage scanner': 'X-ray machine',
  'Baggage scanner': 'X-ray machine', 'Waiting area': 'Waiting room', 'Benches': 'Bench', 'Seats': 'Seat',
  'Platform number': 'Platform', 'Gate number': 'Gate', 'Tower': 'Control tower', 'ATC tower': 'Control tower',
  'Luggage wrap': 'Bag wrap', 'Plastic wrap': 'Bag wrap', 'Left-luggage': 'Left luggage', 'Cloak room': 'Cloakroom',
  'Railway police': 'RPF', 'Security dog': 'Sniffer dog', 'K9': 'K9 unit', 'Travel pillow': 'Neck pillow',
  'Sleeping mask': 'Eye mask', 'Adapter': 'Travel adapter', 'Universal adapter': 'Travel adapter',
  'Boarding pass scanner': 'Barcode scanner', 'Waiting list ticket': 'Waiting list', 'Train coach': 'Coach',
  'Train berth': 'Berth', 'Sleeping berth': 'Berth'
 }
};
