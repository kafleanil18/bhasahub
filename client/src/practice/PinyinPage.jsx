import { Link } from 'react-router-dom';
import { recordStudioActivity } from './recordStudioActivity';
import { useState, useEffect, useRef, useCallback } from 'react';
import { mediaUrl } from '../utils/mediaUrl';
import useMandarinSpeaker from './useMandarinSpeaker';
import VoiceSwitch from './VoiceSwitch';
import { toneCharacter } from './pinyinToneChars';
import Icon from '../components/Icon';
import { apiFetch } from '../lib/apiClient';

const API = (window.API_BASE_URL || '') + '/api';

const DEFAULT_INITIALS = ['', 'b', 'p', 'm', 'f', 'd', 't', 'n', 'l', 'g', 'k', 'h', 'j', 'q', 'x', 'zh', 'ch', 'sh', 'r', 'z', 'c', 's'];
const DEFAULT_FINALS = [
  'a', 'o', 'e', 'er', 'ai', 'ei', 'ao', 'ou', 'an', 'en', 'ang', 'eng', 'ong',
  'i', 'ia', 'iao', 'ie', 'iu', 'ian', 'in', 'iang', 'ing', 'iong',
  'u', 'ua', 'uo', 'uai', 'ui', 'uan', 'un', 'uang', 'ueng',
  'ü', 'üe', 'üan', 'ün',
];

const TONE_MARKS = {
  a: ['ā', 'á', 'ǎ', 'à'],
  o: ['ō', 'ó', 'ǒ', 'ò'],
  e: ['ē', 'é', 'ě', 'è'],
  i: ['ī', 'í', 'ǐ', 'ì'],
  u: ['ū', 'ú', 'ǔ', 'ù'],
  ü: ['ǖ', 'ǘ', 'ǚ', 'ǜ'],
};

const VOWEL_GROUPS = ['a', 'o', 'e', 'i', 'u', 'ü', ''];

function vowelGroupOf(final) {
  const first = final.charAt(0);
  return VOWEL_GROUPS.includes(first) ? first : '';
}

const TONE_LEGEND = [
  { mark: 'ā', label: '1st' },
  { mark: 'á', label: '2nd' },
  { mark: 'ǎ', label: '3rd' },
  { mark: 'à', label: '4th' },
];

const GUIDE_TONES = [
  { mark: 'mā', name: '1st tone', how: 'High and level, held steady.' },
  { mark: 'má', name: '2nd tone', how: 'Rises, like asking “what?”' },
  { mark: 'mǎ', name: '3rd tone', how: 'Dips low, then rises a little.' },
  { mark: 'mà', name: '4th tone', how: 'Falls sharply from high to low.' },
];

function PinyinGuide() {
  return (
    <div className="pinyin-guide" id="pinyin-guide">
      <section>
        <h2>How a syllable is built</h2>
        <p>Each pinyin syllable is an <strong>initial</strong> (the starting consonant) plus a <strong>final</strong> (the vowel part), with a <strong>tone</strong> mark on top: <em>m + a + ˇ = mǎ</em>. Some syllables have no initial, like <em>ai</em> or <em>ou</em>.</p>
      </section>
      <section>
        <h2>Initials</h2>
        <p className="pinyin-guide-groups">b p m f · d t n l · g k h · j q x · zh ch sh r · z c s</p>
        <p>The chart lists them down the left side.</p>
      </section>
      <section>
        <h2>Finals</h2>
        <p>The chart groups the finals by their main vowel: <strong>a, o, e, i, u, ü</strong>. They can be one vowel (<em>a</em>), two or three vowels (<em>ai, iao</em>), or end in <em>n</em> or <em>ng</em> (<em>an, ang</em>).</p>
      </section>
      <section className="pinyin-guide-wide">
        <h2>The four tones</h2>
        <div className="pinyin-guide-tones">
          {GUIDE_TONES.map(({ mark, name, how }) => (
            <div key={name}>
              <span className="pinyin-guide-tone-mark">{mark}</span>
              <strong>{name}</strong>
              <span>{how}</span>
            </div>
          ))}
        </div>
        <p>A syllable with no mark is in the light, short <strong>neutral tone</strong>, as in <em>māma</em>.</p>
      </section>
      <section>
        <h2>Where the tone mark goes</h2>
        <p>On <em>a</em> or <em>e</em> if there is one (<em>hǎo, xiè</em>). In <em>ou</em> it goes on the <em>o</em> (<em>dōu</em>). Otherwise it goes on the last vowel (<em>guì, liù</em>).</p>
      </section>
      <section>
        <h2>Spelling rules</h2>
        <ul>
          <li>With no initial, <em>i, u, ü</em> are written <em>yi, wu, yu</em>, and <em>ia, ua, üe</em> become <em>ya, wa, yue</em>.</li>
          <li>After <em>j, q, x</em> (and <em>y</em>), <em>ü</em> is written <em>u</em>: <em>ju, qu, xu, yu</em>.</li>
          <li><em>iou, uei, uen</em> are shortened to <em>iu, ui, un</em>: <em>liù, guì, lùn</em>.</li>
          <li>In <em>zhi, chi, shi, ri, zi, ci, si</em> the <em>i</em> is not an “ee” sound. It just carries on the sound of the consonant.</li>
        </ul>
      </section>
    </div>
  );
}

const TONELESS = {
  ā: 'a', á: 'a', ǎ: 'a', à: 'a',
  ō: 'o', ó: 'o', ǒ: 'o', ò: 'o',
  ē: 'e', é: 'e', ě: 'e', è: 'e',
  ī: 'i', í: 'i', ǐ: 'i', ì: 'i',
  ū: 'u', ú: 'u', ǔ: 'u', ù: 'u',
  ǖ: 'ü', ǘ: 'ü', ǚ: 'ü', ǜ: 'ü',
};

// Search text and syllables are compared without tone marks or tone numbers,
// and "v" stands for "ü" (lv → lü), as on most pinyin keyboards.
function searchForm(text) {
  return text
    .toLowerCase()
    .replace(/[āáǎàōóǒòēéěèīíǐìūúǔùǖǘǚǜ]/g, (c) => TONELESS[c])
    .replace(/v/g, 'ü')
    .replace(/[\s1-5]/g, '');
}

// A small centred window over a dimmed page. Esc, the × button or a click
// outside closes it; Tab stays inside while it is open.
function PinyinModal({ titleId, onClose, children }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    const focusable = () => [...dialog.querySelectorAll('button:not([disabled])')];
    focusable()[0]?.focus();
    const onKey = (e) => {
      if (e.key === 'Escape') { e.preventDefault(); onClose(); return; }
      if (e.key !== 'Tab') return;
      const items = focusable();
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener('keydown', onKey);
    const { overflow } = document.body.style;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = overflow;
    };
  }, [onClose]);

  return (
    <div className="pinyin-modal-overlay" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div ref={dialogRef} className="pinyin-modal" role="dialog" aria-modal="true" aria-labelledby={titleId}>
        {children}
      </div>
    </div>
  );
}

const TONE_ORDINALS = ['1st', '2nd', '3rd', '4th'];

