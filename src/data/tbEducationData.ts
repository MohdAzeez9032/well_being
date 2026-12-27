import { Language } from '../i18n/translations';

export interface TbLesson {
  id: string;
  section: 'basics' | 'transmission' | 'symptoms' | 'prevention' | 'stigma' | 'programmes';
  title: string;
  summary: string;
  estimatedReadTime: string;
  reviewedDate: string;
  source: {
    name: string;
    organization: string;
    url: string;
  };
  content: {
    intro: string;
    keyPoints: string[];
    deepDive?: {
      subtitle: string;
      description: string;
      tableData?: { col1: string; col2: string; col3: string }[];
      bulletList?: string[];
    };
    takeaway: string;
  };
  disclaimer: string;
}

export const tbLessonsEn: TbLesson[] = [
  {
    id: 'tb-basics',
    section: 'basics',
    title: 'Tuberculosis Basics: Pathogen, Biology, and Latent vs. Active TB',
    summary: 'What tuberculosis is, the difference between latent infection and active disease, and curability.',
    estimatedReadTime: '4 min read',
    reviewedDate: 'November 2026',
    source: {
      name: 'WHO Global Tuberculosis Report & Central TB Division Guidelines',
      organization: 'World Health Organization & Central TB Division, MoHFW India',
      url: 'https://www.who.int/news-room/fact-sheets/detail/tuberculosis',
    },
    content: {
      intro: 'Tuberculosis (TB) is a serious, infectious bacterial disease caused by Mycobacterium tuberculosis. Although it predominantly affects the lungs (pulmonary TB), it can also attack other anatomical systems (extrapulmonary TB). Crucially, drug-susceptible TB is completely curable with timely medical treatment.',
      keyPoints: [
        'Latent TB Infection (LTBI): The immune system walls off the bacteria, keeping them inactive. The person has NO symptoms, cannot spread TB to others, and has a normal chest X-ray. Around a quarter of the world’s population has latent TB.',
        'Active TB Disease: The immune system fails to contain the bacteria, allowing them to multiply. The individual develops clinical symptoms (cough, fever, weight loss) and can transmit airborne bacteria to others if the disease is pulmonary.',
        'Extrapulmonary TB: Occurs when TB bacteria infect lymph nodes, pleura, spine and joints (Pott’s disease), kidneys, or the brain (TB meningitis). Extrapulmonary TB is generally not contagious unless paired with pulmonary infection.',
        'Curability: Active, drug-sensitive TB is curable with a standard 6-month combination course of antibiotics. Treatment must be completed in full under clinical supervision.',
      ],
      deepDive: {
        subtitle: 'Latent TB Infection vs. Active TB Disease',
        description: 'Key physiological and clinical distinctions established by the Central TB Division, MoHFW:',
        tableData: [
          { col1: 'Bacterial State', col2: 'Dormant, contained by immune cells', col3: 'Active and multiplying in tissue' },
          { col1: 'Clinical Symptoms', col2: 'None (person feels completely healthy)', col3: 'Cough, fever, night sweats, weight loss' },
          { col1: 'Infectiousness', col2: 'Cannot spread TB to others', col3: 'Can transmit airborne droplets to others' },
          { col1: 'Sputum Smear / NAAT', col2: 'Negative for acid-fast bacilli', col3: 'Positive in pulmonary TB cases' },
        ],
      },
      takeaway: 'Latent TB is not contagious; treating latent infection prevents it from ever developing into active disease, while active TB is fully curable with free government antibiotics.',
    },
    disclaimer: 'This lesson is for health literacy only. It cannot replace a clinical physical exam, tuberculin skin test (TST), or interferon-gamma release assay (IGRA).',
  },
  {
    id: 'tb-transmission',
    section: 'transmission',
    title: 'How Tuberculosis Spreads — and How It Does NOT Spread',
    summary: 'A clear, scientific breakdown of airborne aerosol transmission versus common misconceptions regarding touch, food, and surfaces.',
    estimatedReadTime: '4 min read',
    reviewedDate: 'November 2026',
    source: {
      name: 'CDC Tuberculosis Transmission Fact Sheet & WHO Infection Control',
      organization: 'Centers for Disease Control and Prevention & WHO',
      url: 'https://www.cdc.gov/tb/topic/basics/howtbspreads.htm',
    },
    content: {
      intro: 'TB is strictly an airborne infectious disease. Understanding exactly how transmission occurs helps protect households while eliminating unnecessary, hurtful social isolation.',
      keyPoints: [
        'How TB Spreads: When an individual with untreated active pulmonary TB coughs, sneezes, shouts, or sings, microscopic aerosol droplets (1 to 5 microns in size) containing bacteria are expelled into the indoor air.',
        'Inhalation: A nearby person inhales these airborne droplet nuclei into their lungs. Transmission usually requires prolonged, close indoor contact (such as living or sleeping in the same unventilated room for several weeks).',
        'Ventilation Matters: Outdoor air and well-ventilated rooms with open windows rapidly disperse and dilute droplet nuclei, drastically lowering transmission risk.',
        'Rapid Non-Infectiousness: Once an active patient starts standard, effective antibiotic treatment, their bacterial load drops rapidly, and they usually become non-infectious within 2 to 3 weeks.',
      ],
      deepDive: {
        subtitle: 'Evidence-Based Transmission Realities',
        description: 'Comparison defined by the Central TB Division to dismantle community panic and stigma:',
        tableData: [
          { col1: 'Airborne Inhalation', col2: 'YES — Prolonged close indoor breathing', col3: 'Only known route of TB transmission' },
          { col1: 'Sharing Food / Utensils', col2: 'NO — Saliva/food does not transmit TB', col3: 'Completely safe to share meals' },
          { col1: 'Touching / Shaking Hands', col2: 'NO — Not spread through skin or touch', col3: 'Touching a patient poses zero risk' },
          { col1: 'Bed Linens / Clothes / Toilets', col2: 'NO — Bacteria do not spread on surfaces', col3: 'No special separate laundry needed' },
        ],
      },
      takeaway: 'TB travels through the air, not on surfaces or plates. Good ventilation and timely treatment are the true keys to stopping transmission.',
    },
    disclaimer: 'This educational lesson does not substitute for household contact screening. If you share a home with an active TB patient, visit a government DOTS centre for free preventive screening.',
  },
  {
    id: 'tb-symptoms',
    section: 'symptoms',
    title: 'Recognizing Cardinal Symptoms: When to Seek Medical Evaluation',
    summary: 'Key symptoms of pulmonary and extrapulmonary tuberculosis that require timely diagnostic testing.',
    estimatedReadTime: '4 min read',
    reviewedDate: 'November 2026',
    source: {
      name: 'National Strategic Plan for TB Elimination & WHO Guidelines',
      organization: 'Central TB Division, MoHFW India & WHO',
      url: 'https://tbcindia.gov.in',
    },
    content: {
      intro: 'Early detection of active TB allows treatment to begin before significant lung tissue damage occurs, accelerating recovery and immediately halting disease spread.',
      keyPoints: [
        'Persistent Cough: Any cough lasting 2 or more weeks that does not respond to standard cold/allergy treatments is the cardinal sign of pulmonary TB.',
        'Hemoptysis: Coughing up blood or blood-streaked sputum. This is an urgent red-flag symptom that demands immediate emergency or clinic care.',
        'Unexplained Weight Loss: Noticeable, progressive loss of appetite and unintended weight reduction over weeks or months.',
        'Evening Low-Grade Fevers: Fevers that typically rise in late afternoon or evening, accompanied by drenching night sweats.',
        'Chronic Fatigue & Chest Pain: Persistent exhaustion and localized chest pain when taking deep breaths or coughing.',
        'Extrapulmonary Signs: Swollen, painless lymph nodes in the neck, persistent back pain with spinal stiffness, or chronic pleural pain.',
      ],
      deepDive: {
        subtitle: 'Standard Indian Government Diagnostic Pathway (Free of Cost)',
        description: 'Services provided under the National TB Elimination Programme (NTEP):',
        bulletList: [
          'Sputum Smear Microscopy: Direct microscopic examination of sputum for acid-fast bacilli (AFB).',
          'Cartridge Based Nucleic Acid Amplification Test (CBNAAT / TrueNat): High-sensitivity molecular testing that detects TB DNA and rifampicin drug resistance within 2 hours.',
          'Chest Radiograph (X-Ray): Identifies pulmonary infiltrates, cavities, and mediastinal lymphadenopathy.',
        ],
      },
      takeaway: 'If you or someone in your community has a cough lasting 2+ weeks with evening fever, do not wait. Free testing is available across all primary health centres in India.',
    },
    disclaimer: 'Symptoms like cough and fever have numerous causes. Only qualified clinicians and accredited laboratory tests can confirm or exclude active tuberculosis.',
  },
  {
    id: 'tb-prevention',
    section: 'prevention',
    title: 'Prevention, Infection Control, and Medication Adherence',
    summary: 'Environmental controls, BCG vaccination, Tuberculosis Preventive Treatment (TPT), and avoiding drug resistance.',
    estimatedReadTime: '5 min read',
    reviewedDate: 'November 2026',
    source: {
      name: 'WHO Consolidated Guidelines on Tuberculosis: Module 1 Prevention',
      organization: 'World Health Organization & Central TB Division',
      url: 'https://www.who.int/publications/i/item/9789240008908',
    },
    content: {
      intro: 'Controlling tuberculosis requires a multi-layered strategy combining environmental infection control, preventive therapy for vulnerable contacts, universal infant vaccination, and strict adherence to curative treatments.',
      keyPoints: [
        'Room Ventilation & Sunlight: Natural cross-ventilation (keeping opposing windows and doors open) dramatically reduces droplet nuclei concentration. Ultraviolet rays in natural sunlight rapidly kill TB bacteria.',
        'Cough Etiquette & Masks: Active patients wearing a simple surgical mask or covering their mouth with a tissue/elbow when coughing traps infectious droplets at the source.',
        'BCG (Bacillus Calmette-Guérin) Vaccination: Administered at birth under India’s Universal Immunization Program. It provides substantial protection to infants against life-threatening forms of pediatric TB (such as TB meningitis and disseminated miliary TB).',
        'Tuberculosis Preventive Treatment (TPT): Short-course preventive therapy (such as 3 months of once-weekly Isoniazid-Rifapentine [3HP] or 6 months of daily Isoniazid) prescribed to household contacts of active patients to destroy latent bacteria.',
        'Crucial Treatment Adherence: Patients must never stop medicines early when feeling better. Stopping antibiotics midway allows surviving bacteria to mutate into Multidrug-Resistant TB (MDR-TB).',
      ],
      deepDive: {
        subtitle: 'Understanding Drug-Resistant TB (MDR / XDR-TB)',
        description: 'Guidelines from the Central TB Division, MoHFW:',
        bulletList: [
          'Cause: Irregular medicine intake, premature treatment abandonment, or direct transmission from an untreated drug-resistant patient.',
          'Resistance: MDR-TB is resistant to both Isoniazid and Rifampicin, the two most powerful first-line antibiotics.',
          'Prevention: Complete adherence to the 6-month regimen prescribed by government DOTS centres prevents drug resistance in over 95% of cases.',
        ],
      },
      takeaway: 'Taking every dose as prescribed protects your own health, protects your family, and safeguards the entire community against drug-resistant tuberculosis.',
    },
    disclaimer: 'Never adjust or discontinue prescribed TB antibiotics without direct clinical instructions from your attending public-health clinician.',
  },
  {
    id: 'tb-stigma',
    section: 'stigma',
    title: 'Dismantling Stigma: Empathy, Dignity, and Mental Well-being',
    summary: 'Addressing social ostracization, gender disparities, mental health burdens, and workplace rights of TB patients.',
    estimatedReadTime: '4 min read',
    reviewedDate: 'November 2026',
    source: {
      name: 'Community Engagement and Stigma Reduction Framework',
      organization: 'Central TB Division, MoHFW India & Stop TB Partnership',
      url: 'https://tbcindia.gov.in',
    },
    content: {
      intro: 'Tuberculosis is a biological medical condition, not a moral failing or divine curse. Stigma, isolation, and shame are among the biggest barriers preventing symptomatic individuals from seeking testing early.',
      keyPoints: [
        'No Social Ostracization: TB patients do not need separate plates, cups, or isolated outdoor rooms. Once on treatment, patients rapidly become non-infectious.',
        'Overcoming Marriage & Gender Discrimination: Women facing TB frequently suffer severe marital abandonment and stigma. Public awareness proves that treated TB leaves no lasting reproductive impairment.',
        'Workplace & Employment Rights: Under Indian public-health regulations, TB patients cannot be fired from their jobs due to a diagnosis. With treatment, they can return to active productivity within weeks.',
        'Family & Community Support: Compassionate emotional support from family and friends drastically improves medication adherence and mental well-being.',
        'Language Matters: Public health advocates avoid stigmatizing labels like "TB suspect" or "defaulter." We say "person with presumed TB" and "person on treatment."',
      ],
      deepDive: {
        subtitle: 'Community Reintegration Principles (Stop TB Partnership)',
        description: 'Core human-rights-based public health principles:',
        bulletList: [
          'Dignity: Respecting patient confidentiality and personal dignity during testing and follow-ups.',
          'Nutritional Care: Providing dignified food support without community labeling or shaming.',
          'Peer Champions: Former TB survivors sharing their recovery stories to inspire active patients.',
        ],
      },
      takeaway: 'Compassion heals. Welcoming and supporting people affected by TB eliminates fear, encourages early testing, and builds a truly TB-free society.',
    },
    disclaimer: 'This section promotes psychological dignity and community support. It does not replace professional mental health or clinical counseling services.',
  },
  {
    id: 'tb-programmes',
    section: 'programmes',
    title: 'Indian Government TB Programmes: Free Diagnostics, DOTS, & Ni-kshay',
    summary: 'Government entitlements under the National TB Elimination Programme (NTEP), Ni-kshay Poshan Yojana DBT, and the 1800-11-6666 helpline.',
    estimatedReadTime: '5 min read',
    reviewedDate: 'November 2026',
    source: {
      name: 'National Strategic Plan for TB Elimination (NTEP) & Ni-kshay Portal',
      organization: 'Central TB Division, Ministry of Health & Family Welfare, Govt. of India',
      url: 'https://tbcindia.gov.in',
    },
    content: {
      intro: 'The Government of India has committed to ending tuberculosis through the National TB Elimination Programme (NTEP), offering free diagnostics, medicines, and direct financial nutritional support to every diagnosed patient across the nation.',
      keyPoints: [
        'Free Advanced Molecular Testing: CBNAAT (GeneXpert) and TrueNat rapid testing available free of cost at government district and sub-district health centres.',
        'Free DOTS Treatment: World-class Fixed-Dose Combination (FDC) blister packs provided at zero cost across all primary, community, and tertiary government health facilities.',
        'Ni-kshay Digital Portal: Centralized electronic surveillance registry ensuring every patient receives dedicated treatment monitoring and free medicine supplies without stockouts.',
        'Ni-kshay Poshan Yojana: Direct Benefit Transfer (DBT) deposited directly into the patient’s bank account each month of active treatment to assist with high-protein nutritional food purchase.',
        'Ni-kshay Mitra Community Initiative: Enables citizens, NGOs, and corporate partners to adopt TB patients and deliver monthly nutritional food baskets and diagnostic aid.',
        'National Toll-Free Helpline: 1800-11-6666 operates 24/7 in multiple regional languages to answer questions, report medicine issues, and locate the nearest DOTS centre.',
      ],
      deepDive: {
        subtitle: 'Government Entitlements Summary for Citizens',
        description: 'Available to all patients treated under public or notified private healthcare in India:',
        tableData: [
          { col1: 'Molecular Test (CBNAAT)', col2: 'Free of Cost (Worth ₹2,500+ private)', col3: 'Results delivered within 2–24 hours' },
          { col1: 'Full 6-Month Medicines', col2: 'Free of Cost (Govt FDC Blisters)', col3: 'Available at local Primary Health Centres' },
          { col1: 'Ni-kshay Poshan Yojana', col2: 'Direct Cash Transfer to Bank Account', col3: 'Continuous monthly financial nutrition aid' },
          { col1: 'National Helpline (1800-11-6666)', col2: 'Toll-free 24/7 Public Health Line', col3: 'Free guidance in Hindi, English & regional languages' },
        ],
      },
      takeaway: 'In India, no one has to fight TB alone. Free world-class tests, medications, and financial nutritional support are government-guaranteed rights.',
    },
    disclaimer: 'Entitlements require official notification and registration on the government Ni-kshay system. Contact the national helpline 1800-11-6666 for enrollment assistance.',
  },
];

