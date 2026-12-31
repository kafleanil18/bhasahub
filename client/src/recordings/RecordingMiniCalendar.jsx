import { formatSessionDate, localDate } from './recordingMedia';
import { BackIcon, CalendarIcon } from './recordingIcons';

const dateKey = date => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
const monthLabel = new Intl.DateTimeFormat(undefined, { month: 'long', year: 'numeric' });
const weekdays = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

// The calendar, shrunk beside the video. The whole thing is one button: clicking it closes the
// video and brings the full calendar back.
export default function RecordingMiniCalendar({ date, sessions, onClose }) {
  const [year, month] = date.split('-').map(Number);
  const first = new Date(year, month - 1, 1, 12);
  const recorded = new Set(sessions.map(session => session.sessionDate));
  const today = localDate();
  const weeks = Math.ceil((first.getDay() + new Date(year, month, 0).getDate()) / 7);
  const days = Array.from({ length: weeks * 7 }, (_, index) => new Date(year, month - 1, 1 - first.getDay() + index, 12));
  return <button type="button" className="recording-mini-calendar" onClick={onClose} aria-label={`Close the video and go back to the calendar (watching ${formatSessionDate(date)})`}>
    <span className="recording-mini-heading"><CalendarIcon /><span>{monthLabel.format(first)}</span></span>
    <span className="recording-mini-grid" aria-hidden="true">
      {weekdays.map((day, index) => <span key={`h${index}`} className="recording-mini-weekday">{day}</span>)}
      {days.map(day => {
        const key = dateKey(day);
        const classes = ['recording-mini-day', day.getMonth() !== month - 1 && 'is-outside', recorded.has(key) && 'has-recording', key === date && 'is-watching', key === today && 'is-today'].filter(Boolean).join(' ');
        return <span key={key} className={classes}>{day.getDate()}</span>;
      })}
    </span>
    <span className="recording-mini-back"><BackIcon />Back to calendar</span>
  </button>;
}
