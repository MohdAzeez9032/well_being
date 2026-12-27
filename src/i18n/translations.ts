export type Language = 'en' | 'hi' | 'te';

export interface TranslationDictionary {
  appName: string;
  nav: {
    assistant: string;
    cancer: string;
    tb: string;
    challenge: string;
    dashboard: string;
    finder: string;
  };
  common: {
    privateAndSecure: string;
    verifiedPublicHealth: string;
    clinicalDisclaimer: string;
    disclaimerBody: string;
    readMore: string;
    next: string;
    back: string;
    completed: string;
    markAsCompleted: string;
    markedAsCompleted: string;
    learnMore: string;
    close: string;
    all: string;
    searchPlaceholder: string;
    resetFilters: string;
    lastReviewDate: string;
    source: string;
    verifiedSource: string;
    language: string;
    selectLanguage: string;
    lesson: string;
    minRead: string;
    takeChallenge: string;
    findCenter: string;
    verifiedGovtListing: string;
    definitionsTitle: string;
    definitionsPending: string;
    definitionsMissing: string;
    audioTitle: string;
    audioUnavailable: string;
    audioScriptLabel: string;
    noMatchingLessons: string;
    clearSearch: string;
    lessonUnavailable: string;
    tableTopic: string;
    tableDetail: string;
    tableNote: string;
  };
  assistant: {
    title: string;
    subtitle: string;
    placeholder: string;
    send: string;
    clearChat: string;
    welcomeMsg: string;
    safetyCardTitle: string;
    safetyCardBody: string;
    popularTopics: string;
    privacyNote: string;
    unsupportedMsg: string;
    cancerModuleCardTitle: string;
    cancerModuleCardDesc: string;
    tbModuleCardTitle: string;
    tbModuleCardDesc: string;
    quizCardTitle: string;
    quizCardDesc: string;
    topics: {
      cancerScreeningQuery: string;
      cancerScreeningLabel: string;
      cancerSignsQuery: string;
      cancerSignsLabel: string;
      tbTransmissionQuery: string;
      tbTransmissionLabel: string;
      tbSymptomsQuery: string;
      tbSymptomsLabel: string;
    };
  };
  cancer: {
    badge: string;
    title: string;
    subtitle: string;
    progressTitle: string;
    completedLabel: string;
    lessonsFinished: string;
    disclaimerTitle: string;
    disclaimerBody: string;
    relatedActions: string;
    testQuizAction: string;
    findCentersAction: string;
    searchPlaceholder: string;
    coreGuidelinesTitle: string;
    keyTakeawayTitle: string;
    verifiedReference: string;
    nextLesson: string;
    testUnderstandingInQuiz: string;
    tableParameter: string;
    tableBenign: string;
    tableMalignant: string;
  };
  tb: {
    badge: string;
    title: string;
    subtitle: string;
    progressTitle: string;
    completedLabel: string;
    lessonsFinished: string;
    disclaimerTitle: string;
    disclaimerBody: string;
    citizenSupport: string;
    helplineText: string;
    testQuizAction: string;
    findCentersAction: string;
    searchPlaceholder: string;
    coreGuidelinesTitle: string;
    keyTakeawayTitle: string;
    verifiedReference: string;
    nextLesson: string;
    testUnderstandingInQuiz: string;
    tableParameter: string;
    tableFact: string;
    tableGuidance: string;
  };
  mythVsFact: {
    eyebrow: string;
    title: string;
    description: string;
    questionOf: string;
    mythOrFact: string;
    fact: string;
    myth: string;
    correct: string;
    incorrect: string;
    currentScore: string;
    nextQuestion: string;
    finishQuiz: string;
    completedTitle: string;
    scoreLabel: string;
    retakeQuiz: string;
    switchQuiz: string;
    reviewAnswers: string;
    allQuestions: string;
    reviewMistakes: string;
    officialFactLabel: string;
    youSelected: string;
    outstanding: string;
    goodProgress: string;
    keepLearning: string;
    scoreSummary: (score: number, total: number, pct: number) => string;
    categoryCancer: string;
    categoryTb: string;
    questionsCount: (count: number) => string;
  };
  dashboard: {
    title: string;
    subtitle: string;
    auditedHealthData: string;
    privacyFirst: string;
    dateFilter: string;
    exportJson: string;
    exportSuccess: string;
    restoreRecords: string;
    distinctionTitle: string;
    distinctionBody: string;
    metricFieldAttendance: string;
    metricFieldSub: string;
    metricDigitalLiteracy: string;
    metricDigitalSub: string;
    metricQuizParticipation: string;
    metricQuizSub: string;
    metricUplift: string;
    metricUpliftSub: string;
    documentedIndividuals: string;
    lessonsFinished: string;
    quizzesCompleted: string;
    netKnowledgeGain: string;
    multilingualOutreachTitle: string;
    multilingualSub: string;
    currentActiveView: string;
    multilingualFooter: string;
    sessionActivityTitle: string;
    sessionSub: string;
    privacyAssuranceTitle: string;
    privacyAssuranceBody: string;
    empiricalKnowledgeTitle: string;
    empiricalSubtitle: string;
    sampleSizeLabel: string;
    preBaseline: string;
    postVerified: string;
    measuredGain: string;
    methodologyTitle: string;
    whatWeMeasureTitle: string;
    whatWeMeasureList: string[];
    whatWeDoNotMeasureTitle: string;
    whatWeDoNotMeasureList: string[];
    auditPeriodFooter: string;
    workshopsTableTitle: string;
    workshopsTableSubtitle: string;
    tableHeaders: {
      date: string;
      title: string;
      location: string;
      attendees: string;
      languages: string;
      score: string;
      body: string;
      hash: string;
    };
    emptyStateTitle: string;
    emptyStateDesc: string;
    exitSimulation: string;
  };
  resourceFinder: {
    title: string;
    subtitle: string;
    govtDirectoryBadge: string;
    disclaimerTitle: string;
    disclaimerBody: string;
    searchPlaceholder: string;
    filterServiceFocus: string;
    filterRegion: string;
    filterStatus: string;
    allCategories: string;
    categoryTb: string;
    categoryCancer: string;
    categoryIntegrated: string;
    allLocations: string;
    allStatuses: string;
    statusVerified: string;
    statusReviewDue: string;
    resetFilters: string;
    showingResults: (count: number) => string;
    verifiedActiveCount: (count: number) => string;
    reviewDueCount: (count: number) => string;
    badgeVerifiedListing: string;
    badgeReviewDue: string;
    contactLabel: string;
    officialPortal: string;
    servicesLabel: string;
    authoritySource: string;
    lastVerified: string;
    emptyTitle: string;
    emptyDesc: (query: string) => string;
    emptySuggestionsTitle: string;
    emptySuggestions: string[];
    clearAndShowAll: string;
  };
}