export const tbLessonsHi: TbLesson[] = [
  {
    id: 'tb-basics',
    section: 'basics',
    title: 'क्षयरोग (टीबी) मूल बातें: रोगाणु, जैविक क्रिया और लेटेंट बनाम सक्रिय टीबी',
    summary: 'तपेदिक (टीबी) क्या है, सुप्त संक्रमण और सक्रिय रोग के बीच अंतर, तथा इसका पूर्ण इलाज।',
    estimatedReadTime: '4 मिनट का पठन',
    reviewedDate: 'नवंबर 2026',
    source: {
      name: 'डब्ल्यूएचओ वैश्विक टीबी रिपोर्ट एवं केंद्रीय टीबी प्रभाग दिशानिर्देश',
      organization: 'विश्व स्वास्थ्य संगठन और केंद्रीय टीबी प्रभाग, भारत सरकार',
      url: 'https://www.who.int/news-room/fact-sheets/detail/tuberculosis',
    },
    content: {
      intro: 'क्षयरोग (टीबी) माइकोबैक्टीरियम ट्यूबरकुलोसिस नामक बैक्टीरिया के कारण होने वाला एक संक्रामक रोग है। हालांकि यह मुख्य रूप से फेफड़ों (पल्मोनरी टीबी) को प्रभावित करता है, यह शरीर के अन्य अंगों (एक्स्ट्रा-पल्मोनरी टीबी) में भी हो सकता है। समय पर सही इलाज मिलने पर यह 100% साध्य है।',
      keyPoints: [
        'लेटेंट टीबी संक्रमण (LTBI): प्रतिरक्षा प्रणाली बैक्टीरिया को घेरकर निष्क्रिय रखती है। व्यक्ति में कोई लक्षण नहीं होते, वह दूसरों में टीबी नहीं फैला सकता और उसका चेस्ट एक्स-रे सामान्य होता है। दुनिया की लगभग एक चौथाई आबादी में लेटेंट टीबी है।',
        'सक्रिय टीबी रोग (Active TB): जब प्रतिरक्षा तंत्र बैक्टीरिया को रोकने में असमर्थ होता है और वे तेजी से बढ़ने लगते हैं। व्यक्ति में लक्षण (खांसी, बुखार, वजन घटना) प्रकट होते हैं और वह हवा के जरिए दूसरों में संक्रमण फैला सकता है।',
        'एक्स्ट्रा-पल्मोनरी टीबी: जब टीबी बैक्टीरिया लिम्फ नोड्स, रीढ़ की हड्डी (पॉट रोग), गुर्दे या मस्तिष्क (टीबी मेनिनजाइटिस) को संक्रमित करते हैं। यह आम तौर पर संक्रामक नहीं होती।',
        'पूर्ण साध्यता: नियमित रूप से 6 महीने की निर्धारित एंटीबायोटिक्स लेने से सक्रिय टीबी पूरी तरह ठीक हो जाती है।',
      ],
      deepDive: {
        subtitle: 'लेटेंट टीबी संक्रमण बनाम सक्रिय टीबी रोग',
        description: 'केंद्रीय टीबी प्रभाग (MoHFW) द्वारा निर्धारित प्रमुख अंतर:',
        tableData: [
          { col1: 'बैक्टीरिया की स्थिति', col2: 'निष्क्रिय, प्रतिरक्षा कोशिकाओं द्वारा बंद', col3: 'सक्रिय और ऊतकों में विभाजित' },
          { col1: 'नैदानिक लक्षण', col2: 'कोई नहीं (व्यक्ति पूरी तरह स्वस्थ महसूस करता है)', col3: 'खांसी, बुखार, रात में पसीना, वजन घटना' },
          { col1: 'संक्रामकता', col2: 'दूसरों में नहीं फैला सकता', col3: 'हवा के जरिए दूसरों में फैला सकता है' },
          { col1: 'बलगम जांच (NAAT)', col2: 'नेगेटिव (नकारात्मक)', col3: 'पॉजिटिव (सकारात्मक)' },
        ],
      },
      takeaway: 'लेटेंट टीबी संक्रामक नहीं है; सक्रिय टीबी का समय पर पता चलने पर सरकारी स्वास्थ्य केंद्रों में मुफ्त दवाओं से पूरा इलाज संभव है।',
    },
    disclaimer: 'यह पाठ केवल स्वास्थ्य साक्षरता के लिए है। किसी भी लक्षण पर डॉक्टर या निकटतम डॉट्स केंद्र से परामर्श लें।',
  },
  {
    id: 'tb-transmission',
    section: 'transmission',
    title: 'टीबी कैसे फैलती है — और कैसे बिल्कुल नहीं फैलती',
    summary: 'वायुजनित संक्रमण की वैज्ञानिक वास्तविकता और छूने, भोजन साझा करने से जुड़े मिथकों का समाधान।',
    estimatedReadTime: '4 मिनट का पठन',
    reviewedDate: 'नवंबर 2026',
    source: {
      name: 'सीडीसी टीबी संचरण तथ्य पत्रक एवं डब्ल्यूएचओ संक्रमण नियंत्रण',
      organization: 'सीडीसी और विश्व स्वास्थ्य संगठन',
      url: 'https://www.cdc.gov/tb/topic/basics/howtbspreads.htm',
    },
    content: {
      intro: 'टीबी पूरी तरह से एक वायुजनित (airborne) संक्रामक रोग है। इसके संचरण के सही तरीके को समझने से घर-परिवार को सुरक्षित रखा जा सकता है और सामाजिक भेदभाव को समाप्त किया जा सकता है।',
      keyPoints: [
        'टीबी कैसे फैलती है: जब फेफड़ों की सक्रिय टीबी का मरीज खांसता, छींकता, गाता या बोलता है, तो बैक्टीरिया युक्त सूक्ष्म बूंदें (1 से 5 माइक्रोन) हवा में फैल जाती हैं।',
        'सांस द्वारा अंदर जाना: पास में मौजूद व्यक्ति इन वायुजनित कणों को सांस के माध्यम से फेफड़ों में ले लेता है। इसके लिए आमतौर पर लंबे समय तक बंद कमरे में साथ रहने की आवश्यकता होती है।',
        'वेंटिलेशन का महत्व: खुली खिड़कियों और धूप वाले कमरों में ये संक्रामक बूंदें तुरंत नष्ट हो जाती हैं और हवा में घुल जाती हैं, जिससे खतरा बहुत कम हो जाता है।',
        'इलाज शुरू होने पर खतरा समाप्त: जब मरीज डॉट्स की प्रभावी दवाएं लेना शुरू करता है, तो 2 से 3 हफ्तों के भीतर उसके शरीर से संक्रमण फैलने का खतरा लगभग समाप्त हो जाता है।',
      ],
      deepDive: {
        subtitle: 'साक्ष्य-आधारित संचरण वास्तविकता',
        description: 'केंद्रीय टीबी प्रभाग द्वारा स्पष्ट की गई स्थितियां:',
        tableData: [
          { col1: 'हवा में सांस लेना', col2: 'हाँ — बंद कमरे में लंबे समय तक रहने से', col3: 'टीबी फैलने का एकमात्र प्रमाणित तरीका' },
          { col1: 'खाना / बर्तन साझा करना', col2: 'नहीं — लार या भोजन से टीबी नहीं फैलती', col3: 'साथ बैठकर खाना पूरी तरह सुरक्षित है' },
          { col1: 'छूना / हाथ मिलाना', col2: 'नहीं — त्वचा के संपर्क से नहीं फैलती', col3: 'मरीज को छूने में शून्य जोखिम है' },
          { col1: 'बिस्तर / कपड़े / शौचालय', col2: 'नहीं — सतहों पर बैक्टीरिया नहीं फैलते', col3: 'अलग कपड़े धोने की कोई आवश्यकता नहीं' },
        ],
      },
      takeaway: 'टीबी हवा से फैलती है, बर्तनों या सतहों से नहीं। वेंटिलेशन और समय पर दवा ही इसके फैलाव को रोकने का एकमात्र उपाय है।',
    },
    disclaimer: 'यह पाठ घरेलू संपर्कों की जांच का विकल्प नहीं है। मरीज के परिजनों को नजदीकी केंद्र में मुफ्त निवारक जांच करानी चाहिए।',
  },
  {
    id: 'tb-symptoms',
    section: 'symptoms',
    title: 'टीबी के प्रमुख लक्षणों की पहचान: डॉक्टर को कब दिखाएं',
    summary: 'फेफड़ों और अन्य अंगों की टीबी के मुख्य चेतावनी संकेत जिनकी समय पर जांच आवश्यक है।',
    estimatedReadTime: '4 मिनट का पठन',
    reviewedDate: 'नवंबर 2026',
    source: {
      name: 'टीबी उन्मूलन हेतु राष्ट्रीय रणनीतिक योजना एवं डब्ल्यूएचओ दिशानिर्देश',
      organization: 'केंद्रीय टीबी प्रभाग, MoHFW भारत सरकार',
      url: 'https://tbcindia.gov.in',
    },
    content: {
      intro: 'सक्रिय टीबी की शुरुआती पहचान फेफड़ों को नुकसान से बचाती है, तेजी से ठीक करती है और समाज में संक्रमण को रोकती है।',
      keyPoints: [
        'लगातार खांसी: 2 सप्ताह या उससे अधिक समय तक रहने वाली खांसी जो सामान्य सर्दी की दवाओं से ठीक न हो, टीबी का मुख्य लक्षण है।',
        'बलगम में खून (Hemoptysis): खांसने पर बलगम में खून आना एक गंभीर आपातकालीन लक्षण है जिसे तुरंत डॉक्टर को दिखाना चाहिए।',
        'बिना कारण वजन घटना: बिना किसी प्रयास के भूख कम होना और कई हफ्तों में लगातार वजन कम होते जाना।',
        'शाम का हल्का बुखार: ऐसा बुखार जो देर दोपहर या शाम को बढ़ता है और रात में पसीना आता है।',
        'अत्यधिक थकान और सीने में दर्द: सांस लेने या खांसने पर सीने में दर्द और लगातार कमजोरी महसूस होना।',
        'एक्स्ट्रा-पल्मोनरी लक्षण: गर्दन में बिना दर्द वाली गांठें (लिम्फ नोड्स), रीढ़ में अकड़न या पीठ दर्द।',
      ],
      deepDive: {
        subtitle: 'भारत सरकार द्वारा उपलब्ध मुफ्त जांच सुविधाएं',
        description: 'राष्ट्रीय टीबी उन्मूलन कार्यक्रम (NTEP) के तहत मुफ्त सुविधाएं:',
        bulletList: [
          'बलगम की माइक्रोस्कोपी जांच: बलगम में एसिड-फास्ट बैक्टीरिया की सीधी जांच।',
          'CBNAAT / TrueNat मॉलिक्यूलर टेस्ट: 2 घंटे के भीतर टीबी और दवा-प्रतिरोधकता (Rifampicin resistance) की सटीक पहचान।',
          'चेस्ट डिजिटल एक्स-रे: फेफड़ों के संक्रमण और क्षति की स्थिति देखना।',
        ],
      },
      takeaway: 'यदि आपको या आपके किसी परिजन को 2 सप्ताह से अधिक खांसी और शाम का बुखार है, तो तुरंत नजदीकी सरकारी स्वास्थ्य केंद्र पर मुफ्त जांच कराएं।',
    },
    disclaimer: 'खांसी और बुखार कई कारणों से हो सकते हैं। केवल मान्यता प्राप्त पैथोलॉजी जांच ही टीबी की पुष्टि कर सकती है।',
  },
  {
    id: 'tb-prevention',
    section: 'prevention',
    title: 'रोकथाम, संक्रमण नियंत्रण और दवाओं की नियमितता',
    summary: 'वेंटिलेशन, बीसीजी टीका, टीबी निवारक उपचार (TPT) और दवा-प्रतिरोधक टीबी (MDR-TB) से बचाव।',
    estimatedReadTime: '5 मिनट का पठन',
    reviewedDate: 'नवंबर 2026',
    source: {
      name: 'टीबी पर डब्ल्यूएचओ समेकित दिशानिर्देश: मॉड्यूल 1 रोकथाम',
      organization: 'विश्व स्वास्थ्य संगठन और केंद्रीय टीबी प्रभाग',
      url: 'https://www.who.int/publications/i/item/9789240008908',
    },
    content: {
      intro: 'टीबी नियंत्रण के लिए पर्यावरण सुधार, संपर्कों के लिए निवारक दवा, शिशु टीकाकरण और पूर्ण उपचार का पालन आवश्यक है।',
      keyPoints: [
        'कमरे का वेंटिलेशन और धूप: खिड़कियां खुली रखने से हवा का संचार बढ़ता है। धूप की पराबैंगनी किरणें टीबी बैक्टीरिया को तेजी से मार देती हैं।',
        'खांसी के शिष्टाचार: खांसते समय मुंह पर रुमाल, कोहनी या मास्क लगाने से बैक्टीरिया हवा में नहीं फैलते।',
        'बीसीजी (BCG) का टीका: नवजात शिशुओं को जन्म के समय दिया जाता है जो उन्हें टीबी मेनिनजाइटिस जैसी जानलेवा बीमारियों से बचाता है।',
        'टीबी निवारक उपचार (TPT): मरीज के परिवार के सदस्यों को दी जाने वाली अल्पावधि दवा ताकि उनके शरीर में सुप्त बैक्टीरिया नष्ट हो सकें।',
        'दवाओं का पूरा कोर्स: अच्छा महसूस होने पर भी दवा कभी बीच में न छोड़ें। बीच में दवा छोड़ने से बैक्टीरिया ताकतवर होकर एमडीआर-टीबी बन जाते हैं।',
      ],
      deepDive: {
        subtitle: 'ड्रग-रेसिस्टेंट टीबी (MDR / XDR-TB) को समझना',
        description: 'केंद्रीय टीबी प्रभाग के महत्वपूर्ण तथ्य:',
        bulletList: [
          'कारण: अनियमित दवा लेना, समय से पहले इलाज बंद करना या सीधे प्रतिरोधी मरीज से संक्रमित होना।',
          'खतरा: एमडीआर-टीबी में मुख्य दवाएं (Isoniazid और Rifampicin) बेअसर हो जाती हैं और इलाज लंबा चलता है।',
          'रोकथाम: सरकारी डॉट्स केंद्र द्वारा दी गई दवाओं का 6 माह का नियमित सेवन 95% मामलों में ड्रग-रेसिस्टेंस को रोकता है।',
        ],
      },
      takeaway: 'नियमित रूप से हर खुराक लेना न केवल आपको ठीक करता है, बल्कि आपके परिवार को भी सुरक्षित रखता है।',
    },
    disclaimer: 'डॉक्टर की सलाह के बिना कभी भी टीबी की दवाएं बंद न करें या उनकी खुराक न बदलें।',
  },
  {
    id: 'tb-stigma',
    section: 'stigma',
    title: 'सामाजिक भेदभाव का अंत: गरिमा, सहानुभूति और मानसिक संबल',
    summary: 'सामाजिक बहिष्कार, महिलाओं के साथ भेदभाव और टीबी मरीजों के कार्यस्थल अधिकारों पर विस्तृत चर्चा।',
    estimatedReadTime: '4 मिनट का पठन',
    reviewedDate: 'नवंबर 2026',
    source: {
      name: 'सामुदायिक सहभागिता एवं कलंक निवारण ढांचा',
      organization: 'केंद्रीय टीबी प्रभाग और स्टॉप टीबी पार्टनरशिप',
      url: 'https://tbcindia.gov.in',
    },
    content: {
      intro: 'क्षयरोग एक आम जीवाणु संक्रमण है, कोई अभिशाप या नैतिक पतन नहीं। सामाजिक कलंक और शर्म के डर से लोग समय पर जांच कराने से डरते हैं।',
      keyPoints: [
        'सामाजिक बहिष्कार की जरूरत नहीं: मरीजों के बर्तन अलग करने या उन्हें घर से बाहर रखने की कोई आवश्यकता नहीं है। दवा शुरू होते ही मरीज गैर-संक्रामक हो जाते हैं।',
        'लैंगिक समानता और विवाह: टीबी से ठीक होने के बाद महिलाओं की प्रजनन क्षमता या वैवाहिक जीवन पर कोई बुरा असर नहीं पड़ता।',
        'कार्यस्थल अधिकार: सरकारी नियमों के तहत टीबी के आधार पर किसी कर्मचारी को नौकरी से नहीं निकाला जा सकता। इलाज के साथ वे काम जारी रख सकते हैं।',
        'पारिवारिक संबल: परिवार का प्यार और समर्थन मरीज को नियमित दवा लेने और बीमारी को हराने में सबसे बड़ी ताकत देता है।',
        'सम्मानजनक भाषा: स्वास्थ्य विभाग "टीबी संदिग्ध" के बजाय "जांच हेतु संभावित व्यक्ति" जैसे सम्मानजनक शब्दों का उपयोग करता है।',
      ],
      deepDive: {
        subtitle: 'सामुदायिक पुनर्वास के सिद्धांत (स्टॉप टीबी पार्टनरशिप)',
        description: 'मानवाधिकार आधारित प्रमुख सार्वजनिक स्वास्थ्य सिद्धांत:',
        bulletList: [
          'गरिमा: जांच और फॉलो-अप के दौरान मरीज की गोपनीयता और मान-सम्मान का पूरा ध्यान रखना।',
          'पोषण सहायता: बिना किसी भेदभाव के मरीजों को पौष्टिक आहार उपलब्ध कराना।',
          'टीबी चैंपियन: ठीक हो चुके पूर्व मरीज अपने अनुभव साझा करके नए मरीजों का हौसला बढ़ाते हैं।',
        ],
      },
      takeaway: 'सहानुभूति ही उपचार है। टीबी से प्रभावित लोगों को अपनाएं, उनका हौसला बढ़ाएं और टीबी-मुक्त समाज बनाएं।',
    },
    disclaimer: 'यह खंड मनोवैज्ञानिक गरिमा और सामाजिक समर्थन को बढ़ावा देता है। यह किसी कानूनी परामर्श का विकल्प नहीं है।',
  },
  {
    id: 'tb-programmes',
    section: 'programmes',
    title: 'भारत सरकार के टीबी कार्यक्रम: मुफ्त जांच, डॉट्स और निक्षय योजनाएं',
    summary: 'राष्ट्रीय टीबी उन्मूलन कार्यक्रम (NTEP), निक्षय पोषण योजना डीबीटी और 1800-11-6666 हेल्पलाइन के तहत नागरिकों के अधिकार।',
    estimatedReadTime: '5 मिनट का पठन',
    reviewedDate: 'नवंबर 2026',
    source: {
      name: 'राष्ट्रीय टीबी उन्मूलन कार्यक्रम एवं निक्षय पोर्टल',
      organization: 'केंद्रीय टीबी प्रभाग, स्वास्थ्य एवं परिवार कल्याण मंत्रालय, भारत सरकार',
      url: 'https://tbcindia.gov.in',
    },
    content: {
      intro: 'भारत सरकार ने देश को टीबी-मुक्त बनाने के लिए राष्ट्रीय टीबी उन्मूलन कार्यक्रम (NTEP) के तहत हर नागरिक को मुफ्त जांच, दवाएं और पोषण भत्ता देने की प्रतिबद्धता जताई है।',
      keyPoints: [
        'मुफ्त आधुनिक मॉलिक्यूलर जांच: CBNAAT और TrueNat जैसी महंगी जांचें सभी सरकारी जिला अस्पतालों में पूरी तरह मुफ्त उपलब्ध हैं।',
        'मुफ्त डॉट्स (DOTS) दवाएं: अंतरराष्ट्रीय गुणवत्ता की फिक्स्ड-डोज कॉम्बिनेशन (FDC) दवाएं प्राथमिक स्वास्थ्य केंद्रों पर मुफ्त मिलती हैं।',
        'निक्षय डिजिटल पोर्टल: मरीज की निगरानी का ऑनलाइन पोर्टल जिससे यह सुनिश्चित होता है कि मरीज को समय पर मुफ्त दवाएं मिलती रहें।',
        'निक्षय पोषण योजना: इलाज के दौरान पौष्टिक भोजन खरीदने के लिए मरीज के बैंक खाते में सीधे मासिक आर्थिक सहायता (DBT) ट्रांसफर की जाती है।',
        'निक्षय मित्र पहल: कोई भी नागरिक या संस्था टीबी मरीजों को गोद लेकर उन्हें मासिक पोषण किट उपलब्ध करा सकती है।',
        'राष्ट्रीय टोल-फ्री हेल्पलाइन: 1800-11-6666 पर 24 घंटे हिंदी, अंग्रेजी और क्षेत्रीय भाषाओं में मुफ्त जानकारी और नजदीकी केंद्र का पता प्राप्त करें।',
      ],
      deepDive: {
        subtitle: 'भारतीय नागरिकों के लिए सरकारी अधिकारों का सारांश',
        description: 'सरकारी या अधिसूचित निजी अस्पताल में इलाज कराने वाले सभी मरीजों के लिए उपलब्ध:',
        tableData: [
          { col1: 'मॉलिक्यूलर जांच (CBNAAT)', col2: 'पूरी तरह मुफ्त (निजी में ₹2,500+ मूल्य)', col3: '2 से 24 घंटे में रिपोर्ट उपलब्ध' },
          { col1: '6 माह की पूरी दवाएं', col2: 'पूरी तरह मुफ्त (सरकारी FDC स्ट्रिप्स)', col3: 'स्थानीय प्राथमिक स्वास्थ्य केंद्र पर उपलब्ध' },
          { col1: 'निक्षय पोषण योजना', col2: 'बैंक खाते में सीधा नकद ट्रांसफर', col3: 'इलाज के दौरान मासिक पोषण सहायता' },
          { col1: 'राष्ट्रीय हेल्पलाइन (1800-11-6666)', col2: 'टोल-फ्री 24/7 जन स्वास्थ्य सेवा', col3: 'हिंदी, अंग्रेजी और क्षेत्रीय भाषाओं में मार्गदर्शन' },
        ],
      },
      takeaway: 'भारत में कोई भी टीबी की लड़ाई में अकेला नहीं है। मुफ्त जांच, दवाएं और पोषण सहायता हर नागरिक का कानूनी अधिकार है।',
    },
    disclaimer: 'सरकारी लाभ प्राप्त करने के लिए निक्षय पोर्टल पर पंजीकरण आवश्यक है। सहायता के लिए हेल्पलाइन 1800-11-6666 पर कॉल करें।',
  },
];

