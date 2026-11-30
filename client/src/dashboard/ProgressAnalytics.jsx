import { useState, useEffect } from 'react';
import { downloadCSV } from '../utils/csv';
import StudioAnalytics from './StudioAnalytics';
import useStudioActivity from './useStudioActivity';
import DailyReminderCard from './DailyReminderCard';
import { useInitialLoad } from '../navigation/pageLoad';
import Icon from '../components/Icon';
import { playMandarin } from '../practice/naturalVoice';

import RefreshButton from '../components/RefreshButton';
import { apiFetch } from '../lib/apiClient';
const API = window.API_BASE_URL + '/api';

// Helper to determine if a word has Chinese characters
const isChineseWord = (word) => /[\u4e00-\u9fa5]/.test(word);

function AccuracyRows({ rows, labelKey }) {
  return (
    <div className="analytics-progress-cards-grid">
      {rows.map((r) => {
        const percent = r.percent || 0;
        // Determine status and style badge based on score range
        let badgeClass = 'progress-status-badge badge-review';
        let badgeLabel = 'Needs Review';
        if (percent >= 90) {
          badgeClass = 'progress-status-badge badge-mastered';
          badgeLabel = 'Mastered';
        } else if (percent >= 75) {
          badgeClass = 'progress-status-badge badge-proficient';
          badgeLabel = 'Proficient';
        } else if (percent >= 50) {
          badgeClass = 'progress-status-badge badge-developing';
          badgeLabel = 'Developing';
        }

        // Determine filling color based on score range
        let fillColor = 'var(--seal)';
        if (percent >= 90) fillColor = 'var(--jade)';
        else if (percent >= 75) fillColor = '#3a8f78';
        else if (percent >= 50) fillColor = 'var(--gold)';

        return (
          <div className="progress-row-card" key={r[labelKey] || r.title}>
            <div className="progress-row-header">
              <div className="progress-row-title-wrap">
                <span className="progress-row-title" title={r.title}>{r.title}</span>
              </div>
              <span className={badgeClass}>{badgeLabel}</span>
            </div>
            <div className="progress-bar-container">
              <div className="progress-bar-track-g">
                <div 
                  className="progress-bar-fill-g" 
                  style={{ width: `${percent}%`, background: fillColor }} 
                />
              </div>
              <span className="progress-row-val">{percent}%</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

// Each lesson part keeps its own colour slot (vocabulary, grammar, conversation, then "Other"),
// so a part never changes colour when another course has more or fewer parts.
const PART_ORDER = ['vocabulary', 'grammar', 'conversation'];
const PIE_RADIUS = 56;
const PIE_RING = 22;
const PIE_LENGTH = 2 * Math.PI * PIE_RADIUS;

function courseSlices(categories) {
  const known = PART_ORDER.map((name, slot) => ({ ...categories.find(row => row.category === name), slot }))
    .filter(row => row.category);
  const others = categories.filter(row => !PART_ORDER.includes(row.category));
  if (others.length === 1) known.push({ ...others[0], slot: 3 });
  else if (others.length > 1) known.push({ category: 'other', completed: others.reduce((sum, row) => sum + row.completed, 0), total: others.reduce((sum, row) => sum + row.total, 0), slot: 3 });
  return known;
}

function CoursePie({ title, categories }) {
  const [active, setActive] = useState(null);
  const parts = courseSlices(categories);
  const total = parts.reduce((sum, row) => sum + row.total, 0);
  const completed = parts.reduce((sum, row) => sum + row.completed, 0);
  const remaining = Math.max(total - completed, 0);
  const percentOf = value => total ? Math.round(value / total * 100) : 0;
  const slices = [
    ...parts.map(row => ({ key: row.category, label: row.category, value: row.completed, detail: `${row.completed} of ${row.total} ${row.category} lessons completed`, className: `is-slot-${row.slot + 1}` })),
    { key: 'remaining', label: 'Not completed yet', value: remaining, detail: `${remaining} of ${total} lessons still to complete`, className: 'is-remaining' },
  ];
  const drawn = slices.filter(slice => slice.value > 0);
  const gap = drawn.length > 1 ? 2 : 0;
  let start = 0;
  const arcs = drawn.map(slice => {
    const length = slice.value / total * PIE_LENGTH;
    const arc = { ...slice, dash: `${Math.max(length - gap, 0.5)} ${PIE_LENGTH}`, offset: -start };
    start += length;
    return arc;
  });
  const shown = slices.find(slice => slice.key === active);
  return <div className="analytics-course-pie">
    <div className="analytics-course-pie-figure">
      <svg viewBox="0 0 140 140" role="img" aria-label={`${title}: ${completed} of ${total} lessons completed, ${percentOf(completed)}%. ${parts.map(row => `${row.category} ${row.completed} of ${row.total}`).join(', ')}.`}>
        <circle className="analytics-course-pie-track" cx="70" cy="70" r={PIE_RADIUS} strokeWidth={PIE_RING}/>
        <g transform="rotate(-90 70 70)">
          {arcs.map(arc => <circle
            key={arc.key}
            className={`analytics-course-pie-slice ${arc.className}${active && active !== arc.key ? ' is-dimmed' : ''}`}
            cx="70" cy="70" r={PIE_RADIUS} strokeWidth={PIE_RING}
            strokeDasharray={arc.dash} strokeDashoffset={arc.offset}
            onMouseEnter={() => setActive(arc.key)} onMouseLeave={() => setActive(null)}
          />)}
        </g>
      </svg>
      <div className="analytics-course-pie-centre" aria-hidden="true">
        {!shown ? <><strong>{percentOf(completed)}%</strong><span>complete</span></>
          : shown.key === 'remaining' ? <><strong>{shown.value}</strong><span>lessons left</span></>
            : <><strong>{shown.value}/{parts.find(row => row.category === shown.key).total}</strong><span className="is-part">{shown.label}</span></>}
      </div>
    </div>
    <ul className="analytics-course-pie-legend">
      {slices.map(slice => <li
        key={slice.key}
        className={active === slice.key ? 'is-active' : ''}
        tabIndex={slice.value > 0 ? 0 : undefined}
        onMouseEnter={() => slice.value > 0 && setActive(slice.key)} onMouseLeave={() => setActive(null)}
        onFocus={() => slice.value > 0 && setActive(slice.key)} onBlur={() => setActive(null)}
      >
        <i className={`analytics-course-pie-swatch ${slice.className}`} aria-hidden="true"/>
        <span className={`analytics-course-pie-name${slice.key === 'remaining' ? '' : ' is-part'}`}>{slice.label}</span>
        <span className="analytics-course-pie-value">{slice.key === 'remaining' ? <>{slice.value} <small>left</small></> : <>{slice.value} <small>of {parts.find(row => row.category === slice.key).total}</small></>}</span>
        <span className="analytics-visually-hidden">{slice.detail}</span>
      </li>)}
    </ul>
  </div>;
}

function CourseLessonProgress({ rows }) {
  const courses = rows.reduce((groups, row) => {
    (groups[row.courseId] ||= { title: row.courseTitle, level: row.courseLevel, categories: [] }).categories.push(row);
    return groups;
  }, {});
  return (
    <section className="analytics-course-progress" aria-labelledby="analytics-course-progress-title">
      <div className="analytics-course-progress-heading"><div><span className="dash-eyebrow">COURSE COMPLETION</span><h2 id="analytics-course-progress-title">Vocabulary & grammar progress</h2><p>See how many published lessons you’ve completed in each part of your course.</p></div><span className="analytics-course-progress-symbol" aria-hidden="true">✓</span></div>
      <div className="analytics-course-progress-grid">
        {Object.entries(courses).map(([courseId, course]) => (
          <article className="analytics-course-progress-card" key={courseId}>
            <div className="analytics-course-progress-title"><div><h3>{course.title}</h3><span>{course.level || 'Course progress'}</span></div><span className="analytics-course-progress-total">{course.categories.reduce((sum, row) => sum + row.completed, 0)}<small> complete</small></span></div>
            <CoursePie title={course.title} categories={course.categories}/>
          </article>
        ))}
      </div>
    </section>
  );
}

function ProgressAnalytics({ user, onBack }) {
  const [data, setData] = useState(null);
  const [activeTab, setActiveTab] = useState('');
  const [revealedWords, setRevealedWords] = useState({});
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [refreshKey, setRefreshKey] = useState(0);
  // Loads in parallel with the analytics below; the first load keeps the loading screen up too.
  const studioActivity = useStudioActivity(refreshKey);
  useInitialLoad((loading && !data) || !studioActivity.settled, 'Gathering your learning activity…');
  const token = localStorage.getItem('token');

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError('');
    apiFetch(`${API}/analytics/me`, { signal: controller.signal })
      .then(async (res) => {
        const resData = await res.json();
        if (!res.ok) throw new Error(resData.error || 'Could not load your learning analytics.');
        return resData;
      })
      .then((resData) => {
        if (controller.signal.aborted) return;
        setData(resData);
        // Set initial active tab based on available data
        const hasCourseData = resData.accuracyByCourse && resData.accuracyByCourse.length > 0;
        const hasLessonData = resData.accuracyByLesson && resData.accuracyByLesson.length > 0;
        const hasTestData = resData.accuracyByTest && resData.accuracyByTest.length > 0;
        if (hasCourseData) setActiveTab('courses');
        else if (hasLessonData) setActiveTab('lessons');
        else if (hasTestData) setActiveTab('tests');
      })
      .catch((err) => {
        if (!controller.signal.aborted) setError(err.message || 'Could not load your learning analytics. Check your connection and try again.');
      })
      .finally(() => { if (!controller.signal.aborted) setLoading(false); });
    return () => controller.abort();
  }, [token, refreshKey]);

  const exportCsv = () => {
    if (!data) return;
    const rows = [
      ['Date', 'Type', 'Label', 'Score', 'Total', 'Percent'],
      ...data.scoreTrend.map((a) => [
        new Date(a.date).toLocaleDateString(),
        a.type,
        a.label || '',
        a.score,
        a.total,
        a.percent,
      ]),
    ];
    downloadCSV('my-progress.csv', rows);
  };

  const toggleRevealWord = (vocabId) => {
    setRevealedWords((prev) => ({
      ...prev,
      [vocabId]: !prev[vocabId],
    }));
  };

  const playWordAudio = (e, wordObj) => {
    e.stopPropagation();
    if (wordObj.audioUrl) {
      const fullUrl = (wordObj.audioUrl.startsWith('http://') || wordObj.audioUrl.startsWith('https://'))
        ? wordObj.audioUrl
        : `${window.API_BASE_URL || ''}${wordObj.audioUrl.startsWith('/') ? '' : '/'}${wordObj.audioUrl}`;
      new Audio(fullUrl).play().catch(() => {});
    } else if (isChineseWord(wordObj.word)) {
      void playMandarin(wordObj.word);
    } else if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const ut = new SpeechSynthesisUtterance(wordObj.word);
      ut.lang = isChineseWord(wordObj.word) ? 'zh-CN' : 'en-US';
      window.speechSynthesis.speak(ut);
    }
  };

  // The page gate shows the loader until this and the studio section have both loaded.
  if ((loading && !data) || !studioActivity.settled) return null;
  if (error && !data) {
    return <section className="course-page container analytics-page"><div className="analytics-state analytics-error-state" role="alert"><span className="analytics-state-mark" aria-hidden="true">!</span><h1>We couldn’t load your progress</h1><p>{error}</p><div><button className="btn-primary" onClick={() => setRefreshKey(value => value + 1)}>Try again</button><button className="btn-back-pill" onClick={onBack}>Back to dashboard</button></div></div></section>;
  }

  const hasCourseData = data.accuracyByCourse && data.accuracyByCourse.length > 0;
  const hasLessonData = data.accuracyByLesson && data.accuracyByLesson.length > 0;
  const hasTestData = data.accuracyByTest && data.accuracyByTest.length > 0;
  const showTabs = hasCourseData || hasLessonData || hasTestData;

  return (
    <section className="course-page container analytics-page">
      {/* Header Banner */}
      <div className="analytics-hero">
        <div className="analytics-hero-header">
          <button className="btn-back-pill" onClick={onBack}>
            Back to Dashboard
          </button>
          <div className="analytics-hero-actions">
          <RefreshButton busy={loading} onClick={() => setRefreshKey(value => value + 1)} aria-label="Refresh learning analytics">{loading ? 'Refreshing…' : 'Refresh'}</RefreshButton>
          {data.scoreTrend.length > 0 && (
            <button className="btn-export-csv" onClick={exportCsv}>
              <Icon name="download"/> Export CSV Report
            </button>
          )}
          </div>
        </div>
        <div className="analytics-hero-body">
          <span className="dash-eyebrow">Learning Analytics</span>
          <h1 className="analytics-hero-title">Your progress, at a glance</h1>
          <p className="analytics-hero-subtext">A clear picture of the lessons you’ve completed, your practice results, and what to review next.</p>
        </div>
      </div>

      {error && <div className="analytics-inline-error" role="alert"><span>{error}</span><button className="listening-secondary" onClick={() => setRefreshKey(value => value + 1)}>Try again</button></div>}

      {data.totalAttempts === 0 && !data.completedLessons && !data.hasStudioActivity && (
        <div className="analytics-first-step">
          <span className="analytics-first-step-icon" aria-hidden="true"><Icon name="seedling"/></span>
          <div><h2>Your learning record starts here</h2><p>Complete a lesson or a short vocabulary quiz and your progress will appear on this page.</p></div>
          <button className="btn-primary" onClick={onBack}>Explore my courses</button>
        </div>
      )}

      {/* Smart Review Vocabulary Deck */}
      {data.weakestWords.length > 0 && (
        <div className="analytics-section" style={{ margin: '28px 0' }}>
          <h3 className="analytics-heading" style={{ fontSize: '20px', fontFamily: 'var(--font-body)', marginBottom: 6 }}>
            <Icon name="cards"/> Vocabulary Focus Deck
          </h3>
          <p className="review-cards-intro">
            These words were missed during recent quizzes. Tap a card to reveal its translation, or click the speaker button to hear native pronunciation.
          </p>

          <div className="vocab-deck-grid">
            {data.weakestWords.map((w) => {
              const isZh = isChineseWord(w.word);
              const isRevealed = !!revealedWords[w.vocabularyId];

              return (
                <div
                  role="button"
                  tabIndex={0}
                  className="vocab-review-card"
                  key={w.vocabularyId}
                  onClick={() => toggleRevealWord(w.vocabularyId)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      toggleRevealWord(w.vocabularyId);
                    }
                  }}
                  title="Click to reveal/hide translation"
                >
                  <div className="vocab-card-header">
                    <span className={`vocab-word-text ${isZh ? 'zh' : 'en'}`}>
                      {w.word}
                    </span>
                    <div className="vocab-action-group" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <button
                        type="button"
                        className="vocab-audio-btn"
                        onClick={(e) => playWordAudio(e, w)}
                        title="Listen to native audio pronunciation"
                      >
                        <Icon name="speaker"/>
                      </button>
                      <span className="vocab-misses-tag">
                        Missed {w.misses}×
                      </span>
                    </div>
                  </div>

                  <span className="vocab-pron-badge">
                    {w.pronunciation ? `[${w.pronunciation}]` : ''}
                  </span>

                  <div className="vocab-meaning-area">
                    {isRevealed ? (
                      <span className="vocab-meaning-text">
                        {w.meaning}
                      </span>
                    ) : (
                      <span className="vocab-reveal-btn">
                        Tap to reveal definition
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      <DailyReminderCard />

      {data.courseProgress?.length > 0 && <CourseLessonProgress rows={data.courseProgress} />}

      {/* Tabs navigation for course/lesson/test breakdowns */}
      {showTabs && (
        <div className="analytics-section" style={{ marginTop: 40 }}>
          <div className="tabs-navigation">
            {hasCourseData && (
              <button
                className={`tab-btn-pill ${activeTab === 'courses' ? 'active' : ''}`}
                onClick={() => setActiveTab('courses')}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: 5 }}>
                  <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path>
                </svg>
                Course Progress
              </button>
            )}
            {hasLessonData && (
              <button
                className={`tab-btn-pill ${activeTab === 'lessons' ? 'active' : ''}`}
                onClick={() => setActiveTab('lessons')}
              >
                <Icon name="book"/> Lesson Performance
              </button>
            )}
            {hasTestData && (
              <button
                className={`tab-btn-pill ${activeTab === 'tests' ? 'active' : ''}`}
                onClick={() => setActiveTab('tests')}
              >
                <Icon name="target"/> Mock Tests
              </button>
            )}
          </div>

          <div className="tab-contents">
            {activeTab === 'courses' && hasCourseData && (
              <AccuracyRows rows={data.accuracyByCourse} labelKey="courseId" />
            )}
            {activeTab === 'lessons' && hasLessonData && (
              <AccuracyRows rows={data.accuracyByLesson} labelKey="lessonId" />
            )}
            {activeTab === 'tests' && hasTestData && (
              <AccuracyRows rows={data.accuracyByTest} labelKey="testId" />
            )}
          </div>
        </div>
      )}

      <StudioAnalytics activity={studioActivity} />
    </section>
  );
}

export default ProgressAnalytics;
