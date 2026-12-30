const crypto = require('crypto');

// Shared checks for recorded-session links, used by the superadmin page and the VooV upload API.
const CLASS_TIME_ZONE = 'Asia/Kathmandu';
const AUDIENCES = ['live-class', 'selected'];
// VooV Meeting (Tencent Meeting's international edition) serves cloud recordings from these hosts.
const VOOV_HOSTS = ['voovmeeting.com', 'meeting.tencent.com'];

const validDate = value => typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value)
  && Number.isFinite(Date.parse(`${value}T00:00:00Z`)) && new Date(`${value}T00:00:00Z`).toISOString().slice(0, 10) === value;

// Today's class date where the classes run, so a recording made late at night lands on the right day.
const classDate = (now = new Date()) => new Intl.DateTimeFormat('en-CA', { timeZone: CLASS_TIME_ZONE, year: 'numeric', month: '2-digit', day: '2-digit' }).format(now);

// An HTTPS link with no embedded credentials, or null.
function safeHttpsUrl(value) {
  if (typeof value !== 'string' || value.length > 2048) return null;
  let url;
  try { url = new URL(value.trim()); } catch { return null; }
  if (url.protocol !== 'https:' || url.username || url.password) return null;
  return url;
}

function isVoovUrl(url) {
  const host = url.hostname.toLowerCase();
  return VOOV_HOSTS.some(allowed => host === allowed || host.endsWith(`.${allowed}`));
}

// Upload keys are random, shown once, and stored only as a SHA-256 hash.
const KEY_PREFIX = 'xa_rec_';
const newIngestKey = () => `${KEY_PREFIX}${crypto.randomBytes(32).toString('base64url')}`;
const hashIngestKey = key => crypto.createHash('sha256').update(key).digest('hex');
const looksLikeIngestKey = key => typeof key === 'string' && key.startsWith(KEY_PREFIX) && key.length >= 40 && key.length <= 80 && /^[\w-]+$/.test(key);

module.exports = { AUDIENCES, VOOV_HOSTS, CLASS_TIME_ZONE, validDate, classDate, safeHttpsUrl, isVoovUrl, newIngestKey, hashIngestKey, looksLikeIngestKey, KEY_PREFIX };