export const tbLessonsTe: TbLesson[] = [
  {
    id: 'tb-basics',
    section: 'basics',
    title: 'క్షయవ్యాధి (టీబీ) ప్రాథమిక అంశాలు: వ్యాధికారకం, లేటెంట్ vs యాక్టివ్ టీబీ',
    summary: 'క్షయవ్యాధి అంటే ఏమిటి, సుప్త సంక్రమణ మరియు క్రియాశీల వ్యాధి మధ్య తేడాలు, మరియు పూర్తి నివారణ.',
    estimatedReadTime: '4 నిమిషాల పఠనం',
    reviewedDate: 'నవంబర్ 2026',
    source: {
      name: 'WHO గ్లోబల్ టీబీ నివేదిక & సెంట్రల్ టీబీ డివిజన్ మార్గదర్శకాలు',
      organization: 'ప్రపంచ ఆరోగ్య సంస్థ & కేంద్ర ఆరోగ్య మంత్రిత్వ శాఖ, భారత ప్రభుత్వం',
      url: 'https://www.who.int/news-room/fact-sheets/detail/tuberculosis',
    },
    content: {
      intro: 'క్షయవ్యాధి (టీబీ) మైకోబాక్టీరియం ట్యూబర్‌క్యులోసిస్ అనే బ్యాక్టీరియా వల్ల వచ్చే అంటువ్యాధి. ఇది ప్రధానంగా ఊపిరితిత్తులను (పల్మోనరీ టీబీ) ప్రభావితం చేసినప్పటికీ, శరీరంలోని ఇతర భాగాలకు (ఎక్స్‌ట్రా-పల్మోనరీ టీబీ) కూడా సోకవచ్చు. సకాలంలో సరైన మందులు వాడితే టీబీని 100% పూర్తిగా నయం చేయవచ్చు.',
      keyPoints: [
        'లేటెంట్ టీబీ సంక్రమణ (LTBI): రోగనిరోధక వ్యవస్థ బ్యాక్టీరియాను నిద్రాణంగా ఉంచుతుంది. ఎలాంటి లక్షణాలు ఉండవు, ఇతరులకు వ్యాపించదు, ఛాతీ ఎక్స్-రే సాధారణంగా ఉంటుంది. ప్రపంచ జనాభాలో నాలుగో వంతు మందిలో లేటెంట్ టీబీ ఉంటుంది.',
        'యాక్టివ్ టీబీ వ్యాధి (Active TB): రోగనిరోధక వ్యవస్థ బలహీనపడినప్పుడు బ్యాక్టీరియా వేగంగా వృద్ధి చెందుతుంది. లక్షణాలు (దగ్గు, జ్వరం, బరువు తగ్గడం) కనిపిస్తాయి మరియు గాలి ద్వారా ఇతరులకు వ్యాపిస్తుంది.',
        'ఎక్స్‌ట్రా-పల్మోనరీ టీబీ: శోషరస కణుపులు, ఎముకలు/వెన్నెముక (పాట్స్ వ్యాధి), మూత్రపిండాలు లేదా మెదడుకు (టీబీ మెనింజైటిస్) సోకుతుంది. ఇది సాధారణంగా ఇతరులకు వ్యాపించదు.',
        'పూర్తి నయం: ప్రభుత్వ ఆరోగ్య కేంద్రాలలో లభించే 6 నెలల పూర్తి యాంటీబయాటిక్స్ కోర్సుతో టీబీని నయం చేయవచ్చు.',
      ],
      deepDive: {
        subtitle: 'లేటెంట్ టీబీ vs యాక్టివ్ టీబీ లక్షణాలు',
        description: 'కేంద్ర టీబీ డివిజన్ (MoHFW) గుర్తించిన ప్రధాన తేడాలు:',
        tableData: [
          { col1: 'బ్యాక్టీరియా స్థితి', col2: 'నిద్రాణం, నిరోధక కణాలచే బంధించబడింది', col3: 'క్రియాశీలం, వేగంగా వృద్ధి చెందుతుంది' },
          { col1: 'లక్షణాలు', col2: 'ఏమీ ఉండవు (ఆరోగ్యంగా ఉంటారు)', col3: 'దగ్గు, సాయంత్రం జ్వరం, బరువు తగ్గడం' },
          { col1: 'వ్యాప్తి సామర్థ్యం', col2: 'ఇతరులకు వ్యాపించదు', col3: 'గాలి ద్వారా ఇతరులకు వ్యాపిస్తుంది' },
          { col1: 'కఫం పరీక్ష (NAAT)', col2: 'నెగెటివ్ (నకారాత్మకం)', col3: 'పాజిటివ్ (సకారాత్మకం)' },
        ],
      },
      takeaway: 'లేటెంట్ టీబీ వ్యాపించదు; యాక్టివ్ టీబీని ప్రభుత్వ ఉచిత డాట్స్ మందుల ద్వారా పూర్తిగా నయం చేసుకోవచ్చు.',
    },
    disclaimer: 'ఈ పాఠం ఆరోగ్య అవగాహన కోసం మాత్రమే. వైద్య పరీక్షల కోసం సమీప ప్రభుత్వ ఆరోగ్య కేంద్రాన్ని సంప్రదించండి.',
  },
  {
    id: 'tb-transmission',
    section: 'transmission',
    title: 'టీబీ ఎలా వ్యాపిస్తుంది — మరియు ఎలా వ్యాపించదు',
    summary: 'గాలి ద్వారా వ్యాప్తి చెందే వాస్తవాలు మరియు స్పర్శ, ఆహార పాత్రలతో ముడిపడిన అపోహల నివృత్తి.',
    estimatedReadTime: '4 నిమిషాల పఠనం',
    reviewedDate: 'నవంబర్ 2026',
    source: {
      name: 'CDC క్షయవ్యాధి వ్యాప్తి వాస్తవాలు & WHO మార్గదర్శకాలు',
      organization: 'CDC మరియు ప్రపంచ ఆరోగ్య సంస్థ',
      url: 'https://www.cdc.gov/tb/topic/basics/howtbspreads.htm',
    },
    content: {
      intro: 'టీబీ కేవలం గాలి ద్వారా మాత్రమే వ్యాపించే వ్యాధి. ఇది ఎలా వ్యాపిస్తుందో సరిగ్గా తెలుసుకోవడం ద్వారా కుటుంబ సభ్యులను రక్షించుకోవచ్చు మరియు అనవసరపు సామాజిక వివక్షను రూపుమాపవచ్చు.',
      keyPoints: [
        'టీబీ ఎలా వ్యాపిస్తుంది: ఊపిరితిత్తుల యాక్టివ్ టీబీ ఉన్న రోగి దగ్గినప్పుడు, తుమ్మినప్పుడు లేదా మాట్లాడినప్పుడు బ్యాక్టీరియా గల అతి సూక్ష్మ బిందువులు (1 నుండి 5 మైక్రాన్లు) గాలిలోకి విడుదలవుతాయి.',
        'గాలి పీల్చడం: సమీపంలోని వ్యక్తి ఈ గాలిని పీల్చుకున్నప్పుడు సంక్రమణ జరుగుతుంది. దీనికి సాధారణంగా గాలి వెలుతురు లేని మూసివున్న గదులలో చాలా రోజులు కలిసి ఉండటం అవసరం.',
        'గాలి వెలుతురు ప్రాముఖ్యత: కిటికీలు తెరిచి ఉంచడం మరియు సూర్యరశ్మి పడటం వల్ల ఈ బిందువులు వెంటనే నశించిపోతాయి, దీనివల్ల వ్యాప్తి ప్రమాదం దాదాపు సున్నా అవుతుంది.',
        'మందులు ప్రారంభించిన తర్వాత: రోగి సరైన డాట్స్ మందులు తీసుకోవడం ప్రారంభించిన 2 నుండి 3 వారాలలోనే ఇతరులకు వ్యాపించే సామర్థ్యం పోతుంది.',
      ],
      deepDive: {
        subtitle: 'ఆధారాల ఆధారిత వ్యాప్తి వాస్తవాలు',
        description: 'కేంద్ర టీబీ డివిజన్ వివరించిన అంశాలు:',
        tableData: [
          { col1: 'గాలి ద్వారా పీల్చడం', col2: 'అవును — మూసివున్న గదిలో దీర్ఘకాలం ఉంటే', col3: 'టీబీ వ్యాప్తికి ఏకైక నిరూపిత మార్గం' },
          { col1: 'ఆహారం / పాత్రలు పంచుకోవడం', col2: 'కాదు — లాలాజలం లేదా ఆహారంతో వ్యాపించదు', col3: 'కలిసి భోజనం చేయడం సురక్షితం' },
          { col1: 'ముట్టుకోవడం / కరచాలనం', col2: 'కాదు — చర్మ స్పర్శ ద్వారా వ్యాపించదు', col3: 'రోగిని తాకడం వల్ల ఎలాంటి ప్రమాదం లేదు' },
          { col1: 'దుస్తులు / మరుగుదొడ్లు', col2: 'కాదు — వస్తువుల ఉపరితలాలపై బ్యాక్టీరియా వ్యాపించదు', col3: 'ప్రత్యేకంగా బట్టలు ఉతకవలసిన పనిలేదు' },
        ],
      },
      takeaway: 'టీబీ గాలి ద్వారా మాత్రమే వ్యాపిస్తుంది, పాత్రలు లేదా దుస్తుల ద్వారా కాదు. మంచి గాలి వెలుతురు మరియు సకాలంలో మందులు వాడటమే నిజమైన రక్షణ.',
    },
    disclaimer: 'రోగి కుటుంబ సభ్యులు సమీప ప్రభుత్వ కేంద్రంలో ఉచిత నివారణ పరీక్షలు చేయించుకోవాలి.',
  },
  {
    id: 'tb-symptoms',
    section: 'symptoms',
    title: 'ప్రధాన లక్షణాల గుర్తింపు: వైద్యుడిని ఎప్పుడు సంప్రదించాలి',
    summary: 'ఊపిరితిత్తులు మరియు ఇతర భాగాల టీబీ హెచ్చరిక సంకేతాలు.',
    estimatedReadTime: '4 నిమిషాల పఠనం',
    reviewedDate: 'నవంబర్ 2026',
    source: {
      name: 'జాతీయ టీబీ నిర్మూలన వ్యూహాత్మక ప్రణాళిక & WHO మార్గదర్శకాలు',
      organization: 'సెంట్రల్ టీబీ డివిజన్, MoHFW భారత ప్రభుత్వం',
      url: 'https://tbcindia.gov.in',
    },
    content: {
      intro: 'యాక్టివ్ టీబీని ప్రారంభంలోనే గుర్తిస్తే ఊపిరితిత్తులు దెబ్బతినకుండా కాపాడవచ్చు మరియు వ్యాప్తిని అరికట్టవచ్చు.',
      keyPoints: [
        'ఎడతెగని దగ్గు: సాధారణ మందులతో తగ్గని 2 వారాలు లేదా అంతకంటే ఎక్కువ కాలం ఉండే దగ్గు టీబీ ప్రధాన లక్షణం.',
        'దగ్గులో రక్తం పడటం (Hemoptysis): ఇది ప్రమాదకర హెచ్చరిక సంకేతం; వెంటనే ఆసుపత్రికి వెళ్ళాలి.',
        'కారణం లేకుండా బరువు తగ్గడం: ఎలాంటి ప్రయత్నం లేకుండానే ఆకలి తగ్గడం మరియు బరువు గణనీయంగా పడిపోవడం.',
        'సాయంత్రం జ్వరం & రాత్రి చెమటలు: మధ్యాహ్నం లేదా సాయంత్రం వేళల్లో స్వల్ప జ్వరం రావడం, రాత్రి పూట విపరీతంగా చెమటలు పట్టడం.',
        'తీవ్ర అలసట & ఛాతీ నొప్పి: శ్వాస తీసుకున్నప్పుడు ఛాతీలో నొప్పి రావడం మరియు నిరంతర నీరసం.',
        'ఎక్స్‌ట్రా-పల్మోనరీ లక్షణాలు: మెడలో వాపుతో కూడిన గడ్డలు (శోషరస కణుపులు), వెన్నునొప్పి.',
      ],
      deepDive: {
        subtitle: 'ప్రభుత్వ ఉచిత రోగ నిర్ధారణ మార్గాలు',
        description: 'జాతీయ క్షయ నిర్మూలన కార్యక్రమం (NTEP) కింద లభించే సేవలు:',
        bulletList: [
          'కఫం మైక్రోస్కోపీ పరీక్ష: కఫంలో బ్యాక్టీరియా ఉనికిని గుర్తించే ప్రాథమిక పరీక్ష.',
          'CBNAAT / TrueNat మాలిక్యులర్ టెస్ట్: కేవలం 2 గంటల్లో టీబీ DNA మరియు మందుల రెసిస్టెన్స్‌ను గుర్తించే అత్యాధునిక పరీక్ష.',
          'ఛాతీ డిజిటల్ ఎక్స్-రే: ఊపిరితిత్తుల ఇన్ఫెక్షన్‌ను గుర్తించే స్క్రీనింగ్.',
        ],
      },
      takeaway: 'మీకు లేదా మీ పరిసరాల్లో ఎవరికైనా 2 వారాలకు మించి దగ్గు మరియు సాయంత్రం జ్వరం ఉంటే వెంటనే ప్రభుత్వ కేంద్రంలో ఉచిత పరీక్ష చేయించుకోండి.',
    },
    disclaimer: 'దగ్గు మరియు జ్వరం అనేక కారణాల వల్ల రావచ్చు. ల్యాబ్ పరీక్షల ద్వారా మాత్రమే టీబీని ధృవీకరించవచ్చు.',
  },
  {
    id: 'tb-prevention',
    section: 'prevention',
    title: 'నివారణ, సంక్రమణ నియంత్రణ మరియు మందుల సక్రమ వినియోగం',
    summary: 'గాలి వెలుతురు, BCG టీకా, టీబీ నివారణ చికిత్స (TPT) మరియు డ్రగ్-రెసిస్టెంట్ టీబీ నివారణ.',
    estimatedReadTime: '5 నిమిషాల పఠనం',
    reviewedDate: 'నవంబర్ 2026',
    source: {
      name: 'WHO టీబీ నివారణ మార్గదర్శకాలు: మాడ్యూల్ 1',
      organization: 'ప్రపంచ ఆరోగ్య సంస్థ మరియు సెంట్రల్ టీబీ డివిజన్',
      url: 'https://www.who.int/publications/i/item/9789240008908',
    },
    content: {
      intro: 'క్షయవ్యాధి నియంత్రణకు మంచి పర్యావరణం, నివారణ చికిత్స, శిశు టీకాలు మరియు పూర్తి చికిత్స క్రమం తప్పకుండా తీసుకోవడం చాలా అవసరం.',
      keyPoints: [
        'గాలి వెలుతురు & సూర్యరశ్మి: కిటికీలు తెరిచి ఉంచడం వల్ల గాలి శుభ్రపడుతుంది. సూర్యకాంతిలోని అతినీలలోహిత (UV) కిరణాలు టీబీ బ్యాక్టీరియాను క్షణాల్లో చంపుతాయి.',
        'దగ్గు జాగ్రత్తలు & మాస్కులు: రోగి దగ్గినప్పుడు ముఖానికి గుడ్డ లేదా మాస్క్ అడ్డు పెట్టుకోవడం వల్ల క్రిములు బయటకు రావు.',
        'BCG టీకా: నవజాత శిశువులకు ఇవ్వబడుతుంది, ఇది తీవ్రమైన ప్రాణాంతక టీబీ మెనింజైటిస్ నుండి పిల్లలను రక్షిస్తుంది.',
        'టీబీ నివారణ చికిత్స (TPT): రోగి కుటుంబ సభ్యులలో నిద్రాణంగా ఉన్న బ్యాక్టీరియాను చంపడానికి ఇచ్చే స్వల్పకాలిక మందులు.',
        'మందుల క్రమం తప్పరాదు: ఆరోగ్యం కుదుటపడినప్పటికీ మందులు మధ్యలో ఆపకూడదు. మధ్యలో ఆపితే బ్యాక్టీరియా బలం పుంజుకుని డ్రగ్-రెసిస్టెంట్ టీబీగా (MDR-TB) మారుతుంది.',
      ],
      deepDive: {
        subtitle: 'డ్రగ్-రెసిస్టెంట్ టీబీ (MDR / XDR-TB) అవగాహన',
        description: 'కేంద్ర ఆరోగ్య శాఖ ముఖ్య మార్గదర్శకాలు:',
        bulletList: [
          'కారణం: మందులు సక్రమంగా వాడకపోవడం లేదా చికిత్సను మధ్యలోనే నిలిపివేయడం.',
          'ప్రమాదం: ప్రాథమిక బలమైన మందులు (Isoniazid, Rifampicin) పని చేయవు మరియు చికిత్స సంక్లిష్టమవుతుంది.',
          'నివారణ: డాట్స్ కేంద్రం సూచించిన 6 నెలల పూర్తి కోర్సును క్రమం తప్పకుండా వాడటం ద్వారా 95% నివారించవచ్చు.',
        ],
      },
      takeaway: 'ప్రతి మోతాదును సమయానికి తీసుకోవడం మీ ప్రాణాలను మరియు మీ కుటుంబాన్ని రక్షిస్తుంది.',
    },
    disclaimer: 'వైద్యుల సలహా లేకుండా టీబీ మందులను ఆపడం లేదా మోతాదు మార్చడం ప్రాణాంతకం.',
  },
  {
    id: 'tb-stigma',
    section: 'stigma',
    title: 'సామాజిక వివక్ష నిర్మూలన: గౌరవం, సానుభూతి మరియు మానసిక ధైర్యం',
    summary: 'సామాజిక బహిష్కరణ, స్త్రీలపై వివక్ష మరియు టీబీ రోగుల ఉద్యోగ హక్కుల పరిరక్షణ.',
    estimatedReadTime: '4 నిమిషాల పఠనం',
    reviewedDate: 'నవంబర్ 2026',
    source: {
      name: 'కమ్యూనిటీ ఎంగేజ్మెంట్ & స్టిగ్మా రిడక్షన్ ఫ్రేమ్‌వర్క్',
      organization: 'సెంట్రల్ టీబీ డివిజన్ & స్టాప్ టీబీ పార్టనర్‌షిప్',
      url: 'https://tbcindia.gov.in',
    },
    content: {
      intro: 'క్షయవ్యాధి అనేది ఒక సాధారణ బ్యాక్టీరియా ఇన్ఫెక్షన్ మాత్రమే, అది ఎలాంటి పాపం లేదా శాపం కాదు. సమాజం చిన్నచూపు చూస్తుందనే భయంతోనే చాలా మంది పరీక్షలకు దూరంగా ఉంటున్నారు.',
      keyPoints: [
        'సామాజిక బహిష్కరణ వద్దు: రోగుల పాత్రలను వేరు చేయాల్సిన అవసరం లేదు. మందులు ప్రారంభించిన వెంటనే వారి నుండి ఇతరులకు వ్యాపించదు.',
        'మహిళలపై వివక్షను రూపుమాపడం: టీబీ నయమైన తర్వాత మహిళల సంతానోత్పత్తిపై ఎలాంటి ప్రతికూల ప్రభావం ఉండదు.',
        'ఉద్యోగ హక్కులు: టీబీ వచ్చినంత మాత్రాన ఎవరినీ ఉద్యోగం నుండి తొలగించరాదని ప్రభుత్వ నిబంధనలు స్పష్టం చేస్తున్నాయి.',
        'కుటుంబ ఆప్యాయత: కుటుంబ సభ్యుల ప్రేమ మరియు మద్దతు రోగికి త్వరగా కోలుకోవడానికి కొండంత ధైర్యాన్ని ఇస్తాయి.',
        'గౌరవప్రదమైన భాష: "టీబీ అనుమానితుడు" అనే పదాలకు బదులుగా గౌరవప్రదమైన ప్రజారోగ్య పదాలను ఉపయోగించాలి.',
      ],
      deepDive: {
        subtitle: 'కమ్యూనిటీ పునరావాస సూత్రాలు (స్టాప్ టీబీ భాగస్వామ్యం)',
        description: 'మానవ హక్కుల ఆధారిత ముఖ్య ప్రజారోగ్య సూత్రాలు:',
        bulletList: [
          'గౌరవం: పరీక్షలు మరియు సంరక్షణ సమయంలో రోగి గోప్యతను కాపాడటం.',
          'పోషకాహారం: వివక్ష లేకుండా రోగులకు అవసరమైన పౌష్టికాహారాన్ని అందించడం.',
          'టీబీ ఛాంపియన్లు: కోలుకున్న రోగులు తమ అనుభవాలను పంచుకుంటూ కొత్త రోగులకు ధైర్యం చెప్పడం.',
        ],
      },
      takeaway: 'సానుభూతే అసలైన ఔషధం. టీబీ బాధితులకు అండగా ఉందాం, భయాన్ని తరిమికొడదాం.',
    },
    disclaimer: 'ఈ సమాచారం సామాజిక మద్దతును ప్రోత్సహిస్తుంది. ఇది న్యాయ సలహాకు ప్రత్యామ్నాయం కాదు.',
  },
  {
    id: 'tb-programmes',
    section: 'programmes',
    title: 'భారత ప్రభుత్వ టీబీ పథకాలు: ఉచిత పరీక్షలు, డాట్స్ మరియు ని-క్షయ్ ప్రయోజనాలు',
    summary: 'జాతీయ టీబీ నిర్మూలన కార్యక్రమం (NTEP), ని-క్షయ్ పోషణ్ యోజన నగదు బదిలీ మరియు 1800-11-6666 హెల్ప్‌లైన్.',
    estimatedReadTime: '5 నిమిషాల పఠనం',
    reviewedDate: 'నవంబర్ 2026',
    source: {
      name: 'జాతీయ క్షయ నిర్మూలన కార్యక్రమం & ని-క్షయ్ పోర్టల్',
      organization: 'సెంట్రల్ టీబీ డివిజన్, కేంద్ర ఆరోగ్య మంత్రిత్వ శాఖ',
      url: 'https://tbcindia.gov.in',
    },
    content: {
      intro: 'భారతదేశాన్ని క్షయ రహితంగా మార్చడానికి జాతీయ క్షయ నిర్మూలన కార్యక్రమం (NTEP) కింద ప్రతి పౌరుడికి ఉచిత పరీక్షలు, మందులు మరియు ఆర్థిక పోషకాహార సహాయాన్ని ప్రభుత్వం అందిస్తోంది.',
      keyPoints: [
        'ఉచిత అధునాతన మాలిక్యులర్ పరీక్షలు: CBNAAT మరియు TrueNat పరీక్షలు ప్రభుత్వ ఆసుపత్రులలో ఉచితంగా లభిస్తాయి.',
        'ఉచిత డాట్స్ (DOTS) మందులు: ప్రపంచ స్థాయి ఫిక్స్‌డ్-డోస్ కాంబినేషన్ మందులు ఉచితంగా పంపిణీ చేయబడతాయి.',
        'ని-క్షయ్ డిజిటల్ పోర్టల్: రోగులకు నిరంతరం మందులు అందేలా చూసే ఆన్‌లైన్ నిఘా వ్యవస్థ.',
        'ని-క్షయ్ పోషణ్ యోజన: పౌష్టికాహారం కొనుగోలు చేయడానికి రోగి బ్యాంక్ ఖాతాకు నేరుగా నెలవారీ నగదు బదిలీ (DBT).',
        'ని-క్షయ్ మిత్ర కార్యక్రమం: స్వచ్ఛంద సంస్థలు, పౌరులు రోగులను దత్తత తీసుకుని పోషకాహార కిట్లను అందించే అవకాశం.',
        'జాతీయ ఉచిత హెల్ప్‌లైన్: 1800-11-6666 కు కాల్ చేసి 24 గంటలూ తెలుగు, హిందీ, ఇంగ్లీష్ భాషలలో ఉచిత సమాచారం మరియు సమీప కేంద్రం వివరాలు పొందవచ్చు.',
      ],
      deepDive: {
        subtitle: 'పౌరుల ప్రభుత్వ హక్కుల సారాంశం',
        description: 'ప్రభుత్వ లేదా ప్రైవేట్ రంగంలో చికిత్స పొందే అందరికీ అందుబాటులో ఉన్న ప్రయోజనాలు:',
        tableData: [
          { col1: 'మాలిక్యులర్ పరీక్ష (CBNAAT)', col2: 'పూర్తిగా ఉచితం (ప్రైవేట్‌లో ₹2,500+ విలువ)', col3: '2 నుండి 24 గంటల్లో ఫలితాలు' },
          { col1: '6 నెలల పూర్తి మందులు', col2: 'పూర్తిగా ఉచితం (ప్రభుత్వ FDC ప్యాక్‌లు)', col3: 'ప్రాథమిక ఆరోగ్య కేంద్రాలలో లభ్యం' },
          { col1: 'ని-క్షయ్ పోషణ్ యోజన', col2: 'బ్యాంక్ ఖాతాలో ప్రత్యక్ష నగదు బదిలీ', col3: 'చికిత్స కాలంలో నెలవారీ సహాయం' },
          { col1: 'జాతీయ హెల్ప్‌లైన్ (1800-11-6666)', col2: 'ఉచిత 24/7 ప్రజారోగ్య సేవ', col3: 'తెలుగు, హిందీ, ఇంగ్లీష్‌లలో మార్గదర్శకత్వం' },
        ],
      },
      takeaway: 'భారతదేశంలో టీబీపై పోరాటంలో ఎవరూ ఒంటరి కాదు. ఉచిత పరీక్షలు, మందులు మరియు ఆర్థిక సాయం పొందడం ప్రతి పౌరుడి హక్కు.',
    },
    disclaimer: 'ప్రభుత్వ ప్రయోజనాలను పొందడానికి ని-క్షయ్ పోర్టల్‌లో నమోదు అవసరం. సహాయం కోసం 1800-11-6666 కు కాల్ చేయండి.',
  },
];

export const getLocalizedTbLessons = (lang: Language): TbLesson[] => {
  if (lang === 'hi') return tbLessonsHi;
  if (lang === 'te') return tbLessonsTe;
  return tbLessonsEn;
};

export const tbLessons = tbLessonsEn;
