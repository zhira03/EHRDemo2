// Synthetic drug database with real common medications and interactions
const drugs = [
  {
    name: 'Aspirin',
    genericName: 'Acetylsalicylic acid',
    class: 'NSAID',
    sideEffects: ['Stomach upset', 'Bleeding'],
    interactions: [
      { drugName: 'Warfarin', severity: 'severe', description: 'Increased bleeding risk' },
      { drugName: 'Ibuprofen', severity: 'moderate', description: 'Increased GI side effects' }
    ],
    warnings: ['May cause stomach ulcers', 'Contraindicated in bleeding disorders']
  },
  {
    name: 'Amoxicillin',
    genericName: 'Aminopenicillin antibiotic',
    class: 'Antibiotic',
    sideEffects: ['Nausea', 'Diarrhea', 'Allergic reaction'],
    interactions: [
      { drugName: 'Warfarin', severity: 'moderate', description: 'May increase anticoagulant effect' }
    ],
    warnings: ['Use with caution in penicillin allergy patients']
  },
  {
    name: 'Warfarin',
    genericName: 'Coumarin anticoagulant',
    class: 'Anticoagulant',
    sideEffects: ['Bleeding', 'Bruising'],
    interactions: [
      { drugName: 'Aspirin', severity: 'severe', description: 'Increased bleeding risk' },
      { drugName: 'Ibuprofen', severity: 'severe', description: 'Increased bleeding risk' },
      { drugName: 'Vitamin K', severity: 'moderate', description: 'Reduces anticoagulant effect' }
    ],
    warnings: ['Regular INR monitoring required', 'Avoid NSAIDs']
  },
  {
    name: 'Ibuprofen',
    genericName: 'Propionic acid NSAID',
    class: 'NSAID',
    sideEffects: ['Stomach upset', 'Headache'],
    interactions: [
      { drugName: 'Warfarin', severity: 'severe', description: 'Increased bleeding risk' },
      { drugName: 'Aspirin', severity: 'moderate', description: 'Increased GI side effects' },
      { drugName: 'Lisinopril', severity: 'moderate', description: 'Reduced antihypertensive effect' }
    ],
    warnings: ['May increase CV risk with long term use', 'Use lowest effective dose']
  },
  {
    name: 'Metformin',
    genericName: 'Biguanide',
    class: 'Antidiabetic',
    sideEffects: ['Gastrointestinal upset', 'Metallic taste'],
    interactions: [
      { drugName: 'Contrast dye', severity: 'severe', description: 'Risk of lactic acidosis' }
    ],
    warnings: ['Requires renal function monitoring', 'Contraindicated in severe renal disease']
  },
  {
    name: 'Lisinopril',
    genericName: 'ACE inhibitor',
    class: 'Antihypertensive',
    sideEffects: ['Dry cough', 'Dizziness', 'Hyperkalemia'],
    interactions: [
      { drugName: 'Potassium supplements', severity: 'severe', description: 'Risk of hyperkalemia' },
      { drugName: 'Ibuprofen', severity: 'moderate', description: 'Reduced antihypertensive effect' },
      { drugName: 'Spironolactone', severity: 'severe', description: 'Risk of hyperkalemia' }
    ],
    warnings: ['Monitor renal function and potassium', 'Contraindicated in pregnancy']
  },
  {
    name: 'Simvastatin',
    genericName: 'HMG-CoA reductase inhibitor',
    class: 'Statin',
    sideEffects: ['Muscle pain', 'Elevated liver enzymes'],
    interactions: [
      { drugName: 'Erythromycin', severity: 'severe', description: 'Increased statin levels' },
      { drugName: 'Grapefruit juice', severity: 'moderate', description: 'Increased statin levels' }
    ],
    warnings: ['Monitor liver function', 'Report muscle pain immediately']
  },
  {
    name: 'Erythromycin',
    genericName: 'Macrolide antibiotic',
    class: 'Antibiotic',
    sideEffects: ['Nausea', 'GI upset', 'QT prolongation'],
    interactions: [
      { drugName: 'Simvastatin', severity: 'severe', description: 'Increased statin levels' },
      { drugName: 'Warfarin', severity: 'moderate', description: 'May increase anticoagulant effect' }
    ],
    warnings: ['Can cause QT prolongation', 'Use with caution in cardiac patients']
  },
  {
    name: 'Omeprazole',
    genericName: 'Proton pump inhibitor',
    class: 'Gastric protectant',
    sideEffects: ['Headache', 'Diarrhea'],
    interactions: [
      { drugName: 'Clopidogrel', severity: 'severe', description: 'Reduced antiplatelet effect' },
      { drugName: 'Methotrexate', severity: 'moderate', description: 'Increased methotrexate levels' }
    ],
    warnings: ['Long term use may affect B12 absorption', 'Monitor magnesium levels']
  },
  {
    name: 'Sertraline',
    genericName: 'SSRI antidepressant',
    class: 'Antidepressant',
    sideEffects: ['Sexual dysfunction', 'Insomnia', 'Nausea'],
    interactions: [
      { drugName: 'MAOIs', severity: 'severe', description: 'Risk of serotonin syndrome' },
      { drugName: 'Tramadol', severity: 'severe', description: 'Risk of serotonin syndrome' },
      { drugName: 'St. Johns Wort', severity: 'moderate', description: 'Risk of serotonin syndrome' }
    ],
    warnings: ['Risk of serotonin syndrome with other serotonergic drugs', 'Withdrawal symptoms possible']
  }
];

module.exports = drugs;
