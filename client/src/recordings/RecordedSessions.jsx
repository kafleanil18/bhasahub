import { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { apiJson } from '../lib/apiClient';
import { useInitialLoad } from '../navigation/pageLoad';
import RecordingCalendar from './RecordingCalendar';
import RecordingMiniCalendar from './RecordingMiniCalendar';
import RecordingPlayer from './RecordingPlayer';
import { PlayIcon, RefreshIcon } from './recordingIcons';
import { formatSessionDate, localDate, RECORDINGS_SEEN_EVENT } from './recordingMedia';
import '../admin/SubscriptionManager.css';
import './RecordedSessions.css';

const validDay = value => /^\d{4}-\d{2}-\d{2}$/.test(value || '') && Number.isFinite(Date.parse(`${value}T12:00:00`));

export default function RecordedSessions() {
  const [params, setParams] = useSearchParams();
  const requestedDate = validDay(params.get('date')) ? params.get('date') : null;
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [attempt, setAttempt] = useState(0);
  // The day whose video was last closed, so the calendar comes back on that month.
  const [lastWatched, setLastWatched] = useState(null);
  // Bumped by the video's Refresh button: reloads only the player, not the page or the list.
  const [playerLoad, setPlayerLoad] = useState(0);
  // ?date= opens that day's video, but only once it is known to have a recording.
  const watched = !loading && !error && requestedDate ? sessions.filter(session => session.sessionDate === requestedDate) : [];
  const watching = watched.length ? requestedDate : null;
  // Otherwise the calendar opens on the latest class that has a recording (sessions arrive newest first).
  const calendarDate = requestedDate || lastWatched || sessions[0]?.sessionDate || localDate();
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

  // Days without a recording never get here: the calendar ignores clicks on them.
  const watch = value => setParams({ date: value });
  const close = () => { setLastWatched(watching); setParams({}); };

  // Move focus with the view: to the video's title when it opens, back to its day when it closes.
  const closedFrom = useRef(null);
  useEffect(() => {
    if (watching) { closedFrom.current = watching; document.querySelector('.recording-stage .recording-watch h3')?.focus({ preventScroll: true }); return; }
    if (closedFrom.current) document.querySelector(`.recording-calendar [data-date="${closedFrom.current}"]`)?.focus({ preventScroll: true });
    closedFrom.current = null;
  }, [watching]);
  useEffect(() => {
    if (!watching) return;
    const onKey = event => { if (event.key === 'Escape' && !event.defaultPrevented) close(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  return <main className={`container access-manager recorded-sessions${watching ? ' is-watching' : ''}`} aria-labelledby="recorded-sessions-title">
    <header className="access-page-heading"><div><p className="access-eyebrow">Your classroom, replayed</p><h1 id="recorded-sessions-title">Recorded sessions</h1>{!watching && <p>Choose a marked day on the calendar to watch that class.</p>}</div>
      {!watching && <button className="access-button" disabled={loading} onClick={() => setAttempt(value => value + 1)}>Refresh</button>}</header>
    {watching ? <div className="recording-stage">
      <div className="recording-stage-title">
        <h2 id="recording-day-title" className="recording-day-title">{formatSessionDate(watching)}</h2>
        <button type="button" className="access-button recording-reload" onClick={() => setPlayerLoad(value => value + 1)} aria-label="Refresh the video player"><RefreshIcon />Refresh video</button>
      </div>
      <section className="recording-stage-player" aria-labelledby="recording-day-title">
        {watched.map(session => <RecordingPlayer key={`${session._id}-${playerLoad}`} session={session} />)}
      </section>
      <aside className="recording-stage-calendar" aria-label="Calendar"><RecordingMiniCalendar date={watching} sessions={sessions} onClose={close} /></aside>
    </div> : <>
      <RecordingCalendar key={calendarDate.slice(0, 7)} date={calendarDate} sessions={sessions} disabled={loading || !!error} onSelect={watch} recordedOnly />
      {error ? <div className="access-feedback is-error" role="alert">{error}<button className="access-button" onClick={() => setAttempt(value => value + 1)}>Try again</button></div>
        : loading ? <p role="status">Loading recorded sessions…</p>
          : !sessions.length ? <div className="recording-empty"><h2>No recordings shared yet</h2><p>Class recordings will appear here after each live class.</p></div>
            : <section className="recording-recent" aria-labelledby="recent-recordings-title">
              <h2 id="recent-recordings-title">Recent recordings</h2>
              <ul>{recent.map(session => <li key={session._id}>
                <span><time dateTime={session.sessionDate}>{formatSessionDate(session.sessionDate)}</time>{` · ${session.title}`}</span>
                <button type="button" className="recording-recent-watch" onClick={() => watch(session.sessionDate)} aria-label={`Watch ${session.title}`}><PlayIcon />Watch</button>
              </li>)}</ul>
            </section>}
    </>}
  </main>;
}
