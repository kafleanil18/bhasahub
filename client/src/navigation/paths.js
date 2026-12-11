export const toneExplorerPath = '/practice/tones';
export const toneQuizPath = `${toneExplorerPath}/quiz`;
export const practicePaths = {
  pinyin: '/practice/pinyin', tones: toneQuizPath, trace: '/practice/characters', listening: '/practice/listening',
  sentences: '/practice/sentences', measures: '/practice/measure-words', numbers: '/practice/numbers',
  dictation: '/practice/dictation', conversation: '/practice/conversations', tests: '/tests',
};
export const adminPaths = {
  'recorded-sessions': '/admin/recorded-sessions',
  dashboard: '/admin', courses: '/admin/courses', conversations: '/admin/conversations', tests: '/admin/tests',
  subscriptions: '/admin/subscriptions', pinyin: '/admin/pinyin', trace: '/admin/characters',
  'sentence-audio': '/admin/sentence-audio', 'tone-pair-audio': '/admin/tone-pair-audio', testimonials: '/admin/testimonials', inbox: '/admin/inbox',
  admins: '/admin/users', students: '/admin/students', audit: '/admin/audit', settings: '/admin/settings/email', reminders: '/admin/reminders', teachers: '/admin/teachers', 'about-pages': '/admin/about-pages', 'payment-details': '/admin/payment-details',
};
export const homePath = user => user?.role === 'superadmin' ? '/admin' : '/';
export const coursePath = id => `/courses/${encodeURIComponent(id)}`;
export const manageCoursePath = id => `/admin/courses/${encodeURIComponent(id)}/lessons`;
export const testPath = (id, preview = false) => `/tests/${encodeURIComponent(id)}${preview ? '?preview=1' : ''}`;
export const signInPath = destination => `/sign-in?next=${encodeURIComponent(destination)}`;

export function safeReturnPath(value, fallback = '/') {
  // Only accept same-origin paths, and never send a completed sign-in back to auth.
  if (!value || !value.startsWith('/') || value.startsWith('//') || /[\\\r\n]/.test(value)) return fallback;
  const url = new URL(value, 'https://local.invalid');
  if (['/sign-in', '/register', '/forgot-password', '/reset-password'].includes(url.pathname)) return fallback;
  return url.pathname + url.search + url.hash;
}
