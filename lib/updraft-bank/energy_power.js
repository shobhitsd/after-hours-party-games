export default {
 id: 'energy_power',
 title: 'Name a source of energy or fuel',
 icon: '⚡',
 note: 'Fossil fuels, renewables, nuclear, batteries or food energy.',
 common: `Solar|Solar energy|Wind|Wind energy|Coal|Petrol|Diesel|Gas|Natural gas|Electricity|Nuclear|Nuclear energy|
  Hydroelectric|Hydropower|Water|Oil|Crude oil|Petroleum|Wood|Firewood|Charcoal|LPG|CNG|Kerosene|Battery|
  Biogas|Geothermal|Tidal|Hydrogen|Sunlight|Sun|Steam|Fire|Food|Calories`,
 uncommon: `Gasoline|Aviation fuel|Jet fuel|Propane|Butane|Methane|Ethane|Ethanol|Biodiesel|Biofuel|Biomass|
  Nuclear fission|Nuclear fusion|Uranium|Plutonium|Thorium|Solar panel|Photovoltaic|Wind turbine|Windmill|
  Dam|Water wheel|Wave energy|Ocean thermal|OTEC|Fossil fuel|Shale gas|Shale oil|Tar sands|Peat|Lignite|
  Bituminous coal|Anthracite|Coke|Gobar gas|Cow dung|Dung cake|Paraffin|Naphtha|Fuel oil|Heavy oil|Bunker fuel|
  Lithium-ion battery|Fuel cell|Hydrogen fuel cell|Supercapacitor|Gravity|Kinetic energy|Potential energy|
  Thermal energy|Heat|Light|Mechanical energy|Chemical energy`,
 rare: `Concentrated solar power|Solar thermal|Geothermal heat pump|Tidal barrage|Tidal stream|Marine current|
  Osmotic power|Salinity gradient|Pumped-storage hydro|Micro hydro|Run-of-the-river|Offshore wind|Onshore wind|
  Algae fuel|Cellulosic ethanol|Biobutanol|Syngas|Producer gas|Coal gas|Town gas|Water gas|Methanol|
  Dimethyl ether|Ammonia|Green hydrogen|Blue hydrogen|Grey hydrogen|Pink hydrogen|Turquoise hydrogen|
  Deuterium|Tritium|Helium-3|Uranium-235|MOX fuel|Radioisotope|RTG|Lead-acid battery|Nickel-cadmium|
  NiMH|Solid-state battery|Sodium-ion battery|Flow battery|Zinc-air battery|Flywheel|Compressed air|
  Muscle power|Animal power|Draft animal|Oxen|Horsepower|ATP|Glucose|Carbohydrates|Fats|Glycogen`,
 deep: `Bagasse|Black liquor|Wood pellets|Briquettes|Torrefied wood|Biochar|Pyrolysis oil|Jatropha|Switchgrass|
  Miscanthus|Rapeseed oil|Palm oil|Tallow|Used cooking oil|Landfill gas|Sewage gas|Digester gas|
  Coalbed methane|Methane hydrate|Clathrate|Tight oil|Oil shale|Kerogen|Bitumen|Asphaltene|Coking coal|
  Steam coal|Sub-bituminous coal|Gasohol|E85|E10|Avgas|JP-8|Rocket fuel|RP-1|Liquid hydrogen|Liquid oxygen|
  Hydrazine|Hypergolic propellant|Solid rocket fuel|APCP|Ion propulsion|Xenon|Antimatter|Zero-point energy|
  Piezoelectricity|Thermoelectric|Seebeck effect|Betavoltaics|Triboelectric|Magnetohydrodynamic|MHD|
  Space-based solar|Dyson sphere|Tokamak|Stellarator|Inertial confinement|Cold fusion|Breeder reactor|
  Molten salt reactor|Fast neutron|SMR|Small modular reactor|Candu|Pebble bed|Pelton wheel|Francis turbine|
  Kaplan turbine|Savonius turbine|Darrieus turbine|Stirling engine|Rankine cycle|Brayton cycle`,
 aliases: {
  'Solar power': 'Solar energy', 'Sun energy': 'Solar energy', 'Sun power': 'Solar energy', 'PV': 'Photovoltaic',
  'Wind power': 'Wind energy', 'Hydro': 'Hydroelectric', 'Hydro power': 'Hydropower', 'Hydro electricity': 'Hydroelectric',
  'Water power': 'Hydropower', 'Nuclear power': 'Nuclear energy', 'Atomic energy': 'Nuclear energy',
  'Atomic power': 'Nuclear energy', 'Fission': 'Nuclear fission', 'Fusion': 'Nuclear fusion',
  'Geothermal energy': 'Geothermal', 'Geothermal power': 'Geothermal', 'Tidal energy': 'Tidal', 'Tidal power': 'Tidal',
  'Wave power': 'Wave energy', 'Hydrogen fuel': 'Hydrogen', 'H2': 'Hydrogen', 'LNG': 'Natural gas',
  'Liquefied petroleum gas': 'LPG', 'Cooking gas': 'LPG', 'Compressed natural gas': 'CNG',
  'Benzine': 'Petrol', 'Gasolene': 'Gasoline', 'Kerosine': 'Kerosene', 'Paraffin oil': 'Kerosene',
  'Gobar': 'Cow dung', 'Upla': 'Dung cake', 'Kanda': 'Dung cake', 'Biogas plant': 'Biogas',
  'Gobargas': 'Gobar gas', 'Bio-fuel': 'Biofuel', 'Bio-diesel': 'Biodiesel', 'Bio-mass': 'Biomass',
  'Batteries': 'Battery', 'Li-ion': 'Lithium-ion battery', 'Lithium battery': 'Lithium-ion battery',
  'Li-ion battery': 'Lithium-ion battery', 'Electric': 'Electricity', 'Electrical energy': 'Electricity',
  'Power': 'Electricity', 'Grid power': 'Electricity', 'Hard coal': 'Anthracite', 'Brown coal': 'Lignite',
  'Soft coal': 'Bituminous coal', 'Oil sands': 'Tar sands', 'Crude': 'Crude oil', 'Black gold': 'Crude oil',
  'A1 jet fuel': 'Jet fuel', 'ATF': 'Aviation fuel', 'Aviation turbine fuel': 'Aviation fuel',
  'Alcohol': 'Ethanol', 'Wood fuel': 'Firewood', 'Timber': 'Wood', 'Logs': 'Firewood',
  'Solar panels': 'Solar panel', 'Windmills': 'Windmill', 'Wind turbines': 'Wind turbine',
  'Waterwheel': 'Water wheel', 'Nuclear fuel': 'Uranium', 'U235': 'Uranium-235', 'Adenosine triphosphate': 'ATP',
  'Sugar': 'Glucose', 'Carbs': 'Carbohydrates', 'Calorie': 'Calories', 'CSP': 'Concentrated solar power',
  'Hydel': 'Hydroelectric', 'Hydel power': 'Hydroelectric', 'Thermal power': 'Coal', 'Fossil fuels': 'Fossil fuel',
  'Ocean thermal energy conversion': 'OTEC', 'Pumped hydro': 'Pumped-storage hydro', 'Solid state battery': 'Solid-state battery',
  'LOX': 'Liquid oxygen', 'LH2': 'Liquid hydrogen', 'Kerosene oil': 'Kerosene', 'Mitti ka tel': 'Kerosene'
 }
};
