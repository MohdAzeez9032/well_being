import React, { useEffect, useState } from 'react';
import {
  Activity,
  ArrowRight,
  BarChart3,
  BookOpen,
  Bot,
  Building2,
  ChevronDown,
  CircleHelp,
  HeartPulse,
  Menu,
  Send,
  ShieldCheck,
  Wind,
  X,
} from 'lucide-react';
import { QuizAttempt } from './types';
import { sourceLinks } from './data/quizData';
import { MythVsFact } from './components/MythVsFact';
import { CommunityDashboard } from './components/CommunityDashboard';
import { ResourceFinder } from './components/ResourceFinder';
import { CancerAwareness } from './components/CancerAwareness';
import { TbAwareness } from './components/TbAwareness';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { LanguageSelector } from './components/LanguageSelector';

export type View = 'assistant' | 'cancer' | 'tb' | 'challenge' | 'dashboard' | 'finder';

const answerForQuestion = (question: string, lang: 'en' | 'hi' | 'te') => {
  const q = question.toLowerCase();
  if (q.includes('cancer') || q.includes('कैंसर') || q.includes('క్యాన్సర్')) {
    if (q.includes('screen') || q.includes('जांच') || q.includes('స్క్రీనింగ్') || q.includes('detect')) {
      if (lang === 'hi') {
        return {
          text: 'कैंसर स्क्रीनिंग की सिफारिशें कैंसर के प्रकार, आयु और स्थानीय स्वास्थ्य दिशानिर्देशों (आईसीएमआर और डब्ल्यूएचओ) पर निर्भर करती हैं। स्क्रीनिंग से लक्षण दिखने से पहले ही कैंसर या कैंसर-पूर्व बदलावों को पकड़ा जा सकता है। व्यक्तिगत जांच के लिए योग्य डॉक्टर से परामर्श लें।',
          source: { label: 'डब्ल्यूएचओ और आईसीएमआर — कैंसर स्क्रीनिंग', url: sourceLinks.whoCancer },
        };
      }
      if (lang === 'te') {
        return {
          text: 'క్యాన్సర్ స్క్రీనింగ్ సిఫార్సులు క్యాన్సర్ రకం, వయస్సు మరియు అధికారిక మార్గదర్శకాలపై (ICMR & WHO) ఆధారపడి ఉంటాయి. స్క్రీనింగ్ పరీక్షల ద్వారా లక్షణాలు కనిపించక ముందే ముందస్తు దశలోనే వ్యాధిని గుర్తించవచ్చు. అర్హత కలిగిన వైద్యుడిని సంప్రదించండి.',
          source: { label: 'WHO & ICMR — క్యాన్సర్ స్క్రీనింగ్ మార్గదర్శకాలు', url: sourceLinks.whoCancer },
        };
      }
      return {
        text: 'Cancer screening recommendations depend on the cancer type, age and local guidance (e.g. ICMR and WHO guidelines). Screening can find certain cancers or precancerous changes earlier in people without symptoms. Discuss eligibility and individual risks with a qualified health professional.',
        source: { label: 'WHO — Cancer & ICMR Screening Guidelines', url: sourceLinks.whoCancer },
      };
    }
    if (lang === 'hi') {
      return {
        text: 'कैंसर 200 से अधिक विभिन्न रोगों का एक समूह है जिसमें असामान्य कोशिकाएं अनियंत्रित रूप से विभाजित होती हैं। प्रारंभिक पहचान, तंबाकू से परहेज, एचपीवी टीकाकरण और समय पर उपचार से जीवन बचाया जा सकता है। व्यक्तिगत चिंताओं के लिए डॉक्टर से परामर्श करें।',
        source: { label: 'डब्ल्यूएचओ और आईसीएमआर — कैंसर जागरूकता', url: sourceLinks.whoCancer },
      };
    }
    if (lang === 'te') {
      return {
        text: 'క్యాన్సర్ అనేది 200 కంటే ఎక్కువ వ్యాధుల సమూహం, దీనిలో అసాధారణ కణాలు అనియంత్రితంగా పెరుగుతాయి. ముందస్తు గుర్తింపు, పొగాకు వర్జన, HPV టీకా మరియు సకాలంలో చికిత్స వల్ల ప్రాణాలను కాపాడవచ్చు. వైద్యుడిని సంప్రదించండి.',
        source: { label: 'WHO & ICMR — క్యాన్సర్ అవగాహన', url: sourceLinks.whoCancer },
      };
    }
    return {
      text: 'Cancer is an umbrella term for over 200 distinct disorders characterized by rapid, uncontrolled abnormal cell proliferation that may invade adjacent tissues. Early detection, tobacco abstinence, HPV vaccination, and prompt clinical attention to warning signs greatly improve survival outcomes. Discuss personal concerns with a qualified clinician.',
      source: { label: 'WHO — Cancer & ICMR-NCDIR', url: sourceLinks.whoCancer },
    };
  }

  if (q.includes('tb') || q.includes('tuberculosis') || q.includes('टीबी') || q.includes('క్షయ')) {
    if (q.includes('symptom') || q.includes('लक्षण') || q.includes('లక్షణాలు') || q.includes('cough') || q.includes('खांसी') || q.includes('దగ్గు')) {
      if (lang === 'hi') {
        return {
          text: '2 या अधिक हफ्तों तक रहने वाली लगातार खांसी, शाम का हल्का बुखार, रात में पसीना आना, या बिना कारण वजन कम होना टीबी के मुख्य लक्षण हैं। नजदीकी सरकारी स्वास्थ्य केंद्र या डॉट्स सेंटर पर मुफ्त जांच (CBNAAT/बलगम जांच) उपलब्ध है। खांसी में खून आने पर तुरंत आपातकालीन चिकित्सा सहायता लें।',
          source: { label: 'केंद्रीय टीबी प्रभाग (NTEP) और डब्ल्यूएचओ', url: sourceLinks.whoTb },
        };
      }
      if (lang === 'te') {
        return {
          text: '2 వారాల కంటే ఎక్కువ కాలం ఉండే దగ్గు, సాయంత్రం జ్వరం, రాత్రి చెమటలు లేదా బరువు తగ్గడం క్షయ (టీబీ) యొక్క ప్రధాన లక్షణాలు. సమీప ప్రభుత్వ డాట్స్ కేంద్రంలో ఉచిత CBNAAT/కఫం పరీక్ష అందుబాటులో ఉంది. దగ్గులో రక్తం పడితే వెంటనే ఆసుపత్రికి వెళ్లండి.',
          source: { label: 'WHO & సెంట్రల్ టీబీ డివిజన్ (NTEP)', url: sourceLinks.whoTb },
        };
      }
      return {
        text: 'Persistent cough (lasting 2+ weeks), evening low-grade fever, night sweats, or unexplained weight loss are classical warning signs of TB. A public-health clinician or government TB service can assess symptoms and arrange free testing (sputum microscopy or CBNAAT). If you are coughing up blood or feel severely unwell, seek urgent medical care.',
        source: { label: 'WHO — Tuberculosis', url: sourceLinks.whoTb },
      };
    }
    if (lang === 'hi') {
      return {
        text: 'टीबी एक साध्य (curable) जीवाणु जनित संक्रामक रोग है जो मुख्य रूप से फेफड़ों को प्रभावित करता है। यह हवा में मौजूद बारीक बूंदों से फैलता है जब फेफड़ों की सक्रिय टीबी का मरीज खांसता है। सरकारी स्वास्थ्य केंद्रों में मुफ्त दवाएं और निक्षय पोषण योजना की सहायता मिलती है। दवा का 6 माह का कोर्स पूरा अवश्य करें।',
        source: { label: 'राष्ट्रीय टीबी उन्मूलन कार्यक्रम (NTEP)', url: sourceLinks.cdcTbAbout },
      };
    }
    if (lang === 'te') {
      return {
        text: 'క్షయ (టీబీ) అనేది పూర్తిగా నయం చేయగల బ్యాక్టీరియా సంక్రమణ. ఊపిరితిత్తుల టీబీ ఉన్న వ్యక్తి దగ్గినప్పుడు గాలి ద్వారా మాత్రమే ఇది వ్యాపిస్తుంది. ప్రభుత్వ డాట్స్ కేంద్రాలలో ఉచిత మందులు మరియు ని-క్షయ్ పోషణ్ యోజన సహాయం అందుబాటులో ఉన్నాయి. 6 నెలల పూర్తి కోర్సును వాడండి.',
        source: { label: 'జాతీయ క్షయ నిర్మూలన కార్యక్రమం (NTEP)', url: sourceLinks.cdcTbAbout },
      };
    }
    return {
      text: 'TB is a curable bacterial airborne infection that most often affects the lungs. It spreads through microscopic airborne particles when an untreated person with pulmonary TB coughs. A qualified clinician or DOTS centre can arrange free testing and treatment. Complete the full course of prescribed medication.',
      source: { label: 'CDC — Tuberculosis & Central TB Division', url: sourceLinks.cdcTbAbout },
    };
  }

  return null;
};

