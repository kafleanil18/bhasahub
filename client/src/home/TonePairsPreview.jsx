import { Link } from 'react-router-dom';
import TonePairsExplore from '../practice/TonePairsExplore';
import useMandarinSpeaker from '../practice/useMandarinSpeaker';
import { signInPath } from '../navigation/paths';
import useScrollReveal from '../hooks/useScrollReveal';
import './TonePairsPreview.css';

// A free sample of the tone pairs chart, right on the home page: no sign-in needed to browse words
// by tone combo and hear them. Scored practice (and saved progress) still lives behind an account.
export default function TonePairsPreview({ user }) {
  const speaker = useMandarinSpeaker();
  const revealRef = useScrollReveal();
  return (
    <section ref={revealRef} className="container tone-practice tone-pairs-preview reveal" aria-labelledby="tone-pairs-preview-title">
      <div className="tone-pairs-preview-intro">
        <span className="section-kicker">Tone sandhi, demystified</span>
        <h2 id="tone-pairs-preview-title" className="section-title">Explore tone pairs</h2>
        <p className="section-sublead">
          Mandarin words change their tones when they sit next to each other. Tap any combination to see
          real words and hear them spoken — free to browse, no account needed.
        </p>
      </div>
      <TonePairsExplore speaker={speaker} title="" intro="" />
      <p className="tone-pairs-preview-cta">
        {user
          ? <Link className="sentence-secondary" to="/practice/tones">Practice tone pairs for a score →</Link>
          : <Link className="sentence-secondary" to={signInPath('/practice/tones')}>Sign in to practice tone pairs for a score →</Link>}
      </p>
    </section>
  );
}
