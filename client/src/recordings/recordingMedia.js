export function localDate() {
  const date = new Date();
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}
export function formatSessionDate(value) {
  return new Intl.DateTimeFormat(undefined, { dateStyle: 'long' }).format(new Date(`${value}T12:00:00`));
}
// Sent when a student opens Recorded sessions, so the header stops highlighting new recordings.
export const RECORDINGS_SEEN_EVENT = 'xiaoao:recordings-seen';

// How a recording link plays inside Xiao Ao, or null to offer it only as a link.
// Tencent Meeting / VooV share pages allow embedding, and play the recording with their own
// player, timeline and transcript; Tencent keeps the video itself and signs its file links.
const TENCENT_HOSTS = ['meeting.tencent.com', 'voovmeeting.com'];
const onHost = (host, list) => list.some(allowed => host === allowed || host.endsWith(`.${allowed}`));
export function recordingEmbed(value) {
  let url;
  try { url = new URL(value); } catch { return null; }
  if (url.protocol !== 'https:' || url.username || url.password) return null;
  const host = url.hostname.toLowerCase().replace(/^www\./, '');
  if (onHost(host, TENCENT_HOSTS)) return { type: 'page', provider: 'tencent', src: url.href };
  let id;
  if (host === 'youtu.be') id = url.pathname.slice(1);
  if (['youtube.com', 'm.youtube.com', 'youtube-nocookie.com'].includes(host)) {
    id = url.searchParams.get('v') || url.pathname.match(/^\/(?:embed|shorts|live)\/([^/]+)/)?.[1];
  }
  if (id && /^[\w-]{11}$/.test(id)) return { type: 'video-frame', provider: 'youtube', src: `https://www.youtube-nocookie.com/embed/${id}?rel=0` };
  if (host === 'vimeo.com' || host === 'player.vimeo.com') {
    const match = url.pathname.match(/^\/(?:video\/)?(\d+)(?:\/([\da-f]+))?\/?$/);
    if (match) {
      const hash = match[2] || url.searchParams.get('h');
      return { type: 'video-frame', provider: 'vimeo', src: `https://player.vimeo.com/video/${match[1]}${hash ? `?h=${encodeURIComponent(hash)}` : ''}` };
    }
  }
  if (host === 'drive.google.com') {
    const file = url.pathname.match(/^\/file\/d\/([\w-]+)/)?.[1];
    if (file) return { type: 'video-frame', provider: 'drive', src: `https://drive.google.com/file/d/${file}/preview` };
  }
  if (/\.(mp4|webm|m4v)$/i.test(url.pathname)) return { type: 'video', provider: 'file', src: url.href };
  return null;
}

// Tencent picks its phone layout from the browser, and that layout breaks when embedded, so on
// phones a Tencent recording opens in Tencent's own player instead. iPads get the computer layout.
export const isPhoneBrowser = (agent = typeof navigator === 'undefined' ? '' : navigator.userAgent) => /Android|iPhone|iPod|Mobile|IEMobile|Opera Mini/i.test(agent);
