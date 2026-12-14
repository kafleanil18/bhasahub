import { apiFetch } from '../lib/apiClient';
// The AI Mandarin voice (MiniMax or Azure) served and cached by our API. When it is set up it is the
// voice students hear everywhere; teacher recordings and then the browser voice are only backups.
let statusPromise;

// The hosted API can take a while to wake up, so allow time before falling back.
// A failed check is not remembered, so the next page asks again.
export function checkVoiceStatus() {
  statusPromise ||= apiFetch(`${window.API_BASE_URL}/api/tts/status`, { signal: AbortSignal.timeout(30000) })
    .then(response => response.ok ? response.json() : {})
    .then(data => ({ enabled: data?.enabled === true, pinyin: data?.enabled === true && data?.pinyin === true }))
    .catch(() => { statusPromise = null; return { enabled: false, pinyin: false }; });
  return statusPromise;
}

export const checkNaturalVoice = () => checkVoiceStatus().then(status => status.enabled);

// The student's chosen voice: A is female, B is male.
export function chosenSpeaker() {
  try { return localStorage.getItem('mandarinVoiceGender') === 'male' ? 'B' : 'A'; } catch { return 'A'; }
}

export function naturalVoiceUrl(text, { speaker = 'A', speed = 'normal' } = {}) {
  const params = new URLSearchParams({ text: text.trim(), speaker: speaker === 'B' ? 'B' : 'A', speed });
  return `${window.API_BASE_URL}/api/tts?${params}`;
}

// One pinyin syllable said in one tone (1–4, 5 = neutral), e.g. pinyinVoiceUrl('ma', 3).
export function pinyinVoiceUrl(syllable, tone, { speaker = 'A', speed = 'normal' } = {}) {
  const params = new URLSearchParams({ pinyin: `${syllable}${tone}`, speaker: speaker === 'B' ? 'B' : 'A', speed });
  return `${window.API_BASE_URL}/api/tts?${params}`;
}

// Plays one Chinese word or phrase: the AI voice (in the student's chosen gender) when it is set up,
// then the teacher recording if one is given, then the browser's Mandarin voice.
let current;
export async function playMandarin(text, { rate = 1, recording = '' } = {}) {
  if (!text?.trim() && !recording) return;
  current?.pause(); current = null;
  window.speechSynthesis?.cancel();
  const tryPlay = async src => {
    const audio = new Audio(src);
    current = audio;
    try { await audio.play(); return true; } catch (error) { return error?.name === 'NotAllowedError'; }
  };
  if (text?.trim() && await checkNaturalVoice()) {
    if (await tryPlay(naturalVoiceUrl(text, { speaker: chosenSpeaker(), speed: rate < 0.9 ? 'slow' : 'normal' }))) return;
  }
  if (recording && await tryPlay(recording)) return;
  if (!text?.trim() || !('speechSynthesis' in window)) return;
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'zh-CN'; utterance.rate = rate;
  window.speechSynthesis.speak(utterance);
}
