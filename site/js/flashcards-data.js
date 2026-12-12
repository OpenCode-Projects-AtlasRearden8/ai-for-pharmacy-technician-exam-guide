(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.PharmFlashcards = factory();
  }
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  var systems = [
    "Cardiovascular",
    "Diabetes and endocrine",
    "Anti-infectives",
    "Pain and inflammation",
    "Mental health",
    "GI and respiratory",
    "Other"
  ];

  var cards = [
    {
      id: "statin",
      system: "Cardiovascular",
      className: "HMG-CoA reductase inhibitor (statin)",
      examples: "atorvastatin, simvastatin",
      use: "High cholesterol",
      point: "Report unexplained muscle pain or weakness. Some statins have grapefruit interactions.",
      monitoring: "Lipids and liver tests as directed; confirm the specific product's instructions."
    },
    {
      id: "ace-inhibitor",
      system: "Cardiovascular",
      className: "ACE inhibitor",
      examples: "lisinopril, enalapril",
      use: "High blood pressure and heart failure",
      point: "A dry cough or swelling of the lips or tongue should be reported. Refer to the pharmacist.",
      monitoring: "Blood pressure, potassium, and kidney function; avoid in pregnancy."
    },
    {
      id: "arb",
      system: "Cardiovascular",
      className: "Angiotensin II receptor blocker (ARB)",
      examples: "losartan, valsartan",
      use: "High blood pressure and heart failure",
      point: "Less cough than ACE inhibitors, but swelling and high potassium can still occur.",
      monitoring: "Blood pressure, potassium, and kidney function; avoid in pregnancy."
    },
    {
      id: "beta-blocker",
      system: "Cardiovascular",
      className: "Beta blocker",
      examples: "metoprolol, carvedilol",
      use: "High blood pressure, heart failure, and heart rate control",
      point: "May cause fatigue, dizziness, or a slow heartbeat. Do not stop abruptly without the prescriber's direction.",
      monitoring: "Heart rate and blood pressure."
    },
    {
      id: "ccb-dhp",
      system: "Cardiovascular",
      className: "Dihydropyridine calcium channel blocker",
      examples: "amlodipine, nifedipine",
      use: "High blood pressure",
      point: "Ankle swelling is a common class effect. Report bothersome swelling to the pharmacist.",
      monitoring: "Blood pressure and symptoms."
    },
    {
      id: "ccb-nondhp",
      system: "Cardiovascular",
      className: "Non-dihydropyridine calcium channel blocker",
      examples: "diltiazem, verapamil",
      use: "High blood pressure and heart rate control",
      point: "Constipation and slow heart rate can occur. Grapefruit interactions are possible.",
      monitoring: "Heart rate, blood pressure, and bowel habits."
    },
    {
      id: "loop-diuretic",
      system: "Cardiovascular",
      className: "Loop diuretic",
      examples: "furosemide",
      use: "Edema and heart failure",
      point: "May cause dehydration and low potassium. Often taken earlier in the day because of urination.",
      monitoring: "Potassium, kidney function, weight, and blood pressure."
    },
    {
      id: "thiazide",
      system: "Cardiovascular",
      className: "Thiazide diuretic",
      examples: "hydrochlorothiazide, chlorthalidone",
      use: "High blood pressure",
      point: "Electrolyte changes and sun sensitivity can occur.",
      monitoring: "Electrolytes, uric acid, blood glucose, and blood pressure as directed."
    },
    {
      id: "ksparing",
      system: "Cardiovascular",
      className: "Potassium-sparing diuretic",
      examples: "spironolactone",
      use: "Heart failure and edema",
      point: "High potassium is a risk. Do not use potassium supplements unless prescribed.",
      monitoring: "Potassium and kidney function."
    },
    {
      id: "anticoagulant",
      system: "Cardiovascular",
      className: "Anticoagulant",
      examples: "warfarin; apixaban, rivaroxaban",
      use: "Clot prevention and treatment",
      point: "Bleeding risk. Warfarin interacts with many drugs and vitamin K; DOACs require consistent adherence.",
      monitoring: "Warfarin: INR as directed. DOACs: kidney function and adherence; no routine INR for most DOACs."
    },
    {
      id: "antiplatelet",
      system: "Cardiovascular",
      className: "Antiplatelet",
      examples: "aspirin, clopidogrel",
      use: "Clot prevention",
      point: "Bleeding and stomach irritation can occur. Do not stop without the prescriber's direction.",
      monitoring: "Signs of bleeding and adherence."
    },
    {
      id: "ssri",
      system: "Mental health",
      className: "Selective serotonin reuptake inhibitor (SSRI)",
      examples: "sertraline, fluoxetine",
      use: "Depression and anxiety",
      point: "Full effect can take weeks. Do not stop abruptly. Report severe agitation, fever, or unusual muscle stiffness.",
      monitoring: "Mood, sleep, side effects, and serotonin syndrome warning signs."
    },
    {
      id: "snri",
      system: "Mental health",
      className: "Serotonin-norepinephrine reuptake inhibitor (SNRI)",
      examples: "duloxetine, venlafaxine",
      use: "Depression, anxiety, and some pain conditions",
      point: "Do not stop abruptly. Blood pressure and discontinuation symptoms matter.",
      monitoring: "Blood pressure, mood, and side effects."
    },
    {
      id: "benzodiazepine",
      system: "Mental health",
      className: "Benzodiazepine",
      examples: "lorazepam, alprazolam",
      use: "Anxiety, seizure disorders, and muscle spasm",
      point: "Sedation, falls, and dependence are risks. Avoid alcohol. Do not stop abruptly.",
      monitoring: "Sedation, balance, and signs of misuse or withdrawal."
    },
    {
      id: "atypical-antipsychotic",
      system: "Mental health",
      className: "Atypical antipsychotic",
      examples: "quetiapine, risperidone",
      use: "Schizophrenia and bipolar disorder",
      point: "Sedation and movement effects can occur. Metabolic changes are a long-term concern.",
      monitoring: "Weight, blood glucose, lipids, blood pressure, and movement symptoms."
    },
    {
      id: "metformin",
      system: "Diabetes and endocrine",
      className: "Biguanide",
      examples: "metformin",
      use: "Type 2 diabetes",
      point: "Take with meals to reduce stomach upset. Report unusual fatigue or breathing problems.",
      monitoring: "Kidney function, vitamin B12 with long use, and rare lactic acidosis risk."
    },
    {
      id: "sulfonylurea",
      system: "Diabetes and endocrine",
      className: "Sulfonylurea",
      examples: "glipizide, glimepiride",
      use: "Type 2 diabetes",
      point: "Low blood sugar and weight gain are risks. Often taken before meals.",
      monitoring: "Blood glucose and symptoms of hypoglycemia."
    },
    {
      id: "insulin",
      system: "Diabetes and endocrine",
      className: "Insulin",
      examples: "lispro, regular, NPH, glargine",
      use: "Diabetes",
      point: "Low blood sugar is the major risk. Rotate injection sites and follow the specific product's storage and timing instructions.",
      monitoring: "Blood glucose, injection sites, and hypoglycemia symptoms."
    },
    {
      id: "glp1",
      system: "Diabetes and endocrine",
      className: "GLP-1 receptor agonist",
      examples: "semaglutide, dulaglutide",
      use: "Type 2 diabetes; some products are also used for weight management",
      point: "Nausea, vomiting, and reduced appetite are common. Report severe abdominal pain.",
      monitoring: "Hydration, gastrointestinal symptoms, weight, and blood glucose as directed."
    },
    {
      id: "sglt2",
      system: "Diabetes and endocrine",
      className: "SGLT2 inhibitor",
      examples: "empagliflozin, dapagliflozin",
      use: "Type 2 diabetes; some agents for heart failure or kidney protection",
      point: "Genital infections and dehydration can occur. Rare euglycemic ketoacidosis is a serious warning.",
      monitoring: "Kidney function, hydration, and sick-day guidance."
    },
    {
      id: "ppi",
      system: "GI and respiratory",
      className: "Proton pump inhibitor",
      examples: "omeprazole, pantoprazole",
      use: "Acid-related conditions",
      point: "Often taken before a meal. It is not for immediate heartburn relief.",
      monitoring: "Long-term risks include low magnesium and B12, fractures, and certain infections."
    },
    {
      id: "h2ra",
      system: "GI and respiratory",
      className: "H2 receptor antagonist",
      examples: "famotidine",
      use: "Acid-related conditions",
      point: "Headache can occur. Dose adjustment may be needed in kidney impairment.",
      monitoring: "Symptoms, kidney function, and unusual confusion in older adults."
    },
    {
      id: "antacid",
      system: "GI and respiratory",
      className: "Antacid",
      examples: "calcium carbonate; aluminum and magnesium products",
      use: "Heartburn",
      point: "May cause constipation or diarrhea depending on the product. Separate from other medicines as directed.",
      monitoring: "Bowel changes and interactions with other medicines."
    },
    {
      id: "laxative",
      system: "GI and respiratory",
      className: "Laxative",
      examples: "polyethylene glycol, senna, docusate",
      use: "Constipation",
      point: "Hydration matters. Do not use for undiagnosed severe abdominal pain.",
      monitoring: "Bowel response, hydration, and overuse."
    },
    {
      id: "opioid",
      system: "Pain and inflammation",
      className: "Opioid analgesic",
      examples: "oxycodone, hydrocodone",
      use: "Pain relief",
      point: "Constipation, sedation, and respiratory depression are risks. Avoid alcohol and secure the medicine.",
      monitoring: "Sedation, breathing, constipation, and signs of misuse; naloxone counseling as appropriate."
    },
    {
      id: "nsaid",
      system: "Pain and inflammation",
      className: "Nonsteroidal anti-inflammatory drug (NSAID)",
      examples: "ibuprofen, naproxen",
      use: "Pain, inflammation, and fever",
      point: "Stomach bleeding, kidney effects, and cardiovascular risk can occur. Take with food.",
      monitoring: "Stomach symptoms, blood pressure, kidney function, and interactions."
    },
    {
      id: "acetaminophen",
      system: "Pain and inflammation",
      className: "Analgesic and antipyretic",
      examples: "acetaminophen",
      use: "Pain and fever",
      point: "Too much can injure the liver. Check combination products for duplicate acetaminophen.",
      monitoring: "Total daily amount from all products and signs of liver injury."
    },
    {
      id: "corticosteroid",
      system: "Pain and inflammation",
      className: "Corticosteroid",
      examples: "prednisone",
      use: "Inflammation and immune conditions",
      point: "Take with food. Increased blood sugar, insomnia, and infection risk can occur.",
      monitoring: "Blood sugar, blood pressure, mood, and infection signs; long courses may need a taper."
    },
    {
      id: "antihistamine-1",
      system: "Other",
      className: "First-generation antihistamine",
      examples: "diphenhydramine",
      use: "Allergy and sometimes sleep",
      point: "Sedation and anticholinergic effects are common. Avoid alcohol and use caution in older adults.",
      monitoring: "Drowsiness, confusion, dry mouth, and urinary retention."
    },
    {
      id: "antihistamine-2",
      system: "Other",
      className: "Second-generation antihistamine",
      examples: "cetirizine, loratadine, fexofenadine",
      use: "Allergy",
      point: "Less sedation for most people, but individual response varies.",
      monitoring: "Drowsiness and interactions with other medicines."
    },
    {
      id: "decongestant",
      system: "Other",
      className: "Decongestant",
      examples: "pseudoephedrine, phenylephrine",
      use: "Nasal congestion",
      point: "Can raise blood pressure and cause insomnia. Pseudoephedrine is kept behind the counter with identification and quantity rules.",
      monitoring: "Blood pressure, heart rate, and sleep."
    },
    {
      id: "macrolide",
      system: "Anti-infectives",
      className: "Macrolide antibiotic",
      examples: "azithromycin, clarithromycin",
      use: "Bacterial infections",
      point: "Stomach upset is common. QT prolongation and drug interactions are possible.",
      monitoring: "Symptoms, heart rhythm risk, and interactions; clarithromycin has many interactions."
    },
    {
      id: "penicillin",
      system: "Anti-infectives",
      className: "Penicillin antibiotic",
      examples: "amoxicillin",
      use: "Bacterial infections",
      point: "Rash, diarrhea, and allergy can occur. Complete the prescribed course.",
      monitoring: "Allergy history and signs of a severe reaction."
    },
    {
      id: "cephalosporin",
      system: "Anti-infectives",
      className: "Cephalosporin antibiotic",
      examples: "cephalexin, cefdinir",
      use: "Bacterial infections",
      point: "Rash and diarrhea can occur. Allergy cross-reactivity with penicillins is possible but often low.",
      monitoring: "Allergy history and symptoms."
    },
    {
      id: "fluoroquinolone",
      system: "Anti-infectives",
      className: "Fluoroquinolone antibiotic",
      examples: "ciprofloxacin, levofloxacin",
      use: "Bacterial infections",
      point: "Tendon rupture, QT prolongation, and sun sensitivity are warnings. Separate from calcium, iron, magnesium, and antacids as directed.",
      monitoring: "Tendon symptoms, heart rhythm risk, and hydration."
    },
    {
      id: "tetracycline",
      system: "Anti-infectives",
      className: "Tetracycline antibiotic",
      examples: "doxycycline",
      use: "Bacterial infections and acne",
      point: "Sun sensitivity and esophagus irritation can occur. Take with water and stay upright as directed.",
      monitoring: "Photosensitivity, stomach symptoms, and interactions with dairy, antacids, and iron."
    },
    {
      id: "sulfonamide",
      system: "Anti-infectives",
      className: "Sulfonamide antibiotic",
      examples: "trimethoprim-sulfamethoxazole",
      use: "Bacterial infections",
      point: "Rash, sun sensitivity, high potassium, and many interactions are possible. Hydration matters.",
      monitoring: "Potassium, kidney function, blood counts, and allergy signs."
    },
    {
      id: "azole",
      system: "Anti-infectives",
      className: "Azole antifungal",
      examples: "fluconazole",
      use: "Fungal infections",
      point: "Liver effects and many drug interactions are possible.",
      monitoring: "Liver symptoms and interacting medicines."
    },
    {
      id: "antiviral",
      system: "Anti-infectives",
      className: "Antiviral",
      examples: "acyclovir, oseltamivir",
      use: "Viral infections",
      point: "Acyclovir requires hydration and kidney attention; oseltamivir can cause nausea. Timing matters for influenza treatment.",
      monitoring: "Hydration, kidney function, and stomach symptoms."
    },
    {
      id: "saba",
      system: "GI and respiratory",
      className: "Short-acting beta agonist",
      examples: "albuterol",
      use: "Asthma rescue",
      point: "Tremor and a fast heartbeat can occur. This is a rescue inhaler; frequent use may signal poor control.",
      monitoring: "Reliever use, symptoms, and heart rate."
    },
    {
      id: "ics",
      system: "GI and respiratory",
      className: "Inhaled corticosteroid",
      examples: "fluticasone, budesonide",
      use: "Asthma controller",
      point: "Rinse the mouth after use. Take regularly as prescribed; it is not a rescue inhaler.",
      monitoring: "Adherence, mouth symptoms, and asthma control."
    },
    {
      id: "levothyroxine",
      system: "Diabetes and endocrine",
      className: "Thyroid hormone",
      examples: "levothyroxine",
      use: "Hypothyroidism",
      point: "Take consistently on an empty stomach. Separate calcium, iron, and antacids as directed.",
      monitoring: "Thyroid tests and symptoms."
    },
    {
      id: "bisphosphonate",
      system: "Other",
      className: "Bisphosphonate",
      examples: "alendronate",
      use: "Osteoporosis",
      point: "Take with a full glass of water, stay upright for 30 minutes, and take on an empty stomach.",
      monitoring: "Esophagus symptoms and bone health as directed."
    },
    {
      id: "alpha1",
      system: "Other",
      className: "Alpha-1 blocker",
      examples: "tamsulosin",
      use: "Urinary symptoms from prostate enlargement",
      point: "Dizziness and low blood pressure can occur, especially with the first dose. Report eye surgery history.",
      monitoring: "Blood pressure, dizziness, and eye symptoms."
    },
    {
      id: "cholinesterase",
      system: "Other",
      className: "Cholinesterase inhibitor",
      examples: "donepezil",
      use: "Alzheimer's disease symptoms",
      point: "Stomach upset and slow heart rate can occur. Often taken at bedtime.",
      monitoring: "Heart rate, stomach symptoms, and weight."
    },
    {
      id: "leukotriene",
      system: "GI and respiratory",
      className: "Leukotriene modifier",
      examples: "montelukast",
      use: "Asthma and allergic rhinitis",
      point: "Neuropsychiatric effects are a warning. It is not a rescue inhaler.",
      monitoring: "Mood, sleep, and asthma control."
    },
    {
      id: "allopurinol",
      system: "Other",
      className: "Gout therapy",
      examples: "allopurinol",
      use: "Gout prevention",
      point: "Rash and serious hypersensitivity can occur. Take with food and report a rash promptly.",
      monitoring: "Rash, kidney function, and uric acid as directed."
    },
    {
      id: "contraceptive",
      system: "Other",
      className: "Combination contraceptive",
      examples: "ethinyl estradiol and levonorgestrel products",
      use: "Pregnancy prevention",
      point: "Adherence matters. Blood clot risk and drug interactions should be discussed with the prescriber.",
      monitoring: "Adherence, blood pressure, and warning signs of clots."
    }
  ];

  function getSystems() {
    return systems.slice();
  }

  function getCards(system) {
    if (!system || system === "all") {
      return cards.slice();
    }
    return cards.filter(function (card) {
      return card.system === system;
    });
  }

  return {
    systems: systems,
    cards: cards,
    getSystems: getSystems,
    getCards: getCards
  };
});
