import { QuizQuestion } from '../types';

export const sourceLinks = {
  whoCancer: 'https://www.who.int/news-room/fact-sheets/detail/cancer',
  whoTb: 'https://www.who.int/news-room/fact-sheets/detail/tuberculosis',
  cdcCancerScreening: 'https://www.cdc.gov/cancer/prevention/screening.html',
  cdcLungCancer: 'https://www.cdc.gov/lung-cancer/about/index.html',
  cdcTbAbout: 'https://www.cdc.gov/tb/about/index.html',
  cdcLatentTb: 'https://www.cdc.gov/tb/topic/basics/tbinfectiondisease.htm',
  nciBiopsy: 'https://www.cancer.gov/about-cancer/diagnosis-staging/diagnosis',
  whoHpv: 'https://www.who.int/news-room/fact-sheets/detail/cervical-cancer',
  whoMdrTb: 'https://www.who.int/news-room/fact-sheets/detail/tuberculosis',
  cdcTbSpread: 'https://www.cdc.gov/tb/topic/basics/howtbspreads.htm',
};

export const quizQuestions: Record<'Cancer' | 'TB', QuizQuestion[]> = {
  Cancer: [
    {
      id: 'cancer-1',
      category: 'Cancer',
      statement: 'Cancer is one single disease that affects everyone in the exact same way.',
      options: ['Fact', 'Myth'],
      answer: 1, // Myth
      explanation: 'Cancer is an umbrella term for a large group of diseases that can start in almost any organ or tissue. Each type has distinct genetic mutations, clinical characteristics, and targeted treatment protocols.',
      source: {
        label: 'WHO — Cancer Fact Sheet',
        url: sourceLinks.whoCancer,
        organization: 'World Health Organization',
      },
    },
    {
      id: 'cancer-2',
      category: 'Cancer',
      statement: 'Early detection through recommended screening can find certain cancers or precancerous changes before symptoms appear.',
      options: ['Fact', 'Myth'],
      answer: 0, // Fact
      explanation: 'Evidence-based screening programs (such as mammography, cervical cytology/HPV testing, and colonoscopy) can detect abnormalities at early stages when curative treatment is generally most effective.',
      source: {
        label: 'CDC — Cancer Screening Recommendations',
        url: sourceLinks.cdcCancerScreening,
        organization: 'Centers for Disease Control and Prevention',
      },
    },
    {
      id: 'cancer-3',
      category: 'Cancer',
      statement: 'Only people who smoke cigarettes can develop lung cancer.',
      options: ['Fact', 'Myth'],
      answer: 1, // Myth
      explanation: 'While cigarette smoking remains the leading preventable cause of lung cancer, non-smokers can also develop lung cancer due to exposure to radon gas, secondhand smoke, air pollution, and genetic predispositions.',
      source: {
        label: 'CDC — Lung Cancer Awareness',
        url: sourceLinks.cdcLungCancer,
        organization: 'Centers for Disease Control and Prevention',
      },
    },
    {
      id: 'cancer-4',
      category: 'Cancer',
      statement: 'Human Papillomavirus (HPV) vaccination helps prevent multiple cancers, including cervical and oropharyngeal cancers.',
      options: ['Fact', 'Myth'],
      answer: 0, // Fact
      explanation: 'HPV vaccination is a proven public-health intervention that protects against high-risk HPV types responsible for over 90% of cervical cancers as well as anal, vulvar, and head/neck cancers.',
      source: {
        label: 'WHO — Cervical Cancer Elimination Initiative',
        url: sourceLinks.whoHpv,
        organization: 'World Health Organization',
      },
    },
    {
      id: 'cancer-5',
      category: 'Cancer',
      statement: 'Performing a clinical biopsy causes cancer cells to spread uncontrollably through the bloodstream.',
      options: ['Fact', 'Myth'],
      answer: 1, // Myth
      explanation: 'Extensive oncological research demonstrates that standard diagnostic biopsies do not cause cancer to spread. A biopsy is essential for obtaining precise histological diagnosis and biomarker testing to select the correct treatment.',
      source: {
        label: 'National Cancer Institute — Cancer Diagnosis',
        url: sourceLinks.nciBiopsy,
        organization: 'National Cancer Institute (NCI)',
      },
    },
    {
      id: 'cancer-6',
      category: 'Cancer',
      statement: 'Cancer is an infectious disease that can spread from person to person through touch or sharing meals.',
      options: ['Fact', 'Myth'],
      answer: 1, // Myth
      explanation: 'Cancer itself cannot spread between people through social contact, saliva, or sharing items. While certain viral infections (like HPV or Hepatitis B) are transmissible and increase cancer risk, cancer cells cannot be caught like an infection.',
      source: {
        label: 'WHO — Cancer Prevention & Causes',
        url: sourceLinks.whoCancer,
        organization: 'World Health Organization',
      },
    },
  ],
  TB: [
    {
      id: 'tb-1',
      category: 'TB',
      statement: 'TB usually spreads through the air when a person with infectious pulmonary TB coughs, sneezes, speaks, or sings.',
      options: ['Fact', 'Myth'],
      answer: 0, // Fact
      explanation: 'Mycobacterium tuberculosis bacteria are expelled into the air in microscopic droplet nuclei when someone with active lung TB coughs. Inhalation of these aerosol particles is the primary route of transmission.',
      source: {
        label: 'WHO — Tuberculosis Fact Sheet',
        url: sourceLinks.whoTb,
        organization: 'World Health Organization',
      },
    },
    {
      id: 'tb-2',
      category: 'TB',
      statement: 'A person with latent TB infection (LTBI) can pass tuberculosis bacteria to other individuals.',
      options: ['Fact', 'Myth'],
      answer: 1, // Myth
      explanation: 'In latent TB infection, the immune system keeps the bacteria dormant. Individuals with LTBI have no symptoms, feel completely healthy, and cannot transmit TB to anyone else.',
      source: {
        label: 'CDC — Latent TB vs Active TB Disease',
        url: sourceLinks.cdcLatentTb,
        organization: 'Centers for Disease Control and Prevention',
      },
    },
    {
      id: 'tb-3',
      category: 'TB',
      statement: 'Active tuberculosis can usually be cured with a complete, uninterrupted course of prescribed antimicrobials.',
      options: ['Fact', 'Myth'],
      answer: 0, // Fact
      explanation: 'Active drug-susceptible TB is curable with a standard 4-to-6-month combination regimen of first-line antibiotics (such as Isoniazid, Rifampicin, Pyrazinamide, and Ethambutol) taken under treatment supervision.',
      source: {
        label: 'WHO — Consolidated Guidelines on Tuberculosis',
        url: sourceLinks.whoTb,
        organization: 'World Health Organization',
      },
    },
    {
      id: 'tb-4',
      category: 'TB',
      statement: 'Tuberculosis bacteria can only infect the lungs and cannot affect other organs.',
      options: ['Fact', 'Myth'],
      answer: 1, // Myth
      explanation: 'While pulmonary TB is most common, extrapulmonary tuberculosis can affect the lymph nodes, bones and joints (Pott disease), pleura, central nervous system (TB meningitis), and genitourinary tract.',
      source: {
        label: 'CDC — Tuberculosis Clinical Overview',
        url: sourceLinks.cdcTbAbout,
        organization: 'Centers for Disease Control and Prevention',
      },
    },
    {
      id: 'tb-5',
      category: 'TB',
      statement: 'You can contract TB by shaking hands, sharing drinking glasses, or using the same toilet seat as a patient.',
      options: ['Fact', 'Myth'],
      answer: 1, // Myth
      explanation: 'TB is strictly an airborne pathogen. It is NOT spread through surface contact, sharing food or cutlery, shaking hands, kissing, or touching clothes/linens.',
      source: {
        label: 'CDC — How Tuberculosis Spreads',
        url: sourceLinks.cdcTbSpread,
        organization: 'Centers for Disease Control and Prevention',
      },
    },
    {
      id: 'tb-6',
      category: 'TB',
      statement: 'Patients can safely stop their TB medications as soon as their cough and fever go away.',
      options: ['Fact', 'Myth'],
      answer: 1, // Myth
      explanation: 'Stopping treatment prematurely allows remaining dormant bacteria to multiply and develop resistance to first-line medicines, leading to Multidrug-Resistant TB (MDR-TB), which requires longer, more complex treatment.',
      source: {
        label: 'WHO — Treatment of Drug-Resistant TB',
        url: sourceLinks.whoMdrTb,
        organization: 'World Health Organization',
      },
    },
  ],
};
