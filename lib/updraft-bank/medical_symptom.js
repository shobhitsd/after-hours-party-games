export default {
 id: 'medical_symptom',
 title: 'Name an illness, injury or symptom',
 icon: '🤒',
 note: 'Fevers, aches, fractures, chronic conditions or signs.',
 common: `Fever|Cough|Cold|Flu|Headache|Stomach ache|Sore throat|Runny nose|Sneezing|Vomiting|Nausea|Diarrhoea|
  Pain|Back pain|Chest pain|Toothache|Earache|Rash|Itching|Swelling|Bruise|Cut|Burn|Fracture|Sprain|
  Broken bone|Bleeding|Dizziness|Fatigue|Weakness|Asthma|Diabetes|Allergy|Migraine|Infection|Malaria|Dengue|
  Typhoid|Jaundice|Chickenpox|Measles|COVID-19|Cancer|Heart attack|Stroke|High blood pressure|Chills`,
 uncommon: `Sinusitis|Bronchitis|Pneumonia|Tuberculosis|TB|Cholera|Hepatitis|Polio|Rabies|Tetanus|Mumps|Rubella|
  Whooping cough|Diphtheria|Meningitis|Appendicitis|Ulcer|Gastritis|Acidity|Heartburn|Acid reflux|Indigestion|
  Constipation|Bloating|Dehydration|Sunstroke|Heat stroke|Hypothermia|Frostbite|Concussion|Whiplash|Dislocation|
  Torn ligament|Muscle cramp|Cramp|Strain|Blister|Splinter|Sting|Bite|Sunburn|Eczema|Psoriasis|Hives|Acne|
  Ringworm|Fungal infection|Conjunctivitis|Pink eye|Cataract|Glaucoma|Vertigo|Tinnitus|Insomnia|Anxiety|
  Depression|Epilepsy|Seizure|Parkinson's|Alzheimer's|Arthritis|Osteoporosis|Gout|Anaemia|Thyroid|PCOS|
  Kidney stone|Gallstone|UTI|Hernia|Piles|Haemorrhoids|Fainting|Shortness of breath|Wheezing|Palpitations`,
 rare: `Chikungunya|Zika|Ebola|Yellow fever|Swine flu|Bird flu|Monkeypox|Mpox|Smallpox|Plague|Leprosy|Anthrax|
  Botulism|Lyme disease|West Nile|Filariasis|Elephantiasis|Kala-azar|Amoebiasis|Dysentery|Giardiasis|
  Sepsis|Septicaemia|Gangrene|Cellulitis|Abscess|Boil|Carbuncle|Impetigo|Shingles|Herpes|Wart|Scabies|
  Lice|Alopecia|Vitiligo|Rosacea|Melanoma|Leukaemia|Lymphoma|Sarcoma|Carcinoma|Tumour|Cyst|Polyp|Fibroid|
  Endometriosis|Preeclampsia|Eclampsia|Ectopic pregnancy|Miscarriage|Celiac disease|Crohn's disease|Colitis|
  IBS|Diverticulitis|Pancreatitis|Cirrhosis|Fatty liver|Nephritis|Dialysis|Uraemia|Oedema|Edema|Cyanosis|
  Hyperthermia|Anaphylaxis|Shock|Coma|Delirium|Hallucination|Amnesia|Aphasia|Paralysis|Palsy|
  Bell's palsy|Sciatica|Carpal tunnel|Tendinitis|Bursitis|Plantar fasciitis|Scoliosis|Kyphosis|Slipped disc`,
 deep: `Myocardial infarction|Angina|Arrhythmia|Atrial fibrillation|Bradycardia|Tachycardia|Endocarditis|Pericarditis|
  Myocarditis|Aneurysm|Deep vein thrombosis|DVT|Pulmonary embolism|Embolism|Thrombosis|Atherosclerosis|
  Hypotension|Haemophilia|Thalassaemia|Sickle cell|Thrombocytopenia|Neutropenia|Pancytopenia|
  Hodgkin lymphoma|Multiple myeloma|Glioblastoma|Mesothelioma|Neuroblastoma|Retinoblastoma|Autoimmune|
  Lupus|SLE|Rheumatoid arthritis|Ankylosing spondylitis|Multiple sclerosis|ALS|Myasthenia gravis|Guillain-Barré|
  Huntington's|Tay-Sachs|Cystic fibrosis|Down syndrome|Marfan syndrome|Ehlers-Danlos|Turner syndrome|
  Klinefelter|Phenylketonuria|PKU|Haemochromatosis|Wilson's disease|Addison's disease|Cushing's syndrome|
  Graves' disease|Hashimoto's|Hyperthyroidism|Hypothyroidism|Acromegaly|Gigantism|Pheochromocytoma|
  Dyspnoea|Orthopnoea|Apnoea|Sleep apnoea|Haemoptysis|Epistaxis|Haematemesis|Melaena|Haematuria|Dysuria|
  Polyuria|Polydipsia|Dysphagia|Odynophagia|Aphonia|Dysarthria|Ataxia|Nystagmus|Diplopia|Photophobia|
  Anosmia|Ageusia|Paraesthesia|Neuropathy|Neuralgia|Trigeminal neuralgia|Fibromyalgia|Chronic fatigue`,
 aliases: {
  'Common cold': 'Cold', 'Influenza': 'Flu', 'High fever': 'Fever', 'Temperature': 'Fever',
  'Head ache': 'Headache', 'Stomachache': 'Stomach ache', 'Belly ache': 'Stomach ache', 'Tummy ache': 'Stomach ache',
  'Abdominal pain': 'Stomach ache', 'Throat pain': 'Sore throat', 'Stuffy nose': 'Runny nose', 'Blocked nose': 'Runny nose',
  'Sneeze': 'Sneezing', 'Puking': 'Vomiting', 'Throw up': 'Vomiting', 'Throwing up': 'Vomiting',
  'Diarrhea': 'Diarrhoea', 'Loose motion': 'Diarrhoea', 'Loose motions': 'Diarrhoea', 'Upset stomach': 'Indigestion',
  'Backache': 'Back pain', 'Tooth ache': 'Toothache', 'Ear ache': 'Earache', 'Itch': 'Itching', 'Itchy skin': 'Itching',
  'Swollen': 'Swelling', 'Contusion': 'Bruise', 'Broken arm': 'Broken bone', 'Broken leg': 'Broken bone',
  'Bone fracture': 'Fracture', 'Blood': 'Bleeding', 'Haemorrhage': 'Bleeding', 'Hemorrhage': 'Bleeding',
  'Dizzy': 'Dizziness', 'Lightheadedness': 'Dizziness', 'Tiredness': 'Fatigue', 'Exhaustion': 'Fatigue',
  'Blood pressure': 'High blood pressure', 'BP': 'High blood pressure', 'Hypertension': 'High blood pressure',
  'Diabetes mellitus': 'Diabetes', 'Sugar': 'Diabetes', 'Covid': 'COVID-19', 'Coronavirus': 'COVID-19',
  'Chicken pox': 'Chickenpox', 'Varicella': 'Chickenpox', 'Small pox': 'Smallpox', 'Pertussis': 'Whooping cough',
  'GERD': 'Acid reflux', 'Gas': 'Acidity', 'Gastric': 'Gastritis', 'Heatstroke': 'Heat stroke',
  'Anemia': 'Anaemia', 'Low haemoglobin': 'Anaemia', 'Hemorrhoids': 'Haemorrhoids', 'Ringing in ears': 'Tinnitus',
  'Sleeplessness': 'Insomnia', 'Faint': 'Fainting', 'Syncope': 'Fainting', 'Blackout': 'Fainting',
  'Breathlessness': 'Shortness of breath', 'Dyspnea': 'Dyspnoea', 'Apnea': 'Apnoea', 'Sleep apnea': 'Sleep apnoea',
  'Nosebleed': 'Epistaxis', 'Nose bleed': 'Epistaxis', 'Nose bleeding': 'Epistaxis',
  'Coughing up blood': 'Haemoptysis', 'Pleurisy': 'Pneumonia', 'Lockjaw': 'Tetanus',
  'Shingles rash': 'Shingles', 'Herpes zoster': 'Shingles', 'Tumor': 'Tumour', 'Leukemia': 'Leukaemia',
  'Septicemia': 'Septicaemia', 'Blood poisoning': 'Sepsis', 'Oedema': 'Oedema', 'Water retention': 'Oedema',
  'Parkinsons': "Parkinson's", 'Alzheimers': "Alzheimer's", 'Crohns': "Crohn's disease", 'Bells palsy': "Bell's palsy",
  'Irritable bowel syndrome': 'IBS', 'Urinary tract infection': 'UTI', 'Kidney stones': 'Kidney stone',
  'Gallstones': 'Gallstone', 'Herniated disc': 'Slipped disc', 'Disc prolapse': 'Slipped disc',
  'Muscle strain': 'Strain', 'Muscle pull': 'Strain', 'Charley horse': 'Muscle cramp', 'Cramps': 'Cramp',
  'Allergic reaction': 'Allergy', 'Food poisoning': 'Vomiting', 'Madras eye': 'Conjunctivitis',
  'Peeing pain': 'Dysuria', 'Loss of smell': 'Anosmia', 'Loss of taste': 'Ageusia', 'Double vision': 'Diplopia',
  'Pins and needles': 'Paraesthesia', 'Numbness': 'Paraesthesia', 'Thalassemia': 'Thalassaemia',
  'Hemophilia': 'Haemophilia', 'Sickle cell anemia': 'Sickle cell', 'Lou Gehrig disease': 'ALS',
  'Guillain Barre': 'Guillain-Barré', 'Myocardial infarct': 'Heart attack', 'Cardiac arrest': 'Heart attack',
  'Brain stroke': 'Stroke', 'Fits': 'Seizure', 'Convulsions': 'Seizure'
 }
};
