export default {
 id: 'aircraft',
 title: 'Name an aircraft or flying machine',
 icon: '✈️',
 note: 'Planes, helicopters, jets, gliders, drones or spacecraft.',
 common: `Aeroplane|Airplane|Plane|Helicopter|Jet|Fighter jet|Glider|Hot air balloon|Airship|Blimp|Drone|Rocket|
  Spacecraft|Space shuttle|Private jet|Passenger plane|Cargo plane|Jumbo jet|Boeing 747|Airbus A380|Biplane|
  Seaplane|Paraglider|Hang glider|Microlight|Paper aeroplane|Kite|UFO|Flying saucer`,
 uncommon: `Airliner|Commercial jet|Supersonic jet|Concorde|Stealth bomber|Bomber|Fighter plane|Interceptor|
  Reconnaissance plane|Transport plane|Tanker|Air ambulance|Crop duster|Bush plane|Floatplane|Flying boat|
  Amphibian|Propeller plane|Turboprop|Jetliner|Regional jet|Narrow-body|Wide-body|Quadjet|Twinjet|Trijet|
  Boeing 737|Boeing 777|Boeing 787|Airbus A320|Airbus A350|Cessna|Piper|Gulfstream|Learjet|Quadcopter|
  Hexacopter|Octocopter|UAV|Zeppelin|Dirigible|Dirigible balloon|Autogyro|Gyrocopter|Tiltrotor|Osprey|
  V-22 Osprey|Chinook|Apache|Black Hawk|C-130 Hercules|C-17 Globemaster|Sukhoi|MiG|Mirage|Rafale|Tejas|F-16|
  F-22|F-35|SR-71 Blackbird|B-2 Spirit|B-52|Spitfire|Mustang`,
 rare: `Zero|Messerschmitt|Lancaster|Flying Fortress|B-17|Wright Flyer|Spirit of St. Louis|Sopwith Camel|
  Red Baron triplane|Fokker|Triplane|Monoplane|Ornithopter|Sailplane|Motor glider|Powered parachute|
  Paramotor|Wingsuit|Jetpack|Hoverbike|Flying car|eVTOL|Air taxi|Tiltwing|VTOL|STOL|Jump jet|Harrier|
  Sea Harrier|A-10 Warthog|AC-130|F-14 Tomcat|F-15 Eagle|F-18 Hornet|Eurofighter Typhoon|Gripen|Su-30MKI|
  Su-57|MiG-21|MiG-29|J-20|Tu-95|Tu-160|Antonov An-225|An-124|C-5 Galaxy|AWACS|U-2|Global Hawk|Predator|
  Reaper|Bayraktar|Bell 206|Huey|Sikorsky|Mi-17|Mi-26|Dhruv|HAL Dhruv|Prachand|Chetak|Cheetah|Robinson R44|
  DC-3|Lockheed Constellation|De Havilland Comet|Tupolev Tu-144|XB-70 Valkyrie|X-15|Bell X-1`,
 deep: `Montgolfier balloon|Aerostat|Stratostat|Weather balloon|Barrage balloon|Gyroplane|Compound helicopter|
  Coaxial helicopter|Tandem rotor|Synchropter|NOTAR|Cyclogyro|Convertiplane|Coleopter|Tail-sitter|
  Ground-effect vehicle|Ekranoplan|Caspian Sea Monster|Flying wing|Blended wing body|Lifting body|
  Canard aircraft|Forward-swept wing|Variable-sweep wing|Swing-wing|Delta wing|Tailless aircraft|
  Human-powered aircraft|Gossamer Condor|Solar Impulse|Solar plane|Stratospheric airship|Hindenburg|
  Graf Zeppelin|USS Akron|Air Force One|Doomsday plane|E-4B|Beluga|Airbus Beluga|Super Guppy|Dreamlifter|
  Spruce Goose|Hughes H-4|Concorde B|Boom Overture|F-117 Nighthawk|A-12|XB-35|YB-49|Avro Vulcan|
  Handley Page Victor|Vickers Valiant|Fairey Swordfish|Hawker Hurricane|De Havilland Mosquito|Lockheed P-38|
  P-47 Thunderbolt|P-51 Mustang|F4U Corsair|F6F Hellcat|SBD Dauntless|Il-2 Sturmovik|He 111|Ju 87 Stuka|
  Me 262|Gloster Meteor|F-86 Sabre|F-4 Phantom|F-104 Starfighter|Avro Arrow|Breguet Atlantic|P-8 Poseidon`,
 aliases: {
  'Plane': 'Plane', 'Air plane': 'Airplane', 'Aero-plane': 'Aeroplane', 'Chopper': 'Helicopter', 'Heli': 'Helicopter',
  'Copter': 'Helicopter', '747': 'Boeing 747', 'A380': 'Airbus A380', '737': 'Boeing 737', '777': 'Boeing 777',
  'Dreamliner': 'Boeing 787', '787': 'Boeing 787', 'A320': 'Airbus A320', 'A350': 'Airbus A350',
  'Dreamliner 787': 'Boeing 787', 'Fighter': 'Fighter jet', 'Warplane': 'Fighter plane',
  'Stealth fighter': 'F-22', 'Stealth plane': 'Stealth bomber', 'B2': 'B-2 Spirit', 'B2 Spirit': 'B-2 Spirit',
  'SR71': 'SR-71 Blackbird', 'Blackbird': 'SR-71 Blackbird', 'B52': 'B-52', 'B17': 'B-17',
  'F16': 'F-16', 'F22': 'F-22', 'F35': 'F-35', 'F14': 'F-14 Tomcat', 'F15': 'F-15 Eagle', 'F18': 'F-18 Hornet',
  'A10': 'A-10 Warthog', 'Warthog': 'A-10 Warthog', 'C130': 'C-130 Hercules', 'Hercules': 'C-130 Hercules',
  'C17': 'C-17 Globemaster', 'Globemaster': 'C-17 Globemaster', 'An225': 'Antonov An-225', 'Mriya': 'Antonov An-225',
  'MiG 21': 'MiG-21', 'MiG 29': 'MiG-29', 'Su 30': 'Su-30MKI', 'Su30MKI': 'Su-30MKI', 'HAL Tejas': 'Tejas',
  'Dassault Rafale': 'Rafale', 'Typhoon': 'Eurofighter Typhoon', 'Eurofighter': 'Eurofighter Typhoon',
  'Saab Gripen': 'Gripen', 'AH-64 Apache': 'Apache', 'UH-60 Black Hawk': 'Black Hawk', 'CH-47 Chinook': 'Chinook',
  'UH-1 Huey': 'Huey', 'Bell UH-1': 'Huey', 'V22': 'V-22 Osprey',
  'U2': 'U-2', 'MQ-9 Reaper': 'Reaper', 'MQ-1 Predator': 'Predator', 'TB2': 'Bayraktar',
  'Shuttle': 'Space shuttle', 'Paper plane': 'Paper aeroplane', 'Paper airplane': 'Paper aeroplane',
  'Hot-air balloon': 'Hot air balloon', 'Balloon': 'Hot air balloon', 'Para glider': 'Paraglider',
  'Hang-glider': 'Hang glider', 'Ultralight': 'Microlight', 'Gyro': 'Gyrocopter', 'Autogiro': 'Autogyro',
  'Quad': 'Quadcopter', 'Unmanned aerial vehicle': 'UAV', 'RPAS': 'Drone', 'Sea plane': 'Seaplane',
  'Float plane': 'Floatplane', 'Prop plane': 'Propeller plane', 'Turbo prop': 'Turboprop',
  'Jet pack': 'Jetpack', 'Wing suit': 'Wingsuit', 'Flying disc': 'Flying saucer', 'Spaceship': 'Spacecraft',
  'P51': 'P-51 Mustang', 'Mustang': 'Mustang', 'LCH Prachand': 'Prachand', 'ALH Dhruv': 'HAL Dhruv',
  'Sputnik': 'Spacecraft', 'Wright brothers plane': 'Wright Flyer', 'Concorde jet': 'Concorde',
  'Nighthawk': 'F-117 Nighthawk', 'Spruce Goose': 'Spruce Goose'
 }
};
