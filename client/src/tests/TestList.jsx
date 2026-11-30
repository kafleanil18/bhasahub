import usePracticePapers from './hsk1/usePracticePapers';
import { useState, useEffect, useMemo, useRef } from 'react';
import MockTestPager, { useMockTestPage } from './MockTestPager';
import { mediaUrl } from '../utils/mediaUrl';
import FeaturedPaper from './hsk1/FeaturedPaper';
import FreeAccessNote from '../access/FreeAccessNote';
import { FREE_ACCESS_DAYS, loadPracticeStatus } from '../access/practiceAccess';
import { Link } from 'react-router-dom';
import Icon from '../components/Icon';
import { useInitialLoad } from '../navigation/pageLoad';

import RefreshButton from '../components/RefreshButton';
import { apiFetch } from '../lib/apiClient';
const API = window.API_BASE_URL + '/api';
const LEVELS = ['HSK 1', 'HSK 2', 'HSK 3', 'HSK 4'];

function TestList({ onOpenTest, onBack, user }) {
  const { papers: practicePapers, error: paperError, loading: papersLoading, reload: reloadPapers } = usePracticePapers();
  const [tests, setTests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [levelFilter, setLevelFilter] = useState('All');
  const [completionFilter, setCompletionFilter] = useState('all');
  const [completionByTest, setCompletionByTest] = useState({});
  const [completionLoading, setCompletionLoading] = useState(true);
  const [completionError, setCompletionError] = useState('');
  const isStaff = ['admin', 'superadmin'].includes(user?.role);
  const [accessStatus, setAccessStatus] = useState(isStaff ? 'approved' : 'loading');
  const [requesting, setRequesting] = useState(false);
  const [requestError, setRequestError] = useState('');

  useEffect(() => {
    apiFetch(`${API}/tests`)
      .then(res => res.json())
      .then(data => { setTests(Array.isArray(data) ? data : []); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (isStaff) return;
    let active = true;
    // Same rule as the practice studio: a free week, an active plan or an active course subscription.
    const check = () => loadPracticeStatus()
      .then(status => { if (active) setAccessStatus(status); })
      .catch(() => { if (active) setAccessStatus(previous => previous === 'loading' ? 'none' : previous); });
    void check();
    // Re-check while the page is open so an approval unlocks the tests without a reload.
    const interval = window.setInterval(check, 15000);
    window.addEventListener('focus', check);
    return () => { active = false; window.clearInterval(interval); window.removeEventListener('focus', check); };
  }, [isStaff]);

  // The free paper is whichever one a super admin chose (marked free in the paper list).
  const freeCode = practicePapers.find(paper => paper.free)?.code || 'H11226';
  const unlocked = isStaff || accessStatus === 'approved';
  const requestAccess = async () => {
    setRequesting(true); setRequestError('');
    try {
      const response = await apiFetch(`${API}/access-requests`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ scope: 'tests' }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Could not send your request.');
      setAccessStatus('pending');
    } catch (err) { setRequestError(err.message); }
    finally { setRequesting(false); }
  };

  const studentKey = user?._id || user?.id || user?.email || '';
  useInitialLoad(papersLoading || loading || completionLoading, 'Loading mock tests…');
  useEffect(() => {
    if (papersLoading || loading) return;
    let active = true;
    setCompletionLoading(true);
    setCompletionError('');
    if (!studentKey) {
      setCompletionByTest({});
      setCompletionLoading(false);
      return () => { active = false; };
    }
    const papers = practicePapers.map(paper => ({ id: paper.id, url: `${API}/hsk1/${paper.id}/attempts` }));
    const custom = tests.map(test => ({ id: test._id, url: `${API}/attempts/test/${test._id}` }));
    Promise.all([...papers, ...custom].map(async item => {
      try {
        const response = await apiFetch(item.url);
        const data = await response.json();
        if (!response.ok) throw new Error(data.error || 'Could not load test progress.');
        return [item.id, Array.isArray(data) && data.length > 0];
      } catch { return [item.id, null]; }
    })).then(rows => {
      if (active) {
        setCompletionByTest(Object.fromEntries(rows));
        if (rows.some(([, completed]) => completed === null)) setCompletionError('Some test progress could not be loaded. Refresh the page to try again.');
      }
    }).finally(() => { if (active) setCompletionLoading(false); });
    return () => { active = false; };
  }, [practicePapers, tests, studentKey, papersLoading, loading]);

  const filteredTests = useMemo(() => {
    return tests.filter(test => {
      const matchesLevel = levelFilter === 'All' || (test.level || '').toLowerCase().includes(levelFilter.toLowerCase());
      const completed = completionByTest[test._id] === true;
      const matchesCompletion = completionFilter === 'all' || (completionFilter === 'completed' ? completed : completionByTest[test._id] === false);
      return matchesLevel && matchesCompletion;
    });
  }, [tests, levelFilter, completionFilter, completionByTest]);
  const filteredPracticePapers = useMemo(() => practicePapers.filter(paper => {
    // Only papers that will show: staff preview hidden ones, students only see live ones. Deleted papers stay in Manage tests.
    if (paper.deleted || (!isStaff && paper.published === false)) return false;
    const matchesLevel = levelFilter === 'All' || levelFilter === 'HSK 1';
    const completed = completionByTest[paper.id] === true;
    const matchesCompletion = completionFilter === 'all' || (completionFilter === 'completed' ? completed : completionByTest[paper.id] === false);
    return matchesLevel && matchesCompletion;
  }), [practicePapers, levelFilter, completionFilter, completionByTest, isStaff]);
  // Practice papers first, then the custom tests, five to a page.
  const allItems = useMemo(() => [
    ...filteredPracticePapers.map(paper => ({ kind: 'paper', id: paper.id, paper })),
    ...filteredTests.map(test => ({ kind: 'test', id: test._id, test })),
  ], [filteredPracticePapers, filteredTests]);
  const paging = useMockTestPage(allItems, `${levelFilter}|${completionFilter}`);
  const pagePapers = paging.visible.filter(item => item.kind === 'paper').map(item => item.paper);
  const pageTests = paging.visible.filter(item => item.kind === 'test').map(item => item.test);
  const listTop = useRef(null);

  return (
    <section className="course-page container">
      <button className="back-btn" onClick={onBack}>Back to home</button>
      <h1 className="section-title">HSK Mock Tests</h1>

      {!unlocked && accessStatus !== 'loading' && (
        <div className={`test-access-banner${accessStatus === 'pending' ? ' is-pending' : ''}`} role="status">
          <div>
            <strong>{accessStatus === 'expired' ? 'Your free week has ended' : accessStatus === 'pending' ? 'Your access request is under review' : accessStatus === 'denied' ? 'Your previous request was declined' : 'One mock test is free. Unlock the rest for free too.'}</strong>
            <p>{accessStatus === 'expired' ? `Your ${FREE_ACCESS_DAYS}-day free access is over. The ${freeCode} test stays free. Choose a plan to open every other mock test again.` : accessStatus === 'pending' ? `An admin will review your request. Check back soon. The ${freeCode} test is free to take meanwhile.` : `You can take the ${freeCode} test for free. To open all other mock tests, send a request and an admin will approve it.`}</p>
            {(accessStatus === 'none' || accessStatus === 'denied') && <FreeAccessNote compact/>}
          </div>
          {accessStatus === 'expired' && <Link className="test-access-request-btn" to="/pricing">See plans</Link>}
          {(accessStatus === 'none' || accessStatus === 'denied') && <button className="test-access-request-btn" disabled={requesting} onClick={requestAccess}>{requesting ? 'Sending request…' : accessStatus === 'denied' ? 'Request free access again' : 'Request free access to all tests'}</button>}
          {requestError && <p className="test-access-error" role="alert">{requestError}</p>}
        </div>
      )}

      {paperError && <div role="alert"><p>{paperError}</p><RefreshButton onClick={reloadPapers}>Retry loading practice papers</RefreshButton></div>}
      {papersLoading && <p role="status">Loading practice papers…</p>}
      {(practicePapers.length > 0 || (!loading && tests.length > 0)) && (
        <div className="mock-test-filters">
          {(!loading && tests.length > 0) && <div className="mock-test-filter-group" aria-label="Filter by level">
            <span>Level</span>
            {['All', ...LEVELS].map(level => <button key={level} type="button" className={levelFilter === level ? 'is-selected' : ''} aria-pressed={levelFilter === level} onClick={() => setLevelFilter(level)}>{level}</button>)}
          </div>}
          <div className="mock-test-filter-group" aria-label="Filter by test status">
            <span>Test status</span>
            {[['all', 'All'], ['completed', 'Completed'], ['not-started', 'Not started']].map(([filter, label]) => <button
              key={filter}
              type="button"
              className={completionFilter === filter ? 'is-selected' : ''}
              aria-pressed={completionFilter === filter}
              onClick={() => setCompletionFilter(filter)}
              disabled={completionLoading || !studentKey}
            >{label}</button>)}
          </div>
          {!completionLoading && <p className="mock-test-filter-count" aria-live="polite">{filteredPracticePapers.length + filteredTests.length} {filteredPracticePapers.length + filteredTests.length === 1 ? 'test' : 'tests'}</p>}
        </div>
      )}

      <div ref={listTop} className="mock-test-list-top" aria-hidden="true"/>
      {completionError && <p role="status" className="test-progress-error">{completionError}</p>}
      {completionLoading && studentKey && !papersLoading && !loading && <p role="status" className="test-progress-loading">Checking your test progress…</p>}
      {!completionLoading && !completionError && filteredPracticePapers.length + filteredTests.length === 0 && <p className="courses-empty">{completionFilter === 'completed' ? 'No completed tests match this view.' : completionFilter === 'not-started' ? 'No tests are waiting to be started in this view.' : levelFilter !== 'All' ? `No ${levelFilter} tests are available yet.` : 'No mock tests are available yet.'}</p>}

      {pagePapers.map(paper => <FeaturedPaper key={paper.id} paperId={paper.id} title={paper.title} code={paper.code} completed={completionByTest[paper.id]} locked={!unlocked && !paper.free} free={!!paper.free && !unlocked} onOpen={() => onOpenTest(paper.id)} onRetake={() => onOpenTest(paper.id)} showHidden={isStaff} />)}

      {loading && <p className="courses-empty">Loading tests...</p>}
      <div className="course-cards">
        {pageTests.map((t) => (
          <div className={`course-card mock-test-card${completionByTest[t._id] === true ? ' is-completed' : ''}${!unlocked ? ' is-locked' : ''}`} key={t._id} role="button" tabIndex={0} aria-label={!unlocked ? `${t.title}, locked, request access to unlock` : `Open ${t.title}${completionByTest[t._id] === true ? ', completed' : ''}`} aria-disabled={!unlocked || undefined} onClick={() => { if (unlocked) onOpenTest(t._id); }} onKeyDown={event => { if ((event.key === 'Enter' || event.key === ' ') && unlocked) { event.preventDefault(); onOpenTest(t._id); } }}>
            {t.image ? (
              <img className="course-card-img" src={mediaUrl(t.image)} alt={t.title} />
            ) : (
              <div className="course-card-glyph">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                  <polyline points="14 2 14 8 20 8"></polyline>
                  <line x1="16" y1="13" x2="8" y2="13"></line>
                  <line x1="16" y1="17" x2="8" y2="17"></line>
                </svg>
              </div>
            )}
            <div className="course-card-body">
              {!unlocked && <span className="mock-test-lock-tag"><Icon name="lock"/> Approval needed</span>}
              {typeof completionByTest[t._id] === 'boolean' && <span className={`mock-test-completion${completionByTest[t._id] ? ' is-done' : ''}`}>{completionByTest[t._id] ? '✓ Completed' : 'Not started'}</span>}
              <h3 className="course-card-title">{t.title}</h3>
              <p className="course-card-desc">{t.description}</p>
              <span className="tag">{t.level}, {t.questions?.length || 0} questions</span>
            </div>
          </div>
        ))}
      </div>
      <MockTestPager paging={paging} onChange={() => listTop.current?.scrollIntoView({ block: 'start', behavior: 'smooth' })}/>
    </section>
  );
}

export default TestList;
