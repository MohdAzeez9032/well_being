import React, { useState } from 'react';
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  Check,
  CircleAlert,
  CircleHelp,
  ExternalLink,
  HelpCircle,
  RefreshCw,
  RotateCcw,
  ShieldCheck,
  Trophy,
  X,
} from 'lucide-react';
import { Category, QuizAttempt } from '../types';
import { quizQuestions } from '../data/quizData';
import { useLanguage } from '../context/LanguageContext';
import { getLocalizedQuizQuestion } from '../data/quizTranslations';

interface MythVsFactProps {
  onQuizCompleted?: (attempt: QuizAttempt) => void;
  onBackToLearning?: () => void;
}

export const MythVsFact: React.FC<MythVsFactProps> = ({ onQuizCompleted, onBackToLearning }) => {
  const { language, t } = useLanguage();
  const [category, setCategory] = useState<Category>('Cancer');
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [userAnswers, setUserAnswers] = useState<{ questionId: string; userSelected: number; isCorrect: boolean }[]>([]);
  const [reviewFilter, setReviewFilter] = useState<'all' | 'incorrect'>('all');

  const rawQuestions = quizQuestions[category];
  const questions = rawQuestions.map((q) => getLocalizedQuizQuestion(q, language));
  const currentQuestion = questions[questionIndex];
  const isCompleted = questionIndex >= questions.length;

  const handleSelectOption = (index: number) => {
    if (selectedAnswer !== null) return;
    setSelectedAnswer(index);
  };

  const handleNextQuestion = () => {
    if (selectedAnswer === null) return;

    const isCorrect = selectedAnswer === currentQuestion.answer;
    const nextAnswers = [
      ...userAnswers,
      {
        questionId: currentQuestion.id,
        userSelected: selectedAnswer,
        isCorrect,
      },
    ];
    setUserAnswers(nextAnswers);
    setSelectedAnswer(null);

    const nextIndex = questionIndex + 1;
    setQuestionIndex(nextIndex);

    if (nextIndex >= questions.length) {
      const correctCount = nextAnswers.filter((a) => a.isCorrect).length;
      const attempt: QuizAttempt = {
        id: `attempt-${Date.now()}`,
        timestamp: new Date().toISOString(),
        category,
        totalQuestions: questions.length,
        correctAnswers: correctCount,
        scorePercentage: Math.round((correctCount / questions.length) * 100),
      };
      if (onQuizCompleted) {
        onQuizCompleted(attempt);
      }
    }
  };

  const handleReset = () => {
    setQuestionIndex(0);
    setSelectedAnswer(null);
    setUserAnswers([]);
    setReviewFilter('all');
  };

  const handleChangeCategory = (nextCategory: Category) => {
    setCategory(nextCategory);
    setQuestionIndex(0);
    setSelectedAnswer(null);
    setUserAnswers([]);
    setReviewFilter('all');
  };

  const correctCount = userAnswers.filter((a) => a.isCorrect).length;
  const scorePercent = questions.length > 0 ? Math.round((correctCount / questions.length) * 100) : 0;

  return (
    <section className="challenge-layout" aria-label={t.mythVsFact.title}>
      {/* Category Sidebar */}
      <aside className="challenge-sidebar">
        {onBackToLearning && (
          <button className="back-button" onClick={onBackToLearning}>
            <ArrowLeft size={16} /> {t.common.back}
          </button>
        )}

        <div>
          <p className="eyebrow">{t.mythVsFact.eyebrow}</p>
          <h2>{t.mythVsFact.title}</h2>
          <p className="sidebar-description">{t.mythVsFact.description}</p>
        </div>

        <div className="category-tabs" role="tablist" aria-label="Quiz category selection">
          {(['Cancer', 'TB'] as Category[]).map((cat) => (
            <button
              key={cat}
              role="tab"
              aria-selected={category === cat}
              className={category === cat ? 'category-tab active' : 'category-tab'}
              onClick={() => handleChangeCategory(cat)}
            >
              <span className={`topic-icon ${cat.toLowerCase()}`}>
                {cat === 'Cancer' ? <Activity size={17} /> : <ShieldCheck size={17} />}
              </span>
              <div className="tab-text">
                <span className="tab-title">
                  {cat === 'Cancer' ? (language === 'hi' ? 'कैंसर जागरूकता' : language === 'te' ? 'క్యాన్సర్ అవగాహన' : 'Cancer Awareness') :
                   (language === 'hi' ? 'टीबी जागरूकता' : language === 'te' ? 'క్షయ (టీబీ) అవగాహన' : 'TB Awareness')}
                </span>
                <span className="tab-sub">{quizQuestions[cat].length} {language === 'hi' ? 'प्रश्न' : language === 'te' ? 'ప్రశ్నలు' : 'Questions'}</span>
              </div>
            </button>
          ))}
        </div>

        <div className="challenge-tip">
          <ShieldCheck size={18} />
          <div>
            <strong>{t.common.verifiedPublicHealth}</strong>
            <p>{language === 'hi' ? 'प्रत्येक उत्तर डब्ल्यूएचओ, आईसीएमआर और केंद्रीय स्वास्थ्य दिशानिर्देशों द्वारा सत्यापित है।' : language === 'te' ? 'ప్రతి సమాధానం WHO మరియు ICMR అధికారిక మార్గదర్శకాల ద్వారా ధృవీకరించబడింది.' : 'Every answer is validated against WHO, ICMR, and national public health clinical guidelines.'}</p>
          </div>
        </div>
      </aside>

      {/* Main Challenge Area */}
      <div className="challenge-content">
        {!isCompleted ? (
          <div className="quiz-card" role="region" aria-label={`Question ${questionIndex + 1} of ${questions.length}`}>
            {/* Progress Header */}
            <div className="quiz-progress-row">
              <span className="progress-badge">
                {t.mythVsFact.questionOf} {questionIndex + 1} / {questions.length}
              </span>
              <span className="progress-category">
                {category} {language === 'hi' ? 'स्वास्थ्य साक्षरता' : language === 'te' ? 'ఆరోగ్య అక్షరాస్యత' : 'Health Literacy'}
              </span>
            </div>

            <div className="progress-track" aria-hidden="true">
              <div style={{ width: `${((questionIndex + 1) / questions.length) * 100}%` }} />
            </div>

            <div className="question-label">
              <CircleHelp size={16} /> {t.mythVsFact.mythOrFact}
            </div>

            <h2 className="question">{currentQuestion.statement}</h2>

            {/* Answer Options */}
            <div className="answer-options" role="radiogroup" aria-label="Answer options">
              {currentQuestion.options.map((option, idx) => {
                let optionClass = 'answer-option';
                const isPicked = selectedAnswer === idx;
                const isTheCorrectAnswer = idx === currentQuestion.answer;

                if (selectedAnswer !== null) {
                  if (isTheCorrectAnswer) {
                    optionClass += ' correct';
                  } else if (isPicked) {
                    optionClass += ' incorrect';
                  }
                }

                return (
                  <button
                    key={option}
                    className={optionClass}
                    onClick={() => handleSelectOption(idx)}
                    disabled={selectedAnswer !== null}
                    role="radio"
                    aria-checked={isPicked}
                  >
                    <span className="option-letter">{idx === 0 ? 'A' : 'B'}</span>
                    <span className="option-name">{option}</span>
                    {selectedAnswer !== null && isTheCorrectAnswer && (
                      <Check className="option-state text-emerald-600" size={18} />
                    )}
                    {selectedAnswer !== null && isPicked && !isTheCorrectAnswer && (
                      <X className="option-state text-rose-500" size={18} />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Feedback & Explanation Box */}
            {selectedAnswer !== null && (
              <div
                className={`feedback ${
                  selectedAnswer === currentQuestion.answer ? 'correct-feedback' : 'incorrect-feedback'
                }`}
                role="status"
              >
                <div className="feedback-icon">
                  {selectedAnswer === currentQuestion.answer ? <Check size={18} /> : <X size={18} />}
                </div>
                <div className="feedback-body">
                  <strong>
                    {selectedAnswer === currentQuestion.answer ? t.mythVsFact.correct : t.mythVsFact.incorrect}
                  </strong>
                  <p>{currentQuestion.explanation}</p>
                  <a
                    href={currentQuestion.source.url}
                    target="_blank"
                    rel="noreferrer"
                    className="source-reference"
                  >
                    <ShieldCheck size={13} />
                    <span>{t.common.verifiedSource}: {currentQuestion.source.label}</span>
                    <ExternalLink size={11} />
                  </a>
                </div>
              </div>
            )}

            {/* Quiz Action Footer */}
            <div className="quiz-footer">
              <div className="current-score-pill">
                {t.mythVsFact.currentScore}:{' '}
                <strong>
                  {correctCount} / {questionIndex + (selectedAnswer !== null ? 1 : 0)}
                </strong>
              </div>
              <button
                className="next-button"
                onClick={handleNextQuestion}
                disabled={selectedAnswer === null}
              >
                {questionIndex === questions.length - 1 ? t.mythVsFact.finishQuiz : t.mythVsFact.nextQuestion}
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        ) : (
          /* Completion Summary */
          <div className="summary-card" role="region" aria-label="Challenge results summary">
            <div className="trophy-wrap">
              <Trophy size={36} />
            </div>
            <p className="summary-kicker">{category} {t.mythVsFact.completedTitle}</p>
            <h1>
              {scorePercent >= 80 ? (language === 'hi' ? 'उत्कृष्ट जागरूकता!' : language === 'te' ? 'అద్భుతమైన అవగాహన!' : 'Outstanding Awareness!') :
               scorePercent >= 50 ? (language === 'hi' ? 'अच्छी प्रगति!' : language === 'te' ? 'మంచి పురోగతి!' : 'Good Progress!') :
               (language === 'hi' ? 'सीखते रहें!' : language === 'te' ? 'మరింత నేర్చుకోండి!' : 'Keep Learning!')}
            </h1>
            <p className="summary-copy">
              {language === 'hi' ? `आपने ${questions.length} में से ${correctCount} प्रश्नों के सही उत्तर दिए (${scorePercent}%)।` :
               language === 'te' ? `మీరు ${questions.length} ప్రశ్నలలో ${correctCount} సరైన సమాధానాలు ఇచ్చారు (${scorePercent}%).` :
               `You answered ${correctCount} out of ${questions.length} questions correctly (${scorePercent}%).`}
            </p>

            <div
              className="score-ring"
              style={{ '--score': `${(correctCount / questions.length) * 360}deg` } as React.CSSProperties}
            >
              <div>
                <strong>{scorePercent}%</strong>
                <span>{t.mythVsFact.scoreLabel}</span>
              </div>
            </div>

            {/* Question Review Breakdown */}
            <div className="review-container">
              <div className="review-header">
                <h3>{t.mythVsFact.reviewAnswers}</h3>
                <div className="review-filters">
                  <button
                    className={`filter-chip ${reviewFilter === 'all' ? 'active' : ''}`}
                    onClick={() => setReviewFilter('all')}
                  >
                    {t.mythVsFact.allQuestions} ({questions.length})
                  </button>
                  <button
                    className={`filter-chip ${reviewFilter === 'incorrect' ? 'active' : ''}`}
                    onClick={() => setReviewFilter('incorrect')}
                  >
                    {t.mythVsFact.reviewMistakes} ({questions.length - correctCount})
                  </button>
                </div>
              </div>

              <div className="review-list">
                {questions
                  .map((q) => {
                    const ans = userAnswers.find((a) => a.questionId === q.id);
                    return { question: q, answer: ans };
                  })
                  .filter((item) => (reviewFilter === 'incorrect' ? item.answer && !item.answer.isCorrect : true))
                  .map((item, idx) => (
                    <div
                      key={item.question.id}
                      className={`review-item ${item.answer?.isCorrect ? 'item-correct' : 'item-incorrect'}`}
                    >
                      <div className="item-header">
                        <span className="item-num">Q{idx + 1}</span>
                        <span className="item-statement">{item.question.statement}</span>
                        {item.answer?.isCorrect ? (
                          <span className="status-tag correct"><Check size={12} /> {t.mythVsFact.correct}</span>
                        ) : (
                          <span className="status-tag incorrect"><X size={12} /> {t.mythVsFact.incorrect}</span>
                        )}
                      </div>
                      <div className="item-details">
                        <p className="correct-answer-text">
                          {language === 'hi' ? 'आधिकारिक चिकित्सीय तथ्य: ' : language === 'te' ? 'అధికారిక వైద్య వాస్తవం: ' : 'Official Medical Fact: '}
                          <strong>{item.question.options[item.question.answer]}</strong>
                          {item.answer && !item.answer.isCorrect && (
                            <span className="user-choice"> ({language === 'hi' ? 'आपने चुना: ' : language === 'te' ? 'మీరు ఎంచుకున్నది: ' : 'You selected: '}{item.question.options[item.answer.userSelected]})</span>
                          )}
                        </p>
                        <p className="item-explanation">{item.question.explanation}</p>
                        <a
                          href={item.question.source.url}
                          target="_blank"
                          rel="noreferrer"
                          className="item-source"
                        >
                          <ShieldCheck size={12} /> {t.common.source}: {item.question.source.label}
                        </a>
                      </div>
                    </div>
                  ))}
              </div>
            </div>

            <div className="summary-actions">
              <button className="retry-button" onClick={handleReset}>
                <RefreshCw size={16} /> {t.mythVsFact.retakeQuiz}
              </button>
              <button
                className="secondary-action-button"
                onClick={() => handleChangeCategory(category === 'Cancer' ? 'TB' : 'Cancer')}
              >
                {t.mythVsFact.switchQuiz} <ArrowRight size={15} />
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
