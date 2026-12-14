import { useState } from 'react';
import { Link } from 'react-router-dom';
import TonePairsExplore from '../practice/TonePairsExplore';
import useMandarinSpeaker from '../practice/useMandarinSpeaker';
import { signInPath, toneQuizPath } from '../navigation/paths';
import useScrollReveal from '../hooks/useScrollReveal';
import './TonePairsPreview.css';

// A free sample of the tone pairs chart, right on the home page: no sign-in needed to browse words
// by tone combo and hear them. Scored practice (and saved progress) still lives behind an account.
// Collapsed by default so the home page stays scannable; one click on the heading opens it.
export default function TonePairsPreview({ user }) {
  const [expanded, setExpanded] = useState(false);
  const speaker = useMandarinSpeaker();
  const revealRef = useScrollReveal();
  return (
    <section className="tone-pairs-preview" aria-labelledby="tone-pairs-preview-title">
      <div ref={revealRef} className="container tone-practice tone-pairs-preview-inner reveal">
        <div className="tone-pairs-preview-card">
          <h2 id="tone-pairs-preview-title">
            <button type="button" className="tone-pairs-preview-toggle" aria-expanded={expanded} aria-controls="tone-pairs-preview-panel" onClick={() => setExpanded(value => !value)}>
              <span className="tone-pairs-preview-dots" aria-hidden="true">{[1, 2, 3, 4].map(tone => <span key={tone} data-tone={tone} />)}</span>
              <span className="tone-pairs-preview-heading">
                <span className="section-kicker">Tone sandhi, demystified</span>
                <span className="tone-pairs-preview-title-text">Explore tone pairs</span>
              </span>
              <span className="tone-pairs-preview-chevron" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>
              </span>
            </button>
          </h2>
          <p className="section-sublead">
            Mandarin words change their tones when they sit next to each other. Tap any combination to see
            real words and hear them spoken — free to browse, no account needed.
          </p>
        </div>
        {expanded && <div id="tone-pairs-preview-panel">
          <TonePairsExplore speaker={speaker} title="" intro="" />
          <p className="tone-pairs-preview-cta">
            {user
              ? <Link className="sentence-secondary" to={toneQuizPath}>Practice tone pairs for a score →</Link>
              : <Link className="sentence-secondary" to={signInPath(toneQuizPath)}>Sign in to practice tone pairs for a score →</Link>}
          </p>
        </div>}
      </div>
    </section>
  );
}
