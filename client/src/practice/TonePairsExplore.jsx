import { Fragment, useEffect, useMemo, useRef, useState } from 'react';
import { mediaUrl } from '../utils/mediaUrl';
import { apiFetch } from '../lib/apiClient';
import { toneRuleNote } from './tonePairs';
import { PlayButton } from './ToneVisuals';
import './TonePairsExplore.css';

const ROWS = [1, 2, 3, 4];
const COLS = [1, 2, 3, 4, 'neutral'];
const TONE_LABEL = { 1: '1st', 2: '2nd', 3: '3rd', 4: '4th', neutral: 'neutral' };
const cellKey = (row, col) => `${row}-${col === 'neutral' ? 0 : col}`;

function useExplorePairs() {
  const [state, setState] = useState({ loading: true });
  useEffect(() => {
    const controller = new AbortController();
    apiFetch(`${window.API_BASE_URL}/api/tone-practice/pairs/explore`, { signal: AbortSignal.any([controller.signal, AbortSignal.timeout(15000)]) })
      .then(async response => {
        const data = await response.json();
        if (!response.ok) throw new Error(data.error || 'Could not load tone pairs.');
        if (!Array.isArray(data.pairs)) throw new Error('Could not load tone pairs.');
        if (!controller.signal.aborted) setState({ pairs: data.pairs });
      })
      .catch(err => { if (!controller.signal.aborted) setState({ error: err.message }); });
    return () => controller.abort();
  }, []);
  return state;
}

// Plays the teacher recording when there is one, otherwise the chosen Mandarin voice (server
// neural voice first, device speech as backup) — every word gets sound, not just recorded ones.
function WordAudio({ pair, speaker }) {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [error, setError] = useState('');
  const tokenRef = useRef(0);

  useEffect(() => () => { tokenRef.current++; speaker.stop(); }, [speaker]);

  const speakFallback = () => {
    const token = ++tokenRef.current;
    const spoken = speaker.speak(pair.hanzi, {
      rate: 1,
      onStart: () => { if (token === tokenRef.current) setPlaying(true); },
      onEnd: () => { if (token === tokenRef.current) setPlaying(false); },
      onError: () => { if (token === tokenRef.current) { setPlaying(false); setError('Could not play this word.'); } },
    });
    if (!spoken) setError('No voice is available to play this word.');
  };

  const toggle = () => {
    setError('');
    if (playing) { audioRef.current?.pause(); speaker.stop(); setPlaying(false); return; }
    tokenRef.current++;
    if (pair.audioUrl) audioRef.current?.play().catch(speakFallback);
    else speakFallback();
  };

  return <span className="tone-pair-word-audio">
    {pair.audioUrl && <audio ref={audioRef} src={mediaUrl(pair.audioUrl)} preload="none" onPlaying={() => setPlaying(true)} onPause={() => setPlaying(false)} onEnded={() => setPlaying(false)} onError={speakFallback} />}
    <PlayButton playing={playing} onClick={toggle} label={`Play ${pair.hanzi}`} />
    {error && <span className="tone-pair-word-error" role="alert">{error}</span>}
  </span>;
}

function WordCard({ pair, speaker }) {
  const changed = pair.tones.some((tone, index) => tone !== pair.writtenTones[index]);
  const note = changed ? toneRuleNote({ rule: pair.rule, correctTones: pair.tones, writtenPinyin: pair.writtenPinyin || pair.pinyin, toneChange: true }) : '';
  return <li className="tone-pair-word">
    <span className="tone-pair-word-hanzi" lang="zh-CN">{pair.hanzi}</span>
    <span className="tone-pair-word-pinyin">{pair.pinyin}{changed && <span className="tone-pair-word-written"> (written {pair.writtenPinyin || pair.pinyin})</span>}</span>
    <span className="tone-pair-word-english">{pair.english}</span>
    {note && <span className="tone-pair-word-note">{note}</span>}
    <WordAudio pair={pair} speaker={speaker} />
  </li>;
}

