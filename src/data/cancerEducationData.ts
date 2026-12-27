import { Language } from '../i18n/translations';

export interface CancerLesson {
  id: string;
  section: 'basics' | 'types' | 'warning-signs' | 'risk-factors' | 'prevention' | 'screening' | 'misconceptions';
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

export const cancerLessonsEn: CancerLesson[] = [
  {
    id: 'cancer-basics',
    section: 'basics',
    title: 'Understanding Cancer Basics: How Cells Become Cancerous',
    summary: 'What cancer is, cellular division, difference between benign and malignant tumors, and how abnormal growth occurs.',
    estimatedReadTime: '4 min read',
    reviewedDate: 'November 2026',
    source: {
      name: 'WHO Cancer Fact Sheet & ICMR National Cancer Registry Program',
      organization: 'World Health Organization & ICMR-NCDIR',
      url: 'https://www.who.int/news-room/fact-sheets/detail/cancer',
    },
    content: {
      intro: 'Cancer is not a single disease, but a large family of over 200 distinct disorders characterized by rapid, uncontrolled multiplication of abnormal cells that extend beyond their usual cellular boundaries.',
      keyPoints: [
        'Normal cells grow, divide, and die in an orderly fashion. Cancer cells ignore signals to stop dividing and fail to undergo programmed cell death (apoptosis).',
        'Benign tumors are non-cancerous growths; they do not invade nearby tissues or spread to distant parts of the body.',
        'Malignant tumors are cancerous; their cells can invade surrounding tissues and enter the blood or lymphatic vessels to form secondary tumors in distant organs (metastasis).',
        'Staging (Stages I to IV) describes the tumor size and whether it has spread, which helps clinicians determine standard therapeutic pathways.',
      ],
      deepDive: {
        subtitle: 'Benign vs. Malignant Characteristics',
        description: 'Key physiological differences defined by the Indian Council of Medical Research (ICMR) oncology educational guidelines:',
        tableData: [
          { col1: 'Cell Growth Rate', col2: 'Usually slow and encapsulated', col3: 'Rapid, irregular, infiltrates nearby tissues' },
          { col1: 'Spread (Metastasis)', col2: 'Never metastasizes to other organs', col3: 'Can travel through lymph and blood streams' },
          { col1: 'Recurrence', col2: 'Rarely recurs once surgically excised', col3: 'Can recur if micro-metastatic cells remain' },
        ],
      },
      takeaway: 'Understanding that cancer begins at the cellular level underscores the immense importance of early detection before cells invade surrounding tissues.',
    },
    disclaimer: 'This lesson is for health literacy only. It cannot be used to determine tumor status or self-diagnose symptoms.',
  },
  {
    id: 'cancer-types',
    section: 'types',
    title: 'Common Cancer Types: Focus on High-Burden Cancers in India',
    summary: 'Clinical overviews of Breast, Cervical, Oral Cavity, Lung, and Colorectal cancers, which represent the highest health burden in South Asia.',
    estimatedReadTime: '5 min read',
    reviewedDate: 'November 2026',
    source: {
      name: 'ICMR-NCDIR Report: Clinicopathological Profile of Cancers in India',
      organization: 'Indian Council of Medical Research (ICMR)',
      url: 'https://www.ncdirindia.org',
    },
    content: {
      intro: 'According to the ICMR National Cancer Registry Programme (NCRP), Breast and Cervical cancers are the most common in Indian women, while Oral cavity and Lung cancers are most prevalent among Indian men.',
      keyPoints: [
        'Oral Cavity Cancer: Highly prevalent in India primarily due to smokeless tobacco (khaini, gutkha, betel quid/paan) use. Early signs include white patches (leukoplakia) or red patches (erythroplakia) in the mouth.',
        'Breast Cancer: The leading cancer among women in India. Often detected as a painless firm lump in the breast tissue or underarm, or nipple retraction.',
        'Cervical Cancer: Strongly linked to persistent infection with high-risk Human Papillomavirus (HPV). Preventable through adolescent vaccination and detectable at the precancerous stage.',
        'Lung Cancer: Primarily driven by tobacco smoking, but increasingly diagnosed in non-smokers exposed to high urban particulate air pollution and secondhand smoke.',
        'Colorectal Cancer: Rising incidence associated with dietary shifts, higher intake of ultra-processed meats, low dietary fiber, and sedentary lifestyle.',
      ],
      deepDive: {
        subtitle: 'High-Burden Cancers Overview (ICMR Guidelines)',
        description: 'Key anatomical sites prioritized under the National Health Mission (NHM) Population-Based Screening (PBS) program in India:',
        bulletList: [
          'Oral Cancer: Accounts for nearly 30% of global oral cancer cases, predominantly linked to chewable tobacco products.',
          'Cervical Cancer: Second leading cause of female cancer mortality in India; early visual inspection with acetic acid (VIA) or HPV DNA testing can prevent progression.',
          'Breast Cancer: Early detection through monthly self-awareness and clinical breast examination (CBE) achieves over 90% 5-year survival rates.',
        ],
      },
      takeaway: 'Many common cancers in India are either preventable through behavioral changes (avoiding tobacco/paan, HPV vaccine) or curable if detected at early stages.',
    },
    disclaimer: 'Listing common types is purely educational and does not predict individual medical risks.',
  },
  {
    id: 'cancer-warning-signs',
    section: 'warning-signs',
    title: 'Recognizing Warning Signs: The "C.A.U.T.I.O.N." Framework',
    summary: 'Evidence-based warning signs that require timely medical evaluation by a qualified doctor, using the internationally recognized CAUTION guide.',
    estimatedReadTime: '4 min read',
    reviewedDate: 'November 2026',
    source: {
      name: 'Operational Framework for Screening and Management of Common Cancers',
      organization: 'Ministry of Health and Family Welfare (MoHFW), Govt of India',
      url: 'https://nhm.gov.in',
    },
    content: {
      intro: 'Not every lump or symptom is cancer, but recognizing persistent bodily changes allows clinicians to catch serious conditions early when outcomes are best.',
      keyPoints: [
        'C — Change in bowel or bladder habits (persistent diarrhea, constipation, or blood in stool/urine).',
        'A — A sore or mouth ulcer that does not heal within two to three weeks.',
        'U — Unusual bleeding or discharge (post-menopausal bleeding, bleeding between periods, coughing blood).',
        'T — Thickening or painless lump in the breast, testicles, neck, armpit, or groin.',
        'I — Indigestion or chronic difficulty swallowing that does not resolve with standard antacids.',
        'O — Obvious change in the size, shape, color, or borders of a wart or mole.',
        'N — Nagging cough or persistent hoarseness of voice lasting longer than three weeks.',
      ],
      deepDive: {
        subtitle: 'When to See a Healthcare Professional',
        description: 'Guidelines from the Ministry of Health & Family Welfare (MoHFW):',
        bulletList: [
          'Symptom Duration: If any of the above warning signs persist continuously for more than 2 to 3 weeks, consult a physician promptly.',
          'Painless Does Not Mean Harmless: Many early-stage malignant tumors (such as breast lumps or oral lesions) are completely painless at initial onset.',
          'Unexplained Weight Loss: Losing 5% or more of body weight over 6 months without dieting or exercise requires clinical evaluation.',
        ],
      },
      takeaway: 'Having a warning sign does not mean you have cancer, but having it checked by a qualified clinician provides peace of mind and saves lives.',
    },
    disclaimer: 'This list is not a diagnostic tool. Self-examination cannot replace professional physical examinations and diagnostic imaging.',
  },
  {
    id: 'cancer-risk-factors',
    section: 'risk-factors',
    title: 'Major Risk Factors: Modifiable vs. Non-Modifiable Causes',
    summary: 'Scientific analysis of carcinogens, behavioral risk factors, infectious agents, and genetic predispositions.',
    estimatedReadTime: '5 min read',
    reviewedDate: 'November 2026',
    source: {
      name: 'WHO Global Action Plan for Prevention of NCDs & ICMR Guidelines',
      organization: 'World Health Organization & ICMR',
      url: 'https://www.who.int/cancer/prevention',
    },
    content: {
      intro: 'Cancer results from the interaction between a person’s genetic factors and external agents categorized into physical carcinogens (ultraviolet/ionizing radiation), chemical carcinogens (tobacco, asbestos, arsenic), and biological carcinogens (viruses and bacteria).',
      keyPoints: [
        'Tobacco Use: The single largest preventable cause of cancer worldwide. In India, both smoked tobacco (bidi, cigarettes) and smokeless chewable tobacco (gutkha, khaini, zarda) cause extensive cancers of the lung, oral cavity, pharynx, and esophagus.',
        'Infectious Carcinogens: Around 13% of cancers globally are caused by oncogenic infections: HPV (cervical/anogenital cancer), Hepatitis B & C (liver cancer), and Helicobacter pylori (stomach cancer).',
        'Alcohol Consumption: A potent Group 1 carcinogen linked to cancers of the oral cavity, esophagus, liver, colorectal, and breast. Risk increases proportionally with consumption.',
        'Obesity & Sedentary Lifestyle: Excess adipose tissue causes chronic low-grade inflammation and elevated insulin/estrogen levels, increasing risks for colorectal, breast, and endometrial cancers.',
        'Environmental & Occupational Exposures: Asbestos, silica dust, outdoor air pollution (PM2.5), and indoor smoke from burning unvented biomass fuels.',
      ],
      deepDive: {
        subtitle: 'What Percentage of Cancers are Preventable?',
        description: 'WHO and ICMR research estimates that between 30% and 50% of all cancer cases can be prevented by avoiding key risk factors and implementing existing evidence-based prevention strategies.',
      },
      takeaway: 'While non-modifiable factors like aging and inherited mutations play a role, lifestyle choices directly influence the majority of preventable cancer causes.',
    },
    disclaimer: 'Cancer risks are statistical epidemiological observations, not guarantees of individual disease development or exemption.',
  },
  {
    id: 'cancer-prevention',
    section: 'prevention',
    title: 'Evidence-Based Risk Reduction & Prevention Strategies',
    summary: 'Practical, actionable steps endorsed by public-health authorities to minimize cancer risk throughout life.',
    estimatedReadTime: '4 min read',
    reviewedDate: 'November 2026',
    source: {
      name: 'National Programme for Prevention and Control of Cancer, Diabetes, CVD and Stroke (NPCDCS)',
      organization: 'Ministry of Health and Family Welfare (MoHFW)',
      url: 'https://nhm.gov.in',
    },
    content: {
      intro: 'Primary prevention offers the most cost-effective, long-term public health approach for cancer control. Making informed personal and community decisions dramatically lowers risk.',
      keyPoints: [
        'Complete Tobacco Abstinence: Never start using bidi, cigarettes, gutkha, paan masala, or e-cigarettes. Quitting tobacco at any age reduces cancer risk substantially over time.',
        'HPV & Hepatitis B Vaccination: HPV vaccines for adolescents prevent cervical and oropharyngeal cancers. Hepatitis B vaccination protects the liver against cirrhosis and hepatocellular carcinoma.',
        'Balanced, Plant-Forward Diet: Consume varied vegetables, fruits, legumes, and whole grains rich in natural antioxidants and dietary fiber. Minimize processed and red meats.',
        'Regular Physical Exercise: Aim for at least 150 minutes of moderate aerobic exercise (e.g., brisk walking, cycling) weekly to maintain metabolic health and hormonal balance.',
        'Sun Protection & Workplace Safety: Protect skin from excess UV radiation and use protective equipment when handling industrial chemicals or dust.',
      ],
      deepDive: {
        subtitle: 'Key Government Prophylactic Recommendations (India)',
        description: 'Public health initiatives under the Ministry of Health and Family Welfare:',
        bulletList: [
          'Universal Immunization Program (UIP): Provides Hepatitis B birth doses to prevent chronic carrier status.',
          'National Tobacco Control Programme (NTCP): Offers free cessation support via the National Quitline (1800-11-2356).',
          'Nutritional Guidelines: The National Institute of Nutrition (ICMR-NIN) recommends at least 400g of fresh vegetables and fruits daily.',
        ],
      },
      takeaway: 'Prevention is not an all-or-nothing effort; every positive lifestyle step cumulatively protects your body’s cellular health.',
    },
    disclaimer: 'Adopting healthy habits minimizes risk but cannot completely eliminate the biological possibility of developing disease.',
  },
  {
    id: 'cancer-screening',
    section: 'screening',
    title: 'Screening Awareness & Early Detection Protocols',
    summary: 'Recommended screening schedules for breast, cervical, and oral cancers in the general public.',
    estimatedReadTime: '5 min read',
    reviewedDate: 'November 2026',
    source: {
      name: 'Population-Based Screening Guidelines for Common Cancers',
      organization: 'MoHFW & National Health Mission (NHM)',
      url: 'https://nhm.gov.in/index1.php?lang=1&level=2&sublinkid=1048&lid=604',
    },
    content: {
      intro: 'Screening refers to testing healthy, asymptomatic individuals to identify precancerous lesions or early-stage cancer when treatment is most effective and curative.',
      keyPoints: [
        'Oral Cancer Screening: Visual inspection and palpation of the oral cavity by a trained healthcare worker at primary health centres every 5 years for adults aged 30 and above, particularly tobacco users.',
        'Breast Cancer Screening: Clinical Breast Examination (CBE) every 5 years for women aged 30–65 in public health settings. Women aged 40–50+ can discuss screening mammography frequency with their doctor.',
        'Cervical Cancer Screening: Visual Inspection with Acetic Acid (VIA) or HPV DNA testing every 5 years for women aged 30–65 at government Ayushman Bharat Health and Wellness Centres.',
        'Colon Cancer Screening: Fecal Occult Blood Test (FOBT/FIT) or colonoscopy starting at age 45–50 for average-risk individuals.',
      ],
      deepDive: {
        subtitle: 'India Public Health Screening Guidelines (Ages 30–65)',
        description: 'Services provided under the Ayushman Bharat Comprehensive Primary Health Care program:',
        tableData: [
          { col1: 'Oral Cancer', col2: 'Visual Inspection & Palpation', col3: 'Every 5 years (Age 30–65, all adults)' },
          { col1: 'Breast Cancer', col2: 'Clinical Breast Exam (CBE)', col3: 'Every 5 years (Age 30–65, women)' },
          { col1: 'Cervical Cancer', col2: 'Visual Inspection with Acetic Acid (VIA) / HPV Test', col3: 'Every 5 years (Age 30–65, women)' },
        ],
      },
      takeaway: 'Participating in recommended population screenings catches cellular abnormalities before they turn into invasive cancers.',
    },
    disclaimer: 'Screening recommendations vary by personal medical history and family risk profile. Consult a clinician for customized screening timing.',
  },
  {
    id: 'cancer-misconceptions',
    section: 'misconceptions',
    title: 'Debunking Common Cancer Myths with Scientific Evidence',
    summary: 'Clear, compassionate explanations dispelling fear-driven myths surrounding contagion, biopsies, and alternative cures.',
    estimatedReadTime: '4 min read',
    reviewedDate: 'November 2026',
    source: {
      name: 'WHO Mythbusters on Noncommunicable Diseases & Tata Memorial Centre Patient Guide',
      organization: 'WHO & Tata Memorial Centre',
      url: 'https://tmc.gov.in',
    },
    content: {
      intro: 'Stigma, fear, and misinformation often delay patients from seeking timely, evidence-based care. Knowing the medical facts dispels unwarranted anxiety.',
      keyPoints: [
        'Myth: "Cancer is contagious and can spread through physical contact or sharing food." Fact: Cancer is not infectious and cannot spread from one human to another through contact, touch, or caregiving.',
        'Myth: "A biopsy or needle puncture causes cancer to spread rapidly." Fact: Biopsies are safe, precision procedures standard in oncology; needle biopsies do not cause metastases and are essential to choose the right treatment.',
        'Myth: "Sugar feeds cancer, so cutting all carbohydrates cures tumors." Fact: All cells use glucose for energy; strictly avoiding dietary sugar does not selectively starve cancer cells and can cause severe malnutrition in patients.',
        'Myth: "Herbal tonics or miracle alkaline waters can replace chemotherapy or surgery." Fact: No scientifically proven herbal remedy cures cancer on its own. Delaying conventional medical care for unverified remedies worsens prognosis significantly.',
        'Myth: "A cancer diagnosis is always an untreatable death sentence." Fact: With modern diagnostics, surgical oncology, targeted therapy, and immunotherapy, millions of cancer patients lead long, cancer-free lives.',
      ],
      takeaway: 'Always base health decisions on peer-reviewed clinical science and verified medical consensus rather than social media rumors.',
    },
    disclaimer: 'Complementary wellness approaches (like meditation or balanced nutrition) can aid well-being, but must NEVER replace prescribed oncology treatment plans.',
  },
];

export const cancerLessonsHi: CancerLesson[] = [
  {
    id: 'cancer-basics',
    section: 'basics',
    title: 'कैंसर की मूल बातें: कोशिकाएं असामान्य कैसे बनती हैं',
    summary: 'कैंसर क्या है, कोशिका विभाजन, सौम्य (Benign) और घातक (Malignant) ट्यूमर में अंतर और असामान्य वृद्धि का कारण।',
    estimatedReadTime: '4 मिनट का पठन',
    reviewedDate: 'नवंबर 2026',
    source: {
      name: 'डब्ल्यूएचओ कैंसर तथ्य पत्रक एवं आईसीएमआर राष्ट्रीय कैंसर रजिस्ट्री',
      organization: 'विश्व स्वास्थ्य संगठन और ICMR-NCDIR',
      url: 'https://www.who.int/news-room/fact-sheets/detail/cancer',
    },
    content: {
      intro: 'कैंसर कोई एक बीमारी नहीं है, बल्कि 200 से अधिक विभिन्न विकारों का एक समूह है जिसमें असामान्य कोशिकाएं अनियंत्रित रूप से बढ़ती हैं और अपनी सामान्य सीमाओं को पार कर अन्य अंगों में फैल सकती हैं।',
      keyPoints: [
        'सामान्य कोशिकाएं एक निश्चित क्रम में बढ़ती हैं, विभाजित होती हैं और समाप्त होती हैं। कैंसर कोशिकाएं विभाजन रोकने के संकेतों की अनदेखी करती हैं और स्वतः नष्ट (apoptosis) नहीं होतीं।',
        'सौम्य ट्यूमर (Benign Tumors) गैर-कैंसरयुक्त गांठें होती हैं; वे आसपास के ऊतकों पर आक्रमण नहीं करतीं और न ही शरीर के दूर के हिस्सों में फैलती हैं।',
        'घातक ट्यूमर (Malignant Tumors) कैंसरयुक्त होते हैं; उनकी कोशिकाएं आसपास के ऊतकों में घुसपैठ कर रक्त या लिम्फ वाहिकाओं के माध्यम से अन्य अंगों में द्वितीयक ट्यूमर (मेटास्टेसिस) बना सकती हैं।',
        'स्टेजिंग (स्टेज I से IV) ट्यूमर के आकार और उसके प्रसार की सीमा को दर्शाती है, जिससे डॉक्टर सटीक उपचार योजना तय करते हैं।',
      ],
      deepDive: {
        subtitle: 'सौम्य (Benign) बनाम घातक (Malignant) लक्षण',
        description: 'आईसीएमआर ऑन्कोलॉजी शैक्षिक दिशानिर्देशों द्वारा निर्धारित मुख्य अंतर:',
        tableData: [
          { col1: 'वृद्धि की गति', col2: 'धीमी और एक खोल में सीमित', col3: 'तेज, अनियमित और आसपास के ऊतकों में घुसपैठ' },
          { col1: 'फैलाव (मेटास्टेसिस)', col2: 'अन्य अंगों में कभी नहीं फैलता', col3: 'रक्त और लिम्फ के जरिए दूर के अंगों में फैल सकता है' },
          { col1: 'पुनरावृत्ति (Recurrence)', col2: 'सर्जरी द्वारा निकालने पर शायद ही दोबारा हो', col3: 'यदि सूक्ष्म कोशिकाएं बची रहें तो दोबारा हो सकता है' },
        ],
      },
      takeaway: 'यह समझना आवश्यक है कि कैंसर कोशिकीय स्तर से शुरू होता है। इसलिए अन्य अंगों में फैलने से पहले प्रारंभिक पहचान करना जीवन रक्षक है।',
    },
    disclaimer: 'यह पाठ केवल स्वास्थ्य साक्षरता के लिए है। इसका उपयोग स्वयं ट्यूमर का निदान करने के लिए न करें।',
  },
  {
    id: 'cancer-types',
    section: 'types',
    title: 'सामान्य कैंसर के प्रकार: भारत में उच्च बोझ वाले कैंसर',
    summary: 'स्तन, गर्भाशय ग्रीवा (Cervical), मुंह (Oral), फेफड़े और कोलोरेक्टल कैंसर का नैदानिक अवलोकन।',
    estimatedReadTime: '5 मिनट का पठन',
    reviewedDate: 'नवंबर 2026',
    source: {
      name: 'आईसीएमआर-एनसीडीआईआर रिपोर्ट: भारत में कैंसर का क्लिनिकल प्रोफाइल',
      organization: 'भारतीय आयुर्विज्ञान अनुसंधान परिषद (ICMR)',
      url: 'https://www.ncdirindia.org',
    },
    content: {
      intro: 'आईसीएमआर राष्ट्रीय कैंसर रजिस्ट्री के अनुसार, भारतीय महिलाओं में स्तन और गर्भाशय ग्रीवा कैंसर सबसे आम हैं, जबकि भारतीय पुरुषों में मुंह और फेफड़ों का कैंसर सबसे अधिक पाया जाता है।',
      keyPoints: [
        'ओरल (मुंह का) कैंसर: भारत में मुख्य रूप से तंबाकू, खैनी, गुटखा और पान मसाला चबाने से होता है। शुरुआती लक्षणों में मुंह में सफेद पैच (ल्यूकोप्लाकिया) या लाल पैच (एरिथ्रोप्लाकिया) शामिल हैं।',
        'स्तन कैंसर: भारतीय महिलाओं में सबसे प्रमुख कैंसर। अक्सर स्तन या कांख (armpit) में दर्द रहित गांठ या निपल के अंदर खिंचने से पहचाना जाता है।',
        'सर्वाइकल (गर्भाशय ग्रीवा) कैंसर: ह्यूमन पैपिलोमावायरस (HPV) के संक्रमण से संबंधित। किशोरावस्था में टीकाकरण और नियमित स्क्रीनिंग से पूरी तरह रोके जाने योग्य है।',
        'फेफड़ों का कैंसर: मुख्य रूप से धूम्रपान के कारण होता है, लेकिन वायु प्रदूषण और सेकेंडहैंड धुएं के कारण गैर-धूम्रपान करने वालों में भी बढ़ रहा है।',
        'कोलोरेक्टल कैंसर: अल्ट्रा-प्रोसेस्ड मांसाहार, फाइबर की कमी और निष्क्रिय जीवनशैली के कारण आंत के कैंसर के मामलों में वृद्धि हो रही है।',
      ],
      deepDive: {
        subtitle: 'उच्च-बोझ कैंसर अवलोकन (आईसीएमआर और राष्ट्रीय स्वास्थ्य मिशन)',
        description: 'राष्ट्रीय स्वास्थ्य मिशन (NHM) के तहत प्राथमिकता प्राप्त 3 कैंसर:',
        bulletList: [
          'मुंह का कैंसर: दुनिया भर के मुंह के कैंसर के मामलों में लगभग 30% भारत में होते हैं, जिसका मुख्य कारण चबाने वाला तंबाकू है।',
          'सर्वाइकल कैंसर: महिलाओं में कैंसर से मृत्यु का दूसरा बड़ा कारण; एसिटिक एसिड (VIA) जांच या एचपीवी परीक्षण से शुरुआती पहचान संभव है।',
          'स्तन कैंसर: समय पर मैमोग्राफी और क्लिनिकल परीक्षण (CBE) से 90% से अधिक मामलों में 5 साल की उत्तरजीविता हासिल होती है।',
        ],
      },
      takeaway: 'भारत में अधिकांश आम कैंसर स्वस्थ आदतों (तंबाकू से दूरी, एचपीवी टीका) से रोके जा सकते हैं या शुरुआती जांच से पूरी तरह ठीक हो सकते हैं।',
    },
    disclaimer: 'यह सूची केवल शैक्षिक है और व्यक्तिगत जोखिम का अनुमान नहीं लगाती।',
  },
  {
    id: 'cancer-warning-signs',
    section: 'warning-signs',
    title: 'चेतावनी संकेतों की पहचान: "C.A.U.T.I.O.N." नियम',
    summary: 'शरीर के ऐसे महत्वपूर्ण बदलाव जिन्हें नजरअंदाज नहीं करना चाहिए और समय पर डॉक्टर से जांच करानी चाहिए।',
    estimatedReadTime: '4 मिनट का पठन',
    reviewedDate: 'नवंबर 2026',
    source: {
      name: 'आम कैंसर की स्क्रीनिंग और प्रबंधन दिशानिर्देश',
      organization: 'स्वास्थ्य एवं परिवार कल्याण मंत्रालय, भारत सरकार',
      url: 'https://nhm.gov.in',
    },
    content: {
      intro: 'हर गांठ या लक्षण कैंसर नहीं होता, लेकिन शरीर में लगातार रहने वाले असामान्य परिवर्तनों को पहचानना जरूरी है ताकि गंभीर स्थिति की शुरुआत में ही पहचान हो सके।',
      keyPoints: [
        'C — शौच या मूत्र त्याग की आदतों में लगातार बदलाव (लगातार दस्त, कब्ज या मल/मूत्र में खून)।',
        'A — मुंह या त्वचा का कोई ऐसा छाला या घाव जो 2 से 3 हफ्तों में ठीक न हो।',
        'U — शरीर से असामान्य रक्तस्राव या रिसाव (मासिक धर्म के बाद रक्तस्राव, खांसने पर खून आना)।',
        'T — स्तन, अंडकोष, गर्दन या कांख में किसी दर्द रहित गांठ या सूजन का होना।',
        'I — लगातार बदहजमी या भोजन निगलने में लगातार कठिनाई होना।',
        'O — किसी तिल, मस्से या निशान के आकार, रंग या बनावट में अचानक बदलाव आना।',
        'N — 3 सप्ताह से अधिक समय तक लगातार रहने वाली खांसी या आवाज का बैठना।',
      ],
      deepDive: {
        subtitle: 'डॉक्टर को कब दिखाएं?',
        description: 'स्वास्थ्य मंत्रालय (MoHFW) के महत्वपूर्ण दिशानिर्देश:',
        bulletList: [
          'लक्षण की अवधि: यदि कोई चेतावनी संकेत 2 से 3 सप्ताह से अधिक समय तक बना रहता है, तो तुरंत डॉक्टर से संपर्क करें।',
          'दर्द न होने का अर्थ सुरक्षित होना नहीं है: शुरुआती कैंसर की अधिकांश गांठें शुरुआत में बिल्कुल दर्दरहित होती हैं।',
          'अस्पष्ट वजन घटना: बिना किसी व्यायाम या डाइटिंग के 6 महीने में 5% या अधिक वजन घटना जांच का संकेत है।',
        ],
      },
      takeaway: 'चेतावनी संकेत होने का मतलब यह नहीं कि आपको कैंसर ही है, लेकिन डॉक्टर से जांच कराने से समय रहते सही इलाज मिल सकता है।',
    },
    disclaimer: 'यह सूची कोई नैदानिक उपकरण नहीं है। पेशेवर जांच और इमेजिंग परीक्षण ही सही स्थिति बता सकते हैं।',
  },
  {
    id: 'cancer-risk-factors',
    section: 'risk-factors',
    title: 'प्रमुख जोखिम कारक: परिवर्तनीय बनाम गैर-परिवर्तनीय कारण',
    summary: 'कार्सिनोजेन, जीवनशैली, वायरस और आनुवंशिक कारणों का वैज्ञानिक विश्लेषण।',
    estimatedReadTime: '5 मिनट का पठन',
    reviewedDate: 'नवंबर 2026',
    source: {
      name: 'गैर-संचारी रोगों की रोकथाम हेतु डब्ल्यूएचओ एवं आईसीएमआर दिशानिर्देश',
      organization: 'विश्व स्वास्थ्य संगठन और ICMR',
      url: 'https://www.who.int/cancer/prevention',
    },
    content: {
      intro: 'कैंसर व्यक्ति के आनुवंशिक कारकों और बाहरी कार्सिनोजेन्स (रासायनिक, भौतिक और जैविक एजेंटों) के आपसी संपर्क से विकसित होता है।',
      keyPoints: [
        'तंबाकू का सेवन: दुनिया भर में कैंसर का सबसे बड़ा रोके जाने योग्य कारण। भारत में बीड़ी, सिगरेट और गुटखा/खैनी दोनों फेफड़ों और मुंह के कैंसर का मुख्य कारण हैं।',
        'संक्रामक एजेंट: दुनिया में लगभग 13% कैंसर संक्रमणों से जुड़े हैं: एचपीवी (सर्वाइकल कैंसर), हेपेटाइटिस बी और सी (लिवर कैंसर), और एच. पाइलोरी (पेट का कैंसर)।',
        'शराब (अल्कोहल): यह ग्रुप 1 कार्सिनोजेन है जो मुंह, भोजन नली, लिवर और स्तन कैंसर के जोखिम को बढ़ाता है।',
        'मोटापा और निष्क्रियता: अतिरिक्त वसा शरीर में पुरानी सूजन और हार्मोनल असंतुलन पैदा करती है, जिससे स्तन और कोलोरेक्टल कैंसर का खतरा बढ़ता है।',
        'पर्यावरणीय कारक: एस्बेस्टस, धूल, वायु प्रदूषण (PM2.5) और बिना वेंटिलेशन वाले चूल्हे का धुआं।',
      ],
      deepDive: {
        subtitle: 'कितने प्रतिशत कैंसर रोके जा सकते हैं?',
        description: 'डब्ल्यूएचओ और आईसीएमआर के अनुसार, 30% से 50% कैंसर मामलों को स्वस्थ जीवनशैली और जोखिम कारकों से बचकर रोका जा सकता है।',
      },
      takeaway: 'उम्र या आनुवंशिकी को बदला नहीं जा सकता, लेकिन हमारी जीवनशैली के फैसले अधिकांश रोके जा सकने वाले कैंसरों से हमारी रक्षा करते हैं।',
    },
    disclaimer: 'जोखिम कारक सांख्यिकीय अवलोकन हैं; ये किसी व्यक्ति के बीमार होने या सुरक्षित रहने की गारंटी नहीं देते।',
  },
  {
    id: 'cancer-prevention',
    section: 'prevention',
    title: 'साक्ष्य-आधारित रोकथाम और जोखिम कम करने की रणनीतियां',
    summary: 'कैंसर के जोखिम को कम करने के लिए दैनिक जीवन में अपनाए जाने वाले व्यावहारिक कदम।',
    estimatedReadTime: '4 मिनट का पठन',
    reviewedDate: 'नवंबर 2026',
    source: {
      name: 'कैंसर रोकथाम एवं नियंत्रण राष्ट्रीय कार्यक्रम (NPCDCS)',
      organization: 'स्वास्थ्य एवं परिवार कल्याण मंत्रालय (MoHFW)',
      url: 'https://nhm.gov.in',
    },
    content: {
      intro: 'प्राथमिक रोकथाम कैंसर नियंत्रण का सबसे प्रभावी और किफायती तरीका है। व्यक्तिगत स्तर पर सही निर्णय लेना जोखिम को काफी कम करता है।',
      keyPoints: [
        'तंबाकू का पूर्ण त्याग: सिगरेट, बीड़ी, गुटखा, खैनी या ई-सिगरेट कभी शुरू न करें। किसी भी उम्र में तंबाकू छोड़ना तुरंत लाभ पहुंचाता है।',
        'एचपीवी और हेपेटाइटिस बी का टीका: किशोरियों में एचपीवी टीका सर्वाइकल कैंसर से बचाता है। हेपेटाइटिस बी टीका लिवर कैंसर से सुरक्षा देता है।',
        'पौष्टिक आहार: ताजे फल, हरी सब्जियां, फलियां और साबुत अनाज का भरपूर सेवन करें। प्रोसेस्ड और रेड मीट सीमित करें।',
        'नियमित व्यायाम: सप्ताह में कम से कम 150 मिनट मध्यम व्यायाम (जैसे तेज चलना, साइकिल चलाना) करें।',
        'धूप और रसायनों से बचाव: अत्यधिक तेज धूप से त्वचा की रक्षा करें और औद्योगिक काम में सुरक्षा उपकरण पहनें।',
      ],
      deepDive: {
        subtitle: 'प्रमुख सरकारी रोकथाम योजनाएं (भारत)',
        description: 'स्वास्थ्य मंत्रालय द्वारा चलाई जा रही प्रमुख पहलें:',
        bulletList: [
          'सार्वभौमिक टीकाकरण कार्यक्रम: नवजात शिशुओं को हेपेटाइटिस बी का टीका मुफ्त उपलब्ध कराया जाता है।',
          'राष्ट्रीय तंबाकू नियंत्रण कार्यक्रम: राष्ट्रीय क्विटलाइन (1800-11-2356) द्वारा तंबाकू छोड़ने हेतु मुफ्त सहायता।',
          'राष्ट्रीय पोषण संस्थान (ICMR-NIN): प्रतिदिन कम से कम 400 ग्राम ताजे फल और सब्जियां खाने की सलाह देता है।',
        ],
      },
      takeaway: 'रोकथाम कोई कठिन काम नहीं है; स्वस्थ जीवनशैली का हर छोटा कदम आपकी कोशिकाओं को सुरक्षित रखता है।',
    },
    disclaimer: 'स्वस्थ आदतें जोखिम को बहुत कम करती हैं, लेकिन बीमारी की संभावना को शून्य नहीं कर सकतीं।',
  },
  {
    id: 'cancer-screening',
    section: 'screening',
    title: 'स्क्रीनिंग जागरूकता और प्रारंभिक पहचान के नियम',
    summary: 'स्तन, गर्भाशय ग्रीवा और मुंह के कैंसर के लिए अनुशंसित जांच का समय और तरीका।',
    estimatedReadTime: '5 मिनट का पठन',
    reviewedDate: 'नवंबर 2026',
    source: {
      name: 'आम कैंसर की जनसंख्या-आधारित स्क्रीनिंग दिशानिर्देश',
      organization: 'MoHFW एवं राष्ट्रीय स्वास्थ्य मिशन (NHM)',
      url: 'https://nhm.gov.in/index1.php?lang=1&level=2&sublinkid=1048&lid=604',
    },
    content: {
      intro: 'स्क्रीनिंग का अर्थ है स्वस्थ और बिना लक्षण वाले लोगों की जांच करना ताकि कैंसर या कैंसर-पूर्व बदलावों को उस समय पकड़ा जा सके जब इलाज सबसे आसान और सफल होता है।',
      keyPoints: [
        'ओरल कैंसर स्क्रीनिंग: प्राथमिक स्वास्थ्य केंद्रों पर प्रशिक्षित स्वास्थ्य कर्मियों द्वारा 30 वर्ष और उससे अधिक उम्र के सभी वयस्कों (विशेषकर तंबाकू उपयोगकर्ताओं) की हर 5 साल में मुंह की जांच।',
        'स्तन कैंसर स्क्रीनिंग: 30 से 65 वर्ष की महिलाओं के लिए हर 5 साल में क्लिनिकल ब्रेस्ट एग्जाम (CBE)। 40-50 वर्ष के बाद डॉक्टर से मैमोग्राफी पर चर्चा करें।',
        'सर्वाइकल कैंसर स्क्रीनिंग: 30 से 65 वर्ष की महिलाओं के लिए आयुष्मान भारत स्वास्थ्य केंद्रों पर हर 5 साल में एसिटिक एसिड (VIA) या एचपीवी डीएनए जांच।',
        'कोलन कैंसर स्क्रीनिंग: 45 से 50 वर्ष की आयु से मल में गुप्त रक्त (FOBT/FIT) या कोलोनोस्कोपी जांच।',
      ],
      deepDive: {
        subtitle: 'भारत सरकार के स्क्रीनिंग दिशानिर्देश (उम्र 30 से 65 वर्ष)',
        description: 'आयुष्मान भारत प्राथमिक स्वास्थ्य केंद्रों पर उपलब्ध सेवाएं:',
        tableData: [
          { col1: 'मुंह का कैंसर', col2: 'दृश्य निरीक्षण और जांच', col3: 'हर 5 वर्ष में (30-65 आयु वर्ग के सभी वयस्क)' },
          { col1: 'स्तन कैंसर', col2: 'क्लिनिकल स्तन परीक्षण (CBE)', col3: 'हर 5 वर्ष में (30-65 आयु वर्ग की महिलाएं)' },
          { col1: 'सर्वाइकल कैंसर', col2: 'एसिटिक एसिड परीक्षण (VIA) / एचपीवी', col3: 'हर 5 वर्ष में (30-65 आयु वर्ग की महिलाएं)' },
        ],
      },
      takeaway: 'अनुशंसित स्क्रीनिंग कार्यक्रमों में भाग लेने से कैंसर को गंभीर होने से पहले ही रोका जा सकता है।',
    },
    disclaimer: 'पारिवारिक इतिहास और व्यक्तिगत स्वास्थ्य के अनुसार स्क्रीनिंग का समय अलग हो सकता है। डॉक्टर से सलाह लें।',
  },
  {
    id: 'cancer-misconceptions',
    section: 'misconceptions',
    title: 'वैज्ञानिक तथ्यों से कैंसर के आम मिथकों का खंडन',
    summary: 'छुआछूत, बायोप्सी और वैकल्पिक उपचारों से जुड़े मिथकों का स्पष्ट और दयालु स्पष्टीकरण।',
    estimatedReadTime: '4 मिनट का पठन',
    reviewedDate: 'नवंबर 2026',
    source: {
      name: 'डब्ल्यूएचओ गैर-संचारी रोग मिथक निवारण एवं टाटा मेमोरियल सेंटर गाइड',
      organization: 'WHO और टाटा मेमोरियल सेंटर',
      url: 'https://tmc.gov.in',
    },
    content: {
      intro: 'डर और गलत सूचनाओं के कारण लोग समय पर डॉक्टर के पास जाने में झिझकते हैं। सही वैज्ञानिक तथ्य जानने से अनावश्यक घबराहट दूर होती है।',
      keyPoints: [
        'मिथक: "कैंसर छूने या साथ खाना खाने से फैलता है।" तथ्य: कैंसर कोई संक्रामक रोग नहीं है और यह शारीरिक संपर्क या भोजन साझा करने से कभी नहीं फैलता।',
        'मिथक: "बायोप्सी कराने से कैंसर तेजी से फैल जाता है।" तथ्य: बायोप्सी पूरी तरह से सुरक्षित जांच है जो सही दवा और इलाज तय करने के लिए अनिवार्य है। इससे कैंसर नहीं फैलता।',
        'मिथक: "मीठा (चीनी) खाने से कैंसर बढ़ता है, इसलिए चीनी छोड़ने से ट्यूमर खत्म हो जाता है।" तथ्य: शरीर की सभी कोशिकाओं को ग्लूकोज की जरूरत होती है। पूरी तरह चीनी बंद करने से मरीज कमजोर हो सकता है, लेकिन कैंसर खत्म नहीं होता।',
        'मिथक: "घरेलू काढ़े या चमत्कारी पानी से कीमोथेरेपी के बिना कैंसर ठीक हो सकता है।" तथ्य: कोई भी घरेलू काढ़ा कैंसर को खत्म नहीं कर सकता। डॉक्टरी इलाज में देरी करना जानलेवा हो सकता है।',
        'मिथक: "कैंसर का मतलब हमेशा मौत है।" तथ्य: आधुनिक चिकित्सा, सर्जरी, लक्षित थेरेपी और इम्यूनोथेरेपी से लाखों लोग कैंसर से पूरी तरह ठीक होकर सामान्य जीवन जी रहे हैं।',
      ],
      takeaway: 'हमेशा सोशल मीडिया की अफवाहों के बजाय प्रमाणित चिकित्सा विशेषज्ञों और विज्ञान पर भरोसा करें।',
    },
    disclaimer: 'ध्यान या पौष्टिक आहार स्वास्थ्य के लिए अच्छे हैं, लेकिन वे डॉक्टर द्वारा निर्धारित कैंसर उपचार का विकल्प कभी नहीं हो सकते।',
  },
];

export const cancerLessonsTe: CancerLesson[] = [
  {
    id: 'cancer-basics',
    section: 'basics',
    title: 'క్యాన్సర్ ప్రాథమిక అంశాలు: కణాలు అసాధారణంగా ఎలా మారతాయి',
    summary: 'క్యాన్సర్ అంటే ఏమిటి, కణ విభజన, బినైన్ (Benign) మరియు మాలిగ్నెంట్ (Malignant) కణితిల మధ్య తేడా.',
    estimatedReadTime: '4 నిమిషాల పఠనం',
    reviewedDate: 'నవంబర్ 2026',
    source: {
      name: 'WHO క్యాన్సర్ నివేదిక & ICMR నేషనల్ క్యాన్సర్ రిజిస్ట్రీ ప్రోగ్రామ్',
      organization: 'ప్రపంచ ఆరోగ్య సంస్థ & ICMR-NCDIR',
      url: 'https://www.who.int/news-room/fact-sheets/detail/cancer',
    },
    content: {
      intro: 'క్యాన్సర్ అనేది ఒకే వ్యాధి కాదు, 200 కంటే ఎక్కువ వివిధ రకాల రుగ్మతల సమూహం. దీనిలో అసాధారణ కణాలు నియంత్రణ లేకుండా పెరిగి శరీరంలోని ఇతర భాగాలకు వ్యాపించవచ్చు.',
      keyPoints: [
        'సాధారణ కణాలు ఒక పద్ధతి ప్రకారం పెరిగి, విభజన చెంది, నిర్దిష్ట సమయానికి నశిస్తాయి. క్యాన్సర్ కణాలు ఈ సహజ మరణాన్ని (apoptosis) విస్మరించి నిరంతరం పెరుగుతాయి.',
        'బినైన్ కణితులు (Benign Tumors): ఇవి క్యాన్సర్ లేని గడ్డలు; ఇవి సమీప కణజాలాలపై దాడి చేయవు లేదా శరీరంలోని ఇతర భాగాలకు వ్యాపించవు.',
        'మాలిగ్నెంట్ కణితులు (Malignant Tumors): ఇవి క్యాన్సర్ కణితులు; ఇవి సమీప కణజాలాలలోకి చొచ్చుకుపోయి, రక్తం లేదా లింఫ్ ద్వారా ఇతర అవయవాలకు వ్యాపిస్తాయి (మెటాస్టాసిస్).',
        'స్టేజింగ్ (స్టేజ్ I నుండి IV): కణితి పరిమాణం మరియు వ్యాప్తిని వివరిస్తుంది, దీని ఆధారంగా వైద్యులు సరైన చికిత్సా మార్గాన్ని నిర్ణయిస్తారు.',
      ],
      deepDive: {
        subtitle: 'బినైన్ vs మాలిగ్నెంట్ లక్షణాలు (ICMR మార్గదర్శకాలు)',
        description: 'భారత వైద్య పరిశోధనా మండలి (ICMR) గుర్తించిన ప్రధాన తేడాలు:',
        tableData: [
          { col1: 'వృద్ధి రేటు', col2: 'సాధారణంగా నెమ్మదిగా, ఒక పొరలో పరిమితం', col3: 'వేగంగా, క్రమరహితంగా, కణజాలాలలోకి చొచ్చుకుపోతుంది' },
          { col1: 'వ్యాప్తి (మెటాస్టాసిస్)', col2: 'ఇతర అవయవాలకు ఎప్పటికీ వ్యాపించదు', col3: 'రక్తం మరియు లింఫ్ ద్వారా ఇతర భాగాలకు చేరుతుంది' },
          { col1: 'తిరిగి రావడం (Recurrence)', col2: 'శస్త్రచికిత్స ద్వారా తొలగిస్తే మళ్లీ రాదు', col3: 'సూక్ష్మ కణాలు మిగిలి ఉంటే మళ్లీ వచ్చే అవకాశం ఉంది' },
        ],
      },
      takeaway: 'క్యాన్సర్ కణాల స్థాయిలో ప్రారంభమవుతుందని అర్థం చేసుకోవడం ద్వారా, కణాలు ఇతర భాగాలకు వ్యాపించక ముందే గుర్తించడం ప్రాణాలను కాపాడుతుందని తెలుస్తుంది.',
    },
    disclaimer: 'ఈ పాఠం ఆరోగ్య అవగాహన కోసం మాత్రమే. స్వయంగా రోగ నిర్ధారణ చేసుకోవడానికి దీనిని ఉపయోగించవద్దు.',
  },
  {
    id: 'cancer-types',
    section: 'types',
    title: 'సాధారణ క్యాన్సర్ రకాలు: భారతదేశంలో అధిక ప్రాబల్యం ఉన్న క్యాన్సర్లు',
    summary: 'రొమ్ము, గర్భాశయ ముఖద్వారం (Cervical), నోటి క్యాన్సర్, ఊపిరితిత్తులు మరియు పెద్దప్రేగు క్యాన్సర్ల సమగ్ర వివరాలు.',
    estimatedReadTime: '5 నిమిషాల పఠనం',
    reviewedDate: 'నవంబర్ 2026',
    source: {
      name: 'ICMR-NCDIR నివేదిక: భారతదేశంలో క్యాన్సర్ల గణాంకాలు',
      organization: 'భారత వైద్య పరిశోధనా మండలి (ICMR)',
      url: 'https://www.ncdirindia.org',
    },
    content: {
      intro: 'ICMR జాతీయ క్యాన్సర్ రిజిస్ట్రీ ప్రకారం, భారతీయ మహిళల్లో రొమ్ము మరియు గర్భాశయ ముఖద్వార క్యాన్సర్లు, మరియు పురుషులలో నోటి మరియు ఊపిరితిత్తుల క్యాన్సర్లు అత్యధికంగా నమోదవుతున్నాయి.',
      keyPoints: [
        'నోటి క్యాన్సర్: గుట్కా, ఖైనీ, పాన్ మరియు పొగాకు నమలడం వల్ల భారతదేశంలో అధికంగా వస్తుంది. నోటిలో మానని పుండ్లు, తెల్లటి మచ్చలు (ల్యూకోప్లాకియా) ప్రారంభ సంకేతాలు.',
        'రొమ్ము క్యాన్సర్: భారతీయ మహిళల్లో అత్యంత సాధారణమైనది. రొమ్ములో లేదా చంక భాగంలో నొప్పిలేని గడ్డలు ఏర్పడటం దీని ప్రాథమిక లక్షణం.',
        'సర్వైకల్ (గర్భాశయ ముఖద్వార) క్యాన్సర్: HPV వైరస్ సంక్రమణ వల్ల వస్తుంది. యుక్తవయస్సులో టీకా వేయించడం మరియు స్క్రీనింగ్ ద్వారా పూర్తిగా నివారించవచ్చు.',
        'ఊపిరితిత్తుల క్యాన్సర్: ధూమపానం వల్ల వస్తుంది, అయితే వాయు కాలుష్యం వల్ల పొగతాగని వారిలో కూడా పెరుగుతోంది.',
        'పెద్దప్రేగు క్యాన్సర్: ప్రాసెస్ చేసిన మాంసం, పీచు పదార్థాల లోపం మరియు వ్యాయామం లేకపోవడం వల్ల కేసుల సంఖ్య పెరుగుతోంది.',
      ],
      deepDive: {
        subtitle: 'భారతదేశంలో ప్రాధాన్యత కలిగిన క్యాన్సర్లు (NHM మార్గదర్శకాలు)',
        description: 'జాతీయ ఆరోగ్య మిషన్ (NHM) స్క్రీనింగ్ కార్యక్రమం దృష్టిసారించిన 3 ప్రధాన క్యాన్సర్లు:',
        bulletList: [
          'నోటి క్యాన్సర్: ప్రపంచవ్యాప్త కేసులలో 30% భారతదేశంలోనే ఉన్నాయి, పొగాకు నమలడమే ప్రధాన కారణం.',
          'సర్వైకల్ క్యాన్సర్: మహిళల్లో క్యాన్సర్ మరణాలకు రెండవ ప్రధాన కారణం; VIA పరీక్ష ద్వారా ముందస్తుగా గుర్తించవచ్చు.',
          'రొమ్ము క్యాన్సర్: క్రమం తప్పకుండా క్లినికల్ రొమ్ము పరీక్షలు (CBE) చేయించుకోవడం ద్వారా 90% పైగా నయం చేయవచ్చు.',
        ],
      },
      takeaway: 'భారతదేశంలో వచ్చే అనేక సాధారణ క్యాన్సర్లను మంచి జీవనశైలి ద్వారా నివారించవచ్చు లేదా ముందస్తుగా గుర్తిస్తే పూర్తిగా నయం చేయవచ్చు.',
    },
    disclaimer: 'ఈ సమాచారం సాధారణ అవగాహన కోసం మాత్రమే, వ్యక్తిగత వైద్య ప్రమాదాన్ని అంచనా వేయదు.',
  },
  {
    id: 'cancer-warning-signs',
    section: 'warning-signs',
    title: 'హెచ్చరిక సంకేతాల గుర్తింపు: "C.A.U.T.I.O.N." నియమం',
    summary: 'వైద్యుల సంప్రదింపులు అవసరమయ్యే ప్రాథమిక హెచ్చరిక సంకేతాలు.',
    estimatedReadTime: '4 నిమిషాల పఠనం',
    reviewedDate: 'నవంబర్ 2026',
    source: {
      name: 'సాధారణ క్యాన్సర్ల స్క్రీనింగ్ మరియు నిర్వహణ మార్గదర్శకాలు',
      organization: 'ఆరోగ్య మరియు కుటుంబ సంక్షేమ మంత్రిత్వ శాఖ, భారత ప్రభుత్వం',
      url: 'https://nhm.gov.in',
    },
    content: {
      intro: 'శరీరంలో కనిపించే ప్రతి గడ్డ క్యాన్సర్ కాదు, కానీ దీర్ఘకాలిక మార్పులను గమనించి సకాలంలో వైద్యుడిని సంప్రదించడం ముఖ్యం.',
      keyPoints: [
        'C — ప్రేగు లేదా మూత్రాశయ అలవాట్లలో నిరంతర మార్పులు (రక్తస్రావం, దీర్ఘకాలిక మలబద్ధకం లేదా విరేచనాలు).',
        'A — నోటిలో లేదా చర్మంపై 2 నుండి 3 వారాలైనా మానని పుండు.',
        'U — అసాధారణ రక్తస్రావం లేదా స్రావాలు (రుతువిరతి తర్వాత రక్తస్రావం, దగ్గులో రక్తం రావడం).',
        'T — రొమ్ము, మెడ, గజ్జలు లేదా చంకలలో నొప్పిలేని గడ్డలు కనిపించడం.',
        'I — అజీర్ణం లేదా ఆహారం మింగడంలో దీర్ఘకాలిక ఇబ్బంది.',
        'O — పుట్టుమచ్చలు లేదా పులిపిరుల పరిమాణం, రంగు లేదా ఆకారంలో ఆకస్మిక మార్పులు.',
        'N — 3 వారాల కంటే ఎక్కువ కాలం ఉండే దగ్గు లేదా గొంతు బొంగురుపోవడం.',
      ],
      deepDive: {
        subtitle: 'వైద్యుడిని ఎప్పుడు సంప్రదించాలి?',
        description: 'కేంద్ర ఆరోగ్య మంత్రిత్వ శాఖ కీలక మార్గదర్శకాలు:',
        bulletList: [
          'లక్షణాల వ్యవధి: పైన పేర్కొన్న ఏ హెచ్చరిక సంకేతమైనా 2 నుండి 3 వారాలకు మించి ఉంటే ఆలస్యం చేయకుండా వైద్యుడిని సంప్రదించండి.',
          'నొప్పి లేకపోవడం అంటే ప్రమాదం లేదని కాదు: ప్రారంభ దశ క్యాన్సర్ గడ్డలు నొప్పిని కలిగించవు.',
          'కారణం లేకుండా బరువు తగ్గడం: ఎలాంటి డైటింగ్ లేకుండా 6 నెలల్లో 5% లేదా అంతకంటే ఎక్కువ బరువు తగ్గడం.',
        ],
      },
      takeaway: 'ఈ సంకేతాలు ఉన్నంత మాత్రాన క్యాన్సర్ ఉన్నట్లు కాదు, కానీ వైద్యుడి వద్ద పరీక్ష చేయించుకోవడం ప్రశాంతతను మరియు ప్రాణాలను కాపాడుతుంది.',
    },
    disclaimer: 'ఈ జాబితా రోగ నిర్ధారణ సాధనం కాదు. అర్హత కలిగిన వైద్యుల పరీక్ష మాత్రమే ఖచ్చితమైన సమాచారాన్ని ఇస్తుంది.',
  },
  {
    id: 'cancer-risk-factors',
    section: 'risk-factors',
    title: 'ప్రధాన ప్రమాద కారకాలు: మార్చదగిన vs మార్చలేని కారణాలు',
    summary: 'కార్సినోజెన్లు, జీవనశైలి, వైరస్లు మరియు జన్యుపరమైన కారకాల విశ్లేషణ.',
    estimatedReadTime: '5 నిమిషాల పఠనం',
    reviewedDate: 'నవంబర్ 2026',
    source: {
      name: 'నాన్-కమ్యూనికబుల్ వ్యాధుల నివారణ మార్గదర్శకాలు',
      organization: 'ప్రపంచ ఆరోగ్య సంస్థ & ICMR',
      url: 'https://www.who.int/cancer/prevention',
    },
    content: {
      intro: 'క్యాన్సర్ అనేది జన్యుపరమైన అంశాలు మరియు బాహ్య కార్సినోజెన్ల (రసాయనాలు, రేడియేషన్, వైరస్లు) మధ్య పరస్పర చర్య వల్ల కలుగుతుంది.',
      keyPoints: [
        'పొగాకు వినియోగం: ప్రపంచవ్యాప్తంగా క్యాన్సర్‌కు అతిపెద్ద నివారించదగిన కారణం. బీడీలు, సిగరెట్లు మరియు గుట్కా/ఖైనీ నోటి మరియు ఊపిరితిత్తుల క్యాన్సర్‌కు కారణమవుతాయి.',
        'వైరస్ సంక్రమణలు: ప్రపంచవ్యాప్తంగా 13% క్యాన్సర్లు వైరస్‌ల వల్ల వస్తాయి: HPV (సర్వైకల్ క్యాన్సర్), హెపటైటిస్ B & C (కాలేయ క్యాన్సర్).',
        'మద్యపానం: నోటి, ఆహారవాహిక, కాలేయం మరియు రొమ్ము క్యాన్సర్ల ప్రమాదాన్ని పెంచే గ్రూప్ 1 కార్సినోజెన్.',
        'ఊబకాయం మరియు నిశ్చల జీవనశైలి: అధిక కొవ్వు కణజాలం దీర్ఘకాలిక వాపును కలిగిస్తుంది, రొమ్ము మరియు పెద్దప్రేగు క్యాన్సర్ ప్రమాదాన్ని పెంచుతుంది.',
        'పర్యావరణ కారకాలు: ఆస్బెస్టాస్, సిలికా దుమ్ము, వాయు కాలుష్యం (PM2.5) మరియు వంట పొగ.',
      ],
      deepDive: {
        subtitle: 'ఎంత శాతం క్యాన్సర్లను నివారించవచ్చు?',
        description: 'WHO మరియు ICMR పరిశోధనల ప్రకారం, 30% నుండి 50% క్యాన్సర్లను ఆరోగ్యకరమైన జీవనశైలి ద్వారా పూర్తిగా నివారించవచ్చు.',
      },
      takeaway: 'వయస్సును మనం మార్చలేము, కానీ మనం ఎంచుకునే ఆరోగ్యకరమైన జీవనశైలి చాలా వరకు క్యాన్సర్ల నుండి మనల్ని కాపాడుతుంది.',
    },
    disclaimer: 'ప్రమాద కారకాలు గణాంక సమాచారం మాత్రమే; ఇవి ప్రతి వ్యక్తికి ఖచ్చితంగా వ్యాధి వస్తుందని చెప్పలేవు.',
  },
  {
    id: 'cancer-prevention',
    section: 'prevention',
    title: 'ఆధారాల ఆధారిత నివారణ మరియు ప్రమాద తగ్గింపు పద్ధతులు',
    summary: 'క్యాన్సర్ ప్రమాదాన్ని తగ్గించడానికి అనుసరించాల్సిన ఆచరణాత్మక చర్యలు.',
    estimatedReadTime: '4 నిమిషాల పఠనం',
    reviewedDate: 'నవంబర్ 2026',
    source: {
      name: 'జాతీయ క్యాన్సర్ నివారణ మరియు నియంత్రణ కార్యక్రమం (NPCDCS)',
      organization: 'ఆరోగ్య మరియు కుటుంబ సంక్షేమ మంత్రిత్వ శాఖ (MoHFW)',
      url: 'https://nhm.gov.in',
    },
    content: {
      intro: 'ప్రాథమిక నివారణ అనేది క్యాన్సర్‌ను నిరోధించడానికి అత్యంత ప్రభావవంతమైన మరియు సరసమైన మార్గం.',
      keyPoints: [
        'పొగాకును పూర్తిగా విడనాడటం: సిగరెట్లు, బీడీలు, గుట్కా, ఖైనీ వంటి ఉత్పత్తులను ఎప్పుడూ వాడవద్దు. పొగాకు మానేయడం వెంటనే ఆరోగ్యాన్ని మెరుగుపరుస్తుంది.',
        'HPV & హెపటైటిస్ B టీకాలు: యుక్తవయస్సులో బాలికలకు ఇచ్చే HPV టీకా సర్వైకల్ క్యాన్సర్‌ను నివారిస్తుంది. హెపటైటిస్ B టీకా కాలేయ క్యాన్సర్ నుండి రక్షిస్తుంది.',
        'సమతుల్య ఆహారం: తాజా కూరగాయలు, పండ్లు, చిరుధాన్యాలు ఎక్కువగా తీసుకోవాలి. ప్రాసెస్ చేసిన మాంసాహారాన్ని తగ్గించాలి.',
        'క్రమం తప్పని వ్యాయామం: వారానికి కనీసం 150 నిమిషాల పాటు వేగంగా నడవడం లేదా సైక్లింగ్ చేయడం మంచిది.',
        'ఎండ మరియు రసాయనాల నుండి రక్షణ: తీవ్రమైన ఎండ నుండి చర్మాన్ని కాపాడుకోవడం మరియు పారిశ్రామిక పనుల్లో రక్షణ పరికరాలు వాడటం.',
      ],
      deepDive: {
        subtitle: 'ప్రభుత్వ కీలక నివారణా చర్యలు (భారతదేశం)',
        description: 'ఆరోగ్య మంత్రిత్వ శాఖ ఆధ్వర్యంలోని కీలక కార్యక్రమాలు:',
        bulletList: [
          'సార్వత్రిక టీకా కార్యక్రమం: నవజాత శిశువులకు ఉచిత హెపటైటిస్ B టీకా అందించడం.',
          'జాతీయ పొగాకు నియంత్రణ కార్యక్రమం: క్విట్‌లైన్ (1800-11-2356) ద్వారా ఉచిత కౌన్సిలింగ్.',
          'నేషనల్ ఇన్స్టిట్యూట్ ఆఫ్ న్యూట్రిషన్ (NIN): ప్రతిరోజూ కనీసం 400 గ్రాముల తాజా పండ్లు, కూరగాయలు తినాలని సిఫార్సు చేస్తోంది.',
        ],
      },
      takeaway: 'నివారణ అనేది కష్టమైన విషయం కాదు; ఆరోగ్యకరమైన అలవాట్లు మన శరీర కణాలను దృఢంగా రక్షిస్తాయి.',
    },
    disclaimer: 'ఆరోగ్యకరమైన అలవాట్లు ప్రమాదాన్ని బాగా తగ్గిస్తాయి, కానీ జీవసంబంధిత అవకాశాన్ని పూర్తిగా సున్నా చేయలేవు.',
  },
  {
    id: 'cancer-screening',
    section: 'screening',
    title: 'స్క్రీనింగ్ అవగాహన మరియు ముందస్తు గుర్తింపు నిబంధనలు',
    summary: 'రొమ్ము, గర్భాశయ ముఖద్వారం మరియు నోటి క్యాన్సర్ల కోసం సిఫార్సు చేయబడిన స్క్రీనింగ్ పరీక్షల వివరాలు.',
    estimatedReadTime: '5 నిమిషాల పఠనం',
    reviewedDate: 'నవంబర్ 2026',
    source: {
      name: 'పాపులేషన్ బేస్డ్ క్యాన్సర్ స్క్రీనింగ్ మార్గదర్శకాలు',
      organization: 'కేంద్ర ఆరోగ్య మంత్రిత్వ శాఖ & జాతీయ ఆరోగ్య మిషన్ (NHM)',
      url: 'https://nhm.gov.in/index1.php?lang=1&level=2&sublinkid=1048&lid=604',
    },
    content: {
      intro: 'లక్షణాలు లేని ఆరోగ్యవంతమైన వ్యక్తులలో ముందస్తు దశలోనే వ్యాధిని గుర్తించడానికి చేసే పరీక్షలను స్క్రీనింగ్ అంటారు.',
      keyPoints: [
        'నోటి క్యాన్సర్ స్క్రీనింగ్: 30 సంవత్సరాలు పైబడిన వ్యక్తులకు (ముఖ్యంగా పొగాకు వాడేవారికి) ప్రాథమిక ఆరోగ్య కేంద్రాలలో ప్రతి 5 సంవత్సరాలకు నోటి పరీక్ష.',
        'రొమ్ము క్యాన్సర్ స్క్రీనింగ్: 30 నుండి 65 సంవత్సరాల మహిళలకు ప్రతి 5 సంవత్సరాలకు క్లినికల్ రొమ్ము పరీక్ష (CBE). 40 ఏళ్ల తర్వాత మమోగ్రఫీ గురించి వైద్యుడిని సంప్రదించండి.',
        'సర్వైకల్ క్యాన్సర్ స్క్రీనింగ్: 30 నుండి 65 సంవత్సరాల మహిళలకు ఆయుష్మాన్ భారత్ కేంద్రాలలో ప్రతి 5 సంవత్సరాలకు ఎసిటిక్ యాసిడ్ (VIA) లేదా HPV DNA పరీక్ష.',
        'పెద్దప్రేగు క్యాన్సర్ స్క్రీనింగ్: 45-50 సంవత్సరాల వయస్సు నుండి మలంలో రక్త పరీక్ష (FOBT/FIT) లేదా కొలొనోస్కోపీ.',
      ],
      deepDive: {
        subtitle: 'భారత ప్రభుత్వ స్క్రీనింగ్ మార్గదర్శకాలు (వయస్సు 30 నుండి 65 సంవత్సరాలు)',
        description: 'ఆయుష్మాన్ భారత్ ప్రాథమిక ఆరోగ్య కేంద్రాలలో అందించే సేవలు:',
        tableData: [
          { col1: 'నోటి క్యాన్సర్', col2: 'నోటి దృశ్య పరీక్ష మరియు స్పర్శ పరీక్ష', col3: 'ప్రతి 5 సంవత్సరాలకు (30-65 వయస్సు గల అందరికీ)' },
          { col1: 'రొమ్ము క్యాన్సర్', col2: 'క్లినికల్ రొమ్ము పరీక్ష (CBE)', col3: 'ప్రతి 5 సంవత్సరాలకు (30-65 వయస్సు గల మహిళలకు)' },
          { col1: 'సర్వైకల్ క్యాన్సర్', col2: 'ఎసిటిక్ యాసిడ్ పరీక్ష (VIA) / HPV', col3: 'ప్రతి 5 సంవత్సరాలకు (30-65 వయస్సు గల మహిళలకు)' },
        ],
      },
      takeaway: 'క్రమం తప్పకుండా స్క్రీనింగ్ పరీక్షల్లో పాల్గొనడం ద్వారా క్యాన్సర్‌ను ప్రారంభంలోనే అడ్డుకోవచ్చు.',
    },
    disclaimer: 'వ్యక్తిగత మరియు కుటుంబ ఆరోగ్య చరిత్రను బట్టి స్క్రీనింగ్ సమయం మారవచ్చు. వైద్యుడిని సంప్రదించండి.',
  },
  {
    id: 'cancer-misconceptions',
    section: 'misconceptions',
    title: 'శాస్త్రీయ ఆధారాలతో క్యాన్సర్ సాధారణ అపోహల నివృత్తి',
    summary: 'క్యాన్సర్ అంటువ్యాధి కాదని, బయాప్సీ సురక్షితమైనదని వివరించే అంశాలు.',
    estimatedReadTime: '4 నిమిషాల పఠనం',
    reviewedDate: 'నవంబర్ 2026',
    source: {
      name: 'WHO మిత్ బస్టర్స్ & టాటా మెమోరియల్ సెంటర్ గైడ్',
      organization: 'WHO మరియు టాటా మెమోరియల్ సెంటర్',
      url: 'https://tmc.gov.in',
    },
    content: {
      intro: 'భయాలు మరియు తప్పుడు సమాచారం వల్ల రోగులు సకాలంలో సరైన చికిత్స తీసుకోవడంలో ఆలస్యం చేస్తారు. వాస్తవాలను తెలుసుకోవడం ధైర్యాన్ని ఇస్తుంది.',
      keyPoints: [
        'అపోహ: "క్యాన్సర్ రోగిని తాకడం లేదా కలిసి తినడం వల్ల ఇతరులకు వ్యాపిస్తుంది." వాస్తవం: క్యాన్సర్ అంటువ్యాధి కాదు; ఇది ఎవరికీ తాకడం వల్ల వ్యాపించదు.',
        'అపోహ: "బయాప్సీ పరీక్ష చేయిస్తే క్యాన్సర్ మరింత వేగంగా వ్యాపిస్తుంది." వాస్తవం: బయాప్సీ ఖచ్చితమైన మరియు సురక్షితమైన పరీక్ష. సరైన మందులు ఎంచుకోవడానికి ఇది అత్యంత ఆవశ్యకం.',
        'అపోహ: "చక్కెర పూర్తిగా మానేస్తే క్యాన్సర్ కణాలు నశిస్తాయి." వాస్తవం: శరీరంలోని అన్ని కణాలకు గ్లూకోజ్ అవసరం. చక్కెర పూర్తిగా మానేయడం వల్ల రోగి బలహీనపడతాడు తప్ప క్యాన్సర్ తగ్గదు.',
        'అపోహ: "నాటు మందులు లేదా ఆల్కలీన్ నీటితో క్యాన్సర్‌ను నయం చేయవచ్చు." వాస్తవం: ఎలాంటి నిరూపిత శాస్త్రీయ ఆధారాలు లేని నాటు మందులు వాడటం ప్రాణాలకే ప్రమాదం.',
        'అపోహ: "క్యాన్సర్ వస్తే ఇక బ్రతకడం అసాధ్యం." వాస్తవం: ఆధునిక వైద్యం, శస్త్రచికిత్సలు, టార్గెటెడ్ థెరపీలతో లక్షలాది మంది క్యాన్సర్‌ను జయించి సాధారణ జీవితాన్ని గడుపుతున్నారు.',
      ],
      takeaway: 'సోషల్ మీడియా వదంతులను నమ్మకుండా ఎల్లప్పుడూ వైద్య నిపుణులు మరియు శాస్త్రీయ వాస్తవాలపై నమ్మకం ఉంచండి.',
    },
    disclaimer: 'సమతుల్య ఆహారం మరియు ధ్యానం మంచి ఆరోగ్యాన్నిస్తాయి, కానీ అవి డాక్టర్ సూచించిన క్యాన్సర్ చికిత్సకు ప్రత్యామ్నాయం కావు.',
  },
];

export const getLocalizedCancerLessons = (lang: Language): CancerLesson[] => {
  if (lang === 'hi') return cancerLessonsHi;
  if (lang === 'te') return cancerLessonsTe;
  return cancerLessonsEn;
};

export const cancerLessons = cancerLessonsEn;
