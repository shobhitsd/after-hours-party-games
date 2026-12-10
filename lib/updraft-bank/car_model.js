export default {
 id: 'car_model',
 title: 'Name a car model',
 icon: '🚙',
 note: 'The model name is enough: Swift, Mustang, Civic.',
 common: `Mustang|Civic|Corolla|Swift|Alto|Nano|Innova|Fortuner|Scorpio|Thar|Model S|Model 3|Model X|Model Y|Cybertruck|
  Beetle|Golf|Polo|City|Creta|Camry|Prius|Accord|Land Cruiser|Range Rover|Porsche 911|Corvette|Camaro|Wagon R|Baleno|
  Dzire|Ertiga|Brezza|i10|i20|Verna|Venue|Seltos|Nexon|Safari|Bolero|XUV700|Punch|Tiago|Indica|Sumo|Ambassador|Santro|
  Kwid|Duster|Mini Cooper|Wrangler|F-150|Hector|Maruti 800|Defender`,
 uncommon: `Jimny|Celerio|Ciaz|Ignis|S-Presso|XL6|Grand Vitara|Fronx|Eeco|Omni|Gypsy|Esteem|Zen|Ritz|SX4|S-Cross|Invicto|
  Grand i10|Aura|Exter|Alcazar|Tucson|Elantra|Sonata|Kona|Ioniq 5|Eon|Getz|Accent|Santa Fe|Xcent|Harrier|Altroz|Tigor|
  Curvv|Sierra|Indigo|Hexa|Zest|XUV500|XUV300|XUV 3XO|XUV400|Marazzo|KUV100|TUV300|Xylo|Jazz|Amaze|WR-V|Elevate|CR-V|
  Brio|Glanza|Urban Cruiser|Hyryder|Etios|Qualis|Hilux|RAV4|Yaris|Supra|Sonet|Carens|Carnival|EV6|Sportage|Astor|
  Gloster|Comet|Windsor|Compass|Meridian|Cherokee|Grand Cherokee|Kushaq|Slavia|Octavia|Superb|Rapid|Kodiaq|Laura|
  Kylaq|Virtus|Taigun|Vento|Passat|Jetta|Tiguan|Triber|Kiger|Micra|Sunny|Terrano|Magnite|GT-R|EcoSport|Endeavour|Figo|
  Ikon|Fiesta|Explorer|Model T|Spark|Beat|Cruze|Tavera|Contessa|Padmini|Punto|Fiat 500|Lancer|Pajero|Cayenne|Macan|
  Panamera|Taycan|Huracan|Urus|Countach|Aventador|Murcielago|Gallardo|Veyron|Chiron|Testarossa|Enzo|LaFerrari|Phantom|
  Ghost|Cullinan|Evoque|Discovery|X5|3 Series|5 Series|7 Series|S-Class|E-Class|C-Class|G-Class|A4|A6|Q7|R8|Charger|
  Challenger|Escalade|Mustang Mach-E|Impala|Silverado|Bronco|Gurkha|Tesla Roadster|Celica|Tacoma|Tundra|Highlander|
  Prado|Vellfire|Skyline|Leaf|Kicks|MX-5|RX-7|Lancer Evolution|Impreza|WRX|Mobilio|Ranger|Escort|Linea|Palio|Uno|Aveo|
  Sail|Optra|Captiva|X1|X3|X6|X7|M3|A3|Q3|Q5|A8|TT|Boxster|Cayman|F40|Diablo|Wraith|Continental|Flying Spur|Velar|
  Range Rover Sport|Freelander|XC90|Fabia|Yeti|Clio|Viper|Firebird|Astra|Corsa|Matiz|Cielo|Dawn|GLA|GLC|GLE|GLS|
  A-Class|Senna|Zonda|Huayra|DB5|Vantage|Navigator|Ghibli|Quattroporte|Prelude|NSX|Integra|Odyssey|Pilot|HR-V|Altima|
  Patrol|Juke|Outlander|Ioniq 6|Focus|GT86|Rexton|Corolla Cross|SU7|Taisor|MG ZS EV|C3 Aircross|eC3|T-Cross|X-Type|
  Tesla Semi|Unimog|V-Cross|Kancil|488 GTB|Cougar|Daytona|Atos|Tiburon|Previa|AE86|Avalanche|EV3|Eclipse Cross|N-Box|
  Grand National|CRX|Sandero|Peugeot 308|300ZX|Xterra|Cube|Ariya|MG4|MGA|Demon|Jeep CJ|Avenger`,
 rare: `MR2|4Runner|Sienna|Avalon|Sequoia|Hiace|Alphard|Crown|Rumion|Etios Liva|C-HR|Yaris Cross|Mirai|Aygo|Auris|Avensis|
  Starlet|Corona|FJ Cruiser|Venza|Insight|S2000|BR-V|Ridgeline|Legend|CR-Z|Maxima|X-Trail|Qashqai|Navara|350Z|370Z|
  Silvia|Sentra|Rogue|Pathfinder|RX-8|CX-5|CX-3|CX-9|Mazda3|Mazda6|Eclipse|Galant|Montero|Mirage|ASX|Outback|Forester|
  Legacy|BRZ|Crosstrek|Vitara|Kizashi|A-Star|Versa|Estilo|Victoris|i30|Veloster|Palisade|Ioniq|Rio|Picanto|Optima|
  Stinger|Soul|Telluride|Sorento|Niro|EV9|Syros|Aria|Bolt|Manza|Vista|Xenon|Estate|Quanto|Verito|Logan|Alturas G4|
  BE 6|XEV 9e|Aspire|Freestyle|Escape|Expedition|Thunderbird|Ford GT|Capri|Cortina|Mondeo|Fusion|Taurus|Puma|Kuga|
  Edge|Galaxy|Ka|Maverick|Pinto|Falcon|Crown Victoria|Transit|Model A|Enjoy|Trailblazer|Equinox|Malibu|Tahoe|Suburban|
  Bel Air|Chevelle|Nova|Monte Carlo|El Camino|Blazer|Colorado|Volt|Traverse|Trax|Panda|Tipo|Multipla|Bravo|Scirocco|
  Arteon|T-Roc|Touareg|Ameo|ID.4|ID. Buzz|Type 2|Karmann Ghia|Amarok|Atlas|Up|Fox|M5|Z4|i3|i8|iX|1 Series|2 Series|
  4 Series|Isetta|B-Class|CLA|CLS|SL|SLK|AMG GT|EQS|Sprinter|Q8|e-tron|Quattro|Carrera GT|918 Spyder|Porsche 356|F50|
  F430|458 Italia|Roma|Portofino|SF90 Stradale|California|Dino|250 GTO|Miura|Revuelto|Reventon|Sian|Veneno|McLaren F1|
  McLaren P1|720S|Artura|Divo|Tourbillon|Agera|Regera|Jesko|DB9|DB11|Vanquish|DBS|Valkyrie|DBX|Spectre|Silver Shadow|
  Silver Ghost|Bentayga|Mulsanne|E-Type|XJ|XF|XE|F-Type|F-Pace|I-Pace|XJ220|Discovery Sport|Countryman|Clubman|XC60|
  XC40|S60|S90|Karoq|Enyaq|Megane|Captur|Scala|Pulse|Fluence|Koleos|Lodgy|Twingo|Espace|Renault 5|Zoe|Durango|Caravan|
  Dart|Ram 1500|Shelby Cobra|DMC-12|Town Car|Riviera|GTO|Trans Am|Barracuda|Road Runner|Chrysler 300|PT Cruiser|
  Pacifica|Yukon|Hummer H2|Giulia|Stelvio|Giulietta|Levante|MC20|GranTurismo|Elise|Exige|Esprit|Evora|Vectra|Ibiza|
  Leon|Niva|2CV|Citroen DS|C3|Basalt|C5 Aircross|D-Max|MU-X|MU-7|Peugeot 206|Peugeot 208|Peugeot 309|Peugeot 3008|
  Atto 3|Seal|Dolphin|Delta|Stratos|Commodore|Myvi|Saab 900|Redi-Go|e2o|Avanti|Morris Minor|bZ4X|Tata Ace|Tata Magic|
  Carry|Hummer H3|Solara|GR Yaris|Avanza|Datsun Go|Evalia|CX-7|CX-50|CX-60|MX-30|Super Duty|Uva|Polestar 3|Polestar 4|
  R2|Cybercab|Q4 e-tron|SLR McLaren|Ferrari 308|F80|G70|eMax 7|H6|Wuling Air EV|Traveller|Winger|Cerato|Matrix|Echo|
  Vios|Serena|Elgrand|Figaro|Primera|Almera|Tiida|200SX|180SX|Protege|MPV|Baja|Tribeca|Sidekick|Mohave|Spectra|MG3|
  MG5|Austin Metro|Grand Wagoneer|Comanche|Windstar|Tempo|LTD|C-Max|S-Max|Astro|HHR|SSR|Lumina|Chevette|S-10|Nomad|
  XT5|Allante|LaCrosse|Grand Am|Sunfire|Vibe|G8|Catalina|LeMans|Intrepid|Stratus|Caliber|Nitro|Super Bee|LeBaron|
  Grand Marquis|Sable|Mountaineer|MKZ|Nautilus|Gravity|Thing|Eos|Kubelwagen|ID.7|RS3|RS4|RS5|RS7|S8|M6|M8|i5|EQA|EQB|
  EQC|EQE|CLK|GLK|X-Class|Porsche 718|F12|F355|McLaren GT|Royale|DB7|Vulcan|XJS|C-Type|D-Type|Moke|Aceman|S40|S80|V70|
  C30|XC70|Citigo|Spring|Jogger|Bigster|Peugeot 307|Peugeot 406|Peugeot 508|Peugeot 207|Peugeot 106|Peugeot 306|RCZ|
  C1|Fiat 124 Spider|Fiat 126|Fiat 600|Doblo|Stilo|Alfa Romeo Spider|GTV|Alfa Romeo 156|Alfa Romeo 147|Alfa Romeo 159|
  Junior|GV70|RC|LBX|QX60|RSX|TSX|Atto 2|Seagull|Shark|Tiggo|ES8|YU7|Hongguang Mini EV|VF 8|X70|Persona|Torana|Granta|
  Vesta|Trabant 601|Korando|Tivoli|Torres|Equus|Grandeur|Casper|Staria|Santa Cruz|Ioniq 9|Hyundai Excel|i40|ix35|
  NuvoSport|S660|Freed|Clarity|Honda e|Del Sol|Raize|Rush|Noah|Celsior|VAZ-2101|Benz Patent-Motorwagen|
  Mercedes-Benz SLR McLaren|Ferrari F430|Toyota Aygo|Opel Calibra|Porsche 918 Spyder|Citroën Xsara|Audi A2|
  Ferrari California|Audi A5|Kia Cee'd|Ferrari 360|Kia morning|Volkswagen New Beetle|Toyota Auris|
  Ferrari 599 GTB Fiorano|Volkswagen Touran|Hyundai i30|Hyundai Santa Fe|Opel Adam|Mercedes-Benz type 124|Citroën C5|
  SEAT León|Ford Model A|Lamborghini Veneno|Ferrari 288 GTO|Renault 25|Kia Sorento|Volkswagen Eos|Citroën Berlingo|
  Toyota Avensis|Lamborghini Reventón|Citroën Traction Avant|BMW M1|Peugeot 107|Kia Heart|Nissan Juke|Alfa Romeo MiTo|
  Renault 21|Peugeot 607|Mitsubishi Triton|Audi 80|Ferrari FF|Citroën DS3|Ford Edge|Mercedes-Benz 300 SL|
  Alfa Romeo 155|Citroën Dyane|Volkswagen Amarok|BMW E30|Honda Prelude|Ford Crown Victoria|Smart Fortwo|Renault 19|
  Mercedes-Benz W201|Škoda Felicia|Honda S2000|Maserati GranTurismo|Audi V8|Chevrolet Malibu|Volkswagen Phaeton|
  GAZ-69|Renault 12|Citroën ZX|Fiat Tipo|Renault Zoe|Opel Agila|Volkswagen Crafter|Alfa Romeo 164|Mitsubishi i-MiEV|
  Fiat 128|Ford Galaxy|Mercedes-Benz M-Class|Audi MP01|Volkswagen Lupo|Ferrari F12 berlinetta|Fiat Multipla|
  Hyundai Lavita|Opel Combo|Fiat Ducato|Honda HR-V|LADA Kalina|Ford Taurus|Citroën Saxo|Aston Martin One-77|BMW X4|
  Ford Pinto|Bentley Continental GT|Mitsubishi Galant|Citroën Xantia|Fiat Coupé|Fiat Croma|Citroën GS|GAZ-M20 Pobeda|
  Toyota C-HR|Citroën C2|Citroën XM|LADA Priora|Volkswagen Corrado|Lancia Thesis|Daewoo Lacetti|Aston Martin DB9|
  Opel Senator|Aston Martin Rapide|Citroën Visa|Citroën AX|Ferrari 250|Opel Antara|Citroën C6|Peugeot 605|
  Mercedes-Benz W123|Chevrolet Bel Air|Renault 16|Volvo S60|McLaren MP4-12C|Peugeot 104|Mercedes-Benz W114|
  Peugeot 1007|Chevrolet Suburban|Ford Fusion Europe|BMW Z8|Opel Tigra|Saab 9000|Peugeot 505|Toyota Avalon|
  Lamborghini Espada|Volkswagen Fox|Ford Granada Europe|BMW E38|Subaru Legacy|Ford Scorpio|SEAT Arosa|Suzuki SX4|
  Nissan Note|Lincoln Continental|Alfa Romeo 75|Cadillac CTS|Citroën Xsara Picasso|Lexus GS|Porsche 912|Fiat Bravo|
  Alfa Romeo Brera|Honda Insight|Jaguar XJ220|Opel Frontera|SEAT Córdoba|Bugatti EB110|Renault Talisman|Simca 1000|
  VAZ-2103|Renault 4CV|Peugeot 4007|Hyundai Veracruz|Hyundai i40|Daewoo Lanos|Mercedes-Benz 600|Daewoo Nexia|
  Schwimmwagen|Peugeot 203|Opel Commodore|Alfa Romeo 33|Toyota Corona|SEAT Altea|Opel Mokka|Mitsubishi Carisma|
  Smart Forfour|Volvo 200 Series|Mercedes-Benz W140|Lamborghini LM002|Peel P50|Toyota Tundra|SEAT Toledo|Peugeot 403|
  Lancia Lybra|Ford Anglia|Mercedes-Benz GLA|SSC Aero|Lamborghini Jalpa|Mitsubishi Pajero Sport|
  Mercedes-Benz GLK-Class|Lamborghini 350 GT|Lancia Thema|Fiat 500 Topolino|Citroën Méhari|Audi 50|Citroën C4 Cactus|
  Mercedes-Benz Citan|Peugeot 604|Fiat 131|Lancia Dedra|Toyota Highlander|Lada 110|Alfa Romeo Alfasud|Daewoo Leganza|
  Fiat 132|Mitsubishi Grandis|Renault Vel Satis|Peugeot 108|Renault Twizy|Nissan Maxima|Chevrolet Monte Carlo|
  Toyota iQ|Fiat 125|Ford Probe|Nissan 370Z|Ferrari 612 Scaglietti|Aston Martin Vanquish|Chevrolet Express|
  Maybach 57 and 62|Citroën Ami 6|Renault Fluence|Toyota Starlet|Ford Orion|Mercedes-Benz GL-Class|Alfa Romeo 166|
  Alfa Romeo GT|Daihatsu Terios|Alfa Romeo Alfa 6|Renault 18|Bentley Continental Flying Spur|Renault 8|Mini Hatch|
  Lamborghini Estoque|Mercedes-Benz EQC|Cadillac BLS|Škoda Favorit|Hyundai Veloster|Aston Martin DBS V12|
  Alfa Romeo Giulietta|Suzuki Alto|Lancia Prisma|Alfa Romeo GTV and Spider|UAZ-452|Zastava Skala|Fiat 850|
  Simca 1100 Simca 1200|Peugeot 305|Alfa Romeo 145|Lancia Kappa|Mitsubishi Colt|Lamborghini 400 GT|Daewoo Espero|
  Toyota Sienna|Lotus Exige|Daewoo Tosca|Mercedes-Benz Vito|Chevrolet Caprice|Renault 7|Toyota Tercel|Citroën Jumpy|
  Porsche 996|Alfa Romeo Alfetta|Alfa Romeo 8C Competizione|Gumpert Apollo|Opel Monza|SEAT Alhambra|Fiat Ritmo|
  Maybach Exelero|Toyota Century|Fiat Tempra|BMW E32|BMW E87|Ford Transit Connect|Autobianchi Y10|Mitsubishi ASX|
  Dodge Durango|Mazda CX-9|Alfa Romeo 90|Buick Regal|Lancia Fulvia|Mercedes-Benz W126|Subaru Justy|Volkswagen Bora|
  Kia Venga|Volkswagen Type 4|Moskvich 2141|Citroën C4 Picasso|Daewoo Nubira|Mercedes-Benz CLK GTR|Jaguar S-Type|
  Ford Taunus|Škoda 100|Fiat 508|Daewoo Tacuma|Citroën C3 Picasso|Jaguar XK|Chevrolet Trax|Chevrolet Traverse|
  Porsche 997|Chevrolet Equinox|Chevrolet El Camino|Chrysler Crossfire|Citroën Axel|Maserati Ghibli I|Citroën LNA|
  Benz Velo|Lancia Beta|Alfa Romeo SZ|Citroën H Van|Toyota FJ Cruiser|Lancia Musa|Nissan Teana|
  Rolls-Royce Phantom VII|Renault Modus|Nissan Tiida|Peugeot Partner|Mercedes-Benz W120|Opel Signum|Suzuki Splash|
  Ford Escape|Opel Cascada|Porsche 991|Audi RS 2 Avant|Nissan Altima|Ford Cougar|Mercedes-Benz W116|Fiat 500L|
  Fiat Siena|General Motors EV1|Pontiac Solstice|Ford Fusion Americas|Hyundai Genesis|Hyundai Terracan|Hyundai ix20|
  Ford Torino|Suzuki Ignis|Toyota AE86|Mercedes-Benz W211|Nissan Murano|SEAT Exeo|Peugeot 204|Talbot Horizon|
  Rolls-Royce Silver Ghost|Rolls-Royce Phantom VI|Peugeot 301|Dacia Lodgy|Volvo 140 Series|Lancia Flaminia|Škoda 120|
  Aston Martin Lagonda|Fiat 4 HP|Suzuki Aerio|Tatra 77|Nissan Titan|Opel Sintra|Alfa Romeo Montreal|Ford Zephyr|
  Renault 6|Maserati 3200 GT|Maserati Coupé|Volvo V50|Ford Excursion|Audi A6 allroad quattro|Mitsubishi GTO|
  Fiat Regata|Rover 75 R40|DS 5|Cadillac XTS|Toyota 4Runner|Chevrolet Chevelle|Hennessey Venom GT|Fiat 500X|Renault 3|
  Citroën C15|BMW 7 F01 F02|BMW 328|Renault Symbol|Peugeot 304|Mercedes-Benz W110|Renault 14|Audi F103|Fiat Idea|
  NSU Ro 80|Nissan Sentra|Chevrolet Cavalier|Mercedes-Benz W210|Chrysler 200|Lancia Gamma|Bugatti Type 41|
  Buick Riviera|Cadillac de Ville series|Toyota Mark X|Mitsubishi Space Star|Ford Laser|Rolls-Royce Phantom IV|
  Mazda 121|Opel Speedster|Saab 92|Volkswagen Golf Mk7|Cadillac DTS|Kia Sephia|Lotus Elan|Hyundai Stellar|
  Shelby Mustang|Honda CR-Z|Honda Legend|Hyundai Trajet|Fiat Marea|Volkswagen Karmann Ghia|Chrysler 180|Fiat 130|
  Dacia Solenza|Lotus Carlton|Volvo PV444|Daihatsu Applause|Rover SD1|Volvo 900 Series|Mercedes-Benz 190 SL|Lexus SC|
  Citroën C-Crosser|VAZ-1111|Audi S6|Cadillac Seville|Ford Model B|Ford RS200|BMW E65|Dodge Dart|GAZ-21|Toyota Carina|
  Renault Avantime|Porsche 550|BMW E23|Cadillac XLR|De Tomaso Pantera|SEAT Inca|Bentley Azure|Autobianchi A112|
  Honda Stream|Lotus Evora|Ford Flex|IKCO Samand|Toyota Paseo|Ferrari Berlinetta Boxer|Goggomobil|BMW E24|
  Renault Arkana|Alfa Romeo 1900|Cadillac ATS|Renault Latitude|Renault Wind|Cadillac Allanté|Volvo V40|Kia Pride|
  Piaggio Ape|La Jamais Contente|Saab 96|Chrysler Neon|Volkswagen Gol|Tatra 603|Volkswagen Golf Mk4|Kia Forte|
  AMC Pacer|SEAT 600|Volkswagen Golf Mk5|Ford B-Max|Ferrari 575M Maranello|Saleen S7|Honda Pilot|Audi S3|Daewoo Tico|
  Opel Olympia|Nissan Z-car|Ferrari 328|Mazda MX-3|Mercedes-Benz Vaneo|Opel Kapitän|Rolls-Royce Phantom II|
  Suzuki Kizashi|Honda Ridgeline|Škoda 1000 MB|BMW 5 Series Gran Turismo|Rolls-Royce Silver Cloud|Bentley Mulsanne|
  Lancia Lambda|Subaru Alcyone SVX|Chevrolet Colorado|Chevrolet Corvair|Tatra 97|Nissan Elgrand|Lincoln MKX|Lada XRAY|
  Nissan Bluebird|Volvo V60|Porsche 993|Toyota Sequoia|Toyota Cressida|Volvo C70|Toyota Verso|Lexus HS|Saab 90|
  Mazda MX-6|Toyota Land Cruiser Prado|Ford Quadricycle|Peugeot 202|VAZ-2106|Mercedes-Benz W 113|Mercedes-Benz W111|
  Dodge Dakota|BMW Compact|Subaru XT|BMW E9|BMW 1 Series|Alfa Romeo 1750|BMW 700|SSC Tuatara|Nissan Pulsar|Rover 200|
  GAZ-24|Volkswagen Golf Plus|Smart Roadster|BMW 600|Rolls-Royce Phantom I|Fiat Albea|Mercedes-Benz EQA|GAZelle|
  Infiniti FX|Alfa Romeo Arna|Audi Q8 e-tron|Volkswagen Golf Mk1|Hyundai Palisade|Mercedes-Benz R107 and C107|
  Simca 1307|Rolls-Royce Silver Shadow|Mazda BT-50|Volkswagen K70|Mercedes-Benz W212`,
 deep: `Century|Tercel|Cressida|Toyota 2000GT|Element|Passport|Teana|Bluebird|Pulsar|Murano|Armada|Titan|Frontier|Note|
  Nissan Z|240Z|Cosmo|CX-30|CX-90|Tribute|BT-50|3000GT|Delica|Colt|i-MiEV|Xpander|L200|Levorg|Ascent|Cultus|Samurai|
  Cappuccino|e Vitara|Maruti 1000|Pony|Terracan|Nexo|Ceed|Stonic|K5|Forte|Pride|Cyberster|MGB|Midget|Renegade|
  Gladiator|Wagoneer|Commander|Patriot|Liberty|Willys MB|Petra|Siena|Avventura|Topolino|Herald|Reva|Force One|Trooper|
  Probe|Anglia|Fairlane|Torino|Granada|Zephyr|Excursion|Flex|Territory|Sonic|Cobalt|Cavalier|Caprice|Corvair|Acadia|
  Terrain|Canyon|Eldorado|DeVille|Seville|CTS|Fleetwood|Lyriq|Aviator|Regal|Skylark|LeSabre|Enclave|Encore|Roadmaster|
  Cutlass|Toronado|Aztek|Fiero|Bonneville|Grand Prix|Solstice|Tempest|Neon|Journey|Hornet|Coronet|Magnum|Stealth|Fury|
  Prowler|Valiant|Superbird|Voyager|Sebring|Crossfire|New Yorker|Town & Country|Gremlin|Pacer|Javelin|Shelby GT500|
  Tucker 48|R1T|R1S|Lucid Air|Polestar 2|Hummer H1|Z3|Z8|M1|M2|M4|X2|X4|i4|i7|XM|6 Series|8 Series|BMW 2002|M-Class|
  V-Class|GLB|SLS AMG|300 SL|190E|A1|A5|A7|Q2|RS6|Porsche 944|Porsche 959|Porsche 924|Porsche 928|F8 Tributo|
  812 Superfast|Purosangue|296 GTB|360 Modena|288 GTO|12Cilindri|Mondial|FF|Espada|Jalpa|LM002|Temerario|Centenario|
  Sesto Elemento|570S|750S|765LT|MP4-12C|Elva|Speedtail|W1|Bolide|EB110|Bugatti Type 35|Mistral|Centodieci|Gemera|CCX|
  Utopia|DB12|Rapide|One-77|Valhalla|Virage|Silver Cloud|Silver Spirit|Corniche|Arnage|Azure|Brooklands|E-Pace|XK|
  XKSS|S-Type|Paceman|V40|V60|V90|Amazon|P1800|Volvo 240|Volvo 850|EX30|EX90|C40|Felicia|Favorit|Kamiq|Laguna|Scenic|
  Kangoo|Austral|Arkana|Renault 4|Dauphine|Twizy|Alpine A110|Peugeot 205|Peugeot 405|Peugeot 504|Peugeot 2008|
  Peugeot 5008|Traction Avant|Xsara|Berlingo|Saxo|Xantia|Ami|Mehari|C4|Insignia|Zafira|Calibra|Kadett|Manta|Omega|
  Mokka|Tigra|Opel GT|Toledo|Ateca|Arona|Alhambra|Nexia|Lanos|Nubira|Tico|Espero|Leganza|Samara|Riva|Volga|Brera|
  Tonale|MiTo|Alfa Romeo 4C|8C Competizione|33 Stradale|Grecale|Bora|Merak|MC12|Emira|Eletre|Evija|Lotus Seven|Elan|
  Europa|Fulvia|Ypsilon|Aurelia|Lancia 037|Thema|Monaro|Kingswood|Saga|Wira|Axia|Han|Tang|Song|Sealion 7|G80|G90|GV80|
  Q50|QX80|G35|TLX|MDX|RDX|LX|RX|ES|IS|LS|NX|LFA|LC|GX|UX|Saab 9-3|Saab 9-5|Saab 99|Santana|Taos|ID.3|Touran|Sharan|
  Phaeton|Corrado|Lupo|Caddy|Transporter|Morris Oxford|Spitfire|Stag|Mazda2|Galaxie 500|Spacio|Venture|Soarer|Chaser|
  Wigo|Cedric|Diamante|Starion|FTO|Space Star|MX-6|RX-3|Mazda 626|Mazda 323|Familia|SVX|Solterra|Subaru 360|Justy|
  BRAT|Splash|Aerio|X-90|EV5|Cadenza|K900|Sephia|MGF|Maestro|Montego|Scrambler|Ranchero|Five Hundred|Aerostar|Contour|
  Courier|B-Max|RS200|Consul|Prefect|Orlando|Vega|Biscayne|CT5|Celestiq|Cimarron|Catera|Electra|Lucerne|Rendezvous|
  Envision|Delta 88|Alero|Polara|Power Wagon|Cordoba|Concorde|Marauder|Polestar 1|Ocean|Type 3|Gol|XL1|A2|Audi 100|
  Sport Quattro|iX3|Z1|BMW 507|3.0 CSL|SLC|R-Class|CLE|Ponton|Porsche 914|Porsche 968|550 Spyder|Porsche 917|
  GTC4Lusso|599 GTB|550 Maranello|Ferrari 456|Ferrari 348|Monza|FXX|Islero|Jarama|Urraco|650S|675LT|600LT|540C|
  Bugatti Type 57|La Voiture Noire|DB4|DB6|Cygnet|Silver Wraith|Silver Seraph|Camargue|Silver Spur|Boat Tail|Batur|
  Bacalar|Turbo R|Mark 2|XK120|C70|Volvo 740|PV444|Roomster|Elroq|Safrane|Avantime|Vel Satis|Fuego|Rafale|Kardian|
  Alaskan|Dacia 1300|Peugeot 407|Peugeot 404|Peugeot 408|C6|Citroen SM|CX|BX|Dyane|Fiat 127|Barchetta|Seicento|Marea|
  Ritmo|Tempra|Strada|X1/9|Alfasud|Montreal|GranCabrio|Biturbo|Khamsin|Shamal|3200 GT|Elite|Emeya|One:1|CCR|CC8S|GV60|
  SC|CT|RZ|LM|QX50|Q60|FX35|QX56|ZDX|ILX|TL|Qin|Yuan|Tank 300|Coolray|Emgrand|Monjaro|Arrizo|ET7|Zeekr 001|VF 9|VF 3|
  X50|Iriz|Exora|Satria|Perdana|Bezza|Alza|Aruz|Kelisa|Kenari|Ativa|Barina|Statesman|Kalina|Priora|Largus|Lada 2107|
  Chaika|Pobeda|Moskvitch 412|Zaporozhets|UAZ-469|Bukhanka|Duesenberg Model J|Cord 810|Golden Hawk|Gazel|
  Standard 2000|118 NE|Premier Rio|Landmaster|Baby Hindustan|Trekker|Musso|Actyon|Rodius|Kyron|Chairman|Magnus|Kalos|
  Lacetti|Hi-Lander|Urbania|Supro|Galloper|Azera|Trajet|Bayon|Starex|Inster|Stellar|Scoupe|Lantra|Movus|Telcoline|
  Major|Invader|Marshal|Stream|Shuttle|N-One|Stepwgn|ZR-V|Prologue|Crosstour|Concerto|Ballade|Inspire|Sera|Paseo|
  Mark II|Aristo|Belta|Tamaraw|Revo|Probox|Voxy|Granvia|Mega Cruiser|Sports 800|Cefiro|Stagea|Laurel|Gloria|Cherry|
  Livina|Quest|Sakura|Dayz|Hardbody|Sigma|Raider|Carisma|Grandis|Attrage|Capella|Luce|R360|Premacy|Millenia|Bongo|
  Leone|Sambar|Hustler|Liana|Forenza|Equator|Venga|Clarus|EV4|Mercedes-Benz W136|BMC ADO17|Aston Martin DBS|Saab 9-7X|
  Zastava Florida|Toyota Caldina|Fisker Karma|Aston Martin DB2|Rover 600 Series|Volkswagen Vento|ZIL-41047|Fiat 509|
  Chevrolet Aveo T200|Honda Edix|Ford E-Series|Oldsmobile Cutlass|Proton Wira|Nissan NV200|Kia K9|Kia Opirus|Volvo 66|
  Simca Vedette|SEAT Marbella|Ford Falcon Australia|Volkswagen Golf Mk2|Ferrari 275|Lincoln Aviator|Dacia SupeRNova|
  Daihatsu Charade|Chery QQ|Lancia Flavia|Cadillac Brougham|Chrysler 300M|Honda Concerto|Polski Fiat 125p|
  Alfa Romeo 2600|Plymouth Prowler|Mazda Tribute|Aston Martin Virage|Citroën C4 Aircross|Dodge Caravan|
  Mercedes-Benz W108|Chevrolet Van|Chevrolet Uplander|Infiniti G|Rolls-Royce Corniche|Lincoln MKS|Tatra 87|
  SEAT Malaga|Peugeot Type 1|Oldsmobile Toronado|Citroën M35|Cadillac SRX|Peugeot 4008|Daihatsu Sirion|
  Chevrolet S-10 Blazer|Renault R25|GAZ-67|Renault Sport Spider|Mercedes-Benz W112|Rolls-Royce Phantom V|
  Rimac Concept One|Rover 800 Series|Jeep Patriot|Toyota Allion|Toyota Publica|Bentley Arnage|Nissan Rogue|
  Maserati Bora|Mercedes-Benz W202|Citroën C3 Aircross|Talbot Samba|Mercedes-Benz type 204|Mazda 929|Buick Century|
  Honda Beat|Bentley 3 Litre|Buick LeSabre|Ferrari GT4|Cadillac Catera|Porsche 904|Lada Largus|Ford Five Hundred|
  Mitsubishi Pajero iO|Austin Allegro|BMW 3200 CS|Fiat Argenta|Fiat Campagnola|Nissan Sylphy|Ferrari Mondial|
  Saab 9-4X|Bugatti type 101|SsangYong Actyon|Benz Viktoria|Fiat 8V|Hyundai Starex|Hyundai Genesis Coupe|
  Moskvitch 408|Lancia Aprilia|Suzuki Wagon R|Citroën Type A|Kia Credos|Volkswagen Golf Mk6|ZIL-111|Dacia Dokker|
  Porsche 964|Nissan Quest|Mitsubishi Mirage|Suzuki XL-7|Nissan NX|SEAT Mii|Volkswagen Golf Mk3|Matra Bagheera|
  Mazda Demio|Mercedes-Benz W220|DAF 66|Fiat 242|Daihatsu Copen|Pontiac Fiero|Fiat Sedici|Mazda R360|Volvo 480|
  Volvo ÖV 4|Subaru R-2|Rolls-Royce Silver Seraph|Lotus Europa|GAZ-61|Renault R23|Fiat 12 HP|GMC Acadia|
  Aston Martin 2-Litre Sports|Lancia Alfa-12HP|Hudson Hornet|Fiat Scudo|Toyota Ractis|Opel Ampera|Renault Caravelle|
  Fiat Dino|Infiniti Q45|TVR Sagaris|Honda Logo|Simca Aronde|Subaru BRZ|Ford LTD Crown Victoria|Citroën Jumper|
  Matra Rancho|Alfa Romeo GTA|Austin 7|Citroën Type C|Subaru Vivio|Morris Marina|Rolls-Royce 10 hp|Renault Estafette|
  Dodge Ram Van|De Tomaso Guarà|VAZ-2105|Jaguar Mark X|Bentley State Limousine|RAF-977|Toyota Matrix|
  De Tomaso Mangusta|Lincoln MKT|Lancia Montecarlo|Nissan Caravan|Mazda MPV|Maserati Khamsin|Nissan Cefiro|DS 4|
  Alfa Romeo 2000|Subaru Rex|Suzuki Celerio|Toyota Comfort|SsangYong Rodius|Mitsubishi Pajero Mini|
  Autobianchi Bianchina|Toyota Urban Cruiser|Mercedes-Benz R129|Fiat 1500|Dacia Nova|Buick Lucerne|Opel Admiral|
  Ford Prefect|Buick Park Avenue|Mercedes-Benz W221|Mercedes-Benz W205|GAZ-13|BMW 4 Series|Zenvo ST1|Pontiac Torrent|
  Rolls-Royce Silver Wraith|Mercedes-Benz 260 D|Jaguar XK150|TVR Griffith|Ford Ranger Americas|Hyundai Dynasty|
  ZAZ Tavria|M151 MUTT|Dodge Charger LX|Alfa Romeo 6C|Ford Aerostar|Mitsubishi Space Wagon|Honda Passport|NSU Prinz|
  Aston Martin V8|Alfa Romeo Romeo|Tatra 600|Saturn Aura|SsangYong Kyron|SAIC-Volkswagen Lavida|Tatra 613|
  Rolls-Royce Phantom III|DAF 33|DAF 600|Alfa Romeo RM|Dacia Lăstun|Suzuki Lapin|A.L.F.A 24 HP|Škoda 440|Renault R202|
  Toyota AA|Toyota Sports 800|Toyota Isis|BYD F0|Plymouth Superbird|Ford GPA|Aston Martin DB6|Rover P6|Mitsubishi i|
  Lancia Ardea|Lancia Aurelia|Dodge Stratus|Peugeot 201|Volvo 164|Citroën Elysée|Toyota Wish|Honda Element|Infiniti M|
  Toyota Platz|Chrysler Concorde|Fiat 124 Sport Spider|Maserati 3500 GT|Spyker C8|MG MGB|Ford Vedette|Proton Savvy|
  Dodge Aspen|Volvo S70|Ford Model N|Ford Tempo|Austin Maestro|Pontiac Tempest|Volkswagen 181|Suzuki Cappuccino|
  Mitsubishi Model A|Wartburg 353|Renault 9 and 11|Nissan Cima|Jaguar Mark IX|Jaguar Mark V|Buick Roadmaster|
  Mercedes-Benz W180|Austin Maxi|Mercedes-Benz MB100|Autobianchi Primula|Plymouth Valiant|Oldsmobile Intrigue|BMW 503|
  Nissan Terrano II|Chevrolet K5 Blazer|Ford Fairlane|SEAT Ronda|Toyota Probox|Isuzu Trooper|Subaru Levorg|
  Lincoln-Zephyr|Peugeot P4|Opel Movano|Mercedes-Benz C215|Maserati Mistral|Mazda Familia|Toyota Venza|
  Ferrari America|Subaru 1500|KTM X-Bow|Oldsmobile Aurora|Mercedes-Benz T80|Chrysler Airflow|Fiat 1400|
  Ferrari Monza SP|Buick Rainier|Jaguar XK140|Cadillac Cimarron|Buick Terraza|Renault Juvaquatre|Ford LTD|Škoda VOS|
  Hyundai Scoupe|Blitzen Benz|De Tomaso Vallelunga|Saab Sonett|Audi S2|Fiat 2800|Kia Magentis|Alfa Romeo Sprint|
  Kia Bongo|Zastava 750|Dodge Magnum|Samsung SM3|AMC Javelin|ZIS-110|Kia Pregio|Ford Corsair|Sinclair C5|
  Aston Martin Cygnet|Samsung SM7|Volkswagen Transporter T4|Proton Waja|Nissan Fuga|Terrafugia Transition|
  Ferrari 195 Inter|Toyota LiteAce|DKW F102|Ford Consul|Honda Stepwgn|Daihatsu Midget|Honda Today|SEAT 1400|
  Maserati Indy|Pontiac Grand Prix|Lotus Europa S|BMW New Six|ZIL-114|Toyota Yaris Verso|Toyota Soarer|Fiat 6 HP|
  Lada Nadezhda|Rover P5|Alfa Romeo RL|Lincoln Blackwood|SEAT Fura|Lancia Delta S4|Toyota Mega Cruiser|Buick Skylark|
  Oldsmobile 98|Ford Eifel|Lincoln LS|URO VAMTAC|Chrysler Sunbeam|Ford Model C|Ford V8|Nissan Pao|Volkswagen Routan|
  Subaru Pleo|Ford Model F|RAF-2203|Mercury Milan|Alfa Romeo Matta|Subaru 1000|Subaru XV|Mitsuoka Orochi|
  Alfa Romeo Carabo|Saturn Ion|Daihatsu YRV|Ferrari 365|Isuzu Faster|Daihatsu Taft|Jaguar Mark IV|Suzuki Equator|
  Autobianchi A111|Toyota Premio|Mercedes-Benz R170|BMW GINA|BMW 501|BMC ADO16|SsangYong Musso|Bentley Continental R|
  SEAT 1200 Sport|Ford Transit Custom|Nissan Gloria|Nissan President|Nissan Pixo|Fiat 8 HP|Volga Siber|Mazda Millenia|
  Mercedes-Benz W203|Suzuki X-90|Ascari KZ1|Daihatsu Tanto|Mazda Verisa|Subaru Stella|Ascari A10|Volkswagen Taro|
  Subaru R1|Lotus 2-Eleven|Mercedes-Benz C208|Honda N360|Lotus 100T|Fiat 502|Ferrari 640|Ariel Atom|UAZ Patriot|
  Cadillac ELR|Jeep Commander|Bricklin SV-1|AC Ace|Lancia Augusta|Samsung SM5|Pontiac Bonneville|Chevrolet Spin|
  Mazda 5|Nissan Primastar|Iso Grifo|Matra Murena|Citroën C8|Bristol Fighter|Zastava 10|Hyundai Porter|Dodge Polara|
  AMC Matador|Chevrolet Corvette C7|Kia Ray|Rolls-Royce Silver Spirit|Bugatti Type 55|IFA F9|Eagle Vision|
  Panhard Dyna Z|Pontiac Montana|BMW Z4 E85|Porsche 906|Mitsubishi Tredia|Ferrari Tipo 500|Acura TL|Vauxhall Chevette|
  Lagonda Rapide|Honda S800|DAF 44|Daihatsu Cuore|Daihatsu Coo|Honda Z|DAF 55|Mazda Bongo|Honda Odyssey|NSU Spider|
  Alfa Romeo BAT|BMW Hydrogen 7|Triumph TR6|Mazda B-Series|Mercedes-Benz 300 SLR|Peugeot Type 4|Midland M16|
  Mitsubishi Endeavor|Toyota Belta|Peugeot 402|Peugeot Boxer|Honda RA107|Aston Martin DB4 GT Zagato|Oldsmobile 88|
  Mazda Cosmo|Lancia Appia|Lancia Astura|Super Aguri SA07|Chevrolet Corsica|Cadillac Fleetwood|Proton Tiara|
  Jensen Interceptor|Plymouth Belvedere|Nissan Vanette|Chevrolet Venture|Pontiac G6|Chrysler Pacifica|Chevrolet 210|
  Maserati Merak|Chrysler LHS|Ford Popular|Chevrolet Onix|Cadillac V-16|VAZ-2102|Citroën Évasion|Hyundai HB20|
  Ford Taurus X|Citroën Nemo|Citroën C35|Ford Everest|Chevrolet Celebrity|Austin Montego|Fiat 525|
  Volkswagen Transporter T5|Mitsubishi eK|Ford Escort RS Cosworth|Lancia Phedra|Fiat 1|Subaru Impreza WRX|Fiat 521|
  Fiat 501|Ford Model Y|Subaru Sambar|Volkswagen Brasília|Bentley 3.5 Litre|Mini Clubman|Fiat 514|AIL Storm|
  Isuzu Gemini|Isuzu Piazza|Daihatsu Move|GAZ-M1|Volvo P1900|Rolls-Royce Twenty|Chevrolet Biscayne|
  Willys-Overland Jeepster|Jaguar Mark VII|Fiat Zero|Bugatti EB218|Fiat 524|Borgward Isabella|Devrim|Porsche 930|
  Fiat 522|Dodge Tomahawk|Nissan Prairie|Fiat 10 HP|Buick Verano|Dodge 600|Renault 10|Saturn Outlook|Fiat 16-20 HP|
  Fiat 24-32 HP|Ferrari 400|Ferrari 212 Inter|Nissan Skyline GT-R|Ford Model TT|Bedford CF|BYD Flyer|Dodge Dynasty|
  Nissan Be-1|GAZ 46|Chevrolet Citation|Tatra 700|Mercedes-Benz C218|TVR Cerbera|Toyota Camry Solara|Toyota Raum|
  Maserati 5000 GT|Maserati Mexico|Mercedes-Benz GLE-Class|Mazda CX-4|Oldsmobile Bravada|Toyota Curren|
  Pontiac Trans Sport|Mercedes 35 hp|BMW 3 Series Gran Turismo|Mercedes-Benz R230|Jaguar Mark VIII|Fiat 503|
  Buick Excelle|Buick GL8|Buick Reatta|Fiat 505|Buick Rendezvous|Daewoo Damas|Nissan Cherry|Ferrari FXX-K|
  SS Jaguar 100|Volvo PV 36 Carioca|Citroën C25|Honda Inspire|Saab 9-2X|Austin-Healey 100|Fiat 2300|Bristol 400|
  Honda Domani|Peugeot Type 3|Dodge Monaco|Hyundai Entourage|1949 Ford|Kia Retona|Ford Bronco II|
  Rolls-Royce Silver Dawn|Eagle Premier|Volkswagen Derby|SEAT 1430|Mercury Monterey|Ford Del Rey|Lancia Dilambda|
  Alfa Romeo 146|Phantom Corsair|DKW F89|Dodge 400|TVR Tamora|Daihatsu Charmant|Opel Astra H|Honda Civic Hybrid|
  Honda Crossroad|Honda S500|Honda Zest|Peel Trident|Citroën Survolt|Ford Model C Ten|Triumph 2000|
  Subaru Impreza WRX STI|Toyota Prius V|Alfa Romeo Giulia TZ|GAZ-12 ZIM|Toyota Noah|Peugeot 601|Hyundai ix35|
  Porsche 908|Toyota Cresta|Subaru Sumo|Suzuki Grand Vitara|Lancia Zeta|Saturn Vue|Citroën Acadiane|Kia Concord|
  Saturn Sky|Vauxhall Victor|Nissan Avenir|Lancia Artena|Suzuki APV|Maserati Shamal|Peugeot Type 190|
  Ford Sierra RS Cosworth|Alfa Romeo G1|Ford Elite|Ford Pilot|Mitsubishi Zinger|Chevrolet 150|Ferrari 330|
  Mercedes-Benz X166|Austin-Healey Sprite|Maserati Kyalami|Nissan 180SX|Chevrolet Agile|Chevrolet Beretta|
  Mercury Mariner|Chery A15|Mazda Roadpacer AP|SS 1|Wartburg 1.3|Mazda Xedos 6|1963-1989 Porsche 911|DKW Schnellaster|
  Chevrolet Corvette C6|Acura ILX|Ferrari 166 Inter|Dodge WC series|Mitsubishi Cordia|Mitsubishi Toppo|Moskvitch 2140|
  Bentley 8 Litre|Ford Country Squire|Nissan S30|Isuzu Ascender|Dymaxion car|Fiat 515|Fiat 507|Alfa Romeo P3|
  Bentley Brooklands Coupé|Wartburg 311|Citroën C3 Pluriel|Subaru Exiga|AC Aceca|Jensen FF|Willys Jeep Station Wagon|
  GAZ-A|Austin Ambassador|Auto Union 1000|Toyota bB|SsangYong Chairman|Autobianchi Stellina|BMW Nazca C2|Lancia 2000|
  Mitsubishi Proudia|Peugeot 302|Fiat 70|Forti FG03|Dodge Coronet|Duesenberg Model A|Bentley S1|Fiat 512|Fiat 510|
  Suzuki Ertiga|Fiat 60 HP|Fiat 2B|Mercedes-Benz W31|Dodge Daytona|Nissan Stanza|Panhard Dyna X|Triumph Acclaim|
  Peugeot Type 5|Lotus Eclat|Triumph GT6|Saturn S-Series|Alpine A310|BYD e6|Maserati Sebring|MG MGA|Hillman Avenger|
  Mercedes-Benz C216|Mercedes-Benz C219|Chevrolet Montana|Dodge St. Regis|Mercedes-Benz R231|Toyota Porte|Honda Acty|
  Moskvitch 402|Lamborghini Cheetah|Maserati Ghibli III|Bugatti Type 13|Land Rover Series|Toyota Vitz|Toyota Chaser|
  Plymouth GTX|Zündapp Janus|Audi Front|Volkswagen Passat B2|Porsche RS Spyder|Proton Exora|Isuzu Panther|Škoda Garde|
  Nissan S-Cargo|Fiat 900|Mercedes Simplex|Jaguar Mark 1|Dodge Omni|Mitsubishi 500|AMC Spirit|Mazda Porter|
  Dodge Shadow|Oldsmobile Achieva|Dodge Mirada|Kia Joice|Dodge Ramcharger|Dodge Spirit|Ford 7Y|Saturn Relay|
  IKA-Renault Torino|Toyota Sienta|Volkswagen Polo Mk3|Holden Barina|Holden Caprice|Honda Vigor|Alpine A108|
  FSC Lublin|Daihatsu Compagno|Autozam AZ-1|Honda 1300|Oldsmobile Curved Dash|TVR Cerbera Speed 12|NW Präsident|
  Toyota Mark X ZiO|Dacia Pick-Up|Wolf WR1|Toyota Kijang|Chrysler Fifth Avenue|Lancia Gamma-20HP|Lifan 320|
  Cadillac CTS-V|Volkswagen Polo Mk5|Škoda 1200|Škoda 1203|Acura RLX|TVR Grantura|Bentley Mark VI|Fiat 241|
  Triumph Dolomite|Rumpler Tropfenwagen|Fiat 527|Oldsmobile Silhouette|Nissan Almera Tino|Triumph TR5|Alfa Romeo 12C|
  ZIL-4104|Lancia Theta-35HP|Citroën Rosalie|Mercedes-Benz C209|Fiat 518|Lincoln Mark LT|Infiniti Q70|Willys Aero|
  Lotus 92|Mazda Sentia|Chrysler Cirrus|Chevrolet Delray|Ford Granada North America|Ford LTD II|Nissan Rasheen|
  Ford Freestar|DAF 46|ARO 10|Bentley T-series|Cadillac Sixteen|Suzuki MR Wagon|Suzuki Fronte|Ford Model K|
  Daihatsu Sonica|Bentley Turbo R|Lagonda 2.6-Litre|Citroën TUB|Austin 3-Litre|Austin A30|Austin FX4|MG 7|
  Austin-Healey 3000|Chery A13|Citroën DS4|Chery A5|Peugeot J7|Proton Satria|Lotus Excel|Mitsubishi Freeca|
  Mitsubishi Pajero Junior|IKCO Runna|Isuzu Axiom|Noble M600|Alfa Romeo P2|Bentley S3|Alfa Romeo Tipo A|
  Citroën C-Zero|Honda Integra DC5|Nissan S130|Iveco Massif|Jeep Forward Control|Morgan Aero 8|Lotus 109|
  Jaguar XJR-15|Mercedes-Benz W125|Willys Jeep Truck|Honda CR-X del Sol|BMW 326|Nissan Wingroad|
  Auto Avio Costruzioni 815|Mazda Biante|Caparo T1|Mitsubishi Debonair|Mercedes-Benz C11|Cadillac Series 62|
  Honda Torneo|Dodge Colt plimout|Bentley Mark V|Bentley R Type|Fiat 520|Nissan Leopard|Nissan Livina|Nissan NV|
  Bentley Brooklands|Dodge A100|Dodge Aries|Maserati A6|Bentley S2|BYD S8|Cizeta-Moroder V16T|Plymouth Duster|
  Volkswagen Passat B6|Haflinger|Datsun on-Do|Porsche 907|Mazda Carol|Heinkel Kabine|Alfa Romeo Scighera|
  Oldsmobile 442|Mercedes-Benz R171|Peugeot 401|Dacia 1100|Renault RS10|Volkswagen Golf Mk8|Dodge Diplomat|
  Volkswagen Golf Sportsvan|Great Wall Haval H3|Tramontana|Lotus 88|Glas V8|Volkswagen Passat B1|Isuzu Rodeo|Qoros 3|
  Lancia Epsilon|Aston Martin DB AR1|Audi Cabriolet|Hispano-Suiza H6|Checker Marathon|Subaru FF-1 Star|Fiat Marengo|
  Volkswagen SP2|Borgward Hansa 1500|Messerschmitt KR175|Nissan Terrano|Bond Bug|Peugeot Type 2|AMC Eagle|AMC Hornet|
  AWZ P70|ZIS-101|Chevrolet Corvette C5|Kia Spectra|LuAZ-967|Chevrolet Corvette C1|Kia Shuma|Mercury Mountaineer|
  Mercedes-Benz X 164|Ford Versailles Brazil|Toyota Gaia|Reliant Robin|Rover Quintet|MG 6|Nissan Presage|Porsche 597|
  Mercedes-Benz W639|Jaguar XJ13|Toyota Granvia|Fiat 1200|Daihatsu Bee|Mitsubishi RVR|Mitsubishi Sigma|Nissan Presea|
  Honda T360|SsangYong Istana|Daihatsu Esse|Daihatsu Pyzar|Daihatsu Leeza|Ford 999|Tatra 10|Nissan Stagea|Honda S-MX|
  Honda S600|Ford Fairmont|Cadillac Calais|Volkswagen Passat B3|Peugeot 806|Honda RA272|Fiat 519|Toyota Brevis|
  Škoda 110 R|Fiat Ulysse|Alpine A106|Renault Type MT|Reliant Regal|Hudson Jet|De Tomaso Deauville|
  Nissan Prince Royal|Maserati Karif|Dodge Lancer|Pontiac G5|Mitsubishi Type 73 Light Truck|Honda FCX|Ferrari Mythos|
  Audi 200|Audi 90|Rolls-Royce V-8|Toyota Ist|Ferrari Modulo|Chrysler Aspen|Triumph TR7|Renault 5 Turbo|
  Peugeot type 69|Saturn L-Series|GMC Syclone|1941 Ford|Peugeot Type 81|Ford Corcel|Dacia 1325|Bentley Speed 8|
  Ford Telstar|Alfa Romeo Nuvola|Opel Super 6|Mercedes-Benz 540K|Hillman Imp|Peugeot Type 10|Volkswagen Polo Mk4|
  Alfa Romeo P1|Austin Cambridge|Mercury Lynx|GTA Spano|Proton Perdana|Footwork FA16|Fiat 147|Renault KJ|Lotus 95T|
  Moskvitch 400-420|Chevrolet Deluxe|Lotus 91|Simca 8|Lotus 102|Hesketh 308E|International Harvester Scout|
  Daihatsu Opti|SEAT 132|Jaguar 420 and Daimler Sovereign|Mercury Capri|Mercedes-Benz W187|BMW Z Models|
  De Tomaso Longchamp|Opel Laubfrosch|Princess|Buick Centurion|Opel Astra F|Mitsubishi Savrin|GAZ-3102|Rinspeed sQuba|
  Mercedes-Benz W25|BMW 320|Toyota Crown Majesta|Pacific PR01|Pacific PR02|Toyota RAV4 EV|BYD F3|AC 2-Litre|
  Toyota Corolla E120|Scion xB|Lotus 87|Lotus 101|Honda RA271|Ruf CTR|Twike|Bedford CA|Renault Celtaquatre|DKW Munga|
  Nissan Interstar|Renault Colorale|Vespa 400|Austin A40 Farina|BYD Qin|Formula Vee|DKW F8|DKW F7|
  Oldsmobile Cutlass Calais|Plymouth Gran Fury|Porsche 910|Volkswagen Passat B5|Suzuki Brezza|Suzuki Baleno|
  Chevrolet Master|MG XPower SV|BYD F3DM|Volvo PV51|Toyota Harrier|Ford EXP|Fenyr SuperSport|Dongfeng CA71|Suzuki Kei|
  Mercedes-Benz R172|Isuzu 117 Coupé|Suzuki Suzulight|Ford Consul Classic|Proton Putra|Isuzu Bellett|Lotus 94T|
  Morgan Plus 8|Honda Life|Lynk & Co 03|Tatra Phoenix|SEAT Córdoba WRC|Buick Wildcat|Geely KingKong|
  Volkswagen Passat B8|Hyundai Reina|Kia KX7|Nio ES8|Renault Monaquatre|MG ZR|DS 5LS|Buick Skyhawk|MG 350|
  Pontiac Chieftain|Dodge Omni 024|BMW 315|Mitsubishi Dignity|Volkswagen Polo Mk2|Bristol 407|Pontiac 6000|Guardium|
  Chery A1|DKW Junior|Peugeot Type 8|Honda Shuttle|Isdera Commendatore 112i|AMC Ambassador|microvan|AC 3000ME|
  AC Greyhound|Audi A4 B8|Bristol 412|Tatra 11|Mercedes-Benz W163|Audi 920|Kia Besta|SEAT 124|Ford Comète|
  Volkswagen Passat B7|Nissan R'nessa|Citroën FAF|Suzuki Palette|Honda Airwave|Peugeot J9|Kia Enterprise|Nissan 240SX|
  Mercedes-Benz W638|Mitsubishi Minica|NSU Typ 110|Ferrari 166|Mitsubishi Raider|DKW F1|Lincoln L-Series|
  Daihatsu Consorte|Plymouth Acclaim|Isuzu Aska|Lancia Y|Holden Ute|SEAT Panda|Honda Vamos|Kaiser Darrin|Spyker D8|
  Mercedes-Benz W15|BMW 340|Mercedes-Benz W154|Rover P4|Honda Elysion|Nissan Violet|Volkswagen Passat B4|Type 95|
  Triumph 1300|BMW 327|Simca Ariane|Oldsmobile Starfire|LDV Maxus|Ford Verona|La Marquise|Opel Astra J|Triumph TR2|
  Triumph TR3|Abarth 1500 Biposto|Vauxhall Firenza|HTT Pléthore|Toyota Vista|BMW 321|Ferrari 412 T2|
  Mitsubishi Diamante|Mercedes-Benz F700|Mercury Villager|Ford Köln|Toyota Verossa|Toyota Cami|Lincoln Capri|
  Toyota Classic|Lada 112|Leyland P76|Ligier JS2|Lincoln Cosmopolitan|Lexus IS F|Mazda Grand Familia|Mazda Chantez|
  Fiat Mephistopheles|Chevrolet Lumina APV|Infiniti J30|TVR Chimaera|Rolls-Royce Phantom Drophead Coupé|
  Chevrolet Opala|Hyundai Grace|Innocenti Mini|Chrysler TC by Maserati|Peugeot Type 125|Peugeot Type 163|Nissan Pino|
  Honda Crosstour|Ford Mainline|1937 Ford|1955 Ford|Honda S360|Tarpan Honker|Cadillac Series 60|Cadillac Series 70|
  Audi S5|Cadillac Type V-63|Mitsubishi Dion|Porsche 934|Datsun 510|Ford Model AA|Toyota Corolla E140|Perodua Kenari|
  Moskvitch 410|Daihatsu Tanto Exe|Dodge Ram SRT-10|Citroën C-Élysée|Mercury Marauder|SEAT 127|Isuzu Oasis|
  Nissan R390 GT1|Mercury Tracer|Panther De Ville|Alpine GTA|Chery QQ6|Chery V5|Cadillac Sixty Special|Besturn B50|
  Rolls-Royce 30 hp|Mowag Duro|Tatra 810|Rover CityRover|Škoda Praktik|Volvo C303|Peugeot iOn|Delahaye Type 135|
  Nissan Sileighty|Footwork FA14|Ferrari 375 MM|Chevrolet Cobalt SS|Kia Avella|Peugeot J5|Daimler DS420|Lotus 93T|
  Bentley 4 Litre|IKCO Dena|Monteverdi Hai 450|Daihatsu Naked|Izh 2715|Bizzarrini Strada|Melkus RS 1000|
  Citroën Type B2|Blue Flame|Subaru Trezia|Volvo 940|Lancia LC2|Bond Minicar|Mercury Comet|Matra 530|GAZ-14 Chaika|
  Rolls-Royce Phantom Coupé|Larrousse LH93|Jensen CV8|Oldsmobile Cutlass Ciera|Barkas B1000|Morgan 3-Wheeler|
  Ferrari 212 Export|Mercedes-Benz W169|Toyota Opa|BMW 303|Toyota Ipsum|BMW Turbo|Acura CL|Dodge Charger Daytona|
  Lancia Megagamma|Cadillac Cien|Izh 2126|Dodge B Series|Toyota Corolla Spacio|Aston Martin DB Mark III|
  Volkswagen Polo Mk1|Baojun 630|Proton Juara|BYD S6|SEAT 128|Austin A40 Somerset|Austin A40 Sports|Ultima GTR|
  Volvo XC70|DKW Monza|Austin Westminster|Oldsmobile Cutlass Supreme|Matra Djet|Mazda RX-3|Mitsubishi Pistachio|
  Hongqi CA72|SCG 003|Peugeot Type 176|Isuzu Fargo|Pegaso Z-102|Mercedes-Benz 170S|Tatra 75|ARO 24 Series|
  Ford Territory|Isuzu VehiCROSS|Mercedes-Benz SLC-Class|Formula Palmer Audi|ZAZ-965|Dodge SRT-4|
  Toyota Celica GT-Four|Buick Invicta|Spyker C12 Zagato|Triumph Toledo|Plymouth Reliant|Toyota Progrès|
  Rolls-Royce 15 hp|Izh Comby|Toyota T100|Cadillac Model Thirty|Buick Somerset|Volkswagen Jetta V|Jeep Liberty|
  Audi S1|Honda Jade|Tatra V570|Tata Xenon|Pontiac Catalina|Isuzu Bellel|Škoda Popular|Buick Apollo|Nissan NV400|
  Volvo 262C|Peugeot Type 105|Asia Rocsta|Peugeot Type 159|Brilliance BS4|Bristol 408|Riley RM|VAZ-21099|
  Renault Primaquatre|Panhard 24|Mercedes-Benz W168|Brilliance BS6|Peugeot Type 177|Peugeot Type 26|Audi Type C|
  Toyota Corolla E110|Ford Explorer Sport Trac|Honda L700|AMC Concord|AC Frua|Rambler Classic|Volkswagen Pointer|
  Iso Lele|Hyundai Libero|Volkswagen Jetta II|Honda FCX Clarity|Lincoln Mark series|Vector W8|Daimler SP250|
  Chevrolet Corvette C2|Dodge Matador|Dodge Meadowbrook|Dodge Rampage|Peugeot Type 156|Piaggio Porter|Peugeot Type 6|
  BMW 335|Volkswagen Citi Golf|Shadow DN8|Mazda Lantis|Renault 40CV|Plymouth Breeze|Rambler Marlin|Hudson Commodore|
  Mitsubishi Galant VR-4|Autozam Revue|Standard Vanguard|Hispano-Suiza J12|Proton Inspira|T-98 Kombat|
  Lincoln Versailles|ZIL-29061|Bertone Genesis|Jensen GT|Pontiac Sunbird|SEAT 850|Smart electric drive|
  Morgan Roadster|Rolls-Royce 20 hp|Honda RA300|Alfa Romeo Tipo 33|Mercedes-Benz W153|ZIS-115|Packard Station Sedan|
  Chevrolet Chevy Argentina|DeSoto Adventurer|Bentley Eight|Toyota SA|Austin Sheerline|Reliant Scimitar|Proton Arena|
  Lifan 620|Plymouth Satellite|Aston Martin V12 Zagato|Toyota Stout|Pontiac Parisienne|Lancia Voyager|Peugeot Bipper|
  Leopard 6 Litre Roadster|TVR T350|Lincoln Futura|Pontiac Star Chief|Oldsmobile Omega|Daewoo Prince|Chevrolet LUV|
  Anadol|Nissan Lafesta|Toyota Succeed|Lister Storm|Leyton House CG901|Holden Apollo|Nissan Pintara|Glas 1700|
  Glas 1004|Glas GT|Mercedes-Benz CLC-Class|Chrysler Sigma|Pontiac Phoenix|Chevrolet Fleetmaster|Opel Astra G|
  Nissan Hypermini|Oldsmobile Custom Cruiser|Renault Reinastella|Nissan Bassara|Peugeot Type 56|AC Petite|
  Mercury Montego|Peugeot Type 15|Dacia 1320|Chrysler Imperial Parade Phaeton|Audi A6 C7|KIM-10|Sunbeam 1000 hp|
  Ford 7W|Peugeot Type 36|Shadow DN5|Abarth Simca 2000|Sunbeam Tiger|Honda Orthia|Opel K-180|Ruf CTR3|Honda Ascot|
  Peugeot Type 183|Austin A35|Oldsmobile Firenza|Austin Gipsy|Austin 10|Volvo 760|FAW Besturn B70|Cadillac Series 65|
  Mercury Mystique|Dodge Charger B-body|Peugeot 5CV|Plymouth Voyager|Ferrari Monza|Jiefang CA-30|Porsche Carrera|
  Nash-Healey|BRM 15|Simca 5|March 881|Henney Kilowatt|Footwork FA13|Perodua Kelisa|Nash Metropolitan|Ford Del Rio|
  Hyundai Solaris|Moskvich 2142|Isuzu Florian|Daihatsu Xenia|Maserati Ghibli II|Lada 21099|Ford Ranger T6|
  Datsun Truck|Toyota Origin|Datsun Sports|Bluebird-Proteus CN7|Peugeot Type 16|Ford Mustang V|
  Oldsmobile Vista Cruiser|Ford P100|Borgward P100|GAZ-3105|Lagonda 3-Litre|Mercedes-Benz W166|Autozam Scrum|ZIL-117|
  Maybach Zeppelin|BMW 319|Pontiac Grand Ville|Dodge C Series|Dodge Custom|Vauxhall Cresta|Dodge Custom 880|BYD G3|
  Volvo PV650 Series|Footwork FA15|Fiat Panorama|Cadillac Type 51|Porsche WSC-95|TVR Vixen|Qvale Mangusta|Geo Metro|
  Acura CDX|Opel Campo|Iso Rivolta IR 300|DS 4S|Opel Regent|Aston Martin V8 Vantage|Maserati Tipo 61|Artega GT|
  Mercedes-Benz W176|Mercedes-Benz W246|Honda Rafaga|Plymouth Laser|Mini Coupé and Roadster|Honda Ballade|Honda N-One|
  Tatra 26|Great Wall Safe|Renault 30|Steyr 120|Glas Isar|Shelby Series 1|Volkswagen Taos|Panoz Abruzzi|Proton Prevé|
  Volkswagen Apollo|Ford Bantam|Dodge Town Panel|Buick Estate|Buick Limited|TVR Tasmin|Volkswagen e-Golf|
  Vauxhall Viva|Monteverdi Safari|Cadillac Runabout and Tonneau|Mosler MT900|SS 90|JAC Tongyue|Honda RA273|
  Monteverdi High Speed|GAZon NEXT|KRAZ Cougar|Hyundai Xcent|Audi Type T|Audi Type M|Audi Type R|Audi Type SS|MG ZT|
  Adler Trumpf|Riley One-Point-Five|Volvo PV 60|Lancia LC1|Peugeot Type 31|Brabus Rocket|Audi Type P|Opel 1.8 litre|
  Mazda Mazdago|Peugeot Type 153|Bristol 406|Bristol 410|Riley Pathfinder|Mercury Topaz|Pontiac Executive|
  Mercedes-Benz F-Cell|Chrysler Royal|Packard 300|Audi Type A|Tatra 805|AMC AMX|Isuzu Hombre|Chevrolet Parkwood|
  Mercury Cyclone|Bristol 411|Bristol Type 603|Audi Type E|Jeep DJ|AMC Rebel|Kia Potentia|ZIL-112 Sports|
  Chevrolet Corvette C3|Callaway Cars|Bristol 404 and 405|1952 Ford|Ford Custom|Perodua Viva|Fiat Oggi|
  Mitsubishi Space Gear|Bristol 403|Volvo 780|Amilcar CC|DKW F5|Lotus Eleven|Ferrari 225 S|Ferrari 250 LM|
  Holden Efijy|Acura EL|Acura RL|Mercedes-Benz W164|Opel Patent Motor Car|Eagle Medallion|Peugeot ROA|Geely BL|
  Bolloré Bluecar|Datsun Type 11|Puch 500|Studebaker Silver Hawk|Panhard Dyna Junior|Volkswagen Saveiro|
  Bugatti Type 51|SEAT 131|Daihatsu Trevis|Lamborghini Marco Polo|Volkswagen Multivan|Suzuki Cervo|Fiat 133|
  Škoda 1100 OHC|Peugeot Type 54|Horch 670|Austin A70|Toleman TG185|Škoda 1202|Škoda 1201|Geely Emgrand EC7|
  Peugeot Type 7|Tjorven|Sunbeam 350HP|Peugeot Type 184|Peugeot Type 48|Alfa Romeo Proteo|Austin A40 Devon|Mazda R100|
  Suzuki Mighty Boy|Packard Caribbean|A.L.F.A 12 HP|Polski Fiat 126p|Edonis|Brilliance BS2|Aston Martin V8 Zagato|
  Packard Super Eight|Landwind X6|Shadow DN1|Audi A4 B6|Audi A4 B7|Eagle Talon|Audi 100 C3|Morris Six MS|Roewe 750|
  Chevrolet Kingswood|Infiniti QX|Chevrolet Omega|Daimler 250|Vauxhall Wyvern|Vauxhall Velox|Plymouth Caravelle|
  Chevrolet Independence|Isdera Imperator 108i|Infiniti Q60|Nissan Crew|Jensen-Healey|Honda Civic 7th generation|
  SEAT Tango|Peugeot Pars|Plymouth Plaza|Studebaker Lark|Renault Monastella|Ford Fairlane Australia|
  Dodge Charger 1981|Mazda Xedos|Toyota Sprinter Carib|Renault Clio V6 Renault Sport|Holden Kingswood|FSM Beskid|
  Amilcar CGS|Toyota Corolla Rumion|Toyota Carina ED|Lamborghini Portofino|Toyota Prius C|Volkswagen Polo Classic|
  Citroën Bijou|Ford Thames 400E|Shelby Daytona|Mercedes-Benz W165|Aston Martin DB7 Zagato|Austin 8|Austin Princess|
  MG Y-type|Austin A40|Austin Champ|Mitsubishi Jeep|Chrysler Airstream|Citroën Type B12|DKW F10|Chery QQme|
  Venturi Fétish|Cadillac Series 61|Mercedes-Benz 300SEL 6.3|Pontiac Streamliner|Chevrolet 490|Chevrolet Brookwood|
  Chery A3|Mazda Navajo|ZAZ-968|Opel Rekord D|Toyota Corolla E90|White Triplex|Continental Mark II|Peugeot D3 and D4|
  Studebaker M Series Truck|Peugeot DMA|Ford Falcon Argentina|Daihatsu Rugger|Lincoln Mark VIII|Scion xD|
  Daihatsu Zebra|Ford Fiesta S2000|Renault 1 000 kg|Renault Nervastella|Talbot Express|Trabant 1.1|Great Wall Wingle|
  Ford Parklane|Mercedes-Benz W08|Toyota Corona EXiV|GAZ-3111|GAZ-55|Mitsuoka Viewt|Alfa Romeo Pandion|
  Lancia Trikappa|Mitsubishi Town Box|BMW 309|Tata TL|Panther Kallista|SEAT Ritmo|Panhard & Levassor Dynamic|
  Ford Squire|BYD L3|Daihatsu Mira Gino|Datsun Type 14|Stout Scarab|Essex|Lotus 340R|Triumph Vitesse|Fiat 50 HP|
  Mercedes-Benz W142|Nissan EXA|Mikrus MR-300|Austin Apache|BYD F6|Fiat Downtown|Hillman Hunter|Geely LC|
  Volvo PV800 Series|Peugeot 207 S2000|Suzuki Ciaz|Vauxhall 14-6|Brilliance V5|Chevrolet Matiz|Bajaj RE60|
  Opel Kadett E|Chevrolet D-20|Peugeot 205 Turbo 16|Mercedes-Benz CL 203|JAC Refine S5|Ram ProMaster City|
  Toyota Corolla E100|Mazda Laputa|Opel Arena|MTX Tatra V8|Mercedes-Benz W143|Hudson Wasp|Dongfanghong BJ760|
  Mercedes-Benz W06|Mercury Eight|Arrinera Hussarya|Microlino|MG GT|Chevrolet Lova RV|Mini Paceman|Baojun 360|
  Panhard PL 17|Honda RA302|Perodua Alza|Mitsubishi Minicab|Lynk & Co 02|BYD G6|Geely Yuanjing X6|
  Volkswagen Passat Lingyu|Bentley Speed Six|MG T-type|Triumph 1500|Honda Capa|Cadillac Model D|Rover P3|
  Volkswagen Passat NMS|Mitsubishi Dingo|Plymouth Concord|Ford Mustang VI|Mazdaspeed3|Probe 16|Tazzari Zero|
  Oltcit Club|Lotec Sirius|Messerschmitt KR200|Great Wall Voleex C30|Honda That's|Great Wall Peri|Opel 1.3 litre|
  Autobianchi Giardiniera|Opel GT Roadster|Daihatsu Boon|Bristol 409|Pontiac Astre|BAV 485|Efini MS-8|
  Peugeot Type 175|Daihatsu Feroza|Holden Camira|Peugeot Type 33|Datsun DC-3|Opel 2.0 litre|Hyundai Marcia|
  Humber Hawk|Zotye 2008|Mitsubishi Magna|Daewoo Royale|Renault Vivastella|Dodge Phoenix|Vector W2|Ford 300|
  De Luxe Ford|Dodge Wayfarer|Edsel Corsair|Praga Lady|Facel Vega Facel II|Panoz Esperante|Pontiac Firebird Trans Am|
  Lamborghini Miura concept|Lancia Ypsilon I|BMW New Class coupé|Pontiac Safari|Adler 2.5-litre|Adler Diplomat|
  Amilcar C4|Lancia Hyena|Rover Streetwise|DKW F91|Edsel Citation|Edsel Pacer|Packard Twelve|Mitsubishi Galant Lambda|
  Honda Mobilio Spike|Maserati 8CM|MG SA|MG VA|MG WA|Acura ARX-02a|Nash Rambler|DKW F4|Mercedes-Benz W02|
  Morris Commercial J-type|IKCO Samand Soren|McLaren F1 LM|Morris Isis|Volkswagen Golf Variant|Honda TN360|
  Daihatsu Mira Cocoa|Tatra 80|Nissan NV350|Maserati 8C|Maserati 4CLT|Tatra 17|Allstate|Lightning GT|MG K-type|
  Hafei Lobo|Ascari Ecosse|Lincoln Continental Mark III|Lancia Dikappa|Panhard CS|Matra MS670|Triumph TR4A|
  Renault Voiturette|Peugeot Type 57|Volvo F85|Ferrari 412 T|Rover 8|Peugeot Type 135|Fiat 124 Coupé|Talbot Solara|
  Hotchkiss M201|Toyota TownAce|MG Metro 6R4|Chrysler Executive|Shadow DN7|Boss 429|Luxgen7 SUV|Mercedes-Benz W194|
  Opel Kadett C|Audi A3 8V|Audi A4 B5|Audi A5 DTM|Buick Super|Facel Vega Excellence|Audi 100 C2|Tata Estate|
  Chevrolet Corsa|Chevrolet Corvette C5-R|Packard Patrician|Audi 100 C4|Audi 80 B2|Audi 80 B3|Chevrolet Superior|
  Chevrolet Sprint|Lotus 20|LDV Pilot|Chrysler E-Class|Emgrand EC8|Jensen 541|Rambler Rebel|Chevrolet Kadett|
  Chevrolet Yeoman|Audi A6 C5|Morris Commercial J4|Studebaker Champion|Packard 180|Holden Nova|Ford Maverick Europe|
  NW T|1957 Ford|1960 Ford|Abarth 1000 GT Coupé|AC Brooklands Ace|Toyota Mark II Blit|Volkswagen Jetta VI|Covini C6W|
  Volvo 400-series|Audi A6 C6|Fiat 600 Multipla|Audi Avantissimo|Toyota Corolla E20|Toyota Corolla E80|Schuppan 962CR|
  Chrysler Valiant|Bugatti Type 18|Suzuki Solio|Ford CX|Mercury Park Lane|Studebaker Flight Hawk|Renault Vivaquatre|
  Citroën B10|DeSoto Diplomat|Citroën Kégresse|Mercury Montclair|Hillman Husky|MG Magnette|Morris Marshal|
  Alfa Romeo Gran Sport Quattroruote|Austin Kimberley|Citroën Fukang|Triumph Mayflower|Holden Astra|DeSoto Fireflite|
  DeSoto Powermaster|DeSoto Deluxe|Volvo LV60-series|Lancia Delta III|Holden HZ|Cadillac Series 355|Plymouth Savoy|
  Ferrari 250 GT Berlinetta SWB|Ferrari 250 GT Lusso|Pontiac Ventura|Lotus Cortina|Chevrolet Classic Six|
  Daimler Majestic|Subaru Lucra|Mercury Meteor|Fiat 15|Fiat Type 5|Opel Corsa D|KrAZ-MPV Shrek One|Mercedes-Benz 500E|
  Cooper T43|Toyota Sprinter Marino|Alfa Romeo Tipo 512|Alfa Romeo 430|Rayton-Fissore Magnum|Dodge La Femme|
  Monteverdi Sierra|Porsche 901|Willys M38|Nash Statesman|CWS T-1|Surtees TS14|Abarth 205|Pierce Silver Arrow`,
 aliases: {
  'Ford Mustang': 'Mustang',
  'Honda Civic': 'Civic',
  'Toyota Corolla': 'Corolla',
  'Corolla Altis': 'Corolla',
  'Maruti Swift': 'Swift',
  'Suzuki Swift': 'Swift',
  'Maruti Alto': 'Alto',
  'Alto 800': 'Alto',
  'Alto K10': 'Alto',
  'Tata Nano': 'Nano',
  'Toyota Innova': 'Innova',
  'Innova Crysta': 'Innova',
  'Innova Hycross': 'Innova',
  'Crysta': 'Innova',
  'Toyota Fortuner': 'Fortuner',
  'Mahindra Scorpio': 'Scorpio',
  'Scorpio N': 'Scorpio',
  'Mahindra Thar': 'Thar',
  'Thar Roxx': 'Thar',
  'Tesla Model S': 'Model S',
  'Tesla Model 3': 'Model 3',
  'Tesla Model X': 'Model X',
  'Tesla Model Y': 'Model Y',
  'Tesla Cybertruck': 'Cybertruck',
  'Roadster': 'Tesla Roadster',
  'VW Beetle': 'Beetle',
  'Volkswagen Beetle': 'Beetle',
  'Bug': 'Beetle',
  'VW Golf': 'Golf',
  'Volkswagen Golf': 'Golf',
  'Golf GTI': 'Golf',
  'GTI': 'Golf',
  'Rabbit': 'Golf',
  'VW Polo': 'Polo',
  'Volkswagen Polo': 'Polo',
  'Honda City': 'City',
  'Hyundai Creta': 'Creta',
  'Toyota Camry': 'Camry',
  'Toyota Prius': 'Prius',
  'Honda Accord': 'Accord',
  'Toyota Land Cruiser': 'Land Cruiser',
  'Range Rover Vogue': 'Range Rover',
  'Porsche 911 Carrera': 'Porsche 911',
  'Carrera': 'Porsche 911',
  'Nine Eleven': 'Porsche 911',
  'Chevrolet Corvette': 'Corvette',
  'Chevy Corvette': 'Corvette',
  'Vette': 'Corvette',
  'Stingray': 'Corvette',
  'Chevrolet Camaro': 'Camaro',
  'WagonR': 'Wagon R',
  'Maruti Wagon R': 'Wagon R',
  'Maruti Baleno': 'Baleno',
  'Swift Dzire': 'Dzire',
  'Desire': 'Dzire',
  'Maruti Dzire': 'Dzire',
  'Maruti Ertiga': 'Ertiga',
  'Vitara Brezza': 'Brezza',
  'Maruti Brezza': 'Brezza',
  'Hyundai i10': 'i10',
  'Hyundai i20': 'i20',
  'Hyundai Verna': 'Verna',
  'Hyundai Venue': 'Venue',
  'Kia Seltos': 'Seltos',
  'Tata Nexon': 'Nexon',
  'Nexon EV': 'Nexon',
  'Tata Safari': 'Safari',
  'Mahindra Bolero': 'Bolero',
  'Bolero Neo': 'Bolero',
  'Mahindra XUV700': 'XUV700',
  'XUV 700': 'XUV700',
  'Tata Punch': 'Punch',
  'Tata Tiago': 'Tiago',
  'Tiago EV': 'Tiago',
  'Tata Indica': 'Indica',
  'Tata Sumo': 'Sumo',
  'Sumo Grande': 'Sumo',
  'Sumo Gold': 'Sumo',
  'Hindustan Ambassador': 'Ambassador',
  'Amby': 'Ambassador',
  'Hyundai Santro': 'Santro',
  'Santro Xing': 'Santro',
  'Renault Kwid': 'Kwid',
  'Renault Duster': 'Duster',
  'Cooper': 'Mini Cooper',
  'Mini': 'Mini Cooper',
  'Austin Mini': 'Mini Cooper',
  'Morris Mini': 'Mini Cooper',
  'Jeep Wrangler': 'Wrangler',
  'Ford F-150': 'F-150',
  'F150': 'F-150',
  'Raptor': 'F-150',
  'F-150 Lightning': 'F-150',
  'MG Hector': 'Hector',
  'M800': 'Maruti 800',
  'Land Rover Defender': 'Defender',
  'Suzuki Jimny': 'Jimny',
  'Maruti Jimny': 'Jimny',
  'Maruti Celerio': 'Celerio',
  'Maruti Ciaz': 'Ciaz',
  'SPresso': 'S-Presso',
  'Grand Vitara Hybrid': 'Grand Vitara',
  'Maruti Eeco': 'Eeco',
  'Maruti Omni': 'Omni',
  'Maruti Gypsy': 'Gypsy',
  'Maruti Esteem': 'Esteem',
  'Maruti Zen': 'Zen',
  'Zen Estilo': 'Estilo',
  'Grand i10 Nios': 'Grand i10',
  'Nios': 'Grand i10',
  'Hyundai Aura': 'Aura',
  'Hyundai Exter': 'Exter',
  'Hyundai Alcazar': 'Alcazar',
  'Hyundai Tucson': 'Tucson',
  'Hyundai Elantra': 'Elantra',
  'Hyundai Sonata': 'Sonata',
  'Hyundai Kona': 'Kona',
  'Kona Electric': 'Kona',
  'Hyundai Eon': 'Eon',
  'Hyundai Getz': 'Getz',
  'Tata Harrier': 'Harrier',
  'Tata Altroz': 'Altroz',
  'Tata Tigor': 'Tigor',
  'Tata Curvv': 'Curvv',
  'Curve': 'Curvv',
  'Tata Sierra': 'Sierra',
  'GMC Sierra': 'Sierra',
  'Ford Sierra': 'Sierra',
  'Tata Indigo': 'Indigo',
  'Indigo CS': 'Indigo',
  'Tata Hexa': 'Hexa',
  'Tata Zest': 'Zest',
  'Mahindra XUV500': 'XUV500',
  'XUV 500': 'XUV500',
  'Mahindra XUV300': 'XUV300',
  'XUV 300': 'XUV300',
  'XUV3XO': 'XUV 3XO',
  '3XO': 'XUV 3XO',
  'XUV 400': 'XUV400',
  'Mahindra Marazzo': 'Marazzo',
  'KUV 100': 'KUV100',
  'TUV 300': 'TUV300',
  'Mahindra Xylo': 'Xylo',
  'Honda Jazz': 'Jazz',
  'Fit': 'Jazz',
  'Honda Fit': 'Jazz',
  'Honda Amaze': 'Amaze',
  'Honda Elevate': 'Elevate',
  'Honda CR-V': 'CR-V',
  'Honda Brio': 'Brio',
  'Toyota Glanza': 'Glanza',
  'Urban Cruiser Hyryder': 'Hyryder',
  'Toyota Etios': 'Etios',
  'Toyota Qualis': 'Qualis',
  'Toyota Hilux': 'Hilux',
  'Toyota RAV4': 'RAV4',
  'Toyota Yaris': 'Yaris',
  'Toyota Supra': 'Supra',
  'Kia Sonet': 'Sonet',
  'Kia Carens': 'Carens',
  'Kia Carnival': 'Carnival',
  'Sedona': 'Carnival',
  'Kia EV6': 'EV6',
  'Kia Sportage': 'Sportage',
  'MG Astor': 'Astor',
  'MG Gloster': 'Gloster',
  'MG Comet': 'Comet',
  'Comet EV': 'Comet',
  'MG Windsor': 'Windsor',
  'Jeep Compass': 'Compass',
  'Jeep Meridian': 'Meridian',
  'Jeep Cherokee': 'Cherokee',
  'Jeep Grand Cherokee': 'Grand Cherokee',
  'Skoda Kushaq': 'Kushaq',
  'Skoda Slavia': 'Slavia',
  'Skoda Octavia': 'Octavia',
  'Skoda Superb': 'Superb',
  'Skoda Rapid': 'Rapid',
  'Skoda Kodiaq': 'Kodiaq',
  'Skoda Laura': 'Laura',
  'Skoda Kylaq': 'Kylaq',
  'VW Virtus': 'Virtus',
  'VW Taigun': 'Taigun',
  'VW Vento': 'Vento',
  'VW Passat': 'Passat',
  'VW Jetta': 'Jetta',
  'VW Tiguan': 'Tiguan',
  'Renault Triber': 'Triber',
  'Renault Kiger': 'Kiger',
  'Nissan Micra': 'Micra',
  'Nissan Sunny': 'Sunny',
  'Nissan Magnite': 'Magnite',
  'Nissan GT-R': 'GT-R',
  'GTR': 'GT-R',
  'Godzilla': 'GT-R',
  'Ford EcoSport': 'EcoSport',
  'Ford Endeavour': 'Endeavour',
  'Endeavor': 'Endeavour',
  'Everest': 'Endeavour',
  'Ford Figo': 'Figo',
  'Figo Aspire': 'Aspire',
  'Ford Ikon': 'Ikon',
  'Ford Fiesta': 'Fiesta',
  'Ford Explorer': 'Explorer',
  'Ford Model T': 'Model T',
  'Tin Lizzie': 'Model T',
  'Chevrolet Spark': 'Spark',
  'Chevrolet Beat': 'Beat',
  'Chevrolet Cruze': 'Cruze',
  'Chevrolet Tavera': 'Tavera',
  'Fiat Punto': 'Punto',
  'Grande Punto': 'Punto',
  'Cinquecento': 'Fiat 500',
  'Mitsubishi Lancer': 'Lancer',
  'Cedia': 'Lancer',
  'Lancer Cedia': 'Lancer',
  'Mitsubishi Pajero': 'Pajero',
  'Pajero Sport': 'Pajero',
  'Shogun': 'Pajero',
  'Porsche Cayenne': 'Cayenne',
  'Porsche Macan': 'Macan',
  'Porsche Panamera': 'Panamera',
  'Porsche Taycan': 'Taycan',
  'Lamborghini Huracan': 'Huracan',
  'Lamborghini Urus': 'Urus',
  'Lamborghini Countach': 'Countach',
  'Lamborghini Aventador': 'Aventador',
  'Lamborghini Murcielago': 'Murcielago',
  'Lamborghini Gallardo': 'Gallardo',
  'Bugatti Veyron': 'Veyron',
  'Bugatti Chiron': 'Chiron',
  'Ferrari Testarossa': 'Testarossa',
  'Ferrari Enzo': 'Enzo',
  'Rolls-Royce Phantom': 'Phantom',
  'Rolls-Royce Ghost': 'Ghost',
  'Rolls-Royce Cullinan': 'Cullinan',
  'Range Rover Evoque': 'Evoque',
  'Land Rover Discovery': 'Discovery',
  'BMW X5': 'X5',
  'BMW 3 Series': '3 Series',
  'BMW 5 Series': '5 Series',
  'BMW 7 Series': '7 Series',
  'Mercedes S-Class': 'S-Class',
  'Mercedes E-Class': 'E-Class',
  'Mercedes C-Class': 'C-Class',
  'G-Wagon': 'G-Class',
  'G Wagen': 'G-Class',
  'Gelandewagen': 'G-Class',
  'Mercedes G-Class': 'G-Class',
  'Audi A4': 'A4',
  'Audi A6': 'A6',
  'Audi Q7': 'Q7',
  'Audi R8': 'R8',
  'Dodge Charger': 'Charger',
  'Dodge Challenger': 'Challenger',
  'Cadillac Escalade': 'Escalade',
  'Mach-E': 'Mustang Mach-E',
  'Chevrolet Impala': 'Impala',
  'Chevrolet Silverado': 'Silverado',
  'Ford Bronco': 'Bronco',
  'Force Gurkha': 'Gurkha',
  'Land Cruiser Prado': 'Prado',
  'Toyota Prado': 'Prado',
  'Toyota Vellfire': 'Vellfire',
  'Toyota Crown': 'Crown',
  'Liva': 'Etios Liva',
  'Honda NSX': 'NSX',
  'Acura NSX': 'NSX',
  'Honda Integra': 'Integra',
  'Acura Integra': 'Integra',
  'Honda Mobilio': 'Mobilio',
  'Nissan Skyline': 'Skyline',
  'Nissan Leaf': 'Leaf',
  'Nissan Kicks': 'Kicks',
  'Miata': 'MX-5',
  'Mazda Miata': 'MX-5',
  'Mazda MX-5': 'MX-5',
  'MX-5 Miata': 'MX-5',
  'Mazda RX-7': 'RX-7',
  'Mazda RX-8': 'RX-8',
  'Mazda 3': 'Mazda3',
  'Mazda 6': 'Mazda6',
  'Mazda 2': 'Mazda2',
  'Demio': 'Mazda2',
  'Evo': 'Lancer Evolution',
  'Lancer Evo': 'Lancer Evolution',
  'Mitsubishi Evo': 'Lancer Evolution',
  'Mitsubishi Outlander': 'Outlander',
  'Subaru Impreza': 'Impreza',
  'WRX STI': 'WRX',
  'Subaru WRX': 'WRX',
  'STI': 'WRX',
  'Subaru Outback': 'Outback',
  'Subaru Forester': 'Forester',
  'XV': 'Crosstrek',
  'Suzuki Vitara': 'Vitara',
  'Hyundai Ioniq 5': 'Ioniq 5',
  'Hyundai Ioniq 6': 'Ioniq 6',
  'Kia Rio': 'Rio',
  'Mahindra Logan': 'Logan',
  'Renault Logan': 'Logan',
  'Dacia Logan': 'Logan',
  'Alturas': 'Alturas G4',
  'BE6': 'BE 6',
  'Ford Ranger': 'Ranger',
  'Ford Escort': 'Escort',
  'Ford GT40': 'Ford GT',
  'GT40': 'Ford GT',
  'Ford Transit': 'Transit',
  'Chevrolet Aveo': 'Aveo',
  'Chevrolet Sail': 'Sail',
  'Chevrolet Optra': 'Optra',
  'Optra Magnum': 'Optra',
  'Chevrolet Enjoy': 'Enjoy',
  'Chevrolet Captiva': 'Captiva',
  'Chevrolet Trailblazer': 'Trailblazer',
  'Chevrolet Tahoe': 'Tahoe',
  'Chevrolet Blazer': 'Blazer',
  'Chevrolet Volt': 'Volt',
  'Chevrolet Bolt': 'Bolt',
  'Tata Bolt': 'Bolt',
  'Fiat Linea': 'Linea',
  'Fiat Palio': 'Palio',
  'Fiat Uno': 'Uno',
  'Fiat Panda': 'Panda',
  'VW Up': 'Up',
  'Volkswagen Up': 'Up',
  'VW Ameo': 'Ameo',
  'ID4': 'ID.4',
  'ID Buzz': 'ID. Buzz',
  'VW Bus': 'Type 2',
  'Kombi': 'Type 2',
  'Microbus': 'Type 2',
  'VW Kombi': 'Type 2',
  'VW Camper': 'Type 2',
  'Polo GT': 'Polo',
  'Polo GTI': 'Polo',
  'Scorpio Classic': 'Scorpio',
  'BMW X1': 'X1',
  'BMW X3': 'X3',
  'BMW X6': 'X6',
  'BMW X7': 'X7',
  'BMW M3': 'M3',
  'BMW M5': 'M5',
  'BMW Z4': 'Z4',
  'BMW i8': 'i8',
  'BMW i3': 'i3',
  'BMW iX': 'iX',
  'BMW Isetta': 'Isetta',
  'Bubble car': 'Isetta',
  'Mercedes A-Class': 'A-Class',
  'Mercedes GLA': 'GLA',
  'Mercedes GLC': 'GLC',
  'Mercedes GLE': 'GLE',
  'Mercedes GLS': 'GLS',
  'Mercedes SL': 'SL',
  'Mercedes SLK': 'SLK',
  'Mercedes AMG GT': 'AMG GT',
  'Mercedes EQS': 'EQS',
  'Mercedes Sprinter': 'Sprinter',
  'Audi A3': 'A3',
  'Audi A8': 'A8',
  'Audi Q3': 'Q3',
  'Audi Q5': 'Q5',
  'Audi Q8': 'Q8',
  'Audi TT': 'TT',
  'Audi e-tron': 'e-tron',
  'e-tron GT': 'e-tron',
  'Audi Quattro': 'Quattro',
  'Porsche Boxster': 'Boxster',
  'Porsche Cayman': 'Cayman',
  'Porsche Carrera GT': 'Carrera GT',
  'Porsche 918': '918 Spyder',
  'Ferrari F40': 'F40',
  'Ferrari F50': 'F50',
  'Ferrari 458': '458 Italia',
  'Ferrari Roma': 'Roma',
  'SF90': 'SF90 Stradale',
  'Ferrari SF90': 'SF90 Stradale',
  'Ferrari 250 GTO': '250 GTO',
  'Lamborghini Diablo': 'Diablo',
  'Lamborghini Miura': 'Miura',
  'Lamborghini Revuelto': 'Revuelto',
  'McLaren Senna': 'Senna',
  'McLaren 720S': '720S',
  'McLaren Artura': 'Artura',
  'Bugatti Divo': 'Divo',
  'Koenigsegg Agera': 'Agera',
  'Koenigsegg Jesko': 'Jesko',
  'Pagani Zonda': 'Zonda',
  'Pagani Huayra': 'Huayra',
  'Aston Martin DB5': 'DB5',
  'Aston Martin Vantage': 'Vantage',
  'Aston Martin Valkyrie': 'Valkyrie',
  'Rolls-Royce Wraith': 'Wraith',
  'Rolls-Royce Spectre': 'Spectre',
  'Bentley Continental': 'Continental',
  'Continental GT': 'Continental',
  'Bentley Bentayga': 'Bentayga',
  'Jaguar E-Type': 'E-Type',
  'XKE': 'E-Type',
  'Jaguar XJ': 'XJ',
  'Jaguar F-Type': 'F-Type',
  'Jaguar F-Pace': 'F-Pace',
  'Jaguar I-Pace': 'I-Pace',
  'Range Rover Velar': 'Velar',
  'Land Rover Freelander': 'Freelander',
  'Mini Countryman': 'Countryman',
  'Volvo XC90': 'XC90',
  'Volvo XC60': 'XC60',
  'Volvo XC40': 'XC40',
  'Skoda Fabia': 'Fabia',
  'Skoda Yeti': 'Yeti',
  'Renault Clio': 'Clio',
  'Renault Megane': 'Megane',
  'Renault Scala': 'Scala',
  'Renault Twingo': 'Twingo',
  'R5': 'Renault 5',
  'Dodge Viper': 'Viper',
  'Ram': 'Ram 1500',
  'Dodge Ram': 'Ram 1500',
  'Cobra': 'Shelby Cobra',
  'AC Cobra': 'Shelby Cobra',
  'DeLorean': 'DMC-12',
  'DeLorean DMC-12': 'DMC-12',
  'Lincoln Navigator': 'Navigator',
  'Lincoln Town Car': 'Town Car',
  'Pontiac Firebird': 'Firebird',
  'Pontiac GTO': 'GTO',
  'Pontiac Trans Am': 'Trans Am',
  'Plymouth Barracuda': 'Barracuda',
  'Cuda': 'Barracuda',
  'Chrysler PT Cruiser': 'PT Cruiser',
  'GMC Yukon': 'Yukon',
  'Hummer': 'Hummer H2',
  'Alfa Romeo Giulia': 'Giulia',
  'Alfa Romeo Stelvio': 'Stelvio',
  'Maserati Ghibli': 'Ghibli',
  'Maserati Quattroporte': 'Quattroporte',
  'Maserati Levante': 'Levante',
  'Lotus Elise': 'Elise',
  'Lotus Esprit': 'Esprit',
  'Opel Astra': 'Astra',
  'Vauxhall Astra': 'Astra',
  'Opel Corsa': 'Corsa',
  'Vauxhall Corsa': 'Corsa',
  'Opel Vectra': 'Vectra',
  'Daewoo Matiz': 'Matiz',
  'Daewoo Cielo': 'Cielo',
  'Seat Ibiza': 'Ibiza',
  'Lada Niva': 'Niva',
  'Deux Chevaux': '2CV',
  'Citroen 2CV': '2CV',
  'Citroen C3': 'C3',
  'Citroen Basalt': 'Basalt',
  'Isuzu D-Max': 'D-Max',
  'Isuzu MU-X': 'MU-X',
  'BYD Atto 3': 'Atto 3',
  'BYD Seal': 'Seal',
  'Lancia Delta': 'Delta',
  'Lancia Stratos': 'Stratos',
  'Holden Commodore': 'Commodore',
  'Datsun Redi-Go': 'Redi-Go',
  'Mahindra e2o': 'e2o',
  'REVAi': 'Reva',
  'Mahindra Reva': 'Reva',
  'Studebaker Avanti': 'Avanti',
  'DC Avanti': 'Avanti',
  'Ford Falcon': 'Falcon',
  'Ford Capri': 'Capri',
  'Ford Cortina': 'Cortina',
  'Ford Mondeo': 'Mondeo',
  'Ford Focus': 'Focus',
  'Ford Thunderbird': 'Thunderbird',
  'T-Bird': 'Thunderbird',
  'Nissan Patrol': 'Patrol',
  'Nissan X-Trail': 'X-Trail',
  'Nissan Qashqai': 'Qashqai',
  'Nissan 350Z': '350Z',
  'Fairlady Z': 'Nissan Z',
  'Datsun 240Z': '240Z',
  'Mitsubishi L200': 'L200',
  'Triton': 'L200',
  'Mitsubishi 3000GT': '3000GT',
  'Suzuki Samurai': 'Samurai',
  'Hyundai Pony': 'Pony',
  'Jeep Renegade': 'Renegade',
  'Jeep Gladiator': 'Gladiator',
  'Willys Jeep': 'Willys MB',
  'Willys': 'Willys MB',
  'Premier Padmini': 'Padmini',
  'Fiat Padmini': 'Padmini',
  'Hindustan Contessa': 'Contessa',
  'Standard Herald': 'Herald',
  'Triumph Herald': 'Herald',
  'Fiat 1100': 'Padmini',
  'Cadillac Eldorado': 'Eldorado',
  'Coupe de Ville': 'DeVille',
  'Pontiac Aztek': 'Aztek',
  'Dodge Neon': 'Neon',
  'Plymouth Road Runner': 'Road Runner',
  'Plymouth Fury': 'Fury',
  'Chrysler Voyager': 'Voyager',
  'AMC Gremlin': 'Gremlin',
  'GT500': 'Shelby GT500',
  'Rivian R1T': 'R1T',
  'Rivian R1S': 'R1S',
  'BMW M2': 'M2',
  'BMW M4': 'M4',
  'BMW Z3': 'Z3',
  'ML': 'M-Class',
  'Mercedes 190E': '190E',
  'Gullwing': '300 SL',
  'Mercedes 300 SL': '300 SL',
  'Audi RS6': 'RS6',
  'Ferrari F8': 'F8 Tributo',
  'Ferrari 812': '812 Superfast',
  'Ferrari Purosangue': 'Purosangue',
  'Ferrari 296': '296 GTB',
  'Lamborghini Temerario': 'Temerario',
  'McLaren 12C': 'MP4-12C',
  '12C': 'MP4-12C',
  'Bugatti Tourbillon': 'Tourbillon',
  'Bugatti Bolide': 'Bolide',
  'Type 35': 'Bugatti Type 35',
  'Pagani Utopia': 'Utopia',
  'Aston Martin DB12': 'DB12',
  'Volvo Amazon': 'Amazon',
  'Volvo P1800': 'P1800',
  'Renault Dauphine': 'Dauphine',
  'Alpine': 'Alpine A110',
  'A110': 'Alpine A110',
  'Citroen Ami': 'Ami',
  'Opel Kadett': 'Kadett',
  'Opel Manta': 'Manta',
  'Lada Samara': 'Samara',
  'Lada Riva': 'Riva',
  'GAZ Volga': 'Volga',
  'Alfa 4C': 'Alfa Romeo 4C',
  'Maserati MC12': 'MC12',
  'Lotus Emira': 'Emira',
  'Caterham Seven': 'Lotus Seven',
  'Caterham 7': 'Lotus Seven',
  'Proton Saga': 'Saga',
  'Perodua Myvi': 'Myvi',
  'Perodua Axia': 'Axia',
  'BYD Han': 'Han',
  'BYD Tang': 'Tang',
  'BYD Dolphin': 'Dolphin',
  'Genesis G80': 'G80',
  'Genesis G90': 'G90',
  'Genesis GV80': 'GV80',
  'Infiniti Q50': 'Q50',
  'Infiniti G35': 'G35',
  'Acura MDX': 'MDX',
  'Acura TLX': 'TLX',
  'Acura RDX': 'RDX',
  'Lexus LX': 'LX',
  'Lexus RX': 'RX',
  'Lexus ES': 'ES',
  'Lexus IS': 'IS',
  'Lexus LS': 'LS',
  'Lexus NX': 'NX',
  'Lexus LFA': 'LFA',
  'Lexus LC': 'LC',
  'Lexus GX': 'GX',
  'Lexus UX': 'UX',
  'Saab 93': 'Saab 9-3',
  'Saab 95': 'Saab 9-5',
  'VW Santana': 'Santana',
  'VW Touareg': 'Touareg',
  'VW Scirocco': 'Scirocco',
  'VW Phaeton': 'Phaeton',
  'VW Corrado': 'Corrado',
  'VW Transporter': 'Transporter',
  'Triumph Spitfire': 'Spitfire',
  'Triumph Stag': 'Stag',
  'MG Cyberster': 'Cyberster',
  'MG Midget': 'Midget',
  'Ford Galaxie': 'Galaxie 500',
  'Maruti Victoris': 'Victoris',
  'Maruti e Vitara': 'e Vitara',
  'Toyota Rumion': 'Rumion',
  'Toyota Hiace': 'Hiace',
  'Kia Syros': 'Syros',
  'Kia EV9': 'EV9',
  'Ford Maverick': 'Maverick',
  'Ford Puma': 'Puma',
  'Ford Ka': 'Ka',
  'Ford Kuga': 'Kuga',
  'GR86': 'GT86',
  'Toyota 86': 'GT86',
  'Scion FR-S': 'GT86',
  'Mahindra Rexton': 'Rexton',
  'SsangYong Rexton': 'Rexton',
  'Toyota Corolla Cross': 'Corolla Cross',
  'Xiaomi SU7': 'SU7',
  'Urban Cruiser Taisor': 'Taisor',
  'Toyota Taisor': 'Taisor',
  'ZS EV': 'MG ZS EV',
  'MG ZS': 'MG ZS EV',
  'Citroen eC3': 'eC3',
  'VW T-Cross': 'T-Cross',
  'Jaguar X-Type': 'X-Type',
  'Mercedes Unimog': 'Unimog',
  'Isuzu V-Cross': 'V-Cross',
  'Perodua Kancil': 'Kancil',
  'Ferrari 488': '488 GTB',
  '488 Pista': '488 GTB',
  'Mercury Cougar': 'Cougar',
  'Charger Daytona': 'Daytona',
  'Ferrari Daytona': 'Daytona',
  'Daytona SP3': 'Daytona',
  'Hyundai Atos': 'Atos',
  'Hyundai Tiburon': 'Tiburon',
  'Toyota Previa': 'Previa',
  'Sprinter Trueno': 'AE86',
  'Trueno': 'AE86',
  'Chevrolet Avalanche': 'Avalanche',
  'Kia EV3': 'EV3',
  'Mitsubishi Eclipse Cross': 'Eclipse Cross',
  'Honda N-Box': 'N-Box',
  'Buick Grand National': 'Grand National',
  'Honda CRX': 'CRX',
  'Dacia Sandero': 'Sandero',
  'Nissan 300ZX': '300ZX',
  'Nissan Xterra': 'Xterra',
  'Nissan Cube': 'Cube',
  'Nissan Ariya': 'Ariya',
  'Dodge Demon': 'Demon',
  'Jeep CJ-7': 'Jeep CJ',
  'CJ-5': 'Jeep CJ',
  'CJ7': 'Jeep CJ',
  'Jeep Avenger': 'Avenger',
  'Dodge Avenger': 'Avenger',
  'Toyota bZ4X': 'bZ4X',
  'Chhota Hathi': 'Tata Ace',
  'Sumo Spacio': 'Spacio',
  'Tata Venture': 'Venture',
  'Super Carry': 'Carry',
  'Suzuki Carry': 'Carry',
  'H3': 'Hummer H3',
  'Toyota Echo': 'Echo',
  'Camry Solara': 'Solara',
  'Toyota GR Yaris': 'GR Yaris',
  'Nissan Evalia': 'Evalia',
  'Nissan Serena': 'Serena',
  'Nissan Figaro': 'Figaro',
  'Nissan Primera': 'Primera',
  'Nissan Almera': 'Almera',
  'Nissan 200SX': '200SX',
  'Mitsubishi Starion': 'Starion',
  'Mitsubishi FTO': 'FTO',
  'Mazda CX-7': 'CX-7',
  'Mazda CX-50': 'CX-50',
  'Mazda CX-60': 'CX-60',
  'Mazda MX-30': 'MX-30',
  'Mazda Protege': 'Protege',
  'Subaru Baja': 'Baja',
  'Subaru Tribeca': 'Tribeca',
  'Subaru BRAT': 'BRAT',
  'Suzuki Sidekick': 'Sidekick',
  'Kia Mohave': 'Mohave',
  'Kia Borrego': 'Mohave',
  'Kia Cadenza': 'Cadenza',
  'Jeep Comanche': 'Comanche',
  'Ford Ranchero': 'Ranchero',
  'Ford Windstar': 'Windstar',
  'Ford Contour': 'Contour',
  'Ford Courier': 'Courier',
  'F-250': 'Super Duty',
  'Ford Super Duty': 'Super Duty',
  'Ford C-Max': 'C-Max',
  'Ford S-Max': 'S-Max',
  'Chevrolet Uva': 'Uva',
  'Aveo U-VA': 'Uva',
  'Chevrolet Orlando': 'Orlando',
  'Chevrolet Astro': 'Astro',
  'Chevrolet HHR': 'HHR',
  'Chevrolet SSR': 'SSR',
  'Chevrolet Lumina': 'Lumina',
  'Chevrolet Chevette': 'Chevette',
  'Chevrolet Vega': 'Vega',
  'Chevrolet S-10': 'S-10',
  'Chevrolet Nomad': 'Nomad',
  'Cadillac XT5': 'XT5',
  'Cadillac CT5': 'CT5',
  'Cadillac Celestiq': 'Celestiq',
  'Buick Electra': 'Electra',
  'Buick LaCrosse': 'LaCrosse',
  'Buick Envision': 'Envision',
  'Pontiac Grand Am': 'Grand Am',
  'Pontiac Sunfire': 'Sunfire',
  'Pontiac Vibe': 'Vibe',
  'Pontiac G8': 'G8',
  'Pontiac LeMans': 'LeMans',
  'Oldsmobile Delta 88': 'Delta 88',
  'Oldsmobile Alero': 'Alero',
  'Dodge Intrepid': 'Intrepid',
  'Dodge Caliber': 'Caliber',
  'Dodge Nitro': 'Nitro',
  'Dodge Super Bee': 'Super Bee',
  'Chrysler Cordoba': 'Cordoba',
  'Chrysler LeBaron': 'LeBaron',
  'Mercury Grand Marquis': 'Grand Marquis',
  'Mercury Sable': 'Sable',
  'Lincoln MKZ': 'MKZ',
  'Lincoln Nautilus': 'Nautilus',
  'Rivian R2': 'R2',
  'Lucid Gravity': 'Gravity',
  'Fisker Ocean': 'Ocean',
  'Tesla Cybercab': 'Cybercab',
  'Robotaxi': 'Cybercab',
  'VW Thing': 'Thing',
  'Type 181': 'Thing',
  'VW Eos': 'Eos',
  'Kuebelwagen': 'Kubelwagen',
  'VW Gol': 'Gol',
  'Q4': 'Q4 e-tron',
  'Audi RS3': 'RS3',
  'Audi RS4': 'RS4',
  'Audi RS5': 'RS5',
  'Audi RS7': 'RS7',
  'Audi S8': 'S8',
  'BMW M6': 'M6',
  'BMW M8': 'M8',
  'BMW iX3': 'iX3',
  'BMW i5': 'i5',
  'BMW Z1': 'Z1',
  'BMW 3.0 CSL': '3.0 CSL',
  'E30': '3 Series',
  'E36': '3 Series',
  'E46': '3 Series',
  'E39': '5 Series',
  'Mercedes EQS SUV': 'EQS',
  'Mercedes CLK': 'CLK',
  'SLR': 'SLR McLaren',
  'Mercedes SLR': 'SLR McLaren',
  'Pagoda': 'SL',
  'Mercedes GLK': 'GLK',
  'Mercedes X-Class': 'X-Class',
  'Targa': 'Porsche 911',
  'GT3': 'Porsche 911',
  '911 GT3': 'Porsche 911',
  '911 Turbo': 'Porsche 911',
  'Ferrari 599': '599 GTB',
  'Ferrari 550': '550 Maranello',
  'Ferrari F355': 'F355',
  'Ferrari 355': 'F355',
  '308 GTS': 'Ferrari 308',
  'Ferrari F80': 'F80',
  'Ferrari F12': 'F12',
  'F12berlinetta': 'F12',
  'Lamborghini Islero': 'Islero',
  'Lamborghini Jarama': 'Jarama',
  'Lamborghini Urraco': 'Urraco',
  'McLaren 650S': '650S',
  'McLaren 675LT': '675LT',
  'McLaren 600LT': '600LT',
  'Bugatti Royale': 'Royale',
  'Type 41': 'Royale',
  'Aston Martin DB4': 'DB4',
  'Aston Martin DB7': 'DB7',
  'Aston Martin Vulcan': 'Vulcan',
  'Rolls-Royce Camargue': 'Camargue',
  'Rolls-Royce Boat Tail': 'Boat Tail',
  'Bentley Batur': 'Batur',
  'Bentley Bacalar': 'Bacalar',
  'Jaguar XJS': 'XJS',
  'Jaguar Mark 2': 'Mark 2',
  'Jaguar XK120': 'XK120',
  'Jaguar C-Type': 'C-Type',
  'Jaguar D-Type': 'D-Type',
  'Mini Moke': 'Moke',
  'Mini Aceman': 'Aceman',
  'Volvo S40': 'S40',
  'Volvo S80': 'S80',
  'Volvo V70': 'V70',
  'Volvo C30': 'C30',
  'Skoda Roomster': 'Roomster',
  'Skoda Citigo': 'Citigo',
  'Skoda Elroq': 'Elroq',
  'Renault Safrane': 'Safrane',
  'Renault Fuego': 'Fuego',
  'Dacia Spring': 'Spring',
  'Dacia Jogger': 'Jogger',
  'Dacia Bigster': 'Bigster',
  'Peugeot RCZ': 'RCZ',
  'Citroen C1': 'C1',
  'Citroen CX': 'CX',
  'Citroen BX': 'BX',
  'Fiat 124': 'Fiat 124 Spider',
  'Fiat Barchetta': 'Barchetta',
  'Fiat Doblo': 'Doblo',
  'Fiat Stilo': 'Stilo',
  'Fiat Strada': 'Strada',
  'Fiat X1/9': 'X1/9',
  'Duetto': 'Alfa Romeo Spider',
  'Alfa Romeo GTV': 'GTV',
  'Alfa 156': 'Alfa Romeo 156',
  'Alfa 147': 'Alfa Romeo 147',
  'Alfa 159': 'Alfa Romeo 159',
  'Alfa Romeo Junior': 'Junior',
  'Alfa Romeo Milano': 'Junior',
  'Maserati GranCabrio': 'GranCabrio',
  'Maserati Biturbo': 'Biturbo',
  'Lotus Elite': 'Elite',
  'Lotus Emeya': 'Emeya',
  'Koenigsegg One:1': 'One:1',
  'Genesis G70': 'G70',
  'Genesis GV70': 'GV70',
  'Genesis GV60': 'GV60',
  'Lexus RC': 'RC',
  'Lexus LM': 'LM',
  'Lexus LBX': 'LBX',
  'Infiniti QX60': 'QX60',
  'Infiniti QX50': 'QX50',
  'Acura RSX': 'RSX',
  'Acura TSX': 'TSX',
  'BYD eMax 7': 'eMax 7',
  'BYD Atto 2': 'Atto 2',
  'BYD Seagull': 'Seagull',
  'BYD Shark': 'Shark',
  'Haval H6': 'H6',
  'Geely Coolray': 'Coolray',
  'Chery Tiggo': 'Tiggo',
  'Xiaomi YU7': 'YU7',
  'Wuling Mini EV': 'Hongguang Mini EV',
  'Wuling Air': 'Wuling Air EV',
  'Proton X70': 'X70',
  'Proton Persona': 'Persona',
  'Holden Torana': 'Torana',
  'Lada Granta': 'Granta',
  'Lada Vesta': 'Vesta',
  'Zhiguli': 'Lada 2107',
  'Trabant': 'Trabant 601',
  'GAZ Chaika': 'Chaika',
  'GAZ Pobeda': 'Pobeda',
  'UAZ Hunter': 'UAZ-469',
  'Standard Gazel': 'Gazel',
  'Premier 118NE': '118 NE',
  'Hindustan Landmaster': 'Landmaster',
  'Hindustan Trekker': 'Trekker',
  'SsangYong Korando': 'Korando',
  'SsangYong Tivoli': 'Tivoli',
  'Daewoo Magnus': 'Magnus',
  'Chevrolet Lacetti': 'Lacetti',
  'Force Traveller': 'Traveller',
  'Force Urbania': 'Urbania',
  'Tata Winger': 'Winger',
  'Mahindra Supro': 'Supro',
  'Hyundai Galloper': 'Galloper',
  'Hyundai Equus': 'Equus',
  'Hyundai Grandeur': 'Grandeur',
  'Hyundai Casper': 'Casper',
  'Hyundai Staria': 'Staria',
  'Hyundai Inster': 'Inster',
  'Hyundai Santa Cruz': 'Santa Cruz',
  'Mahindra NuvoSport': 'NuvoSport',
  'Honda S660': 'S660',
  'Honda Freed': 'Freed',
  'Honda Clarity': 'Clarity',
  'Honda Del Sol': 'Del Sol',
  'Toyota Sera': 'Sera',
  'Toyota Mark II': 'Mark II',
  'Toyota Raize': 'Raize',
  'Toyota Rush': 'Rush',
  'Toyota Avanza': 'Avanza',
  'Toyota Vios': 'Vios',
  'Nissan Laurel': 'Laurel',
  'Nissan Sakura': 'Sakura',
  'Mazda Capella': 'Capella',
  'Mazda Luce': 'Luce',
  'Mazda Premacy': 'Premacy',
  'Subaru Leone': 'Leone',
  'Suzuki Hustler': 'Hustler',
  'Kia Cerato': 'Cerato',
  'Herbie': 'Beetle',
  'KITT': 'Trans Am',
  'General Lee': 'Charger',
  'Bumblebee': 'Camaro',
  'Eleanor': 'Shelby GT500',
  'Carens Clavis': 'Carens',
  'Kia Clavis': 'Carens',
  'Creta Electric': 'Creta',
  'Harrier EV': 'Harrier',
  'Punch EV': 'Punch',
  'Tigor EV': 'Tigor',
  'Hector Plus': 'Hector',
  'Bolero Neo Plus': 'Bolero',
  'LR4': 'Discovery',
  'LR3': 'Discovery',
  'LR2': 'Freelander',
  'Atenza': 'Mazda6',
  'Axela': 'Mazda3',
  'Vezel': 'HR-V',
  'Kluger': 'Highlander',
  'Xsara Picasso': 'Xsara',
  'Grand Cherokee L': 'Grand Cherokee',
  'Model 3 Highland': 'Model 3',
  'Mk4 Supra': 'Supra'
 }
};
