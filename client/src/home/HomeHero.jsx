import { useLayoutEffect, useRef, useState } from 'react';
import PracticeStudio from './PracticeStudio';
import TonePairsPreview from './TonePairsPreview';
import CharacterRain from './CharacterRain';
import './HomeHero.css';

// The hero is pinned (position: fixed) so it never scrolls; this spacer reserves its height in
// normal flow so the practice studio starts right below it, then slides up to cover it on scroll.
function useHeroHeight() {
  const ref = useRef(null);
  const [height, setHeight] = useState(0);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    let frame = 0;
    let heroHeight = 0;
    const paintFade = () => {
      frame = 0;
      const start = heroHeight * .12;
      const distance = Math.max(1, heroHeight * .72);
      const progress = Math.min(1, Math.max(0, (window.scrollY - start) / distance));
      const opacity = 1 - progress * progress * (3 - 2 * progress);
      el.style.setProperty('--hero-artwork-opacity', String(opacity));
    };
    const requestFade = () => {
      if (!frame) frame = requestAnimationFrame(paintFade);
    };
    const observer = new ResizeObserver(() => {
      heroHeight = el.getBoundingClientRect().height;
      setHeight(heroHeight);
      requestFade();
    });
    observer.observe(el);
    window.addEventListener('scroll', requestFade, { passive: true });
    requestFade();
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', requestFade);
      cancelAnimationFrame(frame);
    };
  }, []);
  return [ref, height];
}

export default function HomeHero({ onContinueLearning, onPinyinPractice, user, hasStartedCourse = false, onOpenPractice }) {
  const teaching = user?.role === 'admin';
  const firstStudentLogin = user?.role === 'student' && user.isFirstLogin === true;
  const [heroRef, heroHeight] = useHeroHeight();
  const scrollToCourses = () => requestAnimationFrame(() => document.getElementById('courses')?.scrollIntoView({ block: 'start', behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }));
  // Students who have started a course pick up where they left off. New students with no course yet
  // choose one in the HSK courses section below. Admins don't get this button.
  const startLearning = () => {
    if (!user) onPinyinPractice();
    else if (hasStartedCourse) onContinueLearning();
    else scrollToCourses();
  };
  return <>
    <section ref={heroRef} className={`home-hero${!user ? ' is-logged-out' : ''}`} aria-labelledby="home-hero-title">
      <CharacterRain />
      <div className="container home-hero-grid">
        <div className="home-hero-intro">
          {teaching && <p className="home-hero-eyebrow">Welcome back, {user.name}.</p>}
          <h1 id="home-hero-title">{teaching ? <>Great lessons<br/>start <em>here.</em></> : user ? firstStudentLogin ? <>Your next step starts here,<br/><em>{user.name}.</em></> : <>Welcome back,<br/><em>{user.name}.</em></> : <>From your first tone to your <em className="home-hero-platform">HSK exam.</em></>}</h1>
          <p className="home-hero-description">{teaching ? 'Explore your courses, try a practice activity, and get ready for your next class. A little preparation makes a difference.' : user ? hasStartedCourse ? 'Pick up where you left off, or choose a skill to practice. A little Chinese today goes a long way.' : 'Find your first course below, or explore a practice tool to get started.' : 'Free pinyin practice, guided HSK courses and full mock tests.'}</p>
          {/* The header links to the HSK courses and practice studio sections, so the hero doesn't repeat them. */}
          <div className="home-hero-actions">{!teaching && <button className="home-hero-primary" onClick={startLearning}>{user ? hasStartedCourse ? 'Continue learning' : 'Start learning' : 'Pinyin practice'}</button>}{user && <a className="home-hero-secondary" href="#practice-studio">Choose a practice</a>}</div>
          <p className="home-hero-note">{teaching ? 'Your courses. Your classroom. Your teaching studio.' : user ? 'Your courses. Your pace. Your next conversation.' : 'No account needed for pinyin practice.'}</p>
          {!user && <ul className="home-hero-trust">
            <li>Native audio on every word</li>
            <li>HSK-aligned path, 1 to 4</li>
            <li>Full timed mock tests</li>
          </ul>}
        </div>
        <div className="home-hero-artwork">
          <div className="home-hero-landscape"><img src="/images/chinese-ink-landscape.jpg" width="1200" height="800" alt="" aria-hidden="true" decoding="async" fetchPriority="high"/></div>
        </div>
      </div>
    </section>
    <div className="home-hero-spacer" style={heroHeight ? { height: heroHeight } : undefined} />
    <div id="practice-studio" className="container home-practice-directory"><PracticeStudio user={user} onOpenPractice={onOpenPractice}/></div>
    <TonePairsPreview user={user} />
  </>;
}