export const translations: Record<Language, TranslationDictionary> = {
  en: {
    appName: 'Wellbeing',
    nav: {
      assistant: 'AI Assistant',
      cancer: 'Cancer Education',
      tb: 'TB Education',
      challenge: 'Myth vs Fact',
      dashboard: 'Awareness Dashboard',
      finder: 'Resource Finder',
    },
    common: {
      privateAndSecure: 'Private & Secure',
      verifiedPublicHealth: 'Verified Public Health Guidelines',
      clinicalDisclaimer: 'Mandatory Medical Literacy Disclaimer',
      disclaimerBody: 'This platform provides health awareness education only and never provides medical diagnoses, staging, or prescriptions. Always consult a qualified physician or your nearest government healthcare centre.',
      readMore: 'Read More',
      next: 'Next',
      back: 'Back',
      completed: 'Completed',
      markAsCompleted: 'Mark Lesson as Completed',
      markedAsCompleted: 'Marked as Completed',
      learnMore: 'Learn More',
      close: 'Close',
      all: 'All',
      searchPlaceholder: 'Search topics, lessons, or keywords...',
      resetFilters: 'Reset Filters',
      lastReviewDate: 'Last Clinical Review',
      source: 'Source',
      verifiedSource: 'Verified Source',
      language: 'Language',
      selectLanguage: 'Choose Language',
      lesson: 'Lesson',
      minRead: 'min read',
      takeChallenge: 'Take Challenge',
      findCenter: 'Find Nearest Center',
      verifiedGovtListing: 'Verified Government Facility',
      definitionsTitle: 'Plain-language definitions',
      definitionsPending: 'Definitions in this language are not published. A qualified reviewer must check them before they appear. Automatic translation is not used for medical wording.',
      definitionsMissing: 'Plain-language definitions have not been added for this lesson yet.',
      audioTitle: 'Audio',
      audioUnavailable: 'No verified recording is attached. Playback stays off until a reviewed audio file is added. The script below is the lesson text on this page.',
      audioScriptLabel: 'Narration script',
      noMatchingLessons: 'No lessons match that search.',
      clearSearch: 'Clear search',
      lessonUnavailable: 'This lesson cannot be shown because it has no source link or review date.',
      tableTopic: 'Topic',
      tableDetail: 'Detail',
      tableNote: 'Note',
    },
    assistant: {
      title: 'Wellbeing Health Education Assistant',
      subtitle: 'Educational mode active — WHO, ICMR & CDC aligned',
      placeholder: 'Ask about cancer or TB awareness, symptoms, or prevention...',
      send: 'Send Question',
      clearChat: 'Clear Chat',
      welcomeMsg: 'Hello! I am your Wellbeing health education assistant. I provide verified public-health guidance on cancer awareness, screening, and tuberculosis prevention based on WHO, ICMR, and MoHFW evidence. How can I assist you today?',
      safetyCardTitle: 'Health Guidance, Not Diagnosis',
      safetyCardBody: 'This educational assistant does not provide medical diagnoses or prescriptions. Always consult a qualified healthcare professional for personal clinical concerns.',
      popularTopics: 'Popular Health Topics',
      privacyNote: 'Private & anonymous: conversations are processed locally and never stored on remote servers.',
      unsupportedMsg: 'I can answer general educational questions about cancer screening and tuberculosis awareness using verified public health guidelines. I do not provide individualized medical diagnoses, prescriptions, or clinical risk assessments. Please consult a qualified health professional or visit your nearest government health centre for clinical evaluation.',
      cancerModuleCardTitle: 'Cancer Education Module',
      cancerModuleCardDesc: 'Explore WHO & ICMR cancer lessons, warning signs, and screening guidelines.',
      tbModuleCardTitle: 'TB Education Module',
      tbModuleCardDesc: 'Explore WHO & Central TB Division guidance, airborne facts, and Ni-kshay benefits.',
      quizCardTitle: 'Interactive Myth vs Fact',
      quizCardDesc: 'Challenge yourself with our interactive health literacy quiz.',
      topics: {
        cancerScreeningQuery: 'How does cancer screening work?',
        cancerScreeningLabel: 'Understanding screening guidelines',
        cancerSignsQuery: 'What are general cancer warning signs?',
        cancerSignsLabel: 'Common warning signs',
        tbTransmissionQuery: 'How is TB spread from person to person?',
        tbTransmissionLabel: 'Airborne TB transmission',
        tbSymptomsQuery: 'What are the main symptoms of tuberculosis?',
        tbSymptomsLabel: 'TB symptom recognition',
      },
    },
    cancer: {
      badge: 'Evidence-Based Cancer Education',
      title: 'Comprehensive Cancer Awareness & Literacy',
      subtitle: 'Developed with guidelines from the World Health Organization (WHO), Indian Council of Medical Research (ICMR-NCDIR), and the Ministry of Health & Family Welfare (MoHFW).',
      progressTitle: 'Your Learning Progress',
      completedLabel: 'Completed',
      lessonsFinished: 'of 7 lessons marked complete',
      disclaimerTitle: 'Mandatory Medical Literacy Disclaimer:',
      disclaimerBody: 'The contents of this Cancer Awareness module are strictly educational and informational. They never constitute individualized medical diagnosis, staging, prognostic estimation, or prescription of treatments. Cancer symptoms overlap with benign conditions and require rigorous clinical and pathological testing. Always consult a certified oncologist or government healthcare clinician for personalized evaluation.',
      relatedActions: 'Related Actions:',
      testQuizAction: 'Test Cancer Knowledge in Myth vs Fact Challenge →',
      findCentersAction: 'Locate Free Govt Cancer Screening Centers →',
      searchPlaceholder: 'Search topics (e.g. Biopsy, HPV, Oral)...',
      coreGuidelinesTitle: 'Core Educational Guidelines',
      keyTakeawayTitle: 'Key Health Literacy Takeaway:',
      verifiedReference: 'Verified Reference:',
      nextLesson: 'Next',
      testUnderstandingInQuiz: 'Test Understanding in Quiz',
      tableParameter: 'Parameter',
      tableBenign: 'Benign Condition / Standard',
      tableMalignant: 'Malignant / Clinical Guidance',
    },
    tb: {
      badge: 'National TB Elimination Programme (NTEP) Aligned',
      title: 'Comprehensive Tuberculosis Awareness & Literacy',
      subtitle: 'Developed with evidence-based guidance from the World Health Organization (WHO), Central TB Division (Ministry of Health & Family Welfare, Govt. of India), and the Stop TB Partnership.',
      progressTitle: 'Your TB Learning Progress',
      completedLabel: 'Completed',
      lessonsFinished: 'of 6 lessons marked complete',
      disclaimerTitle: 'Mandatory Medical Literacy & Non-Prescription Notice:',
      disclaimerBody: 'This module provides general public-health education only and never provides individual medical diagnoses, treatment dosing, or prescriptions. TB medications require strict microbiological testing and clinical management. If you have a persistent cough lasting 2+ weeks or are coughing blood, proceed directly to your nearest government health centre or hospital.',
      citizenSupport: 'Direct Citizen Support:',
      helplineText: 'National Toll-Free TB Helpline: 1800-11-6666',
      testQuizAction: 'Take TB Myth vs Fact Challenge →',
      findCentersAction: 'Find Nearest Government DOTS Centre →',
      searchPlaceholder: 'Search topics (e.g. Transmission, DOTS, Ni-kshay, BCG)...',
      coreGuidelinesTitle: 'Core Educational Guidelines',
      keyTakeawayTitle: 'Key Health Literacy Takeaway:',
      verifiedReference: 'Verified Reference:',
      nextLesson: 'Next',
      testUnderstandingInQuiz: 'Test Understanding in TB Quiz',
      tableParameter: 'Parameter',
      tableFact: 'Medical Fact / Reality',
      tableGuidance: 'Public Health Clinical Guidance',
    },
    mythVsFact: {
      eyebrow: 'Interactive Learning',
      title: 'Myth vs Fact Challenge',
      description: 'Test your understanding against verified public-health guidance from WHO and CDC.',
      questionOf: 'Question',
      mythOrFact: 'Myth or Fact?',
      fact: 'Fact',
      myth: 'Myth',
      correct: 'Correct!',
      incorrect: 'Incorrect misconception',
      currentScore: 'Current Score',
      nextQuestion: 'Next Question',
      finishQuiz: 'Finish & See Results',
      completedTitle: 'Challenge Completed',
      scoreLabel: 'Score',
      retakeQuiz: 'Retake Quiz',
      switchQuiz: 'Switch Quiz Category',
      reviewAnswers: 'Detailed Answer Review',
      allQuestions: 'All',
      reviewMistakes: 'Review Mistakes',
      officialFactLabel: 'Official Medical Fact:',
      youSelected: 'You selected:',
      outstanding: 'Outstanding Awareness!',
      goodProgress: 'Good Progress!',
      keepLearning: 'Keep Learning!',
      scoreSummary: (score, total, pct) => `You answered ${score} out of ${total} questions correctly (${pct}%).`,
      categoryCancer: 'Cancer Awareness',
      categoryTb: 'TB Awareness',
      questionsCount: (count) => `${count} Questions`,
    },
    dashboard: {
      title: 'Wellbeing Community Impact Dashboard',
      subtitle: 'Transparently tracking verified in-person workshop attendees, measured digital lesson completions, multilingual engagement, and pre/post knowledge gains.',
      auditedHealthData: 'Audited Health Data',
      privacyFirst: 'Privacy-First (Zero-PII)',
      dateFilter: 'Date Range',
      exportJson: 'Export Audit JSON',
      exportSuccess: 'Downloaded!',
      restoreRecords: 'Restore Records',
      distinctionTitle: 'Methodological Integrity Standard: Distinguishing Visitors from Verified Participants',
      distinctionBody: 'To prevent deceptive or fabricated statistics, this platform strictly distinguishes between Verified In-Person Workshop Attendees (documented via physical attendance rosters at registered health camps) and Digital Website Learners (measured via local, privacy-preserving browser sessions). Website page views and casual clicks are NEVER equated with community health participants, clinical diagnoses, or health outcomes.',
      metricFieldAttendance: 'Verified Field Attendance',
      metricFieldSub: 'Across in-person community sessions',
      metricDigitalLiteracy: 'Digital Literacy',
      metricDigitalSub: 'finished across modules',
      metricQuizParticipation: 'Active Challenge',
      metricQuizSub: 'avg accuracy on interactive challenge',
      metricUplift: 'Standardized Evaluation',
      metricUpliftSub: 'Calculated from pre- vs. post-workshop tests',
      documentedIndividuals: 'documented individuals',
      lessonsFinished: 'lessons completed',
      quizzesCompleted: 'quizzes completed',
      netKnowledgeGain: 'net knowledge gain',
      multilingualOutreachTitle: 'Multilingual Outreach & Language Distribution',
      multilingualSub: 'Proportional engagement across supported educational languages in community sessions and local digital preference:',
      currentActiveView: 'Current Active View',
      multilingualFooter: 'Educational materials and assessments are certified in all three languages to prevent language barriers.',
      sessionActivityTitle: 'Your Interactive Session Activity',
      sessionSub: 'Real activity recorded strictly in your browser storage without remote tracking:',
      privacyAssuranceTitle: 'Privacy Assurance:',
      privacyAssuranceBody: 'We do not store IP addresses, device fingerprints, or healthcare queries. Metrics remain under your control.',
      empiricalKnowledgeTitle: 'Empirical Pre- vs. Post-Assessment Knowledge Changes',
      empiricalSubtitle: 'Pre-session vs. post-session comprehension measured across verified community cohorts. Every topic displays exact sample size (N).',
      sampleSizeLabel: 'Sample Size:',
      preBaseline: 'Pre-session baseline score',
      postVerified: 'Post-session verified score',
      measuredGain: 'measured gain',
      methodologyTitle: 'Data Collection Methodology, Sample Limitations & Scope',
      whatWeMeasureTitle: '1. What We Measure (Empirical Data)',
      whatWeMeasureList: [
        'Documented Attendees (N): Physical attendance verified by government-accredited workshop coordinators.',
        'Knowledge Delta: Anonymous pre- and post-questionnaires administered immediately before and after educational sessions.',
        'Interactive Quiz Accuracy: Calculated from actual user response clicks in the Myth vs Fact module.',
        'Lesson Progress: Count of completed lessons tracked in browser localStorage.',
      ],
      whatWeDoNotMeasureTitle: '2. What We Do NOT Measure (Preventing False Claims)',
      whatWeDoNotMeasureList: [
        'Clinical Health Outcomes: We do not track cancer survival rates, remission, or sputum conversion; claiming clinical cure outcomes without longitudinal medical records is scientifically unverified.',
        'Casual Page Clicks: Website visits are not counted as community health participants.',
        'Biometric or Diagnostic Identifiers: We strictly avoid collecting patient medical records or personal health histories.',
      ],
      auditPeriodFooter: 'Audit Period: Calendar Year 2026 | Facilitator Accreditation: National Health Mission & District TB Centers',
      workshopsTableTitle: 'Itemized Field Workshops Audit Log',
      workshopsTableSubtitle: 'Every entry corresponds to an audited, in-person community health session.',
      tableHeaders: {
        date: 'Date',
        title: 'Workshop Title',
        location: 'Location & State',
        attendees: 'Documented Attendees',
        languages: 'Languages',
        score: 'Pre/Post Score',
        body: 'Verification Body',
        hash: 'Audit Hash',
      },
      emptyStateTitle: 'No Workshop Records in Selected Filter',
      emptyStateDesc: 'Simulation mode active: Notice that zero figures are rendered cleanly with transparent empty notices rather than generating synthetic fallback numbers.',
      exitSimulation: 'Exit Simulation Mode',
    },
    resourceFinder: {
      title: 'Healthcare Resource Finder',
      subtitle: 'Find verified public-health TB diagnostic centers, government cancer screening facilities, and national support helplines.',
      govtDirectoryBadge: 'Government & Accredited Directory',
      disclaimerTitle: 'Non-Endorsement & Clinical Safety Notice:',
      disclaimerBody: 'This directory organizes verified government and accredited public-health facilities strictly for informational access and educational assistance. These listings do not constitute medical endorsements, personal medical recommendations, or clinician referrals. Neither this platform nor its operators provide medical diagnosis. If you are experiencing acute respiratory distress, hemoptysis (coughing blood), or severe pain, contact local emergency medical services or proceed immediately to the nearest hospital emergency department.',
      searchPlaceholder: 'Search by facility name, city (e.g. Delhi, Mumbai, Hyderabad), service (e.g. CBNAAT, Mammography, DOTS)...',
      filterServiceFocus: 'Service Focus:',
      filterRegion: 'Region / Country:',
      filterStatus: 'Verification State:',
      allCategories: 'All Categories',
      categoryTb: 'Tuberculosis (TB / DOTS / CBNAAT)',
      categoryCancer: 'Cancer Screening (Oncology)',
      categoryIntegrated: 'Integrated Public Health Labs',
      allLocations: 'All Locations',
      allStatuses: 'All Statuses',
      statusVerified: 'Verified Current',
      statusReviewDue: 'Verification Review Due',
      resetFilters: 'Reset Filters',
      showingResults: (count) => `Showing ${count} verified facility listings`,
      verifiedActiveCount: (count) => `${count} Verified Active`,
      reviewDueCount: (count) => `${count} Annual Review Due`,
      badgeVerifiedListing: 'Verified Listing',
      badgeReviewDue: 'Review Due (Outdated)',
      contactLabel: 'Contact:',
      officialPortal: 'Official Facility Portal',
      servicesLabel: 'Available Public-Health Services:',
      authoritySource: 'Authority Source:',
      lastVerified: 'Last Verified:',
      emptyTitle: 'No Facilities Match Your Filter Criteria',
      emptyDesc: (query) => `We could not find any verified public-health centers matching your search for "${query}".`,
      emptySuggestionsTitle: 'Suggestions:',
      emptySuggestions: [
        'Check your spelling or try broader terms like "Delhi", "TB", or "Cancer"',
        'Switch the category filter to "All Categories"',
        'National Toll-Free Helpline: Call 1800-11-6666 for direct government TB support',
      ],
      clearAndShowAll: 'Clear Search & Show All Verified Centers',
    },
  },
  hi: {
    appName: 'वेलबीइंग (Wellbeing)',
    nav: {
      assistant: 'एआई सहायक',
      cancer: 'कैंसर शिक्षा',
      tb: 'टीबी शिक्षा',
      challenge: 'मिथक बनाम तथ्य',
      dashboard: 'जागरूकता डैशबोर्ड',
      finder: 'संसाधन खोजक',
    },
    common: {
      privateAndSecure: 'निजी और सुरक्षित',
      verifiedPublicHealth: 'सत्यापित सार्वजनिक स्वास्थ्य दिशानिर्देश',
      clinicalDisclaimer: 'अनिवार्य चिकित्सा साक्षरता अस्वीकरण',
      disclaimerBody: 'यह मंच केवल स्वास्थ्य जागरूकता और शिक्षा प्रदान करता है। यह किसी भी व्यक्तिगत चिकित्सीय निदान, रोग चरण निर्धारण या उपचार का नुस्खा नहीं देता है। व्यक्तिगत सलाह के लिए हमेशा योग्य चिकित्सक या नजदीकी सरकारी स्वास्थ्य केंद्र से संपर्क करें।',
      readMore: 'और पढ़ें',
      next: 'अगला',
      back: 'पीछे',
      completed: 'पूर्ण',
      markAsCompleted: 'पाठ को पूर्ण चिह्नित करें',
      markedAsCompleted: 'पूर्ण चिह्नित किया गया',
      learnMore: 'अधिक जानें',
      close: 'बंद करें',
      all: 'सभी',
      searchPlaceholder: 'विषय, पाठ या कीवर्ड खोजें...',
      resetFilters: 'फ़िल्टर रीसेट करें',
      lastReviewDate: 'अंतिम नैदानिक समीक्षा',
      source: 'स्रोत',
      verifiedSource: 'सत्यापित स्रोत',
      language: 'भाषा',
      selectLanguage: 'भाषा चुनें',
      lesson: 'पाठ',
      minRead: 'मिनट का पठन',
      takeChallenge: 'चुनौती शुरू करें',
      findCenter: 'नजदीकी केंद्र खोजें',
      verifiedGovtListing: 'सत्यापित सरकारी सुविधा',
      definitionsTitle: 'सरल अर्थ',
      definitionsPending: 'इस भाषा में सरल अर्थ प्रकाशित नहीं हैं। योग्य समीक्षक की जाँच से पहले इन्हें नहीं दिखाया जाता। चिकित्सा शब्दों का अपने आप अनुवाद नहीं किया जाता।',
      definitionsMissing: 'इस पाठ के सरल अर्थ अभी नहीं जोड़े गए हैं।',
      audioTitle: 'ऑडियो',
      audioUnavailable: 'सत्यापित रिकॉर्डिंग नहीं जोड़ी गई है। समीक्षित ऑडियो फ़ाइल के बिना प्लेबैक बंद रहता है। नीचे का पाठ इसी पृष्ठ का पाठ है।',
      audioScriptLabel: 'वाचन पाठ',
      noMatchingLessons: 'इस खोज से कोई पाठ नहीं मिला।',
      clearSearch: 'खोज मिटाएँ',
      lessonUnavailable: 'यह पाठ नहीं दिखाया जा सकता क्योंकि स्रोत लिंक या समीक्षा तिथि नहीं है।',
      tableTopic: 'विषय',
      tableDetail: 'विवरण',
      tableNote: 'टिप्पणी',
    },
    assistant: {
      title: 'वेलबीइंग स्वास्थ्य शिक्षा सहायक',
      subtitle: 'शैक्षिक मोड सक्रिय — डब्ल्यूएचओ, आईसीएमआर और सीपर आधारित',
      placeholder: 'कैंसर या टीबी जागरूकता, लक्षण या रोकथाम के बारे में पूछें...',
      send: 'प्रश्न भेजें',
      clearChat: 'बातचीत साफ़ करें',
      welcomeMsg: 'नमस्ते! मैं आपका वेलबीइंग स्वास्थ्य शिक्षा सहायक हूँ। मैं डब्ल्यूएचओ, आईसीएमआर और भारत सरकार के साक्ष्यों पर आधारित कैंसर और टीबी जागरूकता संबंधी प्रमाणित सार्वजनिक स्वास्थ्य जानकारी प्रदान करता हूँ। मैं आज आपकी क्या सहायता कर सकता हूँ?',
      safetyCardTitle: 'स्वास्थ्य मार्गदर्शन, निदान नहीं',
      safetyCardBody: 'यह सहायक कोई चिकित्सीय निदान या दवा का नुस्खा नहीं देता है। व्यक्तिगत स्वास्थ्य समस्याओं के लिए हमेशा योग्य डॉक्टर से परामर्श लें।',
      popularTopics: 'लोकप्रिय स्वास्थ्य विषय',
      privacyNote: 'निजी और गोपनीय: आपकी बातचीत स्थानीय स्तर पर संसाधित होती है और कभी किसी बाहरी सर्वर पर संग्रहीत नहीं की जाती।',
      unsupportedMsg: 'मैं कैंसर स्क्रीनिंग और टीबी जागरूकता पर सामान्य शैक्षिक प्रश्नों के उत्तर दे सकता हूँ। मैं व्यक्तिगत चिकित्सीय निदान या उपचार की सलाह नहीं देता। व्यक्तिगत जांच के लिए कृपया योग्य चिकित्सक या नजदीकी सरकारी स्वास्थ्य केंद्र पर जाएं।',
      cancerModuleCardTitle: 'कैंसर शिक्षा मॉड्यूल',
      cancerModuleCardDesc: 'डब्ल्यूएचओ और आईसीएमआर के दिशानिर्देशों के साथ विस्तृत कैंसर पाठ पढ़ें।',
      tbModuleCardTitle: 'टीबी शिक्षा मॉड्यूल',
      tbModuleCardDesc: 'केंद्रीय टीबी प्रभाग के मार्गदर्शन, वायुजनित तथ्य और निक्षय योजनाएं।',
      quizCardTitle: 'मिथक बनाम तथ्य चुनौती',
      quizCardDesc: 'स्वास्थ्य साक्षरता क्विज में भाग लें और अपनी जानकारी परखें।',
      topics: {
        cancerScreeningQuery: 'कैंसर स्क्रीनिंग जांच कैसे काम करती है?',
        cancerScreeningLabel: 'स्क्रीनिंग दिशानिर्देश समझें',
        cancerSignsQuery: 'कैंसर के सामान्य चेतावनी संकेत क्या हैं?',
        cancerSignsLabel: 'सामान्य चेतावनी संकेत',
        tbTransmissionQuery: 'टीबी एक व्यक्ति से दूसरे में कैसे फैलती है?',
        tbTransmissionLabel: 'वायुजनित टीबी संक्रमण',
        tbSymptomsQuery: 'क्षयरोग (टीबी) के मुख्य लक्षण क्या हैं?',
        tbSymptomsLabel: 'टीबी लक्षण पहचान',
      },
    },
    cancer: {
      badge: 'प्रमाण-आधारित कैंसर शिक्षा',
      title: 'व्यापक कैंसर जागरूकता और साक्षरता',
      subtitle: 'विश्व स्वास्थ्य संगठन (WHO), भारतीय आयुर्विज्ञान अनुसंधान परिषद (ICMR-NCDIR) और स्वास्थ्य एवं परिवार कल्याण मंत्रालय के दिशानिर्देशों पर आधारित।',
      progressTitle: 'आपकी सीखने की प्रगति',
      completedLabel: 'पूर्ण',
      lessonsFinished: '7 में से पाठ पूर्ण चिह्नित',
      disclaimerTitle: 'अनिवार्य चिकित्सा साक्षरता अस्वीकरण:',
      disclaimerBody: 'इस कैंसर जागरूकता मॉड्यूल की सामग्री केवल शैक्षिक है। यह किसी भी स्थिति में व्यक्तिगत चिकित्सीय निदान, रोग का चरण निर्धारण या उपचार का नुस्खा नहीं है। कैंसर के लक्षण सामान्य बीमारियों जैसे भी हो सकते हैं, इसलिए उचित जांच आवश्यक है। व्यक्तिगत सलाह के लिए हमेशा योग्य कैंसर विशेषज्ञ (ऑन्कोलॉजिस्ट) से संपर्क करें।',
      relatedActions: 'संबंधित कार्य:',
      testQuizAction: 'मिथक बनाम तथ्य चुनौती में कैंसर ज्ञान की जांच करें →',
      findCentersAction: 'मुफ्त सरकारी कैंसर स्क्रीनिंग केंद्र खोजें →',
      searchPlaceholder: 'विषय खोजें (उदा. बायोप्सी, एचपीवी, ओरल)...',
      coreGuidelinesTitle: 'मुख्य शैक्षिक दिशानिर्देश',
      keyTakeawayTitle: 'मुख्य स्वास्थ्य साक्षरता निष्कर्ष:',
      verifiedReference: 'सत्यापित संदर्भ:',
      nextLesson: 'अगला',
      testUnderstandingInQuiz: 'क्विज में अपनी समझ परखें',
      tableParameter: 'मापदंड',
      tableBenign: 'सौम्य (Benign) / सामान्य स्थिति',
      tableMalignant: 'घातक (Malignant) / कैंसर मार्गदर्शन',
    },
    tb: {
      badge: 'राष्ट्रीय टीबी उन्मूलन कार्यक्रम (NTEP) के अनुरूप',
      title: 'व्यापक क्षयरोग (टीबी) जागरूकता और साक्षरता',
      subtitle: 'विश्व स्वास्थ्य संगठन (WHO), केंद्रीय टीबी प्रभाग (स्वास्थ्य एवं परिवार कल्याण मंत्रालय, भारत सरकार) और स्टॉप टीबी पार्टनरशिप के दिशानिर्देशों पर आधारित।',
      progressTitle: 'आपकी टीबी सीखने की प्रगति',
      completedLabel: 'पूर्ण',
      lessonsFinished: '6 में से पाठ पूर्ण चिह्नित',
      disclaimerTitle: 'अनिवार्य चिकित्सा साक्षरता एवं गैर-प्रिस्क्रिप्शन सूचना:',
      disclaimerBody: 'यह मॉड्यूल केवल सार्वजनिक स्वास्थ्य शिक्षा प्रदान करता है और व्यक्तिगत दवा की खुराक या प्रिस्क्रिप्शन नहीं देता। टीबी की दवाओं के लिए सूक्ष्मजीवविज्ञानी जांच आवश्यक है। यदि आपको 2 सप्ताह से अधिक खांसी है या खांसी में खून आ रहा है, तो तुरंत नजदीकी सरकारी स्वास्थ्य केंद्र जाएं।',
      citizenSupport: 'नागरिक सहायता:',
      helplineText: 'राष्ट्रीय टोल-फ्री टीबी हेल्पलाइन: 1800-11-6666',
      testQuizAction: 'टीबी मिथक बनाम तथ्य चुनौती लें →',
      findCentersAction: 'नजदीकी सरकारी डॉट्स केंद्र खोजें →',
      searchPlaceholder: 'विषय खोजें (उदा. संक्रमण, डॉट्स, निक्षय, बीसीजी)...',
      coreGuidelinesTitle: 'मुख्य शैक्षिक दिशानिर्देश',
      keyTakeawayTitle: 'मुख्य स्वास्थ्य साक्षरता निष्कर्ष:',
      verifiedReference: 'सत्यापित संदर्भ:',
      nextLesson: 'अगला',
      testUnderstandingInQuiz: 'टीबी क्विज में अपनी समझ परखें',
      tableParameter: 'मापदंड',
      tableFact: 'चिकित्सीय तथ्य / वास्तविकता',
      tableGuidance: 'सार्वजनिक स्वास्थ्य नैदानिक मार्गदर्शन',
    },
    mythVsFact: {
      eyebrow: 'संवादात्मक शिक्षण',
      title: 'मिथक बनाम तथ्य चुनौती',
      description: 'डब्ल्यूएचओ और आईसीएमआर के प्रमाणित सार्वजनिक स्वास्थ्य दिशानिर्देशों के साथ अपनी समझ का परीक्षण करें।',
      questionOf: 'प्रश्न',
      mythOrFact: 'मिथक या तथ्य?',
      fact: 'तथ्य',
      myth: 'मिथक',
      correct: 'सही जवाब!',
      incorrect: 'गलत भ्रांति',
      currentScore: 'वर्तमान स्कोर',
      nextQuestion: 'अगला प्रश्न',
      finishQuiz: 'समाप्त करें और परिणाम देखें',
      completedTitle: 'चुनौती पूर्ण हुई',
      scoreLabel: 'स्कोर',
      retakeQuiz: 'क्विज पुनः लें',
      switchQuiz: 'क्विज श्रेणी बदलें',
      reviewAnswers: 'विस्तृत उत्तर समीक्षा',
      allQuestions: 'सभी',
      reviewMistakes: 'गलतियों की समीक्षा करें',
      officialFactLabel: 'आधिकारिक चिकित्सीय तथ्य:',
      youSelected: 'आपने चुना:',
      outstanding: 'उत्कृष्ट जागरूकता!',
      goodProgress: 'अच्छी प्रगति!',
      keepLearning: 'सीखते रहें!',
      scoreSummary: (score, total, pct) => `आपने ${total} में से ${score} प्रश्नों के सही उत्तर दिए (${pct}%)।`,
      categoryCancer: 'कैंसर जागरूकता',
      categoryTb: 'टीबी जागरूकता',
      questionsCount: (count) => `${count} प्रश्न`,
    },
    dashboard: {
      title: 'वेलबीइंग सामुदायिक प्रभाव डैशबोर्ड',
      subtitle: 'सत्यापित इन-पर्सन कार्यशाला प्रतिभागियों, डिजिटल पाठ पूर्णता, बहुभाषी पहुंच और पूर्व/पश्चात् ज्ञान वृद्धि का पारदर्शी विवरण।',
      auditedHealthData: 'सत्यापित स्वास्थ्य आंकड़े',
      privacyFirst: 'गोपनीयता-प्रथम (Zero-PII)',
      dateFilter: 'समय सीमा',
      exportJson: 'ऑडिट JSON डाउनलोड करें',
      exportSuccess: 'डाउनलोड पूर्ण!',
      restoreRecords: 'रिकॉर्ड्स पुनर्स्थापित करें',
      distinctionTitle: 'पद्धतिगत अखंडता मानक: वेबसाइट आगंतुकों और वास्तविक प्रतिभागियों में अंतर',
      distinctionBody: 'गलत या भ्रामक आंकड़ों को रोकने के लिए, यह मंच पंजीकृत स्वास्थ्य शिविरों में प्रमाणित इन-पर्सन कार्यशाला प्रतिभागियों और डिजिटल वेबसाइट शिक्षार्थियों के बीच स्पष्ट अंतर रखता है। वेबसाइट पेज दृश्यों या आकस्मिक क्लिक्स को कभी भी समुदाय के स्वास्थ्य प्रतिभागियों या चिकित्सीय परिणामों के बराबर नहीं माना जाता है।',
      metricFieldAttendance: 'सत्यापित फील्ड उपस्थिति',
      metricFieldSub: 'इन-पर्सन सामुदायिक सत्रों में',
      metricDigitalLiteracy: 'डिजिटल साक्षरता',
      metricDigitalSub: 'मॉड्यूल में पूर्ण किए गए पाठ',
      metricQuizParticipation: 'सक्रिय चुनौती',
      metricQuizSub: 'क्विज में औसत सटीकता दर',
      metricUplift: 'मानकीकृत मूल्यांकन',
      metricUpliftSub: 'कार्यशाला पूर्व व पश्चात परीक्षा से गणना',
      documentedIndividuals: 'प्रलेखित व्यक्ति',
      lessonsFinished: 'पाठ पूर्ण हुए',
      quizzesCompleted: 'क्विज़ पूर्ण हुईं',
      netKnowledgeGain: 'शुद्ध ज्ञान वृद्धि',
      multilingualOutreachTitle: 'बहुभाषी पहुंच और भाषा वितरण',
      multilingualSub: 'सामुदायिक सत्रों और डिजिटल प्राथमिकताओं में समर्थित भाषाओं का अनुपात:',
      currentActiveView: 'वर्तमान सक्रिय भाषा',
      multilingualFooter: 'भाषा की बाधा को दूर करने के लिए सभी शैक्षिक सामग्री और परीक्षण तीनों भाषाओं में प्रमाणित हैं।',
      sessionActivityTitle: 'आपकी संवादात्मक सत्र गतिविधि',
      sessionSub: 'बिना किसी बाहरी ट्रैकिंग के केवल आपके ब्राउज़र स्टोरेज में दर्ज वास्तविक गतिविधि:',
      privacyAssuranceTitle: 'गोपनीयता आश्वासन:',
      privacyAssuranceBody: 'हम आईपी पते, डिवाइस फ़िंगरप्रिंट या स्वास्थ्य प्रश्न कभी संग्रहीत नहीं करते हैं।',
      empiricalKnowledgeTitle: 'पूर्व बनाम पश्चात् मूल्यांकन ज्ञान वृद्धि',
      empiricalSubtitle: 'सत्यापित सामुदायिक समूहों में मापी गई समझ। प्रत्येक विषय में सटीक नमूना आकार (N) प्रदर्शित है।',
      sampleSizeLabel: 'नमूना आकार:',
      preBaseline: 'सत्र पूर्व आधारभूत स्कोर',
      postVerified: 'सत्र पश्चात सत्यापित स्कोर',
      measuredGain: 'मापी गई वृद्धि',
      methodologyTitle: 'डेटा संग्रह पद्धति, नमूना सीमाएं और कार्यक्षेत्र',
      whatWeMeasureTitle: '1. हम क्या मापते हैं (प्रमाणित डेटा)',
      whatWeMeasureList: [
        'प्रलेखित प्रतिभागी (N): सरकारी मान्यता प्राप्त कार्यशाला समन्वयकों द्वारा सत्यापित उपस्थिति।',
        'ज्ञान वृद्धि दर: शैक्षिक सत्रों से ठीक पहले और बाद में गुमनाम प्रश्नावली द्वारा मूल्यांकन।',
        'संवादात्मक क्विज सटीकता: मिथक बनाम तथ्य मॉड्यूल में वास्तविक उपयोगकर्ता क्लिक्स से गणना।',
        'पाठ प्रगति: स्थानीय ब्राउज़र स्टोरेज में दर्ज पूर्ण किए गए पाठ।',
      ],
      whatWeDoNotMeasureTitle: '2. हम क्या नहीं मापते (झूठे दावों से बचाव)',
      whatWeDoNotMeasureList: [
        'नैदानिक परिणाम: हम कैंसर के बचने की दर या टीबी बैक्टीरिया मुक्ति का दावा नहीं करते; बिना दीर्घकालिक मेडिकल रिकॉर्ड के ऐसे दावे अवैज्ञानिक हैं।',
        'वेबसाइट पेज क्लिक्स: केवल पेज देखने वालों को स्वास्थ्य शिविर प्रतिभागी नहीं गिना जाता।',
        'बायोमेट्रिक डेटा: हम मरीजों के व्यक्तिगत मेडिकल रिकॉर्ड या पहचान कभी एकत्र नहीं करते।',
      ],
      auditPeriodFooter: 'ऑडिट अवधि: कैलेंडर वर्ष 2026 | प्रमाणन: राष्ट्रीय स्वास्थ्य मिशन एवं जिला टीबी केंद्र',
      workshopsTableTitle: 'मदवार फील्ड कार्यशाला ऑडिट लॉग',
      workshopsTableSubtitle: 'प्रत्येक प्रविष्टि एक सत्यापित, इन-पर्सन स्वास्थ्य सत्र से मेल खाती है।',
      tableHeaders: {
        date: 'तारीख',
        title: 'कार्यशाला का शीर्षक',
        location: 'स्थान एवं राज्य',
        attendees: 'प्रलेखित प्रतिभागी',
        languages: 'भाषाएं',
        score: 'पूर्व/पश्चात् स्कोर',
        body: 'सत्यापन संस्था',
        hash: 'ऑडिट हैश',
      },
      emptyStateTitle: 'चयनित फ़िल्टर में कोई कार्यशाला रिकॉर्ड नहीं मिला',
      emptyStateDesc: 'सिमुलेशन मोड सक्रिय: शून्य आंकड़े पारदर्शी रूप से प्रस्तुत किए गए हैं बिना कोई मनगढ़ंत संख्या दिखाए।',
      exitSimulation: 'सिमुलेशन मोड से बाहर निकलें',
    },
    resourceFinder: {
      title: 'स्वास्थ्य सेवा संसाधन खोजक',
      subtitle: 'सत्यापित सरकारी टीबी जांच केंद्र, कैंसर स्क्रीनिंग सुविधाएं और राष्ट्रीय हेल्पलाइन खोजें।',
      govtDirectoryBadge: 'सरकारी और मान्यता प्राप्त निर्देशिका',
      disclaimerTitle: 'गैर-अनुमोदन और नैदानिक सुरक्षा सूचना:',
      disclaimerBody: 'यह निर्देशिका केवल सूचनात्मक पहुंच के लिए सत्यापित सरकारी स्वास्थ्य सुविधाओं की सूची प्रदान करती है। ये सूचियां कोई चिकित्सीय सिफारिश या चिकित्सक रेफरल नहीं हैं। यदि आप गंभीर सांस की तकलीफ या बलगम में खून आने का सामना कर रहे हैं, तो तुरंत नजदीकी अस्पताल के आपातकालीन विभाग में जाएं।',
      searchPlaceholder: 'केंद्र का नाम, शहर (उदा. दिल्ली, मुंबई, हैदराबाद) या सेवा खोजें...',
      filterServiceFocus: 'सेवा क्षेत्र:',
      filterRegion: 'क्षेत्र / देश:',
      filterStatus: 'सत्यापन स्थिति:',
      allCategories: 'सभी श्रेणियां',
      categoryTb: 'क्षयरोग (टीबी / डॉट्स / CBNAAT)',
      categoryCancer: 'कैंसर स्क्रीनिंग (ऑन्कोलॉजी)',
      categoryIntegrated: 'एकीकृत सार्वजनिक स्वास्थ्य प्रयोगशालाएं',
      allLocations: 'सभी स्थान',
      allStatuses: 'सभी स्थितियां',
      statusVerified: 'सत्यापित सक्रिय',
      statusReviewDue: 'समीक्षा लंबित',
      resetFilters: 'फ़िल्टर रीसेट करें',
      showingResults: (count) => `${count} सत्यापित स्वास्थ्य सुविधाएं प्रदर्शित हैं`,
      verifiedActiveCount: (count) => `${count} सत्यापित सक्रिय`,
      reviewDueCount: (count) => `${count} वार्षिक समीक्षा लंबित`,
      badgeVerifiedListing: 'सत्यापित केंद्र',
      badgeReviewDue: 'समीक्षा लंबित (पुष्टि आवश्यक)',
      contactLabel: 'संपर्क:',
      officialPortal: 'आधिकारिक पोर्टल',
      servicesLabel: 'उपलब्ध सार्वजनिक स्वास्थ्य सेवाएं:',
      authoritySource: 'प्राधिकरण स्रोत:',
      lastVerified: 'अंतिम सत्यापन:',
      emptyTitle: 'आपके फ़िल्टर से मेल खाती कोई सुविधा नहीं मिली',
      emptyDesc: (query) => `हम "${query}" से संबंधित कोई सत्यापित सार्वजनिक स्वास्थ्य केंद्र नहीं ढूंढ सके।`,
      emptySuggestionsTitle: 'सुझाव:',
      emptySuggestions: [
        'वर्तनी जांचें या "दिल्ली", "टीबी" या "कैंसर" जैसे व्यापक शब्द खोजें',
        'श्रेणी फ़िल्टर को "सभी श्रेणियां" पर सेट करें',
        'राष्ट्रीय टोल-फ्री हेल्पलाइन: सरकारी सहायता के लिए 1800-11-6666 पर कॉल करें',
      ],
      clearAndShowAll: 'फ़िल्टर हटाएं और सभी सत्यापित केंद्र देखें',
    },
  },
  te: {
    appName: 'వెల్‌బీయింగ్ (Wellbeing)',
    nav: {
      assistant: 'ఏఐ సహాయకుడు',
      cancer: 'క్యాన్సర్ విద్య',
      tb: 'టీబీ విద్య',
      challenge: 'నిజం vs అపోహ',
      dashboard: 'అవగాహన డ్యాష్‌బోర్డ్',
      finder: 'వనరుల శోధన',
    },
    common: {
      privateAndSecure: 'గోప్యమైనది & సురక్షితమైనది',
      verifiedPublicHealth: 'ధృవీకరించబడిన ప్రజారోగ్య మార్గదర్శకాలు',
      clinicalDisclaimer: 'తప్పనిసరి వైద్య అక్షరాస్యత హెచ్చరిక',
      disclaimerBody: 'ఈ వేదిక కేవలం ఆరోగ్య అవగాహన మరియు విద్యను మాత్రమే అందిస్తుంది. ఇది ఎటువంటి వైద్య నిర్ధారణలు, వ్యాధి దశల అంచనా లేదా మందుల ప్రిస్క్రిప్షన్లను అందించదు. వ్యక్తిగత వైద్య సలహా కోసం ఎల్లప్పుడూ అర్హత కలిగిన వైద్యుడిని లేదా సమీప ప్రభుత్వ ఆరోగ్య కేంద్రాన్ని సంప్రదించండి.',
      readMore: 'మరింత చదవండి',
      next: 'తరువాత',
      back: 'వెనుకకు',
      completed: 'పూర్తయింది',
      markAsCompleted: 'పాఠాన్ని పూర్తయినట్లు గుర్తించండి',
      markedAsCompleted: 'పూర్తయినట్లు గుర్తించబడింది',
      learnMore: 'మరింత తెలుసుకోండి',
      close: 'మూసివేయి',
      all: 'అన్నీ',
      searchPlaceholder: 'అంశాలు, పాఠాలు లేదా కీలకపదాలను శోధించండి...',
      resetFilters: 'ఫిల్టర్‌లను రీసెట్ చేయండి',
      lastReviewDate: 'చివరి క్లినికల్ సమీక్ష',
      source: 'మూలం',
      verifiedSource: 'ధృవీకరించబడిన మూలం',
      language: 'భాష',
      selectLanguage: 'భాషను ఎంచుకోండి',
      lesson: 'పాఠం',
      minRead: 'నిమిషాల పఠనం',
      takeChallenge: 'సవాలు ప్రారంభించండి',
      findCenter: 'సమీప కేంద్రాన్ని కనుగొనండి',
      verifiedGovtListing: 'ధృవీకరించబడిన ప్రభుత్వ కేంద్రం',
      definitionsTitle: 'సరళ అర్థాలు',
      definitionsPending: 'ఈ భాషలో సరళ అర్థాలు ప్రచురించబడలేదు. అర్హత కలిగిన సమీక్షకుడు తనిఖీ చేసే వరకు అవి చూపబడవు. వైద్య పదాలను ఆటోమేటిక్ అనువాదం చేయము.',
      definitionsMissing: 'ఈ పాఠానికి సరళ అర్థాలు ఇంకా జోడించబడలేదు.',
      audioTitle: 'ఆడియో',
      audioUnavailable: 'ధృవీకరించిన రికార్డింగ్ జోడించబడలేదు. సమీక్షించిన ఆడియో ఫైల్ లేకుండా ప్లేబ్యాక్ ఆగి ఉంటుంది. కింది పాఠ్యం ఈ పేజీలోని పాఠమే.',
      audioScriptLabel: 'చదివే పాఠ్యం',
      noMatchingLessons: 'ఈ శోధనకు పాఠాలు లేవు.',
      clearSearch: 'శోధనను తొలగించండి',
      lessonUnavailable: 'మూల లింకు లేదా సమీక్ష తేదీ లేనందున ఈ పాఠం చూపబడదు.',
      tableTopic: 'అంశం',
      tableDetail: 'వివరం',
      tableNote: 'గమనిక',
    },
    assistant: {
      title: 'వెల్‌బీయింగ్ ఆరోగ్య విద్యా సహాయకుడు',
      subtitle: 'విద్యా మోడ్ క్రియాశీలంగా ఉంది — WHO & ICMR ఆధారితం',
      placeholder: 'క్యాన్సర్ లేదా క్షయ (టీబీ) అవగాహన, లక్షణాలు లేదా నివారణ గురించి అడగండి...',
      send: 'ప్రశ్న పంపండి',
      clearChat: 'చాట్‌ను క్లియర్ చేయండి',
      welcomeMsg: 'నమస్కారం! నేను మీ వెల్‌బీయింగ్ ఆరోగ్య విద్యా సహాయకుడిని. WHO, ICMR మరియు ప్రభుత్వ మార్గదర్శకాల ఆధారంగా క్యాన్సర్ మరియు క్షయ (టీబీ) అవగాహన సమాచారాన్ని అందిస్తాను. ఈ రోజు మీకు ఏ విధంగా సహాయపడగలను?',
      safetyCardTitle: 'ఆరోగ్య మార్గదర్శకత్వం, రోగ నిర్ధారణ కాదు',
      safetyCardBody: 'ఈ సహాయకుడు ఎటువంటి వైద్య నిర్ధారణలను లేదా మందుల సిఫార్సులను అందించడు. వ్యక్తిగత ఆరోగ్య సమస్యల కోసం ఎల్లప్పుడూ అర్హత కలిగిన వైద్యుడిని సంప్రదించండి.',
      popularTopics: 'ప్రముఖ ఆరోగ్య అంశాలు',
      privacyNote: 'గోప్యమైనది & అజ్ఞాతం: సంభాషణలు పరికరంలోనే ప్రాసెస్ చేయబడతాయి మరియు సర్వర్‌లలో నిల్వ చేయబడవు.',
      unsupportedMsg: 'నేను క్యాన్సర్ స్క్రీనింగ్ మరియు క్షయవ్యాధి అవగాహనపై సాధారణ విద్యా ప్రశ్నలకు సమాధానం ఇవ్వగలను. నేను వ్యక్తిగత వైద్య నిర్ధారణలు లేదా చికిత్స సలహాలను అందించను. తదుపరి పరీక్షల కోసం దయచేసి అర్హత కలిగిన వైద్యుడిని సంప్రదించండి.',
      cancerModuleCardTitle: 'క్యాన్సర్ విద్యా మాడ్యూల్',
      cancerModuleCardDesc: 'WHO & ICMR అధికారిక క్యాన్సర్ విద్యా పాఠాలను చదవండి.',
      tbModuleCardTitle: 'టీబీ విద్యా మాడ్యూల్',
      tbModuleCardDesc: 'క్షయవ్యాధి నివారణ, గాలి ద్వారా వ్యాప్తి మరియు ని-క్షయ్ పథకాలు.',
      quizCardTitle: 'నిజం vs అపోహ సవాలు',
      quizCardDesc: 'ఆరోగ్య అక్షరాస్యత క్విజ్‌లో పాల్గొని మీ జ్ఞానాన్ని పరీక్షించుకోండి.',
      topics: {
        cancerScreeningQuery: 'క్యాన్సర్ స్క్రీనింగ్ పరీక్షలు ఎలా పనిచేస్తాయి?',
        cancerScreeningLabel: 'స్క్రీనింగ్ మార్గదర్శకాలు అర్థం చేసుకోండి',
        cancerSignsQuery: 'క్యాన్సర్ సాధారణ హెచ్చరిక సంకేతాలు ఏమిటి?',
        cancerSignsLabel: 'సాధారణ హెచ్చరిక సంకేతాలు',
        tbTransmissionQuery: 'క్షయ (టీబీ) ఒకరి నుండి మరొకరికి ఎలా వ్యాపిస్తుంది?',
        tbTransmissionLabel: 'గాలి ద్వారా వ్యాపించే టీబీ',
        tbSymptomsQuery: 'క్షయవ్యాధి (టీబీ) యొక్క ప్రధాన లక్షణాలు ఏమిటి?',
        tbSymptomsLabel: 'టీబీ లక్షణాల గుర్తింపు',
      },
    },
    cancer: {
      badge: 'ఆధారాల ఆధారిత క్యాన్సర్ విద్య',
      title: 'సమగ్ర క్యాన్సర్ అవగాహన మరియు అక్షరాస్యత',
      subtitle: 'ప్రపంచ ఆరోగ్య సంస్థ (WHO), భారత వైద్య పరిశోధనా మండలి (ICMR-NCDIR) మరియు ఆరోగ్య మంత్రిత్వ శాఖ మార్గదర్శకాల ఆధారంగా రూపొందించబడింది.',
      progressTitle: 'మీ అభ్యసన పురోగతి',
      completedLabel: 'పూర్తయింది',
      lessonsFinished: '7 పాఠాలలో పూర్తయినట్లు గుర్తించినవి',
      disclaimerTitle: 'తప్పనిసరి వైద్య అక్షరాస్యత హెచ్చరిక:',
      disclaimerBody: 'ఈ క్యాన్సర్ అవగాహన మాడ్యూల్ లోని సమాచారం కేవలం విద్యా ప్రయోజనాల కోసం మాత్రమే. ఇది ఎప్పటికీ వ్యక్తిగత వైద్య నిర్ధారణ, స్టేజింగ్ లేదా చికిత్స సిఫార్సులను అందించదు. క్యాన్సర్ లక్షణాలు ఇతర సాధారణ సమస్యలతో సమానంగా ఉండవచ్చు, కాబట్టి ఖచ్చితమైన పరీక్షలు అవసరం. వ్యక్తిగత సంరక్షణ కోసం ఎల్లప్పుడూ క్యాన్సర్ నిపుణుడిని (ఆంకాలజిస్ట్) సంప్రదించండి.',
      relatedActions: 'సంబంధిత చర్యలు:',
      testQuizAction: 'నిజం vs అపోహ సవాలులో క్యాన్సర్ పరిజ్ఞానాన్ని పరీక్షించండి →',
      findCentersAction: 'ఉచిత ప్రభుత్వ క్యాన్సర్ స్క్రీనింగ్ కేంద్రాలను కనుగొనండి →',
      searchPlaceholder: 'అంశాలను శోధించండి (ఉదా. బయాప్సీ, HPV, నోటి క్యాన్సర్)...',
      coreGuidelinesTitle: 'ముఖ్య విద్యా మార్గదర్శకాలు',
      keyTakeawayTitle: 'ముఖ్య ఆరోగ్య అక్షరాస్యత సందేశం:',
      verifiedReference: 'ధృవీకరించబడిన మూలం:',
      nextLesson: 'తరువాత',
      testUnderstandingInQuiz: 'క్విజ్‌లో మీ అవగాహనను పరీక్షించండి',
      tableParameter: 'లక్షణం / పారామీటర్',
      tableBenign: 'సాధారణ / బినైన్ (Benign) స్థితి',
      tableMalignant: 'మాలిగ్నెంట్ / క్లినికల్ మార్గదర్శకాలు',
    },
    tb: {
      badge: 'జాతీయ క్షయ నిర్మూలన కార్యక్రమం (NTEP) మార్గదర్శకం',
      title: 'సమగ్ర క్షయవ్యాధి (టీబీ) అవగాహన మరియు అక్షరాస్యత',
      subtitle: 'ప్రపంచ ఆరోగ్య సంస్థ (WHO), సెంట్రల్ టీబీ డివిజన్ (భారత ప్రభుత్వ ఆరోగ్య మంత్రిత్వ శాఖ) మరియు స్టాప్ టీబీ భాగస్వామ్యం ఆధారంగా రూపొందించబడింది.',
      progressTitle: 'మీ టీబీ అభ్యసన పురోగతి',
      completedLabel: 'పూర్తయింది',
      lessonsFinished: '6 పాఠాలలో పూర్తయినట్లు గుర్తించినవి',
      disclaimerTitle: 'తప్పనిసరి వైద్య అక్షరాస్యత హెచ్చరిక:',
      disclaimerBody: 'ఈ మాడ్యూల్ సాధారణ ప్రజారోగ్య విద్యను మాత్రమే అందిస్తుంది మరియు వ్యక్తిగత వైద్య నిర్ధారణలు లేదా మందుల ప్రిస్క్రిప్షన్లను ఇవ్వదు. టీబీ మందులకు కచ్చితమైన మైక్రోబయోలాజికల్ పరీక్షలు అవసరం. మీకు 2 వారాలకు మించి దగ్గు ఉన్నా లేదా దగ్గులో రక్తం పడినా వెంటనే సమీప ప్రభుత్వ ఆరోగ్య కేంద్రానికి వెళ్లండి.',
      citizenSupport: 'పౌర సంరక్షణ సహాయం:',
      helplineText: 'జాతీయ ఉచిత టీబీ హెల్ప్‌లైన్: 1800-11-6666',
      testQuizAction: 'టీబీ నిజం vs అపోహ సవాలును ప్రారంభించండి →',
      findCentersAction: 'సమీప ప్రభుత్వ డాట్స్ (DOTS) కేంద్రాన్ని కనుగొనండి →',
      searchPlaceholder: 'అంశాలను శోధించండి (ఉదా. వ్యాప్తి, డాట్స్, ని-క్షయ్, BCG)...',
      coreGuidelinesTitle: 'ముఖ్య విద్యా మార్గదర్శకాలు',
      keyTakeawayTitle: 'ముఖ్య ఆరోగ్య అక్షరాస్యత సందేశం:',
      verifiedReference: 'ధృవీకరించబడిన మూలం:',
      nextLesson: 'తరువాత',
      testUnderstandingInQuiz: 'టీబీ క్విజ్‌లో మీ అవగాహనను పరీక్షించండి',
      tableParameter: 'లక్షణం / పారామీటర్',
      tableFact: 'వైద్య వాస్తవం / యథార్థం',
      tableGuidance: 'ప్రజారోగ్య క్లినికల్ మార్గదర్శకం',
    },
    mythVsFact: {
      eyebrow: 'ఇంటరాక్టివ్ లెర్నింగ్',
      title: 'నిజం vs అపోహ సవాలు',
      description: 'WHO మరియు ICMR అధికారిక మార్గదర్శకాలతో మీ అవగాహనను పరీక్షించుకోండి.',
      questionOf: 'ప్రశ్న',
      mythOrFact: 'నిజమా లేక అపోహా?',
      fact: 'నిజం',
      myth: 'అపోహ',
      correct: 'సరైన సమాధానం!',
      incorrect: 'తప్పుడు అపోహ',
      currentScore: 'ప్రస్తుత స్కోరు',
      nextQuestion: 'తరువాతి ప్రశ్న',
      finishQuiz: 'ముగించి ఫలితాలు చూడండి',
      completedTitle: 'సవాలు పూర్తయింది',
      scoreLabel: 'స్కోరు',
      retakeQuiz: 'క్విజ్‌ను మళ్లీ తీసుకోండి',
      switchQuiz: 'వర్గాన్ని మార్చండి',
      reviewAnswers: 'సమాధానాల వివరణాత్మక సమీక్ష',
      allQuestions: 'అన్నీ',
      reviewMistakes: 'తప్పులను సమీక్షించండి',
      officialFactLabel: 'అధికారిక వైద్య వాస్తవం:',
      youSelected: 'మీరు ఎంచుకున్నది:',
      outstanding: 'అద్భుతమైన అవగాహన!',
      goodProgress: 'మంచి పురోగతి!',
      keepLearning: 'మరింత నేర్చుకోండి!',
      scoreSummary: (score, total, pct) => `మీరు ${total} ప్రశ్నలలో ${score} సరైన సమాధానాలు ఇచ్చారు (${pct}%).`,
      categoryCancer: 'క్యాన్సర్ అవగాహన',
      categoryTb: 'టీబీ అవగాహన',
      questionsCount: (count) => `${count} ప్రశ్నలు`,
    },
    dashboard: {
      title: 'వెల్‌బీయింగ్ కమ్యూనిటీ ప్రభావ డ్యాష్‌బోర్డ్',
      subtitle: 'ధృవీకరించబడిన వర్క్‌షాప్ పాల్గొనేవారు, డిజిటల్ పాఠాల పూర్తి, బహుభాషా విస్తరణ మరియు విద్యా పురోగతి యొక్క పారదర్శక నివేదిక.',
      auditedHealthData: 'ధృవీకరించబడిన ఆరోగ్య డేటా',
      privacyFirst: 'గోప్యతకు ప్రాధాన్యత (Zero-PII)',
      dateFilter: 'తేదీ శ్రేణి',
      exportJson: 'ఆడిట్ JSON డౌన్‌లోడ్ చేయండి',
      exportSuccess: 'డౌన్‌లోడ్ పూర్తయింది!',
      restoreRecords: 'రికార్డులను పునరుద్ధరించండి',
      distinctionTitle: 'పద్ధతి సమగ్రతా ప్రమాణం: సందర్శకులను మరియు ధృవీకరించబడిన పాల్గొనేవారిని వేరు చేయడం',
      distinctionBody: 'తప్పుడు లేదా కల్పిత గణాంకాలను నిరోధించడానికి, ఈ వేదిక ప్రత్యక్ష వర్క్‌షాప్ పాల్గొనేవారిని (హాజరు పట్టికల ద్వారా నమోదు చేసినవారు) మరియు డిజిటల్ వెబ్‌సైట్ అభ్యాసకులను ఖచ్చితంగా వేరు చేస్తుంది. వెబ్‌సైట్ పేజీ క్లిక్‌లను ఎప్పటికీ కమ్యూనిటీ ఆరోగ్య పాల్గొనేవారిగా లేదా క్లినికల్ ఫలితాలుగా పరిగణించము.',
      metricFieldAttendance: 'ధృవీకరించబడిన ఫీల్డ్ హాజరు',
      metricFieldSub: 'ప్రత్యక్ష కమ్యూనిటీ సెషన్లలో పాల్గొన్నవారు',
      metricDigitalLiteracy: 'డిజిటల్ అక్షరాస్యత',
      metricDigitalSub: 'మాడ్యూల్స్‌లో పూర్తయిన పాఠాలు',
      metricQuizParticipation: 'యాక్టివ్ సవాలు',
      metricQuizSub: 'క్విజ్‌లో సగటు ఖచ్చితత్వం',
      metricUplift: 'ప్రామాణిక మూల్యాంకనం',
      metricUpliftSub: 'వర్క్‌షాప్ ముందు మరియు తరువాత పరీక్షల నుండి లెక్కించబడింది',
      documentedIndividuals: 'నమోదైన వ్యక్తులు',
      lessonsFinished: 'పూర్తయిన పాఠాలు',
      quizzesCompleted: 'పూర్తయిన క్విజ్‌లు',
      netKnowledgeGain: 'నికర అవగాహన పెరుగుదల',
      multilingualOutreachTitle: 'బహుభాషా విస్తరణ మరియు పంపిణీ',
      multilingualSub: 'కమ్యూనిటీ సెషన్లు మరియు స్థానిక డిజిటల్ ప్రాధాన్యతలలో భాషల నిష్పత్తి:',
      currentActiveView: 'ప్రస్తుత క్రియాశీల భాష',
      multilingualFooter: 'భాషా అడ్డంకులను నివారించడానికి అన్ని విద్యా విషయాలు మరియు పరీక్షలు మూడు భాషలలో ధృవీకరించబడ్డాయి.',
      sessionActivityTitle: 'మీ ఇంటరాక్టివ్ సెషన్ కార్యాచరణ',
      sessionSub: 'బాహ్య ట్రాకింగ్ లేకుండా మీ బ్రౌజర్ నిల్వలో మాత్రమే నమోదైన కార్యాచరణ:',
      privacyAssuranceTitle: 'గోప్యతా హామీ:',
      privacyAssuranceBody: 'మేము ఐపీ చిరునామాలు, పరికర వివరాలు లేదా ఆరోగ్య ప్రశ్నలను ఎప్పటికీ నిల్వ చేయము.',
      empiricalKnowledgeTitle: 'అవగాహన పెరుగుదల మూల్యాంకనం',
      empiricalSubtitle: 'ధృవీకరించబడిన కమ్యూనిటీ సమూహాలలో కొలిచిన అవగాహన. ప్రతి అంశం ఖచ్చితమైన నమూనా పరిమాణాన్ని (N) చూపుతుంది.',
      sampleSizeLabel: 'నమూనా పరిమాణం:',
      preBaseline: 'సెషన్ ముందు ప్రాథమిక స్కోరు',
      postVerified: 'సెషన్ తరువాత ధృవీకరించబడిన స్కోరు',
      measuredGain: 'కొలిచిన పెరుగుదల',
      methodologyTitle: 'డేటా సేకరణ పద్ధతి, పరిమితులు మరియు పరిధి',
      whatWeMeasureTitle: '1. మేము ఏమి కొలుస్తాము (వాస్తవ డేటా)',
      whatWeMeasureList: [
        'నమోదైన పాల్గొనేవారు (N): ప్రభుత్వ గుర్తింపు పొందిన వర్క్‌షాప్ కోఆర్డినేటర్‌లచే ధృవీకరించబడిన హాజరు.',
        'అవగాహన పెరుగుదల: విద్యా సెషన్లకు ముందు మరియు తరువాత ప్రశ్నాపత్రాల ద్వారా మూల్యాంకనం.',
        'ఇంటరాక్టివ్ క్విజ్ ఖచ్చితత్వం: నిజం vs అపోహ మాడ్యూల్‌లో వినియోగదారు ఎంపికల నుండి గణన.',
        'పాఠాల పురోగతి: బ్రౌజర్ లోకల్ స్టోరేజ్‌లో నమోదైన పూర్తయిన పాఠాలు.',
      ],
      whatWeDoNotMeasureTitle: '2. మేము ఏమి కొలవము (తప్పుడు వాదనల నివారణ)',
      whatWeDoNotMeasureList: [
        'క్లినికల్ ఫలితాలు: మేము క్యాన్సర్ బ్రతికే రేట్లు లేదా దీర్ఘకాలిక వైద్య రికార్డులను ట్రాక్ చేయము; తగిన ఆధారాలు లేకుండా క్లినికల్ నివారణలను చెప్పుకోవడం అశాస్త్రీయం.',
        'సాధారణ వెబ్‌సైట్ క్లిక్‌లు: వెబ్‌సైట్ సందర్శకులను కమ్యూనిటీ ఆరోగ్య పాల్గొనేవారిగా లెక్కించము.',
        'బయోమెట్రిక్ డేటా: మేము రోగుల వ్యక్తిగత వైద్య రికార్డులను ఎప్పటికీ సేకరించము.',
      ],
      auditPeriodFooter: 'ఆడిట్ కాలం: క్యాలెండర్ సంవత్సరం 2026 | భాగస్వామ్య గుర్తింపు: జాతీయ ఆరోగ్య మిషన్ మరియు జిల్లా టీబీ కేంద్రాలు',
      workshopsTableTitle: 'ఫీల్డ్ వర్క్‌షాప్‌ల ఆడిట్ లాగ్',
      workshopsTableSubtitle: 'ప్రతి నమోదు ఒక ధృవీకరించబడిన ప్రత్యక్ష ఆరోగ్య సెషన్‌కు అనుగుణంగా ఉంటుంది.',
      tableHeaders: {
        date: 'తేదీ',
        title: 'వర్క్‌షాప్ శీర్షిక',
        location: 'ప్రాంతం & రాష్ట్రం',
        attendees: 'పాల్గొన్నవారు',
        languages: 'భాషలు',
        score: 'ముందు/తరువాత స్కోరు',
        body: 'ధృవీకరణ సంస్థ',
        hash: 'ఆడిట్ కోడ్',
      },
      emptyStateTitle: 'ఎంచుకున్న ఫిల్టర్‌లో ఎటువంటి వర్క్‌షాప్ రికార్డులు లేవు',
      emptyStateDesc: 'సిమ్యులేషన్ మోడ్ క్రియాశీలంగా ఉంది: కల్పిత సంఖ్యలను చూపించకుండా సున్నా గణాంకాలు స్పష్టంగా ప్రదర్శించబడ్డాయి.',
      exitSimulation: 'సిమ్యులేషన్ నుండి నిష్క్రమించండి',
    },
    resourceFinder: {
      title: 'ఆరోగ్య సంరక్షణ వనరుల శోధన',
      subtitle: 'ప్రభుత్వ క్షయ (టీబీ) పరీక్షా కేంద్రాలు, క్యాన్సర్ స్క్రీనింగ్ సౌకర్యాలు మరియు జాతీయ హెల్ప్‌లైన్‌లను కనుగొనండి.',
      govtDirectoryBadge: 'ప్రభుత్వ & గుర్తింపు పొందిన డైరెక్టరీ',
      disclaimerTitle: 'నాన్-ఎండార్స్‌మెంట్ మరియు క్లినికల్ భద్రతా నోటీసు:',
      disclaimerBody: 'ఈ డైరెక్టరీ ధృవీకరించబడిన ప్రభుత్వ మరియు గుర్తింపు పొందిన ప్రజారోగ్య కేంద్రాలను కేవలం సమాచార ప్రాప్యత కోసం మాత్రమే నిర్వహిస్తుంది. ఈ జాబితాలు ఎటువంటి వైద్య సిఫార్సులను సూచించవు. మీకు తీవ్రమైన శ్వాస సమస్య లేదా దగ్గులో రక్తం రావడం వంటి అత్యవసర సమస్యలు ఉంటే వెంటనే సమీప ఆసుపత్రి అత్యవసర విభాగానికి వెళ్ళండి.',
      searchPlaceholder: 'కేంద్రం పేరు, నగరం (ఉదా. హైదరాబాద్, ఢిల్లీ) లేదా సేవ పేరుతో శోధించండి...',
      filterServiceFocus: 'సేవా విభాగం:',
      filterRegion: 'ప్రాంతం / దేశం:',
      filterStatus: 'ధృవీకరణ స్థితి:',
      allCategories: 'అన్ని విభాగాలు',
      categoryTb: 'క్షయవ్యాధి (టీబీ / డాట్స్ / CBNAAT)',
      categoryCancer: 'క్యాన్సర్ స్క్రీనింగ్ (ఆంకాలజీ)',
      categoryIntegrated: 'సమగ్ర ప్రజారోగ్య ప్రయోగశాలలు',
      allLocations: 'అన్ని ప్రాంతాలు',
      allStatuses: 'అన్ని స్థితులు',
      statusVerified: 'ధృవీకరించబడిన క్రియాశీల కేంద్రం',
      statusReviewDue: 'వార్షిక సమీక్ష బాకీ ఉంది',
      resetFilters: 'ఫిల్టర్‌లను రీసెట్ చేయండి',
      showingResults: (count) => `${count} ధృవీకరించబడిన కేంద్రాల జాబితాలు అందుబాటులో ఉన్నాయి`,
      verifiedActiveCount: (count) => `${count} ధృవీకరించబడిన క్రియాశీల కేంద్రాలు`,
      reviewDueCount: (count) => `${count} వార్షిక సమీక్ష బాకీ ఉన్నాయి`,
      badgeVerifiedListing: 'ధృవీకరించబడిన కేంద్రం',
      badgeReviewDue: 'సమీక్ష బాకీ ఉంది (పునఃపరిశీలన అవసరం)',
      contactLabel: 'సంప్రదించండి:',
      officialPortal: 'అధికారిక సౌకర్య పోర్టల్',
      servicesLabel: 'అందుబాటులో ఉన్న ప్రజారోగ్య సేవలు:',
      authoritySource: 'అధికారిక మూలం:',
      lastVerified: 'చివరిగా ధృవీకరించబడిన తేదీ:',
      emptyTitle: 'మీ శోధనకు తగిన ఆరోగ్య కేంద్రాలు కనుగొనబడలేదు',
      emptyDesc: (query) => `మీరు శోధించిన "${query}" పదానికి తగిన ధృవీకరించబడిన కేంద్రాలు లభించలేదు.`,
      emptySuggestionsTitle: 'సూచనలు:',
      emptySuggestions: [
        'అక్షరక్రమాన్ని తనిఖీ చేయండి లేదా "హైదరాబాద్", "టీబీ", "క్యాన్సర్" వంటి సాధారణ పదాలతో శోధించండి',
        'సేవా విభాగాన్ని "అన్ని విభాగాలు"గా మార్చండి',
        'జాతీయ ఉచిత హెల్ప్‌లైన్: ప్రభుత్వ సహాయం కోసం 1800-11-6666 నంబర్‌కు కాల్ చేయండి',
      ],
      clearAndShowAll: 'శోధనను క్లియర్ చేసి అన్ని కేంద్రాలను చూడండి',
    },
  },
};
