export default {
 id: 'hospital_word',
 title: 'Name something in a hospital',
 icon: '🏥',
 note: 'Rooms, equipment, staff, medicines or wards.',
 common: `Doctor|Nurse|Patient|Bed|Hospital bed|Medicine|Pill|Tablet|Syringe|Injection|Needle|IV|Drip|
  Stethoscope|Thermometer|Blood pressure monitor|Bandage|Cotton|Gauze|Plaster|Cast|Crutches|Wheelchair|
  Stretcher|Ambulance|Emergency room|ER|ICU|Ward|Operation theatre|Waiting room|Reception|Pharmacy|
  Lab|X-ray|MRI|CT scan|Ultrasound|Blood test|Gloves|Mask|Surgical mask|Sanitiser|Soap|Monitor|Heart monitor|
  Oxygen|Oxygen cylinder|Oxygen mask|Surgeon|Report|Prescription`,
 uncommon: `Gurney|Defibrillator|ECG|Ventilator|Saline|Glucose|Antibiotic|Painkiller|Anaesthesia|Scalpel|
  Forceps|Scissors|Tweezers|Clamp|Stitches|Sutures|Catheter|Cannula|Specimen cup|Urine sample|Blood bag|
  Blood bank|Donor|Scrubs|Lab coat|White coat|Apron|Glove box|Sharps bin|Biohazard bag|Cotton swab|Alcohol pad|
  Splint|Sling|Neck brace|Walking frame|Walker|Bedpan|Urinal|Call button|IV stand|IV pole|Infusion pump|
  Pulse oximeter|Otoscope|Ophthalmoscope|Reflex hammer|Tongue depressor|Scale|Weighing scale|Height chart|
  Eye chart|Snellen chart|Maternity ward|Paediatric ward|OPD|Casualty|Trauma centre|Morgue|Mortuary|
  Chapel|Cafeteria|Canteen|Visitor|Visiting hours|Discharge summary|Medical file|Clipboard|Chart`,
 rare: `Tourniquet|Sphygmomanometer|Nebuliser|Inhaler|Spirometer|Endoscope|Colonoscopy|Laparoscope|Dialysis machine|
  Pacemaker|Stent|Prosthesis|Implant|Autoclave|Steriliser|Incubator|NICU|PICU|CCU|Recovery room|Post-op|
  Pre-op|Triage|Resuscitation|Crash cart|Code blue|Gown|Hospital gown|Surgical cap|Shoe covers|Face shield|
  Goggles|Beeper|Pager|ID badge|Radiologist|Anaesthesiologist|Pathologist|Pharmacist|Physiotherapist|
  Orderly|Ward boy|Matron|Resident|Intern|Consultant|Specialist|Cardiologist|Neurologist|Orthopaedic|
  Dermatologist|Gynaecologist|Obstetrician|Oncologist|Psychiatrist|Dentist|Optometrist|Sonographer|
  Phlebotomist|Technician|Biopsy|Pathology|Histology|Microscope|Centrifuge|Petri dish|Test tube|Pipette|
  Swab|Culture|Blood smear|Transfusion|Plasma|Platelets|Red blood cells`,
 deep: `Ambu bag|Bag valve mask|Laryngoscope|Endotracheal tube|ET tube|Tracheostomy tube|Chest tube|Drain|
  Jackson-Pratt drain|Nasogastric tube|NG tube|Foley catheter|Central line|PICC line|Port-a-cath|Arterial line|
  Swan-Ganz catheter|Telemetry|Capnography|EtCO2|Bispectral index|Syringe pump|PCA pump|Feeding pump|
  Enteral nutrition|TPN|Total parenteral nutrition|Bovie|Electrocautery|Diathermy|Suction machine|Yankauer|
  Retractor|Hemostat|Kelly clamp|Mosquito clamp|Needle holder|Mayo stand|Surgical drape|Fenestrated drape|
  Bair hugger|Warming blanket|Phototherapy|Bili light|Apgar score|Fetal monitor|Tocometer|Doppler|
  Colposcope|Speculum|Pap smear|Mammogram|DEXA scan|PET scan|SPECT|Angiogram|Angioplasty|Fluoroscopy|
  C-arm|Gamma knife|Linear accelerator|Linac|Brachytherapy|Lithotripsy|Cryotherapy|Hyperbaric chamber|
  Morgue drawer|Cadaver|Autopsy table|Bone saw|Trocar|Bone marrow needle|Lumbar puncture|Spinal tap|
  Epidural|Nerve block|Tourniquet cuff|Esmarch bandage|Plaster saw|Cast saw|Oscillating saw`,
 aliases: {
  'Docs': 'Doctor', 'Physician': 'Doctor', 'Nurses': 'Nurse', 'Patients': 'Patient', 'Beds': 'Bed',
  'Meds': 'Medicine', 'Medication': 'Medicine', 'Drugs': 'Medicine', 'Pills': 'Pill', 'Tablets': 'Tablet',
  'Capsule': 'Pill', 'Shot': 'Injection', 'Jab': 'Injection', 'Vaccine': 'Injection', 'IV drip': 'Drip',
  'Saline drip': 'Saline', 'Intravenous': 'IV', 'BP machine': 'Blood pressure monitor',
  'BP monitor': 'Blood pressure monitor', 'BP cuff': 'Sphygmomanometer', 'Steth': 'Stethoscope',
  'Band-aid': 'Bandage', 'Bandaid': 'Bandage', 'Cotton wool': 'Cotton', 'Cotton ball': 'Cotton',
  'Plaster cast': 'Cast', 'Walking stick': 'Crutches', 'Crutch': 'Crutches', 'Wheel chair': 'Wheelchair',
  'Operating room': 'Operation theatre', 'OR': 'Operation theatre', 'OT': 'Operation theatre',
  'Operating theatre': 'Operation theatre', 'Operating theater': 'Operation theatre', 'Operation theater': 'Operation theatre',
  'A&E': 'Emergency room', 'Emergency department': 'Emergency room', 'ED': 'Emergency room',
  'Intensive care unit': 'ICU', 'Neonatal ICU': 'NICU', 'Pediatric ICU': 'PICU', 'Coronary care unit': 'CCU',
  'Outpatient department': 'OPD', 'Chemist': 'Pharmacy', 'Dispensary': 'Pharmacy', 'Medical store': 'Pharmacy',
  'Laboratory': 'Lab', 'Pathology lab': 'Lab', 'Xray': 'X-ray', 'Radiograph': 'X-ray',
  'CAT scan': 'CT scan', 'Sonography': 'Ultrasound', 'ECG machine': 'ECG', 'EKG': 'ECG', 'Electrocardiogram': 'ECG',
  'Heart rate monitor': 'Heart monitor', 'Cardiac monitor': 'Heart monitor', 'Pulse ox': 'Pulse oximeter',
  'Oximeter': 'Pulse oximeter', 'Oxygen tank': 'Oxygen cylinder', 'O2 cylinder': 'Oxygen cylinder',
  'Vent': 'Ventilator', 'Respirator': 'Ventilator', 'Defib': 'Defibrillator', 'AED': 'Defibrillator',
  'Sanitizer': 'Sanitiser', 'Hand sanitiser': 'Sanitiser', 'Hand sanitizer': 'Sanitiser',
  'Face mask': 'Surgical mask', 'N95': 'Mask', 'Doctor coat': 'Lab coat', 'Doctors coat': 'Lab coat',
  'Trolley': 'Gurney', 'Hospital trolley': 'Gurney', 'Sharps container': 'Sharps bin',
  'IV bag': 'Saline', 'Dextrose': 'Glucose', 'Anesthesia': 'Anaesthesia', 'Anesthesiologist': 'Anaesthesiologist',
  'Nebulizer': 'Nebuliser', 'Sterilizer': 'Steriliser', 'Cervical collar': 'Neck brace',
  'Orthopedic': 'Orthopaedic', 'Gynecologist': 'Gynaecologist', 'Pediatric ward': 'Paediatric ward',
  'Children ward': 'Paediatric ward', 'Trauma center': 'Trauma centre', 'Dead body': 'Cadaver',
  'Post-mortem': 'Autopsy table', 'Medical report': 'Report', 'Lab report': 'Report', 'Rx': 'Prescription',
  'Patient chart': 'Chart', 'Test results': 'Report', 'Zimmer frame': 'Walking frame', 'Rollator': 'Walker'
 }
};