export default function App() {
  return (
    <LanguageProvider>
      <MainAppShell />
    </LanguageProvider>
  );
}

function MainAppShell() {
  const { language, t } = useLanguage();
  const [view, setView] = useState<View>('assistant');
  const [mobileMenu, setMobileMenu] = useState(false);
  const [quizAttempts, setQuizAttempts] = useState<QuizAttempt[]>(() => {
    try {
      const stored = localStorage.getItem('wellbeing_quiz_attempts');
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('wellbeing_quiz_attempts', JSON.stringify(quizAttempts));
    } catch {
      // ignore
    }
  }, [quizAttempts]);

  const handleQuizCompleted = (attempt: QuizAttempt) => {
    setQuizAttempts((prev) => [attempt, ...prev]);
  };

  return (
    <div className="app-shell">
      {/* Global Navigation Topbar */}
      <header className="topbar">
        <button
          className="brand"
          onClick={() => setView('assistant')}
          aria-label={t.appName}
        >
          <span className="brand-mark">
            <HeartPulse size={22} />
          </span>
          <span className="brand-name">{t.appName}</span>
        </button>

        <nav
          className={mobileMenu ? 'nav open' : 'nav'}
          aria-label="Main navigation"
        >
          <button
            className={view === 'assistant' ? 'nav-link active' : 'nav-link'}
            onClick={() => {
              setView('assistant');
              setMobileMenu(false);
            }}
          >
            <Bot size={17} /> {t.nav.assistant}
          </button>
          <button
            className={view === 'cancer' ? 'nav-link active' : 'nav-link'}
            onClick={() => {
              setView('cancer');
              setMobileMenu(false);
            }}
          >
            <BookOpen size={17} /> {t.nav.cancer}
          </button>
          <button
            className={view === 'tb' ? 'nav-link active' : 'nav-link'}
            onClick={() => {
              setView('tb');
              setMobileMenu(false);
            }}
          >
            <Wind size={17} /> {t.nav.tb}
          </button>
          <button
            className={view === 'challenge' ? 'nav-link active' : 'nav-link'}
            onClick={() => {
              setView('challenge');
              setMobileMenu(false);
            }}
          >
            <CircleHelp size={17} /> {t.nav.challenge}
          </button>
          <button
            className={view === 'dashboard' ? 'nav-link active' : 'nav-link'}
            onClick={() => {
              setView('dashboard');
              setMobileMenu(false);
            }}
          >
            <BarChart3 size={17} /> {t.nav.dashboard}
          </button>
          <button
            className={view === 'finder' ? 'nav-link active' : 'nav-link'}
            onClick={() => {
              setView('finder');
              setMobileMenu(false);
            }}
          >
            <Building2 size={17} /> {t.nav.finder}
          </button>
        </nav>

        <div className="header-actions">
          {/* Persistent Language Selector Component */}
          <LanguageSelector />

          <span className="privacy-pill">
            <ShieldCheck size={15} /> {t.common.privateAndSecure}
          </span>
          <button
            className="menu-button"
            onClick={() => setMobileMenu(!mobileMenu)}
            aria-label="Toggle navigation menu"
          >
            {mobileMenu ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </header>

      {/* Main View Router */}
      <main className="main-content">
        {view === 'assistant' && (
          <Assistant
            onNavigateToChallenge={() => setView('challenge')}
            onNavigateToCancer={() => setView('cancer')}
            onNavigateToTb={() => setView('tb')}
          />
        )}
        {view === 'cancer' && (
          <CancerAwareness
            onNavigateToQuiz={() => setView('challenge')}
            onNavigateToFinder={() => setView('finder')}
          />
        )}
        {view === 'tb' && (
          <TbAwareness
            onNavigateToQuiz={() => setView('challenge')}
            onNavigateToFinder={() => setView('finder')}
          />
        )}
        {view === 'challenge' && (
          <MythVsFact
            onQuizCompleted={handleQuizCompleted}
            onBackToLearning={() => setView('assistant')}
          />
        )}
        {view === 'dashboard' && (
          <CommunityDashboard
            quizAttempts={quizAttempts}
            onNavigateToQuiz={() => setView('challenge')}
            onNavigateToCancer={() => setView('cancer')}
            onNavigateToTb={() => setView('tb')}
          />
        )}
        {view === 'finder' && <ResourceFinder />}
      </main>
    </div>
  );
}

function Assistant({
  onNavigateToChallenge,
  onNavigateToCancer,
  onNavigateToTb,
}: {
  onNavigateToChallenge: () => void;
  onNavigateToCancer: () => void;
  onNavigateToTb: () => void;
}) {
  const { language, t } = useLanguage();
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<
    { role: 'user' | 'assistant'; text: string; source?: { label: string; url: string } }[]
  >([]);

  // Update initial message when language changes
  useEffect(() => {
    setMessages([
      {
        role: 'assistant',
        text: t.assistant.welcomeMsg,
      },
    ]);
  }, [language, t.assistant.welcomeMsg]);

  const askQuestion = (queryText?: string) => {
    const question = (queryText ?? input).trim();
    if (!question || loading) return;
    setInput('');
    setMessages((current) => [...current, { role: 'user', text: question }]);
    setLoading(true);

    window.setTimeout(() => {
      const answer = answerForQuestion(question, language);
      setMessages((current) => [
        ...current,
        answer
          ? { role: 'assistant', text: answer.text, source: answer.source }
          : {
              role: 'assistant',
              text: t.assistant.unsupportedMsg,
            },
      ]);
      setLoading(false);
    }, 600);
  };

  const popularTopics = [
    {
      category: 'Cancer',
      query: language === 'hi' ? 'कैंसर स्क्रीनिंग जांच कैसे काम करती है?' : language === 'te' ? 'క్యాన్సర్ స్క్రీనింగ్ పరీక్షలు ఎలా పనిచేస్తాయి?' : 'How does cancer screening work?',
      label: language === 'hi' ? 'स्क्रीनिंग दिशानिर्देश' : language === 'te' ? 'స్క్రీనింగ్ మార్గదర్శకాలు' : 'Understanding screening guidelines',
    },
    {
      category: 'Cancer',
      query: language === 'hi' ? 'कैंसर के सामान्य चेतावनी संकेत क्या हैं?' : language === 'te' ? 'క్యాన్సర్ సాధారణ హెచ్చరిక సంకేతాలు ఏమిటి?' : 'What are general cancer warning signs?',
      label: language === 'hi' ? 'कैंसर चेतावनी संकेत' : language === 'te' ? 'క్యాన్సర్ హెచ్చరిక సంకేతాలు' : 'Common warning signs',
    },
    {
      category: 'TB',
      query: language === 'hi' ? 'टीबी एक व्यक्ति से दूसरे में कैसे फैलती है?' : language === 'te' ? 'క్షయ (టీబీ) ఒకరి నుండి మరొకరికి ఎలా వ్యాపిస్తుంది?' : 'How is TB spread from person to person?',
      label: language === 'hi' ? 'वायुजनित टीबी संक्रमण' : language === 'te' ? 'గాలి ద్వారా వ్యాపించే టీబీ' : 'Airborne TB transmission',
    },
    {
      category: 'TB',
      query: language === 'hi' ? 'क्षयरोग (टीबी) के मुख्य लक्षण क्या हैं?' : language === 'te' ? 'క్షయవ్యాధి (టీబీ) యొక్క ప్రధాన లక్షణాలు ఏమిటి?' : 'What are the main symptoms of tuberculosis?',
      label: language === 'hi' ? 'टीबी लक्षण पहचान' : language === 'te' ? 'టీబీ లక్షణాల గుర్తింపు' : 'TB symptom recognition',
    },
  ];

  return (
    <section className="assistant-layout" aria-label={t.assistant.title}>
      <aside className="sidebar">
        <div className="sidebar-heading">{t.assistant.popularTopics}</div>
        {popularTopics.map((item) => (
          <button
            className="topic-button"
            key={item.label}
            onClick={() => askQuestion(item.query)}
          >
            <span className={`topic-icon ${item.category.toLowerCase()}`}>
              {item.category === 'Cancer' ? <Activity size={17} /> : <ShieldCheck size={17} />}
            </span>
            <div className="topic-text-wrap">
              <span className="topic-label">{item.label}</span>
              <span className="topic-category-tag">{item.category}</span>
            </div>
            <ChevronDown size={15} className="topic-arrow" />
          </button>
        ))}

        <div className="challenge-prompt-card">
          <BookOpen size={20} className="text-teal-700" />
          <div>
            <strong>{t.nav.cancer}</strong>
            <p>{language === 'hi' ? 'डब्ल्यूएचओ और आईसीएमआर के दिशानिर्देशों के साथ विस्तृत कैंसर पाठ पढ़ें।' : language === 'te' ? 'WHO & ICMR అధికారిక క్యాన్సర్ విద్యా పాఠాలను చదవండి.' : 'Explore WHO & ICMR cancer lessons, warning signs, and screening guidelines.'}</p>
            <button className="link-button" onClick={onNavigateToCancer}>
              {t.common.learnMore} &rarr;
            </button>
          </div>
        </div>

        <div className="challenge-prompt-card">
          <Wind size={20} className="text-sky-700" />
          <div>
            <strong>{t.nav.tb}</strong>
            <p>{language === 'hi' ? 'केंद्रीय टीबी प्रभाग के मार्गदर्शन, वायुजनित तथ्य और निक्षय योजनाएं।' : language === 'te' ? 'క్షయవ్యాధి నివారణ, గాలి ద్వారా వ్యాప్తి మరియు ని-క్షయ్ పథకాలు.' : 'Explore WHO & Central TB Division guidance, airborne facts, and Ni-kshay benefits.'}</p>
            <button className="link-button" onClick={onNavigateToTb}>
              {t.common.learnMore} &rarr;
            </button>
          </div>
        </div>

        <div className="challenge-prompt-card">
          <CircleHelp size={20} className="text-teal-700" />
          <div>
            <strong>{t.mythVsFact.title}</strong>
            <p>{language === 'hi' ? 'स्वास्थ्य साक्षरता क्विज में भाग लें और अपनी जानकारी परखें।' : language === 'te' ? 'ఆరోగ్య అక్షరాస్యత క్విజ్‌లో పాల్గొని మీ జ్ఞానాన్ని పరీక్షించుకోండి.' : 'Challenge yourself with our interactive health literacy quiz.'}</p>
            <button className="link-button" onClick={onNavigateToChallenge}>
              {language === 'hi' ? 'क्विज शुरू करें' : language === 'te' ? 'సవాలు ప్రారంభించండి' : 'Take Challenge'} &rarr;
            </button>
          </div>
        </div>

        <div className="safety-card">
          <ShieldCheck size={19} />
          <div>
            <strong>{t.assistant.safetyCardTitle}</strong>
            <p>{t.assistant.safetyCardBody}</p>
          </div>
        </div>
      </aside>

      <div className="chat-panel">
        <div className="chat-header">
          <div className="chat-title">
            <span className="bot-avatar">
              <Bot size={21} />
            </span>
            <div>
              <h1>{t.assistant.title}</h1>
              <p>
                <span className="status-dot" /> {t.assistant.subtitle}
              </p>
            </div>
          </div>
          <button className="clear-button" onClick={() => setMessages([{ role: 'assistant', text: t.assistant.welcomeMsg }])}>
            {t.assistant.clearChat}
          </button>
        </div>

        <div className="messages" aria-live="polite">
          {messages.map((message, index) => (
            <div className={`message-row ${message.role}`} key={index}>
              {message.role === 'assistant' && (
                <span className="message-avatar">
                  <Bot size={18} />
                </span>
              )}
              <div className="message-content">
                <div className="bubble">{message.text}</div>
                {message.source && (
                  <a
                    className="reference"
                    href={message.source.url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <ShieldCheck size={13} /> {t.common.verifiedSource}: {message.source.label}
                    <ArrowRight size={12} />
                  </a>
                )}
              </div>
            </div>
          ))}
          {loading && (
            <div className="message-row assistant">
              <span className="message-avatar">
                <Bot size={18} />
              </span>
              <div className="bubble loading">
                <span />
                <span />
                <span />
              </div>
            </div>
          )}
        </div>

        <div className="composer-wrap">
          <div className="composer">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') askQuestion();
              }}
              placeholder={t.assistant.placeholder}
              aria-label={t.assistant.placeholder}
              maxLength={500}
            />
            <button
              onClick={() => askQuestion()}
              disabled={!input.trim() || loading}
              aria-label={t.assistant.send}
            >
              <Send size={18} />
            </button>
          </div>
          <p className="privacy-note">
            <ShieldCheck size={13} /> {t.assistant.privacyNote}
          </p>
        </div>
      </div>
    </section>
  );
}