export default function TonePairsExplore({ onBack, speaker }) {
  const { pairs, error, loading } = useExplorePairs();
  const [selected, setSelected] = useState(null);

  const byCell = useMemo(() => {
    const map = new Map();
    for (const pair of pairs || []) {
      const key = cellKey(pair.writtenTones[0], pair.writtenTones[1]);
      if (!map.has(key)) map.set(key, []);
      map.get(key).push(pair);
    }
    return map;
  }, [pairs]);

  const selectedWords = selected ? (byCell.get(cellKey(selected.row, selected.col)) || []) : [];

  return <section className="tone-pairs-explore" aria-labelledby="tone-pairs-explore-title">
    <div className="tone-pairs-explore-header">
      <button type="button" className="sentence-secondary" onClick={onBack}>← Back to tone practice</button>
      <h2 id="tone-pairs-explore-title">Tone pairs</h2>
      <p className="sentence-muted">Two-syllable tone combos — tap a cell to explore words.</p>
    </div>

    {loading && <p className="sentence-muted">Loading tone pairs…</p>}
    {error && <p className="tone-alert" role="alert">{error}</p>}

    {!loading && !error && <>
      <div className="tone-pairs-grid-scroll">
        <div className="tone-pairs-grid" role="grid" aria-label="Tone pair combinations">
          <div className="tone-pairs-grid-corner" role="presentation" />
          {COLS.map(col => <div key={`head-${col}`} className="tone-pairs-grid-head" data-tone={col === 'neutral' ? undefined : col}>{TONE_LABEL[col]}</div>)}
          {ROWS.map(row => <Fragment key={`row-${row}`}>
            <div className="tone-pairs-grid-head tone-pairs-grid-rowhead" data-tone={row}>{TONE_LABEL[row]}</div>
            {COLS.map(col => {
              const words = byCell.get(cellKey(row, col)) || [];
              const sandhi = words.some(pair => pair.tones.some((tone, index) => tone !== pair.writtenTones[index]));
              const isSelected = selected?.row === row && selected?.col === col;
              return <button
                key={`${row}-${col}`}
                type="button"
                role="gridcell"
                className={`tone-pair-cell${isSelected ? ' is-selected' : ''}${!words.length ? ' is-empty' : ''}`}
                aria-pressed={isSelected}
                aria-label={`${TONE_LABEL[row]} plus ${TONE_LABEL[col]}, ${words.length} ${words.length === 1 ? 'word' : 'words'}`}
                onClick={() => setSelected(isSelected ? null : { row, col })}
              >
                <span className="tone-pair-cell-label">
                  <span data-tone={row}>{row}</span>-<span data-tone={col === 'neutral' ? undefined : col}>{col === 'neutral' ? '∅' : col}</span>
                </span>
                {sandhi && <span className="tone-pair-cell-sandhi" title="Tone sandhi: spoken tones differ from written tones">⚡</span>}
                {words.length > 0 && <span className="tone-pair-cell-count">{words.length}</span>}
              </button>;
            })}
          </Fragment>)}
        </div>
      </div>

      <ul className="tone-pairs-legend">
        {[1, 2, 3, 4].map(tone => <li key={tone}><span className="tone-pairs-legend-dot" data-tone={tone} /> {TONE_LABEL[tone]}</li>)}
        <li><span className="tone-pairs-legend-dot" /> neutral (∅)</li>
        <li className="tone-pairs-legend-sandhi">⚡ tone sandhi</li>
      </ul>

      {selected && <div className="tone-pairs-wordlist" aria-live="polite">
        <h3>{TONE_LABEL[selected.row]} + {TONE_LABEL[selected.col]}</h3>
        {selectedWords.length === 0
          ? <p className="sentence-muted">No words here yet.</p>
          : <ul className="tone-pair-words">{selectedWords.map(pair => <WordCard key={pair.id} pair={pair} speaker={speaker} />)}</ul>}
      </div>}
    </>}
  </section>;
}
