import { Language } from '../i18n/translations';
import { QuizQuestion } from '../types';
import { quizQuestions } from './quizData';

export interface TranslatedQuizItem {
  statement: string;
  options: [string, string]; // [Fact, Myth]
  explanation: string;
  sourceLabel: string;
}

export const translatedQuizzes: Record<Language, Record<'Cancer' | 'TB', Record<string, TranslatedQuizItem>>> = {
  en: {
    Cancer: {
      'cancer-1': {
        statement: 'Cancer is one single disease that affects everyone in the exact same way.',
        options: ['Fact', 'Myth'],
        explanation: 'Cancer is an umbrella term for a large group of diseases that can start in almost any organ or tissue. Each type has distinct genetic mutations, clinical characteristics, and targeted treatment protocols.',
        sourceLabel: 'WHO — Cancer Fact Sheet',
      },
      'cancer-2': {
        statement: 'Early detection through recommended screening can find certain cancers or precancerous changes before symptoms appear.',
        options: ['Fact', 'Myth'],
        explanation: 'Evidence-based screening programs (such as mammography, cervical cytology/HPV testing, and colonoscopy) can detect abnormalities at early stages when curative treatment is generally most effective.',
        sourceLabel: 'CDC — Cancer Screening Recommendations',
      },
      'cancer-3': {
        statement: 'Only people who smoke cigarettes can develop lung cancer.',
        options: ['Fact', 'Myth'],
        explanation: 'While cigarette smoking remains the leading preventable cause of lung cancer, non-smokers can also develop lung cancer due to exposure to radon gas, secondhand smoke, air pollution, and genetic predispositions.',
        sourceLabel: 'CDC — Lung Cancer Awareness',
      },
      'cancer-4': {
        statement: 'Human Papillomavirus (HPV) vaccination helps prevent multiple cancers, including cervical and oropharyngeal cancers.',
        options: ['Fact', 'Myth'],
        explanation: 'HPV vaccination is a proven public-health intervention that protects against high-risk HPV types responsible for over 90% of cervical cancers as well as anal, vulvar, and head/neck cancers.',
        sourceLabel: 'WHO — Cervical Cancer Elimination Initiative',
      },
      'cancer-5': {
        statement: 'Performing a clinical biopsy causes cancer cells to spread uncontrollably through the bloodstream.',
        options: ['Fact', 'Myth'],
        explanation: 'Extensive oncological research demonstrates that standard diagnostic biopsies do not cause cancer to spread. A biopsy is essential for obtaining precise histological diagnosis and biomarker testing to select the correct treatment.',
        sourceLabel: 'National Cancer Institute — Cancer Diagnosis',
      },
      'cancer-6': {
        statement: 'Cancer is an infectious disease that can spread from person to person through touch or sharing meals.',
        options: ['Fact', 'Myth'],
        explanation: 'Cancer itself cannot spread between people through social contact, saliva, or sharing items. While certain viral infections (like HPV or Hepatitis B) are transmissible and increase cancer risk, cancer cells cannot be caught like an infection.',
        sourceLabel: 'WHO — Cancer Prevention & Causes',
      },
    },
    TB: {
      'tb-1': {
        statement: 'TB usually spreads through the air when a person with infectious pulmonary TB coughs, sneezes, speaks, or sings.',
        options: ['Fact', 'Myth'],
        explanation: 'Mycobacterium tuberculosis bacteria are expelled into the air in microscopic droplet nuclei when someone with active lung TB coughs. Inhalation of these aerosol particles is the primary route of transmission.',
        sourceLabel: 'WHO — Tuberculosis Fact Sheet',
      },
      'tb-2': {
        statement: 'A person with latent TB infection (LTBI) can pass tuberculosis bacteria to other individuals.',
        options: ['Fact', 'Myth'],
        explanation: 'In latent TB infection, the immune system keeps the bacteria dormant. Individuals with LTBI have no symptoms, feel completely healthy, and cannot transmit TB to anyone else.',
        sourceLabel: 'CDC — Latent TB vs Active TB Disease',
      },
      'tb-3': {
        statement: 'Active tuberculosis can usually be cured with a complete, uninterrupted course of prescribed antimicrobials.',
        options: ['Fact', 'Myth'],
        explanation: 'Active drug-susceptible TB is curable with a standard 4-to-6-month combination regimen of first-line antibiotics (such as Isoniazid, Rifampicin, Pyrazinamide, and Ethambutol) taken under treatment supervision.',
        sourceLabel: 'WHO — Consolidated Guidelines on Tuberculosis',
      },
      'tb-4': {
        statement: 'Tuberculosis bacteria can only infect the lungs and cannot affect other organs.',
        options: ['Fact', 'Myth'],
        explanation: 'While pulmonary TB is most common, extrapulmonary tuberculosis can affect the lymph nodes, bones and joints (Pott disease), pleura, central nervous system (TB meningitis), and genitourinary tract.',
        sourceLabel: 'CDC — Tuberculosis Clinical Overview',
      },
      'tb-5': {
        statement: 'You can contract TB by shaking hands, sharing drinking glasses, or using the same toilet seat as a patient.',
        options: ['Fact', 'Myth'],
        explanation: 'TB is strictly an airborne pathogen. It is NOT spread through surface contact, sharing food or cutlery, shaking hands, kissing, or touching clothes/linens.',
        sourceLabel: 'CDC — How Tuberculosis Spreads',
      },
      'tb-6': {
        statement: 'Patients can safely stop their TB medications as soon as their cough and fever go away.',
        options: ['Fact', 'Myth'],
        explanation: 'Stopping treatment prematurely allows remaining dormant bacteria to multiply and develop resistance to first-line medicines, leading to Multidrug-Resistant TB (MDR-TB), which requires longer, more complex treatment.',
        sourceLabel: 'WHO — Treatment of Drug-Resistant TB',
      },
    },
  },
  hi: {
    Cancer: {
      'cancer-1': {
        statement: 'कैंसर एक ही बीमारी है जो हर व्यक्ति को बिल्कुल एक जैसे तरीके से प्रभावित करती है।',
        options: ['तथ्य', 'मिथक'],
        explanation: 'कैंसर 200 से अधिक विभिन्न रोगों का एक समूह है। प्रत्येक प्रकार के कैंसर के आनुवंशिक उत्परिवर्तन, लक्षण और उपचार के तरीके अलग-अलग होते हैं।',
        sourceLabel: 'डब्ल्यूएचओ — कैंसर तथ्य पत्रक',
      },
      'cancer-2': {
        statement: 'समय पर अनुशंसित स्क्रीनिंग (जांच) से लक्षण दिखने से पहले ही कुछ कैंसर या कैंसर-पूर्व बदलावों की पहचान की जा सकती है।',
        options: ['तथ्य', 'मिथक'],
        explanation: 'प्रमाण-आधारित स्क्रीनिंग कार्यक्रम (जैसे मैमोग्राफी, पेप स्मीयर/एचपीवी टेस्ट) प्रारंभिक अवस्था में ही विकृतियों की पहचान कर लेते हैं जब उपचार सबसे अधिक प्रभावी होता है।',
        sourceLabel: 'सीडीसी और आईसीएमआर — कैंसर स्क्रीनिंग दिशानिर्देश',
      },
      'cancer-3': {
        statement: 'फेफड़ों का कैंसर केवल उन्हीं लोगों को होता है जो सिगरेट या बीड़ी पीते हैं।',
        options: ['तथ्य', 'मिथक'],
        explanation: 'यद्यपि धूम्रपान मुख्य कारण है, लेकिन गैर-धूम्रपान करने वाले भी रेडॉन गैस, सेकेंडहैंड धुएं, वायु प्रदूषण और आनुवंशिक कारणों से फेफड़ों के कैंसर का शिकार हो सकते हैं।',
        sourceLabel: 'सीडीसी — फेफड़ों का कैंसर जागरूकता',
      },
      'cancer-4': {
        statement: 'ह्यूमन पेपिलोमावायरस (एचपीवी) का टीका सर्वाइकल (गर्भाशय ग्रीवा) कैंसर सहित कई कैंसरों से बचाव करता है।',
        options: ['तथ्य', 'मिथक'],
        explanation: 'एचपीवी टीकाकरण एक सिद्ध सार्वजनिक स्वास्थ्य उपाय है जो उन खतरनाक वायरस से बचाता है जो 90% से अधिक सर्वाइकल कैंसर के लिए जिम्मेदार हैं।',
        sourceLabel: 'डब्ल्यूएचओ — सर्वाइकल कैंसर उन्मूलन पहल',
      },
      'cancer-5': {
        statement: 'बायोप्सी जांच कराने से कैंसर के सेल्स पूरे शरीर में तेजी से फैल जाते हैं।',
        options: ['तथ्य', 'मिथक'],
        explanation: 'व्यापक ऑन्कोलॉजिकल शोध यह साबित करता है कि बायोप्सी से कैंसर नहीं फैलता। सही दवा और उपचार के चयन के लिए बायोप्सी अनिवार्य और पूरी तरह सुरक्षित है।',
        sourceLabel: 'टाटा मेमोरियल सेंटर और एनसीआई — कैंसर निदान',
      },
      'cancer-6': {
        statement: 'कैंसर एक संक्रामक रोग है जो छूने या साथ बैठकर खाना खाने से दूसरे व्यक्ति में फैल सकता है।',
        options: ['तथ्य', 'मिथक'],
        explanation: 'कैंसर छूने, गले मिलने या भोजन साझा करने से नहीं फैलता। यह कोई संक्रामक रोग नहीं है।',
        sourceLabel: 'डब्ल्यूएचओ — कैंसर रोकथाम और कारण',
      },
    },
    TB: {
      'tb-1': {
        statement: 'टीबी आमतौर पर हवा के जरिए तब फैलती है जब फेफड़ों की टीबी का मरीज खांसता, छींकता या बोलता है।',
        options: ['तथ्य', 'मिथक'],
        explanation: 'माइकोबैक्टीरियम ट्यूबरकुलोसिस बैक्टीरिया हवा में बारीक बूंदों के रूप में निकलते हैं। बंद और कम हवादार कमरे में इन बूंदों को सांस के जरिए अंदर लेने से संक्रमण होता है।',
        sourceLabel: 'डब्ल्यूएचओ — क्षयरोग तथ्य पत्रक',
      },
      'tb-2': {
        statement: 'जिस व्यक्ति को लेटेंट टीबी (सुप्त टीबी संक्रमण) है, वह दूसरों में टीबी फैला सकता है।',
        options: ['तथ्य', 'मिथक'],
        explanation: 'लेटेंट टीबी में बैक्टीरिया शरीर में निष्क्रिय रहते हैं। ऐसे व्यक्ति में कोई लक्षण नहीं होते, वे स्वस्थ महसूस करते हैं और किसी अन्य व्यक्ति में संक्रमण नहीं फैला सकते।',
        sourceLabel: 'केंद्रीय टीबी प्रभाग — लेटेंट टीबी दिशानिर्देश',
      },
      'tb-3': {
        statement: 'सक्रिय टीबी को निर्धारित दवाओं (डॉट्स) का पूरा कोर्स नियमित रूप से लेकर पूरी तरह ठीक किया जा सकता है।',
        options: ['तथ्य', 'मिथक'],
        explanation: 'सक्रिय टीबी मानक प्रथम पंक्ति के एंटीबायोटिक्स के 6 महीने के पूर्ण उपचार से 100% साध्य और ठीक होने योग्य बीमारी है।',
        sourceLabel: 'राष्ट्रीय टीबी उन्मूलन कार्यक्रम (NTEP)',
      },
      'tb-4': {
        statement: 'टीबी केवल फेफड़ों में ही हो सकती है और शरीर के अन्य अंगों को प्रभावित नहीं कर सकती।',
        options: ['तथ्य', 'मिथक'],
        explanation: 'फेफड़ों की टीबी सबसे आम है, लेकिन एक्स्ट्रा-पल्मोनरी टीबी लिम्फ नोड्स, हड्डियों/रीढ़, गुर्दे और मस्तिष्क (टीबी मेनिनजाइटिस) में भी हो सकती है।',
        sourceLabel: 'सीडीसी — टीबी रोग अवलोकन',
      },
      'tb-5': {
        statement: 'मरीज से हाथ मिलाने, एक ही बर्तन में खाना खाने या शौचालय साझा करने से टीबी हो सकती है।',
        options: ['तथ्य', 'मिथक'],
        explanation: 'टीबी केवल हवा के माध्यम से फैलती है। यह सतहों को छूने, बर्तन साझा करने, हाथ मिलाने या कपड़ों से बिल्कुल नहीं फैलती।',
        sourceLabel: 'सीडीसी — टीबी कैसे फैलती है और कैसे नहीं',
      },
      'tb-6': {
        statement: 'खांसी और बुखार कम होते ही मरीज सुरक्षित रूप से अपनी टीबी की दवाएं बंद कर सकता है।',
        options: ['तथ्य', 'मिथक'],
        explanation: 'दवा समय से पहले बंद करने से बचे हुए बैक्टीरिया ताकतवर हो जाते हैं और दवा-प्रतिरोधी टीबी (MDR-TB) बन जाते हैं, जिसका इलाज अधिक कठिन होता है। दवा का कोर्स पूरा करना अनिवार्य है।',
        sourceLabel: 'डब्ल्यूएचओ — ड्रग-प्रतिरोधी टीबी का उपचार',
      },
    },
  },
  te: {
    Cancer: {
      'cancer-1': {
        statement: 'క్యాన్సర్ అనేది ప్రతి ఒక్కరినీ ఒకే విధంగా ప్రభావితం చేసే ఒకే ఒక్క వ్యాధి.',
        options: ['నిజం', 'అపోహ'],
        explanation: 'క్యాన్సర్ అనేది 200 కంటే ఎక్కువ విభిన్న వ్యాధుల సమూహం. ప్రతి రకానికి వేర్వేరు జన్యు మార్పులు, లక్షణాలు మరియు ప్రత్యేక చికిత్సా విధానాలు ఉంటాయి.',
        sourceLabel: 'WHO — క్యాన్సర్ వాస్తవాల నివేదిక',
      },
      'cancer-2': {
        statement: 'సకాలంలో స్క్రీనింగ్ పరీక్షల ద్వారా లక్షణాలు కనిపించక ముందే క్యాన్సర్‌ను గుర్తించవచ్చు.',
        options: ['నిజం', 'అపోహ'],
        explanation: 'మమోగ్రఫీ, పాప్ స్మియర్ వంటి స్క్రీనింగ్ పరీక్షలు ముందస్తు దశలోనే అసాధారణ కణాలను గుర్తిస్తాయి, దీనివల్ల చికిత్స పూర్తి స్థాయిలో విజయవంతమవుతుంది.',
        sourceLabel: 'ICMR & CDC — క్యాన్సర్ స్క్రీనింగ్ మార్గదర్శకాలు',
      },
      'cancer-3': {
        statement: 'ధూమపానం చేసే వారికి మాత్రమే ఊపిరితిత్తుల క్యాన్సర్ వస్తుంది.',
        options: ['నిజం', 'అపోహ'],
        explanation: 'ధూమపానం ప్రధాన కారణం అయినప్పటికీ, పొగతాగని వారు కూడా కాలుష్యం, సెకండ్‌హ్యాండ్ పొగ మరియు జన్యుపరమైన కారణాల వల్ల ఊపిరితిత్తుల క్యాన్సర్‌కు గురికావచ్చు.',
        sourceLabel: 'CDC — ఊపిరితిత్తుల క్యాన్సర్ అవగాహన',
      },
      'cancer-4': {
        statement: 'HPV టీకా సర్వైకల్ (గర్భాశయ ముఖద్వార) క్యాన్సర్‌తో పాటు ఇతర క్యాన్సర్ల నుండి రక్షణ కల్పిస్తుంది.',
        options: ['నిజం', 'అపోహ'],
        explanation: 'HPV టీకా 90% పైగా సర్వైకల్ క్యాన్సర్‌కు కారణమయ్యే ప్రమాదకర వైరస్ రకాల నుండి యువతులకు సమర్థవంతమైన రక్షణను అందిస్తుంది.',
        sourceLabel: 'WHO — సర్వైకల్ క్యాన్సర్ నివారణ కార్యక్రమం',
      },
      'cancer-5': {
        statement: 'బయాప్సీ పరీక్ష చేయించుకోవడం వల్ల క్యాన్సర్ శరీరమంతా వేగంగా వ్యాపిస్తుంది.',
        options: ['నిజం', 'అపోహ'],
        explanation: 'బయాప్సీ వల్ల క్యాన్సర్ వ్యాపించదని వైద్య పరిశోధనలు స్పష్టం చేశాయి. సరైన మందులు మరియు చికిత్సను నిర్ణయించడానికి బయాప్సీ సురక్షితమైన మరియు అత్యంత కీలకమైన పరీక్ష.',
        sourceLabel: 'టాటా మెమోరియల్ సెంటర్ — క్యాన్సర్ నిర్ధారణ',
      },
      'cancer-6': {
        statement: 'క్యాన్సర్ అనేది స్పర్శ ద్వారా లేదా కలిసి భోజనం చేయడం ద్వారా ఇతరులకు సోకే అంటువ్యాధి.',
        options: ['నిజం', 'అపోహ'],
        explanation: 'క్యాన్సర్ అంటువ్యాధి కాదు. రోగితో కలవడం, తాకడం లేదా కలిసి ఆహారం పంచుకోవడం వల్ల క్యాన్సర్ ఎవరికీ వ్యాపించదు.',
        sourceLabel: 'WHO — క్యాన్సర్ నివారణ వాస్తవాలు',
      },
    },
    TB: {
      'tb-1': {
        statement: 'ఊపిరితిత్తుల క్షయ (టీబీ) వ్యాధిగ్రస్తులు దగ్గినప్పుడు, తుమ్మినప్పుడు లేదా మాట్లాడినప్పుడు గాలి ద్వారా మాత్రమే టీబీ వ్యాపిస్తుంది.',
        options: ['నిజం', 'అపోహ'],
        explanation: 'మైకోబాక్టీరియం ట్యూబర్‌క్యులోసిస్ బ్యాక్టీరియా గాలిలోని సూక్ష్మ బిందువుల ద్వారా వ్యాపిస్తుంది. గాలి వెలుతురు లేని గదులలో దీర్ఘకాలం గడపడం వల్ల ఇతరులకు సోకే అవకాశం ఉంటుంది.',
        sourceLabel: 'WHO — క్షయ వ్యాధి నివేదిక',
      },
      'tb-2': {
        statement: 'లేటెంట్ టీబీ (సుప్త క్షయ సంక్రమణ) ఉన్న వ్యక్తి ఇతరులకు టీబీ వ్యాధిని వ్యాపింపజేయగలడు.',
        options: ['నిజం', 'అపోహ'],
        explanation: 'లేటెంట్ టీబీలో బ్యాక్టీరియా నిద్రాణంగా ఉంటుంది. ఎటువంటి లక్షణాలు ఉండవు, వారు సంపూర్ణ ఆరోగ్యంగా ఉంటారు మరియు ఇతరులకు వ్యాధిని వ్యాపింపజేయలేరు.',
        sourceLabel: 'సెంట్రల్ టీబీ డివిజన్ — లేటెంట్ టీబీ మార్గదర్శకాలు',
      },
      'tb-3': {
        statement: 'వైద్యుల పర్యవేక్షణలో సూచించిన మందుల కోర్సును (డాట్స్) పూర్తిగా వాడటం ద్వారా యాక్టివ్ టీబీని నయం చేయవచ్చు.',
        options: ['నిజం', 'అపోహ'],
        explanation: 'ప్రభుత్వ ఆరోగ్య కేంద్రాలలో ఉచితంగా లభించే 6 నెలల పూర్తి యాంటీబయాటిక్స్ కోర్సుతో టీబీని పూర్తిగా నయం చేయవచ్చు.',
        sourceLabel: 'జాతీయ క్షయ నిర్మూలన కార్యక్రమం (NTEP)',
      },
      'tb-4': {
        statement: 'క్షయ వ్యాధి ఊపిరితిత్తులకు మాత్రమే వస్తుంది, శరీరంలోని ఇతర అవయవాలకు రాదు.',
        options: ['నిజం', 'అపోహ'],
        explanation: 'ఊపిరితిత్తుల టీబీ సర్వసాధారణం అయినప్పటికీ, ఎక్స్‌ట్రా-పల్మోనరీ టీబీ శోషరస కణుపులు, ఎముకలు/వెన్నెముక, మూత్రపిండాలు మరియు మెదడుకు కూడా సోకవచ్చు.',
        sourceLabel: 'CDC — క్షయ వ్యాధి వివరణ',
      },
      'tb-5': {
        statement: 'రోగికి కరచాలనం చేయడం, ఒకే పాత్రలో ఆహారం తినడం లేదా దుస్తులను తాకడం ద్వారా టీబీ వ్యాపిస్తుంది.',
        options: ['నిజం', 'అపోహ'],
        explanation: 'టీబీ కేవలం గాలి ద్వారా మాత్రమే వ్యాపిస్తుంది. ముట్టుకోవడం వల్ల, పాత్రలు లేదా దుస్తులు పంచుకోవడం వల్ల టీబీ ఎప్పటికీ వ్యాపించదు.',
        sourceLabel: 'CDC — టీబీ ఎలా వ్యాపిస్తుంది మరియు ఎలా వ్యాపించదు',
      },
      'tb-6': {
        statement: 'దగ్గు మరియు జ్వరం తగ్గిన వెంటనే రోగులు టీబీ మందులను సురక్షితంగా ఆపివేయవచ్చు.',
        options: ['నిజం', 'అపోహ'],
        explanation: 'మందులు మధ్యలోనే ఆపడం వల్ల మిగిలిన బ్యాక్టీరియా డ్రగ్-రెసిస్టెంట్ టీబీగా (MDR-TB) మారుతుంది. అందువల్ల 6 నెలల కోర్సును పూర్తిగా పూర్తి చేయాలి.',
        sourceLabel: 'WHO — డ్రగ్-రెసిస్టెంట్ టీబీ నివారణ',
      },
    },
  },
};

export const getLocalizedQuizQuestion = (q: QuizQuestion, lang: Language): QuizQuestion => {
  const localizedGroup = translatedQuizzes[lang]?.[q.category];
  const localizedItem = localizedGroup?.[q.id];
  if (!localizedItem) return q;

  return {
    ...q,
    statement: localizedItem.statement,
    options: localizedItem.options as any,
    explanation: localizedItem.explanation,
    source: {
      ...q.source,
      label: localizedItem.sourceLabel || q.source.label,
    },
  };
};
