import { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import PracticeToolIcon from './PracticeToolIcon';
import { practiceTools } from './practiceTools';
import { useShowsFreeMockTest } from '../tests/useShowsFreeMockTest';
import { useFreePaper } from '../tests/useFreePaper';
import './PracticeStudio.css';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const activityPaths = [
  'M 540 310 C 425 310 425 57 320 57',
  'M 540 310 C 425 310 425 206 320 206',
  'M 540 310 C 425 310 425 355 320 355',
  'M 540 310 C 425 310 425 504 320 504',
  'M 540 310 C 655 310 655 57 760 57',
  'M 540 310 C 655 310 655 206 760 206',
  'M 540 310 C 655 310 655 355 760 355',
  'M 540 310 C 655 310 655 504 760 504',
];

function LockIcon() {
  return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>;
}

function ArrowIcon() {
  return <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><path d="M5 12h14m-6-6 6 6-6 6"/></svg>;
}

export default function PracticeStudio({ user, onOpenPractice }) {
  const navigate = useNavigate();
  const sectionRef = useRef(null);
  const [activeId, setActiveId] = useState(null);
  const showFreeTest = useShowsFreeMockTest(user);
  const freePaper = useFreePaper();
  const activities = practiceTools.filter(([id]) => id !== 'tests');

  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
      const lines = gsap.utils.toArray('.studio-map-line');
      const items = gsap.utils.toArray('.studio-map-item');
      gsap.set(lines, { strokeDashoffset: 100 });
      gsap.set(items, { opacity: 0, y: 20 });
      gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 85%',
          end: 'top 18%',
          scrub: 0.55,
          invalidateOnRefresh: true,
        },
      }).fromTo('.studio-map-logo', { scale: 0.78, rotation: -10 }, { scale: 1, rotation: 0, ease: 'power2.out', duration: 0.75 })
        .to(lines, { strokeDashoffset: 0, stagger: 0.09, ease: 'power2.out', duration: 0.8 }, 0.16)
        .to(items, { opacity: 1, y: 0, stagger: 0.09, ease: 'power2.out', duration: 0.55 }, 0.27);
    });
    return () => media.revert();
  }, { scope: sectionRef });

  return (
    <section ref={sectionRef} className="studio-directory" aria-labelledby="studio-directory-title">
      <div className="hero-practice-heading studio-directory-intro">
        <h2 id="studio-directory-title">Choose your practice.</h2>
        <p>Pick a skill and start where you want to grow.</p>
      </div>
      <div className="studio-map">
        <svg className="studio-map-lines" viewBox="0 0 1080 620" preserveAspectRatio="none" aria-hidden="true">
          {activities.map(([id], index) => <path key={id} className={`studio-map-line${activeId === id ? ' is-active' : ''}`} pathLength="100" d={activityPaths[index]} />)}
        </svg>
        <div className="studio-map-logo"><img src="/brand/xiao-mark.svg" alt="Xiao Ao" width="512" height="512" loading="lazy" /></div>
        <ul className="studio-map-items">
          {activities.map(([id, title, description], index) => {
            const locked = !user && id !== 'pinyin';
            return <li className={`studio-map-item studio-map-item-${index + 1}`} key={id}>
              <button
                type="button"
                className={`studio-map-node hero-practice-${id}${locked ? ' is-locked' : ''}`}
                onClick={() => onOpenPractice(id)}
                onMouseEnter={() => setActiveId(id)}
                onMouseLeave={() => setActiveId(null)}
                onFocus={() => setActiveId(id)}
                onBlur={() => setActiveId(null)}
                aria-label={locked ? `${title}, sign in required` : undefined}
              >
                <span className="studio-map-node-face">
                  <span className="studio-map-icon" aria-hidden="true"><PracticeToolIcon tool={id}/></span>
                  <span className="studio-map-copy"><strong>{title}</strong><small>{description}</small></span>
                  <span className="studio-map-node-end" aria-hidden="true">{locked ? <LockIcon /> : <ArrowIcon />}</span>
                </span>
              </button>
            </li>;
          })}
        </ul>
      </div>
      {showFreeTest && <div className="studio-map-test-wrap">
        <button type="button" className="studio-map-test" onClick={() => navigate(freePaper.path)}>
          <span className="studio-map-test-symbol" aria-hidden="true" lang="zh-CN">测</span>
          <span className="studio-map-test-copy"><strong>HSK 1 free mock test</strong><small>The full {freePaper.code} paper, timed like the real exam.</small></span>
          <span className="studio-map-test-action" aria-hidden="true">{user ? 'Start the free test' : 'Sign in to start'} <ArrowIcon /></span>
        </button>
      </div>}
    </section>
  );
}
