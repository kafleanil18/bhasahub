export function localDate() {
  const date = new Date();
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}
export function formatSessionDate(value) {
  return new Intl.DateTimeFormat(undefined, { dateStyle: 'long' }).format(new Date(`${value}T12:00:00`));
}
// Sent when a student opens Recorded sessions, so the header stops highlighting new recordings.
export const RECORDINGS_SEEN_EVENT = 'xiaoao:recordings-seen';
