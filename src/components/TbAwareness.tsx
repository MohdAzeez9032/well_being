import React, { useMemo, useState } from 'react';
import {
  Activity,
  AlertCircle,
  ArrowRight,
  Award,
  BookOpen,
  Calendar,
  CheckCircle2,
  ChevronRight,
  CircleAlert,
  ExternalLink,
  Heart,
  HelpCircle,
  Info,
  Phone,
  Search,
  Shield,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Wind,
} from 'lucide-react';
import { TbLesson, getLocalizedTbLessons } from '../data/tbEducationData';
import { useLanguage } from '../context/LanguageContext';

interface TbAwarenessProps {
  onNavigateToQuiz?: () => void;
  onNavigateToFinder?: () => void;
}

export const TbAwareness: React.FC<TbAwarenessProps> = ({
  onNavigateToQuiz,
  onNavigateToFinder,
}) => {
  const { language, t } = useLanguage();
  const [selectedLessonId, setSelectedLessonId] = useState<string>('tb-basics');
  const [searchQuery, setSearchQuery] = useState('');
  const [completedLessonIds, setCompletedLessonIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('wellbeing_completed_tb_lessons');
      return saved ? JSON.parse(saved) : ['tb-basics'];
    } catch {
      return ['tb-basics'];
    }
  });

  const tbLessons = useMemo(() => {
    return getLocalizedTbLessons(language);
  }, [language]);

  const handleToggleCompleted = (id: string) => {
    setCompletedLessonIds((prev) => {
      const next = prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id];
      try {
        localStorage.setItem('wellbeing_completed_tb_lessons', JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const filteredLessons = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return tbLessons;
    return tbLessons.filter(
      (l) =>
        l.title.toLowerCase().includes(q) ||
        l.summary.toLowerCase().includes(q) ||
        l.content.intro.toLowerCase().includes(q) ||
        l.content.keyPoints.some((pt) => pt.toLowerCase().includes(q))
    );
  }, [searchQuery, tbLessons]);

  const currentLesson = useMemo(() => {
    return tbLessons.find((l) => l.id === selectedLessonId) || tbLessons[0];
  }, [selectedLessonId, tbLessons]);

  const completionPercentage = Math.round(
    (completedLessonIds.length / tbLessons.length) * 100
  );

  return (
    <div className="tb-module-container" aria-label={t.tb.title}>
      {/* Top Banner */}
      <div className="module-header-banner tb-theme">
        <div className="banner-content">
          <div className="banner-pill tb">
            <Wind size={15} /> {t.tb.badge}
          </div>
          <h1>{t.tb.title}</h1>
          <p>{t.tb.subtitle}</p>
        </div>

        {/* Learning Progress Card */}
        <div className="module-progress-card">
          <div className="progress-card-top">
            <span className="progress-title">{t.tb.progressTitle}</span>
            <span className="progress-percent-pill tb">{completionPercentage}% {t.tb.completedLabel}</span>
          </div>
          <div className="module-progress-track">
            <div className="tb-track-fill" style={{ width: `${completionPercentage}%` }} />
          </div>
          <span className="progress-detail-text">
            {completedLessonIds.length} {t.tb.lessonsFinished}
          </span>
        </div>
      </div>

      {/* Mandatory Clinical Disclaimer Banner */}
      <div className="clinical-disclaimer-box" role="alert">
        <ShieldAlert size={20} className="disclaimer-icon text-amber-700 flex-shrink-0" />
        <div className="disclaimer-text">
          <strong>{t.tb.disclaimerTitle}</strong>
          <p>{t.tb.disclaimerBody}</p>
        </div>
      </div>

      {/* Quick Action Strip with Helpline Callout */}
      <div className="quick-action-strip">
        <span className="strip-label">{t.tb.citizenSupport}</span>
        <a href="tel:1800116666" className="strip-btn helpline-btn">
          <Phone size={14} /> {t.tb.helplineText}
        </a>
        {onNavigateToQuiz && (
          <button className="strip-btn" onClick={onNavigateToQuiz}>
            <Award size={15} /> {t.tb.testQuizAction}
          </button>
        )}
        {onNavigateToFinder && (
          <button className="strip-btn secondary" onClick={onNavigateToFinder}>
            <Stethoscope size={15} /> {t.tb.findCentersAction}
          </button>
        )}
      </div>

      {/* Two-Column Learning Grid */}
      <div className="learning-layout">
        {/* Sidebar / Lesson Directory */}
        <aside className="lessons-sidebar" aria-label="TB Lesson Directory">
          <div className="sidebar-search">
            <Search size={16} className="search-icon" />
            <input
              type="text"
              placeholder={t.tb.searchPlaceholder}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Search tuberculosis lessons"
            />
          </div>

          <div className="lessons-list">
            {filteredLessons.map((lesson, idx) => {
              const isSelected = lesson.id === currentLesson.id;
              const isDone = completedLessonIds.includes(lesson.id);

              return (
                <button
                  key={lesson.id}
                  className={`lesson-nav-card ${isSelected ? 'active tb' : ''} ${isDone ? 'done' : ''}`}
                  onClick={() => setSelectedLessonId(lesson.id)}
                >
                  <div className="lesson-indicator-row">
                    <span className="lesson-number tb">{t.common.lesson} {idx + 1}</span>
                    <span className="lesson-readtime">{lesson.estimatedReadTime}</span>
                    {isDone && <CheckCircle2 size={15} className="done-icon" />}
                  </div>
                  <h4 className="lesson-nav-title">{lesson.title}</h4>
                  <p className="lesson-nav-summary">{lesson.summary}</p>
                </button>
              );
            })}
          </div>
        </aside>

        {/* Main Lesson Viewport */}
        <article className="lesson-main-card">
          <div className="lesson-header">
            <div className="lesson-meta-bar">
              <span className="lesson-category-tag tb">
                {currentLesson.section.toUpperCase()}
              </span>
              <span className="lesson-meta-item">
                <Calendar size={13} /> {t.common.lastReviewDate}: <strong>{currentLesson.reviewedDate}</strong>
              </span>
              <span className="lesson-meta-item">
                <ShieldCheck size={13} className="text-teal-600" /> {t.common.source}: {currentLesson.source.organization}
              </span>
            </div>

            <h2 className="lesson-main-title">{currentLesson.title}</h2>
            <p className="lesson-intro-paragraph">{currentLesson.content.intro}</p>
          </div>

          {/* Key Evidence-Based Educational Points */}
          <div className="lesson-section-box">
            <h3 className="section-title">
              <CheckCircle2 size={18} className="text-teal-700" /> {t.tb.coreGuidelinesTitle}
            </h3>
            <ul className="points-list">
              {currentLesson.content.keyPoints.map((pt, i) => (
                <li key={i} className="point-item">
                  <span className="bullet-dot tb" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Deep Dive Section (Tables / Lists) */}
          {currentLesson.content.deepDive && (
            <div className="deep-dive-card">
              <h3 className="deep-dive-title">
                <BookOpen size={17} className="text-blue-700" /> {currentLesson.content.deepDive.subtitle}
              </h3>
              <p className="deep-dive-desc">{currentLesson.content.deepDive.description}</p>

              {currentLesson.content.deepDive.tableData && (
                <div className="deep-dive-table-wrap">
                  <table className="deep-dive-table">
                    <thead>
                      <tr>
                        <th>{t.tb.tableParameter}</th>
                        <th>{t.tb.tableFact}</th>
                        <th>{t.tb.tableGuidance}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {currentLesson.content.deepDive.tableData.map((row, rIdx) => (
                        <tr key={rIdx}>
                          <td className="font-semibold text-slate-800">{row.col1}</td>
                          <td className="text-slate-600">{row.col2}</td>
                          <td className="text-teal-900 font-medium bg-teal-50/50">{row.col3}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {currentLesson.content.deepDive.bulletList && (
                <ul className="deep-dive-bullets">
                  {currentLesson.content.deepDive.bulletList.map((item, bIdx) => (
                    <li key={bIdx}>
                      <ChevronRight size={14} className="text-teal-600 flex-shrink-0 mt-1" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}

          {/* Lesson Takeaway Card */}
          <div className="takeaway-card">
            <Sparkles size={18} className="text-amber-600 flex-shrink-0" />
            <div>
              <strong>{t.tb.keyTakeawayTitle}</strong>
              <p>{currentLesson.content.takeaway}</p>
            </div>
          </div>

          {/* Source Citation & Clinical Disclaimer */}
          <div className="lesson-footer-audit">
            <div className="source-citation">
              <ShieldCheck size={15} className="text-teal-700" />
              <span>
                {t.tb.verifiedReference}{' '}
                <a
                  href={currentLesson.source.url}
                  target="_blank"
                  rel="noreferrer"
                  className="citation-link"
                >
                  {currentLesson.source.name} <ExternalLink size={12} />
                </a>
              </span>
            </div>
            <p className="lesson-disclaimer-note">
              <AlertCircle size={13} /> {currentLesson.disclaimer}
            </p>
          </div>

          {/* Action Row */}
          <div className="lesson-action-row">
            <button
              className={`mark-complete-btn ${completedLessonIds.includes(currentLesson.id) ? 'completed' : ''}`}
              onClick={() => handleToggleCompleted(currentLesson.id)}
            >
              <CheckCircle2 size={16} />
              {completedLessonIds.includes(currentLesson.id) ? t.common.markedAsCompleted : t.common.markAsCompleted}
            </button>

            {/* Next Lesson Shortcut */}
            {(() => {
              const currentIdx = tbLessons.findIndex((l) => l.id === currentLesson.id);
              if (currentIdx < tbLessons.length - 1) {
                const next = tbLessons[currentIdx + 1];
                return (
                  <button
                    className="next-lesson-btn"
                    onClick={() => setSelectedLessonId(next.id)}
                  >
                    {t.tb.nextLesson}: {next.title.split(':')[0]} <ArrowRight size={15} />
                  </button>
                );
              }
              return (
                onNavigateToQuiz && (
                  <button className="next-lesson-btn" onClick={onNavigateToQuiz}>
                    {t.tb.testUnderstandingInQuiz} <ArrowRight size={15} />
                  </button>
                )
              );
            })()}
          </div>
        </article>
      </div>
    </div>
  );
};
