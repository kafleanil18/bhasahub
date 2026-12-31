import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { apiJson } from '../lib/apiClient';
import { useInitialLoad } from '../navigation/pageLoad';
import RecordingCalendar from './RecordingCalendar';
import RecordingPlayer from './RecordingPlayer';
import { formatSessionDate, localDate, RECORDINGS_SEEN_EVENT } from './recordingMedia';
import '../admin/SubscriptionManager.css';
import './RecordedSessions.css';

const validDay = value => /^\d{4}-\d{2}-\d{2}$/.test(value || '') && Number.isFinite(Date.parse(`${value}T12:00:00`));

export default function RecordedSessions() {
  const [params, setParams] = useSearchParams();
  const requestedDate = params.get('date');
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [attempt, setAttempt] = useState(0);
  // With no day chosen, open on the latest class that has a recording (sessions arrive newest first).
  const date = validDay(requestedDate) ? requestedDate : sessions[0]?.sessionDate || localDate();
  const visible = sessions.filter(session => session.sessionDate === date);
  const recent = sessions.slice(0, 5);
  useInitialLoad(loading, 'Loading recorded sessions…');

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true); setError('');
    apiJson('/api/recorded-sessions/mine', { signal: controller.signal, timeout: 15000 })
      .then(data => {
        if (controller.signal.aborted) return;
        setSessions(data);
        // The student has now seen every recording, so the header highlight can go.
        window.dispatchEvent(new Event(RECORDINGS_SEEN_EVENT));
        apiJson('/api/recorded-sessions/seen', { method: 'POST', timeout: 15000 }).catch(() => {});
      })
      .catch(err => { if (!controller.signal.aborted) setError(err.message); })
      .finally(() => { if (!controller.signal.aborted) setLoading(false); });
    return () => controller.abort();
  }, [attempt]);

  // After picking a day (including Today): a day with a recording scrolls to its player; a day
  // without one scrolls to that day on the calendar. A counter, so picking the same day again works.
  const [scrollRequest, setScrollRequest] = useState(null);
  const choose = value => {
    setParams({ date: value }, { state: { keepScroll: true } });
    setScrollRequest(previous => ({ date: value, player: sessions.some(session => session.sessionDate === value), count: (previous?.count || 0) + 1 }));
  };
  useEffect(() => {
    if (!scrollRequest) return;
    const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
    if (scrollRequest.player) document.querySelector('.recording-day-title')?.scrollIntoView({ behavior, block: 'start' });
    else document.querySelector(`.recording-calendar [data-date="${scrollRequest.date}"]`)?.scrollIntoView({ behavior, block: 'center' });
  }, [scrollRequest]);
  return <main className="container access-manager recorded-sessions" aria-labelledby="recorded-sessions-title">
    <header className="access-page-heading"><div><p className="access-eyebrow">Your classroom, replayed</p><h1 id="recorded-sessions-title">Recorded sessions</h1><p>Pick a class day on the calendar to watch its recording here.</p></div></header>
    <div className="recording-toolbar">
      <button className="access-button" disabled={loading} onClick={() => setAttempt(value => value + 1)}>Refresh</button>
    </div>
    <RecordingCalendar key={date.slice(0, 7)} date={date} sessions={sessions} disabled={loading || !!error} onSelect={choose} />
    <h2 className="recording-day-title">{formatSessionDate(date)}</h2>
    {error ? <div className="access-feedback is-error" role="alert">{error}<button className="access-button" onClick={() => setAttempt(value => value + 1)}>Try again</button></div>
      : loading ? <p role="status">Loading recorded sessions…</p>
        : !visible.length ? <div className="recording-empty"><h2>{sessions.length ? 'No recordings for this date' : 'No recordings shared yet'}</h2><p>{sessions.length ? 'Days with a dot on the calendar have recordings.' : 'Class recordings will appear here after each live class.'}</p></div>
          : <div className="recording-watch-list">{visible.map(session => <RecordingPlayer key={session._id} session={session} />)}</div>}
    {!loading && !error && recent.length > 0 && <section className="recording-recent" aria-labelledby="recent-recordings-title">
      <h2 id="recent-recordings-title">Recent recordings</h2>
      <ul>{recent.map(session => <li key={session._id}>
        <button type="button" className="access-link" aria-pressed={session.sessionDate === date} onClick={() => choose(session.sessionDate)}><span><time dateTime={session.sessionDate}>{formatSessionDate(session.sessionDate)}</time>{` · ${session.title}`}</span></button>
        <button type="button" className="recording-recent-watch" onClick={() => choose(session.sessionDate)} aria-label={`Watch ${session.title}`}>Watch ▶</button>
      </li>)}</ul>
    </section>}
  </main>;
}
