export default {
 id: 'household_chore',
 title: 'Name a household chore',
 icon: '🧹',
 note: 'From sweeping, mopping and washing dishes to laundry and ironing.',
 common: `Washing dishes|Sweeping|Mopping|Vacuuming|Doing laundry|Ironing|Dusting|
  Making the bed|Taking out the trash|Cooking|Grocery shopping|Folding clothes|
  Cleaning the bathroom|Scrubbing the toilet|Wiping counters|Watering plants|
  Mowing the lawn|Walking the dog|Feeding pets|Washing the car|tidying up|
  Decluttering|Organizing`,
 uncommon: `Doing the dishes|Loading the dishwasher|Unloading the dishwasher|Drying dishes|
  Putting away dishes|Washing clothes|Hanging laundry|Drying clothes|Sorting laundry|
  Changing bed sheets|Washing bedding|Flipping the mattress|Cleaning windows|
  Wiping mirrors|Cleaning the fridge|Defrosting the freezer|Cleaning the oven|
  Cleaning the microwave|Scrubbing the sink|Unclogging the drain|Sweeping the porch|
  Raking leaves|Weeding the garden|Trimming hedges|Pruning plants|Shoveling snow|
  Cleaning gutters|Washing curtains|Vacuuming curtains|Shampooing carpets|
  Polishing furniture|Polishing silverware|Polishing shoes|Cleaning fans|
  Cleaning ceiling fans|Wiping baseboards|Wiping light switches|Sanitizing doorknobs|
  Taking out recycling|Composting|Meal prepping|Setting the table|Clearing the table|
  Wiping the stove|Emptying the trash|Replacing trash bags|Lining bins|
  Cleaning the litter box|Brushing the dog|Bathing the dog|Paying bills|Sorting mail`,
 rare: `Deep cleaning|Spring cleaning|Descaling the kettle|Descaling the coffee maker|
  Cleaning the toaster|Emptying the crumb tray|Cleaning the range hood|
  Degreasing the chimney|Washing the exhaust fan|Cleaning air filters|
  Replacing AC filters|Washing pillowcases|Washing duvet covers|Air drying rugs|
  Beating rugs|Steam cleaning|Pressure washing|Power washing|Sweeping the driveway|
  Hosing down the patio|Washing the balcony|Cleaning bird droppings|
  Wiping blinds|Dusting venetian blinds|Cleaning lampshades|Polishing brass|
  Polishing copper|Cleaning grout|Re-caulking the tub|Scrubbing shower tiles|
  Squeegeeing the shower|Washing bathmats|Replacing shower curtains|
  Restocking toilet paper|Refilling soap dispensers|Sharpening knives|
  Seasoning cast iron|Organizing the pantry|Checking expiration dates|
  Organizing closets|Rotating seasonal clothes|Donating old clothes|
  Mending clothes|Sewing on buttons|Darning socks|Stain removal|Pre-treating stains|
  Dry cleaning pickup|Picking up dry cleaning|Checking smoke alarms|
  Replacing light bulbs|Tightening loose screws|Oiling door hinges|Lubricating locks|
  Cleaning the garage|Organizing tools|Sweeping the basement|Clearing cobwebs`,
 deep: `Cleaning washing machine filter|Running washer tub clean|Cleaning dryer lint trap|
  Cleaning dryer vent|Vacuuming refrigerator coils|Cleaning dishwasher filter|
  Descaling showerhead|Unclogging sink trap|Snaking a drain|Flushing water heater|
  Bleeding radiators|Testing carbon monoxide detector|Cleaning fireplace|
  Sweeping the chimney|Stacking firewood|Cleaning patio furniture|
  Covering outdoor furniture|Draining garden hoses|Winterizing pipes|
  Checking roof tiles|Cleaning window tracks|Washing window screens|
  Dusting crown molding|Dusting bookshelves|Wiping computer monitors|
  Cleaning keyboard|Sanitizing phone|Sanitizing remote controls|Sorting Tupperware|
  Matching socks|Organizing cables|Shredding old documents|Filing paperwork|
  Updating home inventory|Balancing checkbook|Pest control|Setting mouse traps|
  Checking for termites|Spraying insecticide|Cleaning pet bowls|Washing pet bedding|
  Cleaning fish tank|Changing aquarium water|Cleaning bird cage|Replenishing water|
  Refilling bird feeder|Deadheading flowers|Turning compost|Spreading mulch|
  Aerating the lawn|Dethatching the lawn|Fertilizing the lawn|Seeding bare patches|
  Picking up fallen fruit|Harvesting herbs|Chopping vegetables|Kneading dough|
  Grinding spices|Sun-drying spices|Making pickles|Storing grains|Sun-drying grains|
  Checking pantry for weevils|Wiping kitchen cabinets|Lining shelves|
  Cleaning brass idols|Polishing pooja items|Changing diya oil|Sweeping courtyard|
  Making rangoli|Washing pooja room|Washing car mats|Vacuuming car interior|
  Checking tire pressure|Refilling windshield washer|Wiping headlights`,
 aliases: {
  'Dishes': 'Washing dishes', 'Wash dishes': 'Washing dishes', 'Do the dishes': 'Doing the dishes',
  'Dishwashing': 'Washing dishes', 'Sweep': 'Sweeping', 'Sweep the floor': 'Sweeping',
  'Jhadu': 'Sweeping', 'Mop': 'Mopping', 'Mop the floor': 'Mopping', 'Pocha': 'Mopping',
  'Vacuum': 'Vacuuming', 'Hoovering': 'Vacuuming', 'Laundry': 'Doing laundry',
  'Wash clothes': 'Washing clothes', 'Iron': 'Ironing', 'Ironing clothes': 'Ironing',
  'Pressing clothes': 'Ironing', 'Dust': 'Dusting', 'Make the bed': 'Making the bed',
  'Make bed': 'Making the bed', 'Trash': 'Taking out the trash', 'Take out trash': 'Taking out the trash',
  'Take out garbage': 'Taking out the trash', 'Garbage': 'Taking out the trash',
  'Cook': 'Cooking', 'Make dinner': 'Cooking', 'Make food': 'Cooking',
  'Groceries': 'Grocery shopping', 'Shopping': 'Grocery shopping', 'Buy groceries': 'Grocery shopping',
  'Fold clothes': 'Folding clothes', 'Fold laundry': 'Folding clothes',
  'Clean bathroom': 'Cleaning the bathroom', 'Clean toilet': 'Scrubbing the toilet',
  'Clean the toilet': 'Scrubbing the toilet', 'Wash toilet': 'Scrubbing the toilet',
  'Wipe counters': 'Wiping counters', 'Clean kitchen': 'Wiping counters',
  'Water the plants': 'Watering plants', 'Gardening': 'Weeding the garden',
  'Mow lawn': 'Mowing the lawn', 'Cut grass': 'Mowing the lawn', 'Cut the grass': 'Mowing the lawn',
  'Walk the dog': 'Walking the dog', 'Dog walking': 'Walking the dog',
  'Feed the dog': 'Feeding pets', 'Feed pets': 'Feeding pets', 'Feed the cat': 'Feeding pets',
  'Wash car': 'Washing the car', 'Car wash': 'Washing the car',
  'Clean room': 'tidying up', 'Tidy up': 'tidying up', 'Pick up toys': 'tidying up',
  'Organize': 'Organizing', 'Declutter': 'Decluttering', 'Clean fridge': 'Cleaning the fridge',
  'Clean oven': 'Cleaning the oven', 'Clean windows': 'Cleaning windows',
  'Window washing': 'Cleaning windows', 'Change sheets': 'Changing bed sheets',
  'Litter box': 'Cleaning the litter box', 'Scoop litter': 'Cleaning the litter box',
  'Clean cat litter': 'Cleaning the litter box', 'Set table': 'Setting the table',
  'Clear table': 'Clearing the table', 'Rake the leaves': 'Raking leaves',
  'Shovel snow': 'Shoveling snow', 'Bartan': 'Washing dishes', 'Kapde dhona': 'Washing clothes',
  'Hang clothes': 'Hanging laundry', 'Dry clothes': 'Drying clothes', 'Shoe polish': 'Polishing shoes',
  'Cobwebs': 'Clearing cobwebs', 'Remove cobwebs': 'Clearing cobwebs', 'Air filter': 'Cleaning air filters'
 }
};