function SearchIcon() {
  return (
    <svg className="pinyin-search-icon" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false">
      <circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M20 20l-3.5-3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function applyTone(syllable, toneNum) {
  let targetChar = '';
  if (syllable.includes('a')) targetChar = 'a';
  else if (syllable.includes('o')) targetChar = 'o';
  else if (syllable.includes('e')) targetChar = 'e';
  else if (syllable.includes('ui')) targetChar = 'i';
  else if (syllable.includes('iu')) targetChar = 'u';
  else if (syllable.includes('i')) targetChar = 'i';
  else if (syllable.includes('u')) targetChar = 'u';
  else if (syllable.includes('ü')) targetChar = 'ü';

  if (targetChar && TONE_MARKS[targetChar]) {
    return syllable.replace(targetChar, TONE_MARKS[targetChar][toneNum - 1]);
  }
  return syllable;
}

function normalizeSyllable(initial, final) {
  let rawSyllable = initial + final;

  if (initial === '') {
    if (final === 'i') rawSyllable = 'yi';
    else if (final === 'u') rawSyllable = 'wu';
    else if (final === 'ü') rawSyllable = 'yu';
    else if (final.startsWith('i') && final !== 'i') rawSyllable = 'y' + final.slice(1);
    else if (final.startsWith('u') && final !== 'u') rawSyllable = 'w' + final.slice(1);
    else if (final.startsWith('ü') && final !== 'ü') rawSyllable = 'yu' + final.slice(2);
  } else if (['j', 'q', 'x'].includes(initial) && final.startsWith('ü')) {
    rawSyllable = initial + 'u' + final.slice(1);
  }

  return rawSyllable;
}

function playTone(syllable, tone) {
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) return;
  const audioCtx = new AudioContextClass();

  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.connect(gain);
  gain.connect(audioCtx.destination);

  osc.type = 'sine';
  const now = audioCtx.currentTime;
  const duration = 0.5;

  if (tone === 1) {
    osc.frequency.setValueAtTime(350, now);
    osc.frequency.linearRampToValueAtTime(350, now + duration);
  } else if (tone === 2) {
    osc.frequency.setValueAtTime(260, now);
    osc.frequency.linearRampToValueAtTime(360, now + duration);
  } else if (tone === 3) {
    osc.frequency.setValueAtTime(260, now);
    osc.frequency.linearRampToValueAtTime(200, now + duration * 0.4);
    osc.frequency.linearRampToValueAtTime(300, now + duration);
  } else if (tone === 4) {
    osc.frequency.setValueAtTime(380, now);
    osc.frequency.linearRampToValueAtTime(210, now + duration);
  }

  gain.gain.setValueAtTime(0.15, now);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.start(now);
  osc.stop(now + duration);
}

function keyFor(syllable, tone) {
  return `${syllable}-${tone}`;
}

function getSupportedMimeType() {
  if (!window.MediaRecorder) return '';
  const candidates = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4', 'audio/ogg;codecs=opus'];
  return candidates.find((type) => MediaRecorder.isTypeSupported(type)) || '';
}

function extForMimeType(mimeType) {
  if (!mimeType) return 'webm';
  if (mimeType.includes('mp4') || mimeType.includes('aac')) return 'm4a';
  if (mimeType.includes('ogg')) return 'ogg';
  if (mimeType.includes('wav')) return 'wav';
  return 'webm';
}

function PinyinPage({ onBack, isSuperAdmin, backLabel = 'Back to home' }) {
  const [selected, setSelected] = useState(null);
  const [showGuide, setShowGuide] = useState(false);
  const [query, setQuery] = useState('');
  // 0 = "Show tones": a click opens the four-tone window. 1–4 = a click
  // plays that tone straight away, and the chart shows that tone's marks.
  const [toneMode, setToneMode] = useState(0);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [stuck, setStuck] = useState(false);
  const lastCellRef = useRef(null);
  const closeDialog = useCallback(() => {
    setDialogOpen(false);
    lastCellRef.current?.focus();
  }, []);
  const pageRef = useRef(null);
  const stickyRef = useRef(null);
  const tableRef = useRef(null);

  // The top bar sticks under the site header. Its height and the header's are
  // kept in CSS variables so the selected-syllable panel can stick below both,
  // and the bar turns to frosted glass once it is stuck.
  useEffect(() => {
    const page = pageRef.current;
    const bar = stickyRef.current;
    if (!page || !bar) return undefined;
    const header = document.querySelector('.site-header');
    const headerHeight = () => (header ? header.getBoundingClientRect().height : 0);
    const measure = () => {
      page.style.setProperty('--pz-header-h', `${headerHeight()}px`);
      page.style.setProperty('--pz-bar-h', `${bar.offsetHeight}px`);
    };
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        setStuck(bar.getBoundingClientRect().top <= headerHeight() + 1 && window.scrollY > 0);
      });
    };
    measure();
    onScroll();
    const observer = new ResizeObserver(measure);
    observer.observe(bar);
    if (header) observer.observe(header);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);
  const [recordings, setRecordings] = useState({});
  // The chosen voice: Google's female Mandarin voice (or the device's best), or the male voice.
  const speech = useMandarinSpeaker();
  const [recordingTone, setRecordingTone] = useState(null);
  const [uploadingTone, setUploadingTone] = useState(null);
  const [recordingSeconds, setRecordingSeconds] = useState(0);
  const [micError, setMicError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const [initials, setInitials] = useState(DEFAULT_INITIALS);
  const [finals, setFinals] = useState(DEFAULT_FINALS);
  const [syllables, setSyllables] = useState([]);
  const [editMode, setEditMode] = useState(false);
  const [newInitial, setNewInitial] = useState('');
  const [newFinal, setNewFinal] = useState('');
  const [tableError, setTableError] = useState('');
  const [savingTable, setSavingTable] = useState(false);

  useEffect(() => {
    let interval = null;
    if (recordingTone !== null) {
      setRecordingSeconds(0);
      interval = setInterval(() => {
        setRecordingSeconds((prev) => prev + 1);
      }, 1000);
    } else {
      setRecordingSeconds(0);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [recordingTone]);

  const audioPlayerRef = useRef(null);
  const mediaRecorderRef = useRef(null);
  const chunksRef = useRef([]);
  const streamRef = useRef(null);

  useEffect(() => {
    apiFetch(`${API}/pinyin-recordings`)
      .then((res) => res.json())
      .then((data) => {
        if (!Array.isArray(data)) return;
        const map = {};
        data.forEach((rec) => { map[keyFor(rec.syllable, rec.tone)] = rec; });
        setRecordings(map);
      })
      .catch(() => {});

    apiFetch(`${API}/pinyin-table`)
      .then((res) => res.json())
      .then((data) => {
        if (!data) return;
        if (Array.isArray(data.initials)) setInitials(data.initials);
        if (Array.isArray(data.finals)) setFinals(data.finals);
        if (Array.isArray(data.syllables)) setSyllables(data.syllables);
      })
      .catch(() => {});
  }, []);

  const syllableMap = {};
  syllables.forEach((s) => { syllableMap[`${s.initial}|${s.final}`] = s.syllable; });

  const highlightMap = {};
  syllables.forEach((s) => { highlightMap[`${s.initial}|${s.final}`] = !!s.highlighted; });

  // Columns are shown grouped under their vowel (a, o, e, i, u, ü), keeping
  // the stored order inside each group, so admin edits still decide order.
  const groupedFinals = VOWEL_GROUPS
    .map((vowel) => ({ vowel, finals: finals.filter((final) => vowelGroupOf(final) === vowel) }))
    .filter((group) => group.finals.length > 0);
  const displayFinals = groupedFinals.flatMap((group) => group.finals);
  const groupStarts = new Set(groupedFinals.map((group) => group.finals[0]));

  const GRID = initials.map((initial) => ({
    initial,
    cells: displayFinals.map((final) => {
      const syllable = syllableMap[`${initial}|${final}`];
      return { final, syllable: syllable || '', valid: !!syllable, highlighted: !!highlightMap[`${initial}|${final}`] };
    }),
  }));

  const searchText = searchForm(query);
  const isMatch = (syllable) => !!searchText && !!syllable && searchForm(syllable).startsWith(searchText);
  const matchCount = searchText
    ? GRID.reduce((count, row) => count + row.cells.filter((cell) => cell.valid && isMatch(cell.syllable)).length, 0)
    : 0;

  const chooseSyllable = (syllable, cell) => {
    if (cell) lastCellRef.current = cell;
    setSelected(syllable);
    recordStudioActivity('pinyin', null, syllable);
    if (toneMode) playSyllable(syllable, toneMode);
    else setDialogOpen(true);
  };

  const openFirstMatch = () => {
    const first = tableRef.current?.querySelector('.pinyin-match');
    if (!first) return;
    first.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'center' });
    chooseSyllable(first.dataset.syllable, first);
  };

  const shownSyllable = (syllable) => (toneMode ? applyTone(syllable, toneMode) : syllable);

  // Each mutation hits a dedicated endpoint that applies one targeted Mongo
  // array operation and returns the fresh document, instead of PUTting the
  // whole table from a possibly-stale local copy (which let one tab's save
  // silently wipe out another tab's concurrent edits).
  const applyTableUpdate = async (request) => {
    setSavingTable(true);
    setTableError('');
    try {
      const activeToken = localStorage.getItem('token');
      const res = await request(activeToken);
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Could not save the table');
      setInitials(data.initials);
      setFinals(data.finals);
      setSyllables(data.syllables);
    } catch (err) {
      setTableError(err.message || 'Could not save the table');
    } finally {
      setSavingTable(false);
    }
  };

  const addInitial = () => {
    const value = newInitial.trim().toLowerCase();
    if (!value || initials.includes(value)) return;
    setNewInitial('');
    applyTableUpdate(() => apiFetch(`${API}/pinyin-table/initials`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ value }),
    }));
  };

  const removeInitial = (initial) => {
    applyTableUpdate(() => apiFetch(`${API}/pinyin-table/initials/${encodeURIComponent(initial)}`, {
      method: 'DELETE',
    }));
  };

  const addFinal = () => {
    const value = newFinal.trim().toLowerCase();
    if (!value || finals.includes(value)) return;
    setNewFinal('');
    applyTableUpdate(() => apiFetch(`${API}/pinyin-table/finals`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ value }),
    }));
  };

  const removeFinal = (final) => {
    applyTableUpdate(() => apiFetch(`${API}/pinyin-table/finals/${encodeURIComponent(final)}`, {
      method: 'DELETE',
    }));
  };

  const setCellSyllable = (initial, final, text) => {
    const value = text.trim();
    const current = syllableMap[`${initial}|${final}`] || '';
    if (value === current) return;
    applyTableUpdate(() => apiFetch(`${API}/pinyin-table/syllable`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ initial, final, syllable: value }),
    }));
  };

  const toggleHighlight = (initial, final) => {
    const highlighted = !highlightMap[`${initial}|${final}`];
    applyTableUpdate(() => apiFetch(`${API}/pinyin-table/syllable/highlight`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ initial, final, highlighted }),
    }));
  };

  // Say the syllable in this tone by reading a character with that exact sound (妈 mā, 麻 má, 马 mǎ, 骂 mà).
  const speakTone = (syllable, tone) => {
    const character = toneCharacter(syllable, tone);
    if (!character || !speech.available) return false;
    return speech.speak(character, { rate: 0.75, onError: () => playTone(syllable, tone) });
  };
  const playFallback = (syllable, tone) => { if (!speakTone(syllable, tone)) playTone(syllable, tone); };

  const handleToneClick = (tone) => playSyllable(selected, tone);

  const playSyllable = (syllable, tone) => {
    const rec = recordings[keyFor(syllable, tone)];
    speech.stop();
    if (rec && audioPlayerRef.current) {
      try {
        audioPlayerRef.current.pause();
        audioPlayerRef.current.currentTime = 0;
        audioPlayerRef.current.src = mediaUrl(rec.audioUrl);
        audioPlayerRef.current.load();
        const playPromise = audioPlayerRef.current.play();
        if (playPromise !== undefined) {
          playPromise.catch((err) => {
            console.warn('Audio play error, falling back to synth tone:', err);
            playFallback(syllable, tone);
          });
        }
      } catch {
        playFallback(syllable, tone);
      }
    } else {
      playFallback(syllable, tone);
    }
  };

  const startRecording = async (tone) => {
    setMicError('');
    setSuccessMsg('');
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setMicError('Your browser does not support audio recording. Please use Chrome, Safari, or Firefox.');
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      const mimeType = getSupportedMimeType();
      const recorder = mimeType ? new MediaRecorder(stream, { mimeType }) : new MediaRecorder(stream);
      chunksRef.current = [];
      recorder.ondataavailable = (e) => { if (e.data.size > 0) chunksRef.current.push(e.data); };
      recorder.onstop = () => {
        stream.getTracks().forEach((track) => track.stop());
        const blob = new Blob(chunksRef.current, { type: recorder.mimeType || 'audio/webm' });
        uploadRecording(tone, blob, recorder.mimeType || 'audio/webm');
      };
      mediaRecorderRef.current = recorder;
      recorder.start();
      setRecordingTone(tone);
    } catch {
      setMicError('Could not access the microphone. Check your browser permissions.');
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      mediaRecorderRef.current.stop();
    }
    setRecordingTone(null);
  };

  const uploadRecording = async (tone, blob, mimeType) => {
    setUploadingTone(tone);
    setMicError('');
    try {
      const activeToken = localStorage.getItem('token');
      if (!activeToken) {
        throw new Error('Please sign in with admin privileges to save recordings.');
      }
      const ext = extForMimeType(mimeType);
      const fd = new FormData();
      fd.append('file', blob, `${selected}-${tone}-${Date.now()}.${ext}`);
      const uploadRes = await apiFetch(`${API}/upload`, { method: 'POST', body: fd });
      const uploadData = await uploadRes.json();
      if (!uploadRes.ok) throw new Error(uploadData.error || uploadData.details || 'Upload failed');

      const saveRes = await apiFetch(`${API}/pinyin-recordings`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ syllable: selected, tone, audioUrl: uploadData.url }),
      });
      const saveData = await saveRes.json();
      if (!saveRes.ok) throw new Error(saveData.error || 'Could not save recording');

      setRecordings((prev) => ({ ...prev, [keyFor(selected, tone)]: saveData }));
      setSuccessMsg(`Tone ${tone} voice recording saved for "${selected}"!`);
      setTimeout(() => setSuccessMsg(''), 4000);
    } catch (err) {
      setMicError(err.message || 'Could not save the recording');
    } finally {
      setUploadingTone(null);
    }
  };

  const deleteRecording = async (tone, id) => {
    if (!window.confirm(`Delete teacher voice for tone ${tone} of "${selected}" and revert to default tone?`)) {
      return;
    }
    try {
      await apiFetch(`${API}/pinyin-recordings/${id}`, { method: 'DELETE' });
      setRecordings((prev) => {
        const next = { ...prev };
        delete next[keyFor(selected, tone)];
        return next;
      });
      setSuccessMsg(`Recording removed for tone ${tone}.`);
      setTimeout(() => setSuccessMsg(''), 3000);
    } catch {
      setMicError('Could not delete the recording');
    }
  };

  return (
    <section className={`pinyin-table-page ${dialogOpen ? 'has-dialog' : ''}`} ref={pageRef}>
      <style>{`
        /* Light theme: pastel palette. The site's own colour variables are
           also re-pointed here, so every button and bar inside the page
           (record, admin, manage panel) picks up the soft pinks instead of
           the site's red, green and gold. */
        .pinyin-table-page {
          --pz-rose: #c2457c;
          --pz-rose-deep: #8a2e55;
          --pz-ink: #3b2a32;
          --pz-muted: #8c6f7b;
          --pz-line: rgba(228, 142, 172, 0.42);
          --pz-line-soft: rgba(228, 142, 172, 0.22);
          --pz-cell: rgba(255, 251, 249, 0.78);
          --pz-cell-empty: rgba(255, 246, 244, 0.38);
          --pz-head: #f6c4d5;
          --pz-head-u: #f9cdbd;
          --pz-initial: #fadbe5;
          --pz-bg: linear-gradient(100deg, #fce6ef 0%, #fde9e1 50%, #fdf5da 100%);
          --pz-panel: rgba(255, 249, 247, 0.94);
          --pz-gap: #fce6ef;
          --pz-hover: #fde3ec;
          --pz-accent-soft: #fbd6e2;
          --pz-hl: #fbd0de;
          --pz-glass: rgba(253, 236, 240, 0.62);
          --pz-glass-field: rgba(255, 250, 250, 0.55);
          --seal: #c2457c;
          --accent-red: #ad3a6c;
          --jade: #b4577f;
          --gold: #cf8466;
          --card: #fff9f7;
          --paper: #fff4f3;
          --rice: #fde3ec;
          --line: rgba(228, 142, 172, 0.42);
          --mist: #8c6f7b;
          --ink: #3b2a32;
          position: relative;
          z-index: 1;
          padding: 24px 0 60px;
          color: var(--ink);
          transition: background 0.2s ease, color 0.2s ease;
        }
        :root.dark .pinyin-table-page {
          --pz-rose: #f08cb4;
          --pz-rose-deep: #f6b6cf;
          --pz-ink: var(--ink);
          --pz-muted: #b9a2ad;
          --pz-line: rgba(240, 140, 180, 0.3);
          --pz-line-soft: rgba(240, 140, 180, 0.15);
          --pz-cell: rgba(255, 255, 255, 0.045);
          --pz-cell-empty: rgba(255, 255, 255, 0.015);
          --pz-head: rgba(240, 140, 180, 0.22);
          --pz-head-u: rgba(245, 170, 140, 0.22);
          --pz-initial: #3a2631;
          --pz-bg: linear-gradient(100deg, #2b1f26 0%, #2c2224 50%, #2b2720 100%);
          --pz-panel: rgba(40, 30, 36, 0.95);
          --pz-gap: #2b1f26;
          --pz-hover: rgba(240, 140, 180, 0.16);
          --pz-accent-soft: rgba(240, 140, 180, 0.2);
          --pz-hl: rgba(240, 140, 180, 0.28);
          --pz-glass: rgba(38, 27, 33, 0.6);
          --pz-glass-field: rgba(255, 255, 255, 0.05);
          --seal: inherit;
          --accent-red: inherit;
          --jade: inherit;
          --gold: inherit;
          --card: inherit;
          --paper: inherit;
          --rice: inherit;
          --line: inherit;
          --mist: inherit;
          --ink: inherit;
        }
        /* Wider than the site's shared page width, so the chart uses more of
           a laptop screen. Beats the shared rule in design-system.css. */
        #root .site-content .pinyin-table-page {
          max-width: 1800px;
        }
        .pinyin-table-page > .container {
          max-width: none;
          padding: 0;
        }
        .pinyin-card {
          margin: 0 auto;
          background: var(--pz-bg);
          padding: 28px 24px;
          border-radius: 16px;
          border: 1px solid var(--pz-line-soft);
          box-shadow: 0 6px 24px rgba(214, 120, 150, 0.08);
          color: var(--pz-ink);
        }
        .pinyin-sticky {
          position: sticky;
          top: var(--pz-header-h, 0px);
          z-index: 45;
          margin: -28px -24px 18px;
          padding: 14px 24px;
          border-radius: 16px 16px 0 0;
          border-bottom: 1px solid transparent;
          transition: background 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease, border-radius 0.25s ease;
        }
        .pinyin-sticky.is-stuck {
          border-radius: 0;
          background: var(--pz-glass);
          -webkit-backdrop-filter: blur(16px) saturate(160%);
          backdrop-filter: blur(16px) saturate(160%);
          border-bottom-color: var(--pz-line);
          box-shadow: 0 8px 24px rgba(160, 80, 110, 0.12);
        }
        .pinyin-tabs {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 8px;
          margin-bottom: 12px;
        }
        .pinyin-tab {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          min-height: 48px;
          margin: 0;
          padding: 0 14px;
          border: 1px solid transparent;
          border-radius: 12px;
          background: transparent;
          color: var(--pz-rose-deep);
          font-family: var(--font-body);
          font-size: 1.05rem;
          font-weight: 600;
          line-height: 1.2;
          text-decoration: none;
          cursor: pointer;
          transition: background 0.2s ease, border-color 0.2s ease;
        }
        .pinyin-tab svg {
          color: var(--pz-rose);
          flex-shrink: 0;
        }
        .pinyin-tab:hover,
        .pinyin-tab.is-open {
          background: var(--pz-hover);
          border-color: var(--pz-line-soft);
        }
        /* The site sizes every h1 with !important through --text-page-title,
           so the active tab (the page's h1) sets that variable instead. */
        .pinyin-tab.is-active {
          --text-page-title: 1.2rem;
          background: var(--pz-accent-soft);
          border-color: var(--pz-line);
          font-size: 1.2rem;
          cursor: default;
        }
        .pinyin-search {
          display: flex;
          align-items: center;
          gap: 10px;
          min-height: 54px;
          padding: 0 16px;
          border: 1px solid var(--pz-line);
          border-radius: 14px;
          background: var(--pz-panel);
          transition: border-color 0.2s ease, box-shadow 0.2s ease, background 0.25s ease;
        }
        .pinyin-sticky.is-stuck .pinyin-search {
          background: var(--pz-glass-field);
        }
        .pinyin-search:focus-within {
          border-color: var(--pz-rose);
          box-shadow: 0 0 0 3px var(--pz-accent-soft);
        }
        .pinyin-search-icon {
          color: var(--pz-muted);
          flex-shrink: 0;
        }
        .pinyin-search input {
          flex: 1;
          min-width: 0;
          border: none;
          outline: none;
          background: transparent;
          color: var(--pz-ink);
          font-family: var(--font-body);
          font-size: 1.05rem;
        }
        .pinyin-search input::placeholder {
          color: var(--pz-muted);
        }
        .pinyin-search-hint {
          flex-shrink: 0;
          color: var(--pz-muted);
          font-size: 0.85rem;
          white-space: nowrap;
        }
        .pinyin-controls-row {
          display: grid;
          grid-template-columns: 1fr auto 1fr;
          align-items: center;
          gap: 16px;
          margin-bottom: 18px;
        }
        .pinyin-voice-switch {
          justify-self: end;
        }
        @media (max-width: 1100px) {
          .pinyin-controls-row {
            grid-template-columns: auto auto;
            justify-content: space-between;
          }
          .pinyin-controls-row .pinyin-dashboard {
            grid-column: 1 / -1;
            grid-row: 2;
          }
        }
        @media (max-width: 640px) {
          .pinyin-controls-row {
            grid-template-columns: 1fr;
            gap: 10px;
          }
          .pinyin-controls-row .pinyin-dashboard {
            grid-row: auto;
          }
          .pinyin-controls-row > .pinyin-tone-switch {
            justify-self: center;
          }
          .pinyin-voice-switch {
            justify-self: center;
          }
        }
        .pinyin-voice-switch > * {
          margin: 0 !important;
        }
        .pinyin-tone-switch {
          display: flex;
          width: max-content;
          max-width: 100%;
          margin: 0;
          padding: 5px;
          gap: 4px;
          border: 1px solid var(--pz-line);
          border-radius: 999px;
          background: var(--pz-panel);
        }
        .pinyin-tone-switch button {
          min-height: 40px;
          padding: 0 16px;
          border: none;
          border-radius: 999px;
          background: transparent;
          color: var(--pz-muted);
          font-family: var(--font-body);
          font-size: 0.92rem;
          font-weight: 600;
          cursor: pointer;
          transition: background 0.2s ease, color 0.2s ease;
        }
        .pinyin-tone-switch button:hover {
          color: var(--pz-rose-deep);
          background: var(--pz-hover);
        }
        .pinyin-tone-switch button.is-on {
          background: var(--pz-accent-soft);
          color: var(--pz-rose-deep);
        }
        /* The page is its own stacking layer under the sticky site header;
           lift it while the tone picker is open so the overlay covers all. */
        .pinyin-table-page.has-dialog {
          z-index: 200;
        }
        .pinyin-modal-overlay {
          position: fixed;
          inset: 0;
          z-index: 1000;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
          background: rgba(70, 30, 50, 0.28);
          -webkit-backdrop-filter: blur(6px);
          backdrop-filter: blur(6px);
          animation: pinyin-fade 0.18s ease;
        }
        :root.dark .pinyin-modal-overlay {
          background: rgba(0, 0, 0, 0.55);
        }
        .pinyin-modal {
          width: min(520px, 100%);
          max-height: calc(100vh - 40px);
          overflow-y: auto;
          padding: 20px 22px 22px;
          border: 1px solid var(--pz-line);
          border-radius: 20px;
          background: var(--pz-bg);
          box-shadow: 0 20px 50px rgba(120, 50, 80, 0.22);
          color: var(--pz-ink);
          animation: pinyin-pop 0.2s ease;
        }
        .pinyin-modal-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          padding-bottom: 14px;
          margin-bottom: 16px;
          border-bottom: 1px solid var(--pz-line);
        }
        /* The site sizes every h2 with !important through --text-section-title. */
        .pinyin-modal-head h2 {
          --text-section-title: 2rem;
          margin: 0;
          line-height: 1.2 !important;
          font-size: 2rem;
          font-weight: 600;
          color: var(--pz-rose-deep);
        }
        .pinyin-modal-close {
          width: 44px;
          height: 44px;
          flex-shrink: 0;
          border: 1px solid var(--pz-line);
          border-radius: 10px;
          background: var(--pz-panel);
          color: var(--pz-rose-deep);
          font-size: 1.4rem;
          line-height: 1;
          cursor: pointer;
        }
        .pinyin-modal-close:hover {
          background: var(--pz-hover);
          border-color: var(--pz-rose);
        }
        .pinyin-modal .pinyin-admin-mode-pill {
          margin: 0 0 12px;
        }
        .pinyin-modal-tones {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 10px;
        }
        .pinyin-modal-tones .pinyin-tone-slot {
          align-items: stretch;
        }
        .pinyin-tone-card {
          position: relative;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 4px;
          width: 100%;
          padding: 12px 6px 14px;
          border: 1px solid var(--pz-line);
          border-radius: 14px;
          background: var(--pz-panel);
          color: var(--pz-ink);
          font-family: var(--font-body);
          cursor: pointer;
          transition: background 0.15s ease, border-color 0.15s ease, transform 0.15s ease;
        }
        .pinyin-tone-card:hover {
          background: var(--pz-accent-soft);
          border-color: var(--pz-rose);
          transform: translateY(-1px);
        }
        .pinyin-tone-card:active {
          transform: none;
        }
        .pinyin-tone-card-num {
          font-size: 0.8rem;
          color: var(--pz-muted);
        }
        .pinyin-tone-card-mark {
          font-size: 1.6rem;
          font-weight: 600;
          line-height: 1.2;
          color: var(--pz-rose);
        }
        .pinyin-tone-card-label {
          font-size: 0.7rem;
          font-weight: 600;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: var(--pz-muted);
        }
        .pinyin-tone-card .pinyin-tone-char {
          font-size: 0.8rem;
          color: var(--pz-muted);
        }
        .pinyin-tone-card .pinyin-tone-recorded-badge {
          position: absolute;
          top: 8px;
          right: 8px;
          margin: 0;
        }
        @media (max-width: 480px) {
          .pinyin-modal-tones {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @keyframes pinyin-fade {
          from { opacity: 0; }
        }
        @keyframes pinyin-pop {
          from { opacity: 0; transform: scale(0.96) translateY(6px); }
        }
        @media (prefers-reduced-motion: reduce) {
          .pinyin-modal-overlay,
          .pinyin-modal {
            animation: none;
          }
        }
        .pinyin-table .pinyin-dim {
          opacity: 0.32;
        }
        .pinyin-table .pinyin-syllable.pinyin-match {
          background-color: var(--pz-hl);
          border-color: var(--pz-rose);
          color: var(--pz-rose-deep);
          font-weight: 700;
        }
        .pinyin-table .pinyin-syllable.is-selected {
          box-shadow: inset 0 0 0 2px var(--pz-rose);
        }
        .pinyin-guide {
          display: grid;
          grid-template-columns: repeat(6, 1fr);
          gap: 14px;
          margin-bottom: 22px;
        }
        .pinyin-guide section {
          grid-column: span 2;
        }
        .pinyin-guide section:nth-last-child(-n + 2) {
          grid-column: span 3;
        }
        @media (max-width: 900px) {
          .pinyin-guide section,
          .pinyin-guide section:nth-last-child(-n + 2) {
            grid-column: 1 / -1;
          }
        }
        .pinyin-guide section {
          background: var(--pz-panel);
          border: 1px solid var(--pz-line);
          border-radius: 14px;
          padding: 16px 18px;
          line-height: 1.55;
        }
        .pinyin-guide .pinyin-guide-wide {
          grid-column: 1 / -1;
        }
        .pinyin-guide h2 {
          margin: 0 0 8px;
          font-size: 1.05rem;
          color: var(--pz-rose-deep);
          font-family: var(--font-body);
        }
        .pinyin-guide p,
        .pinyin-guide ul {
          margin: 0 0 6px;
          color: var(--pz-ink);
          font-size: 0.95rem;
        }
        .pinyin-guide ul {
          padding-left: 18px;
        }
        .pinyin-guide li + li {
          margin-top: 4px;
        }
        .pinyin-guide em {
          font-style: normal;
          font-weight: 600;
          color: var(--pz-rose);
        }
        .pinyin-guide-groups {
          font-weight: 600;
          letter-spacing: 0.02em;
          color: var(--pz-rose-deep) !important;
        }
        .pinyin-guide-tones {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
          gap: 10px;
          margin-bottom: 10px;
        }
        .pinyin-guide-tones > div {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          gap: 2px;
          padding: 10px;
          border-radius: 10px;
          background: var(--pz-cell);
          border: 1px solid var(--pz-line-soft);
          font-size: 0.9rem;
        }
        .pinyin-guide-tone-mark {
          font-size: 1.8rem;
          font-weight: 700;
          line-height: 1.2;
          color: var(--pz-rose);
        }
        .pinyin-guide-tones strong {
          color: var(--pz-rose-deep);
        }
        .pinyin-dashboard {
          position: relative;
          background: var(--pz-panel);
          backdrop-filter: blur(6px);
          padding: 8px 22px;
          border: 1px solid var(--pz-line);
          border-radius: 14px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
        }
        .pinyin-dashboard-placeholder {
          margin: 0;
          color: var(--pz-muted);
          font-size: 0.88rem;
          font-style: italic;
          text-align: center;
        }
        .pinyin-tone-demo {
          display: flex;
          justify-content: center;
          gap: 20px;
          margin-bottom: 2px;
          font-style: normal;
          font-size: 1.6rem;
          font-weight: 700;
          line-height: 1.1;
          color: var(--pz-rose);
        }
        .pinyin-tone-container {
          text-align: center;
        }
        .pinyin-selected-syllable {
          font-size: 1.5rem;
          font-weight: bold;
          margin-bottom: 10px;
          color: var(--pz-rose-deep);
        }
        .pinyin-tone-buttons {
          display: flex;
          gap: 15px;
          flex-wrap: wrap;
          justify-content: center;
        }
        .pinyin-tone-btn {
          background: var(--pz-panel);
          border: 1.5px solid var(--pz-line);
          color: var(--pz-rose);
          padding: 8px 16px;
          font-size: 1.3rem;
          font-weight: 600;
          border-radius: 10px;
          cursor: pointer;
          transition: all 0.2s ease;
        }
        .pinyin-tone-btn:hover {
          background: var(--pz-accent-soft);
          border-color: var(--pz-rose);
          color: var(--pz-rose-deep);
        }
        .pinyin-table-wrapper {
          overflow-x: auto;
          border-radius: 12px;
        }
        .pinyin-table {
          width: 100%;
          border-collapse: separate;
          border-spacing: 4px;
          text-align: center;
          font-size: 0.95rem;
        }
        .pinyin-table th,
        .pinyin-table td {
          border: 1px solid var(--pz-line);
          border-radius: 8px;
          padding: 9px 6px;
          min-width: 60px;
          color: var(--pz-ink);
        }
        .pinyin-table th {
          background-color: var(--pz-cell);
          color: var(--pz-rose-deep);
          font-weight: 600;
        }
        .pinyin-table .pinyin-group-head {
          background: var(--g-head, var(--pz-head));
          border-color: rgba(226, 128, 162, 0.45);
          color: var(--pz-rose-deep);
          font-size: 1.3rem;
          font-weight: 700;
          padding: 6px;
        }
        /* Each vowel group gets its own soft tint: header, finals row and cells. */
        .pinyin-table [data-vowel="a"] { --g-head: #f7c6d6; --g-cell: #fff1f5; --g-empty: rgba(255, 244, 248, 0.6); --g-line-soft: rgba(230, 140, 172, 0.22); --g-line: rgba(230, 140, 172, 0.45); }
        .pinyin-table [data-vowel="o"] { --g-head: #fbd2bf; --g-cell: #fff4ec; --g-empty: rgba(255, 246, 239, 0.6); --g-line-soft: rgba(232, 160, 125, 0.22); --g-line: rgba(232, 160, 125, 0.45); }
        .pinyin-table [data-vowel="e"] { --g-head: #f8e2a8; --g-cell: #fffaea; --g-empty: rgba(255, 251, 236, 0.6); --g-line-soft: rgba(214, 178, 90, 0.22); --g-line: rgba(214, 178, 90, 0.45); }
        .pinyin-table [data-vowel="i"] { --g-head: #c6e8d4; --g-cell: #f1fbf5; --g-empty: rgba(244, 252, 247, 0.7); --g-line-soft: rgba(110, 180, 140, 0.22); --g-line: rgba(110, 180, 140, 0.42); }
        .pinyin-table [data-vowel="u"] { --g-head: #c9dcf3; --g-cell: #f2f7fe; --g-empty: rgba(245, 249, 255, 0.7); --g-line-soft: rgba(120, 160, 210, 0.22); --g-line: rgba(120, 160, 210, 0.42); }
        .pinyin-table [data-vowel="ü"] { --g-head: #dccbf0; --g-cell: #f8f2fe; --g-empty: rgba(250, 246, 255, 0.7); --g-line-soft: rgba(160, 130, 205, 0.22); --g-line: rgba(160, 130, 205, 0.42); }
        :root.dark .pinyin-table [data-vowel="a"] { --g-head: rgba(240, 140, 180, 0.24); --g-cell: rgba(240, 140, 180, 0.08); --g-empty: rgba(240, 140, 180, 0.025); --g-line: rgba(240, 140, 180, 0.3); --g-line-soft: rgba(255, 255, 255, 0.07); }
        :root.dark .pinyin-table [data-vowel="o"] { --g-head: rgba(245, 165, 125, 0.24); --g-cell: rgba(245, 165, 125, 0.08); --g-empty: rgba(245, 165, 125, 0.025); --g-line: rgba(245, 165, 125, 0.3); --g-line-soft: rgba(255, 255, 255, 0.07); }
        :root.dark .pinyin-table [data-vowel="e"] { --g-head: rgba(235, 200, 110, 0.22); --g-cell: rgba(235, 200, 110, 0.07); --g-empty: rgba(235, 200, 110, 0.025); --g-line: rgba(235, 200, 110, 0.28); --g-line-soft: rgba(255, 255, 255, 0.07); }
        :root.dark .pinyin-table [data-vowel="i"] { --g-head: rgba(130, 205, 160, 0.22); --g-cell: rgba(130, 205, 160, 0.07); --g-empty: rgba(130, 205, 160, 0.025); --g-line: rgba(130, 205, 160, 0.28); --g-line-soft: rgba(255, 255, 255, 0.07); }
        :root.dark .pinyin-table [data-vowel="u"] { --g-head: rgba(140, 180, 235, 0.22); --g-cell: rgba(140, 180, 235, 0.07); --g-empty: rgba(140, 180, 235, 0.025); --g-line: rgba(140, 180, 235, 0.28); --g-line-soft: rgba(255, 255, 255, 0.07); }
        :root.dark .pinyin-table [data-vowel="ü"] { --g-head: rgba(185, 155, 235, 0.22); --g-cell: rgba(185, 155, 235, 0.07); --g-empty: rgba(185, 155, 235, 0.025); --g-line: rgba(185, 155, 235, 0.28); --g-line-soft: rgba(255, 255, 255, 0.07); }
        .pinyin-table .pinyin-group-head[data-vowel] {
          border-color: var(--g-line);
        }
        .pinyin-table .pinyin-final-head[data-vowel] {
          background: var(--g-cell);
          border-color: var(--g-line);
        }
        .pinyin-table .pinyin-syllable[data-vowel] {
          background-color: var(--g-cell);
          border-color: var(--g-line);
        }
        .pinyin-table .pinyin-empty-cell[data-vowel] {
          background-color: var(--g-empty);
          border-color: var(--g-line-soft) !important;
        }
        .pinyin-table .pinyin-group-start {
          border-left: 2px solid var(--g-line, rgba(226, 128, 162, 0.55)) !important;
        }
        .pinyin-initial-header {
          background-color: var(--pz-initial) !important;
          color: var(--pz-rose-deep) !important;
          font-size: 0.8rem;
          position: sticky;
          left: 0;
          z-index: 10;
          box-shadow: 0 0 0 4px var(--pz-gap);
        }
        .pinyin-initial-col {
          background-color: var(--pz-initial);
          color: var(--pz-rose-deep) !important;
          font-weight: bold;
          position: sticky;
          left: 0;
          z-index: 5;
          box-shadow: 0 0 0 4px var(--pz-gap);
        }
        .pinyin-syllable {
          background-color: var(--pz-cell);
          cursor: pointer;
          font-weight: 500;
          transition: background-color 0.15s, color 0.15s, border-color 0.15s;
        }
        .pinyin-syllable:hover,
        .pinyin-table .pinyin-syllable[data-vowel]:hover {
          background-color: var(--pz-hover);
          border-color: var(--pz-rose);
          color: var(--pz-rose-deep);
        }
        .pinyin-empty-cell {
          background-color: var(--pz-cell-empty);
          border-color: var(--pz-line-soft) !important;
        }
        .pinyin-tone-legend {
          display: flex;
          justify-content: center;
          gap: 12px;
          flex-wrap: wrap;
          margin: 22px auto 0;
          padding: 14px 18px;
          max-width: 520px;
          background: var(--pz-panel);
          border: 1px solid var(--pz-line);
          border-radius: 16px;
        }
        .pinyin-tone-legend-item {
          flex: 1;
          min-width: 72px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 2px;
        }
        .pinyin-tone-legend-mark {
          font-size: 2.1rem;
          font-weight: 700;
          line-height: 1.1;
          color: var(--pz-rose);
        }
        .pinyin-tone-legend-label {
          font-size: 0.9rem;
          font-weight: 600;
          line-height: 1.2;
          text-align: center;
          color: var(--pz-rose-deep);
        }
        .pinyin-tone-slot {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 6px;
        }
        .pinyin-tone-btn .pinyin-tone-char {
          display: block;
          margin-top: 2px;
          font-size: 0.55em;
          font-weight: 500;
          opacity: 0.7;
          line-height: 1.2;
        }

        .pinyin-tone-recorded-badge {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          margin-left: 8px;
          width: 18px;
          height: 18px;
          border-radius: 50%;
          background: var(--seal);
          box-shadow: 0 1px 3px rgba(0,0,0,0.3);
          cursor: pointer;
          vertical-align: middle;
          transition: background 0.15s ease, transform 0.15s ease;
        }
        .pinyin-tone-recorded-badge::after {
          content: '';
          margin-left: 2px;
          border-style: solid;
          border-width: 4.5px 0 4.5px 7px;
          border-color: transparent transparent transparent #fff;
        }
        .pinyin-tone-btn:hover .pinyin-tone-recorded-badge {
          background: var(--accent-red);
          transform: scale(1.1);
        }
        .pinyin-record-controls {
          display: flex;
          align-items: center;
          gap: 4px;
        }
        .pinyin-record-btn {
          background: var(--card);
          border: 1px solid var(--jade);
          color: var(--jade);
          padding: 3px 8px;
          font-size: 0.7rem;
          font-weight: 600;
          border-radius: 4px;
          cursor: pointer;
          white-space: nowrap;
        }
        .pinyin-record-btn:hover:not(:disabled) {
          background: var(--jade);
          color: #fff;
        }
        .pinyin-record-btn:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }
        .pinyin-record-btn.recording {
          background: var(--seal);
          border-color: var(--seal);
          color: #fff;
          animation: pinyin-pulse 1s ease-in-out infinite;
        }
        @keyframes pinyin-pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.6; }
        }
        .pinyin-record-btn.has-recording {
          border-color: var(--gold);
          color: var(--gold);
        }
        .pinyin-record-btn.has-recording:hover:not(:disabled) {
          background: var(--gold);
          color: #fff;
        }
        .pinyin-record-delete {
          background: none;
          border: 1px solid var(--line);
          color: var(--mist);
          padding: 3px 6px;
          font-size: 0.7rem;
          border-radius: 4px;
          cursor: pointer;
        }
        .pinyin-record-delete:hover {
          border-color: var(--seal);
          color: var(--seal);
        }
        .pinyin-mic-error {
          color: var(--seal);
          font-size: 0.85rem;
          margin-top: 10px;
          text-align: center;
          font-weight: 600;
        }
        .pinyin-mic-success {
          color: var(--jade);
          font-size: 0.85rem;
          margin-top: 10px;
          text-align: center;
          font-weight: 600;
        }
        .pinyin-admin-mode-pill {
          display: inline-block;
          font-size: 0.72rem;
          font-weight: 600;
          color: var(--seal);
          background: var(--pz-accent-soft);
          border: 1px solid var(--pz-line);
          padding: 2px 8px;
          border-radius: 999px;
          margin-left: 10px;
          vertical-align: middle;
        }
        .pinyin-admin-bar {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          margin-bottom: 16px;
        }
        .pinyin-edit-toggle {
          background: var(--pz-accent-soft);
          color: var(--pz-rose-deep);
          border: 1px solid var(--pz-line);
          padding: 8px 16px;
          border-radius: 6px;
          font-weight: 600;
          font-size: 0.85rem;
          cursor: pointer;
        }
        .pinyin-edit-toggle:hover {
          opacity: 0.9;
        }
        .pinyin-saving {
          color: var(--mist);
          font-size: 0.8rem;
          font-style: italic;
        }
        .pinyin-manage-panel {
          display: flex;
          flex-wrap: wrap;
          gap: 24px;
          background: var(--paper);
          border: 1px solid var(--line);
          border-radius: 8px;
          padding: 16px;
          margin-bottom: 20px;
        }
        .pinyin-manage-col {
          flex: 1;
          min-width: 240px;
        }
        .pinyin-manage-col h4 {
          margin: 0 0 10px;
          color: var(--seal);
          font-size: 0.9rem;
        }
        .pinyin-chip-list {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
          margin-bottom: 10px;
        }
        .pinyin-chip {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          background: var(--card);
          border: 1px solid var(--line);
          border-radius: 20px;
          padding: 3px 6px 3px 10px;
          font-size: 0.8rem;
        }
        .pinyin-chip button {
          background: none;
          border: none;
          color: var(--mist);
          cursor: pointer;
          font-size: 0.9rem;
          line-height: 1;
          padding: 2px 4px;
        }
        .pinyin-chip button:hover {
          color: var(--seal);
        }
        .pinyin-add-row {
          display: flex;
          gap: 6px;
        }
        .pinyin-add-row input {
          flex: 1;
          padding: 6px 8px;
          border: 1px solid var(--line);
          border-radius: 4px;
          background: var(--card);
          color: var(--ink);
          font-size: 0.85rem;
        }
        .pinyin-add-row button {
          background: var(--jade);
          color: #fff;
          border: none;
          padding: 6px 12px;
          border-radius: 4px;
          font-size: 0.8rem;
          font-weight: 600;
          cursor: pointer;
        }
        .pinyin-manage-hint {
          width: 100%;
          margin: 0;
          font-size: 0.8rem;
          color: var(--mist);
          font-style: italic;
        }
        .pinyin-edit-cell {
          padding: 4px !important;
          position: relative;
        }
        .pinyin-cell-input {
          width: 100%;
          min-width: 56px;
          box-sizing: border-box;
          text-align: center;
          border: 1px solid var(--line);
          border-radius: 4px;
          padding: 6px 4px;
          background: var(--card);
          color: var(--ink);
          font-size: 0.9rem;
        }
        .pinyin-cell-input:focus {
          outline: none;
          border-color: var(--seal);
        }
        .pinyin-highlighted {
          background-color: var(--pz-hl) !important;
          border-color: #e98aae !important;
          color: var(--pz-rose-deep) !important;
          font-weight: 600;
        }
        .pinyin-highlight-toggle {
          position: absolute;
          top: 1px;
          right: 1px;
          background: none;
          border: none;
          color: var(--line);
          font-size: 0.75rem;
          line-height: 1;
          padding: 2px;
          cursor: pointer;
        }
        .pinyin-highlight-toggle:hover {
          color: var(--gold);
        }
        .pinyin-highlight-toggle.is-on {
          color: var(--gold);
        }
        @media (max-width: 640px) {
          .pinyin-card {
            padding: 18px 12px;
            border-radius: 12px;
          }
          .pinyin-sticky {
            margin: -18px -12px 14px;
            padding: 10px 12px;
          }
          .pinyin-tabs {
            gap: 4px;
            margin-bottom: 8px;
          }
          .pinyin-tab,
          .pinyin-tab.is-active {
            --text-page-title: 0.78rem;
            flex-direction: column;
            gap: 2px;
            min-height: 52px;
            padding: 4px;
            font-size: 0.78rem;
            text-align: center;
          }
          .pinyin-search {
            min-height: 46px;
          }
          .pinyin-search-hint {
            font-size: 0.75rem;
          }
          .pinyin-tone-switch button {
            padding: 0 11px;
          }
          .pinyin-selected-syllable {
            font-size: 1.2rem;
            margin-bottom: 6px;
          }
          .pinyin-tone-buttons {
            gap: 8px;
          }
          .pinyin-tone-btn {
            padding: 6px 12px;
            font-size: 1.1rem;
          }
        }
      `}</style>

      <div className="container">
        {onBack && <button className="back-btn" onClick={onBack} style={{ marginBottom: 16 }}>{backLabel}</button>}

        <div className="pinyin-card">
          <div ref={stickyRef} className={`pinyin-sticky ${stuck ? 'is-stuck' : ''}`}>
            <nav className="pinyin-tabs" aria-label="Pinyin tools">
              <h1 className="pinyin-tab is-active" aria-current="page">
                <Icon name="cards" /> Pinyin Chart
              </h1>
              <Link className="pinyin-tab" to="/practice/tones">
                <Icon name="headphones" /> Identifying tones
              </Link>
              <button
                type="button"
                className={`pinyin-tab ${showGuide ? 'is-open' : ''}`}
                aria-expanded={showGuide}
                aria-controls="pinyin-guide"
                onClick={() => setShowGuide((open) => !open)}
              >
                <Icon name="book" /> {showGuide ? 'Close guide' : 'Learn'}
              </button>
            </nav>
            <div className="pinyin-search">
              <SearchIcon />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') { e.preventDefault(); openFirstMatch(); }
                  if (e.key === 'Escape') setQuery('');
                }}
                placeholder="Search"
                aria-label="Search syllables"
                autoComplete="off"
                spellCheck={false}
              />
              <span className="pinyin-search-hint" aria-live="polite">
                {searchText
                  ? `${matchCount} ${matchCount === 1 ? 'match' : 'matches'}${matchCount ? ' · Enter to play' : ''}`
                  : <>use &lsquo;v&rsquo; for &lsquo;ü&rsquo;</>}
              </span>
            </div>
          </div>

          {showGuide && <PinyinGuide />}

          <div className="pinyin-controls-row">
          <div className="pinyin-tone-switch" role="group" aria-label="What clicking a syllable does">
            <button
              type="button"
              className={toneMode === 0 ? 'is-on' : ''}
              aria-pressed={toneMode === 0}
              onClick={() => setToneMode(0)}
            >
              Show tones
            </button>
            {[1, 2, 3, 4].map((tone) => (
              <button
                key={tone}
                type="button"
                className={toneMode === tone ? 'is-on' : ''}
                aria-pressed={toneMode === tone}
                aria-label={`Play tone ${tone} on click`}
                onClick={() => setToneMode(tone)}
              >
                T{tone}
              </button>
            ))}
          </div>
            <div className="pinyin-dashboard">
              <div className="pinyin-tone-demo" aria-hidden="true">
                {TONE_LEGEND.map(({ mark }) => <span key={mark}>{mark}</span>)}
              </div>
              <p className="pinyin-dashboard-placeholder">
                {toneMode
                  ? `Click any syllable below to hear it in the ${TONE_ORDINALS[toneMode - 1]} tone`
                  : 'Click any syllable below to hear all four tones'}
              </p>
            </div>
            <div className="pinyin-voice-switch">
              <VoiceSwitch speaker={speech} label="Voice" />
            </div>
          </div>

          {isSuperAdmin && (
            <div className="pinyin-admin-bar">
              <button
                type="button"
                className="pinyin-edit-toggle"
                onClick={() => setEditMode((v) => !v)}
              >
                {editMode ? '✓ Done editing' : '✎ Edit table'}
              </button>
              {savingTable && <span className="pinyin-saving">Saving…</span>}
              {tableError && <span className="pinyin-mic-error">{tableError}</span>}
            </div>
          )}

          {isSuperAdmin && editMode && (
            <div className="pinyin-manage-panel">
              <div className="pinyin-manage-col">
                <h4>Consonants (initials)</h4>
                <div className="pinyin-chip-list">
                  {initials.map((initial) => (
                    <span className="pinyin-chip" key={initial || 'zero'}>
                      {initial === '' ? 'Ø' : initial}
                      {initial !== '' && (
                        <button type="button" onClick={() => removeInitial(initial)} title="Remove initial">×</button>
                      )}
                    </span>
                  ))}
                </div>
                <div className="pinyin-add-row">
                  <input
                    type="text"
                    value={newInitial}
                    onChange={(e) => setNewInitial(e.target.value)}
                    onKeyDown={(e) => { if (e.key === 'Enter') addInitial(); }}
                    placeholder="e.g. zh"
                  />
                  <button type="button" onClick={addInitial}>Add</button>
                </div>
              </div>

              <div className="pinyin-manage-col">
                <h4>Vowels (finals)</h4>
                <div className="pinyin-chip-list">
                  {finals.map((final) => (
                    <span className="pinyin-chip" key={final}>
                      {final}
                      <button type="button" onClick={() => removeFinal(final)} title="Remove final">×</button>
                    </span>
                  ))}
                </div>
                <div className="pinyin-add-row">
                  <input
                    type="text"
                    value={newFinal}
                    onChange={(e) => setNewFinal(e.target.value)}
                    onKeyDown={(e) => { if (e.key === 'Enter') addFinal(); }}
                    placeholder="e.g. iang"
                  />
                  <button type="button" onClick={addFinal}>Add</button>
                </div>
              </div>
              <p className="pinyin-manage-hint">
                Edit a syllable directly in the table below by typing in its cell, or clear a cell to remove it.
                Click the ★ on a filled cell to highlight it for everyone.
              </p>
            </div>
          )}

          <audio ref={audioPlayerRef} style={{ display: 'none' }} />

          {dialogOpen && selected && (
            <PinyinModal titleId="pinyin-syllable-title" onClose={closeDialog}>
              <div className="pinyin-modal-head">
                <h2 id="pinyin-syllable-title">{selected}</h2>
                <button type="button" className="pinyin-modal-close" onClick={closeDialog} aria-label="Close">×</button>
              </div>
              {isSuperAdmin && (
                <span className="pinyin-admin-mode-pill"><Icon name="mic"/> Admin Voice Studio</span>
              )}
              <div className="pinyin-modal-tones">
                {[1, 2, 3, 4].map((tone) => {
                  const rec = recordings[keyFor(selected, tone)];
                  const isRecordingThis = recordingTone === tone;
                  const isUploadingThis = uploadingTone === tone;
                  const character = toneCharacter(selected, tone);
                  return (
                    <div key={tone} className="pinyin-tone-slot">
                      <button
                        type="button"
                        className="pinyin-tone-card"
                        onClick={() => handleToneClick(tone)}
                        title={rec ? 'Play teacher recording' : character ? `Hear ${character} (${applyTone(selected, tone)})` : 'Play tone'}
                      >
                        <span className="pinyin-tone-card-num">{tone}</span>
                        <span className="pinyin-tone-card-mark">{applyTone(selected, tone)}</span>
                        <span className="pinyin-tone-card-label">{TONE_ORDINALS[tone - 1]} tone</span>
                        {character && <span className="pinyin-tone-char" lang="zh-CN">{character}</span>}
                        {rec && <span className="pinyin-tone-recorded-badge" title="Teacher voice recorded" />}
                      </button>
                      {isSuperAdmin && (
                        <div className="pinyin-record-controls">
                          {isRecordingThis ? (
                            <button
                              type="button"
                              className="pinyin-record-btn recording"
                              onClick={stopRecording}
                              title="Click to stop and save recording"
                            >
                              <Icon name="stop"/> Stop {recordingSeconds > 0 ? `(${recordingSeconds}s)` : ''}
                            </button>
                          ) : (
                            <button
                              type="button"
                              className={`pinyin-record-btn ${rec ? 'has-recording' : ''}`}
                              onClick={() => startRecording(tone)}
                              disabled={recordingTone !== null || uploadingTone !== null}
                              title={rec ? 'Record again to replace this sound' : 'Record teacher voice for this tone'}
                            >
                              {isUploadingThis ? 'Saving…' : rec ? <><Icon name="refresh"/> Replace</> : <><Icon name="mic"/> Record</>}
                            </button>
                          )}
                          {rec && !isRecordingThis && !isUploadingThis && (
                            <button
                              type="button"
                              className="pinyin-record-delete"
                              onClick={() => deleteRecording(tone, rec._id)}
                              title="Delete recording and revert to default tone"
                            >
                              <Icon name="trash"/>
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
              {micError && <p className="pinyin-mic-error"><Icon name="warning"/> {micError}</p>}
              {successMsg && <p className="pinyin-mic-success">✓ {successMsg}</p>}
            </PinyinModal>
          )}

          <div className="pinyin-table-wrapper">
            <table className="pinyin-table" ref={tableRef}>
              <thead>
                <tr className="pinyin-group-row">
                  <th className="pinyin-initial-header pinyin-corner" rowSpan={2}>Initials \ Finals</th>
                  {groupedFinals.map(({ vowel, finals: groupFinals }) => (
                    <th key={vowel || 'other'} colSpan={groupFinals.length} className="pinyin-group-head" data-vowel={vowel}>
                      {vowel || '·'}
                    </th>
                  ))}
                </tr>
                <tr>
                  {displayFinals.map((final) => (
                    <th key={final} data-vowel={vowelGroupOf(final)} className={`pinyin-final-head ${groupStarts.has(final) ? 'pinyin-group-start' : ''}`}>{final}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {GRID.map(({ initial, cells }) => (
                  <tr key={initial || 'zero'}>
                    <td className="pinyin-initial-col">{initial === '' ? 'Ø (zero)' : initial}</td>
                    {cells.map(({ final, syllable, valid, highlighted }) => (
                      editMode ? (
                        <td
                          key={final}
                          data-vowel={vowelGroupOf(final)}
                          className={[
                            valid ? 'pinyin-syllable' : 'pinyin-empty-cell',
                            'pinyin-edit-cell',
                            highlighted ? 'pinyin-highlighted' : '',
                            groupStarts.has(final) ? 'pinyin-group-start' : '',
                          ].join(' ').trim()}
                        >
                          <input
                            type="text"
                            className="pinyin-cell-input"
                            key={syllable}
                            defaultValue={syllable}
                            placeholder={normalizeSyllable(initial, final)}
                            onKeyDown={(e) => { if (e.key === 'Enter') e.target.blur(); }}
                            onBlur={(e) => setCellSyllable(initial, final, e.target.value)}
                          />
                          {valid && (
                            <button
                              type="button"
                              className={`pinyin-highlight-toggle ${highlighted ? 'is-on' : ''}`}
                              onClick={() => toggleHighlight(initial, final)}
                              title={highlighted ? 'Remove highlight' : 'Highlight this syllable'}
                            >
                              ★
                            </button>
                          )}
                        </td>
                      ) : valid ? (
                        <td
                          key={final}
                          data-vowel={vowelGroupOf(final)}
                          data-syllable={syllable}
                          className={[
                            'pinyin-syllable',
                            highlighted ? 'pinyin-highlighted' : '',
                            groupStarts.has(final) ? 'pinyin-group-start' : '',
                            searchText ? (isMatch(syllable) ? 'pinyin-match' : 'pinyin-dim') : '',
                            selected === syllable ? 'is-selected' : '',
                          ].join(' ').trim()}
                          tabIndex={0}
                          onClick={(e) => chooseSyllable(syllable, e.currentTarget)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); chooseSyllable(syllable, e.currentTarget); }
                          }}
                        >
                          {shownSyllable(syllable)}
                        </td>
                      ) : (
                        <td
                          key={final}
                          data-vowel={vowelGroupOf(final)}
                          className={`pinyin-empty-cell ${groupStarts.has(final) ? 'pinyin-group-start' : ''} ${searchText ? 'pinyin-dim' : ''}`}
                          aria-label="No syllable"
                        />
                      )
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="pinyin-tone-legend" aria-label="The four tones">
            {TONE_LEGEND.map(({ mark, label }) => (
              <div key={mark} className="pinyin-tone-legend-item">
                <span className="pinyin-tone-legend-mark">{mark}</span>
                <span className="pinyin-tone-legend-label">{label}<br />Tone</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default PinyinPage;
