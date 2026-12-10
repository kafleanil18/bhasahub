import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import './SpotlightTour.css';

const PAD = 8;

// Dims the page and spotlights each practice studio tool in turn, with a tip beside it.
export default function SpotlightTour({ steps, onClose, pinyin = false }) {
  const dialogRef = useRef(null);
  const [index, setIndex] = useState(0);
  const [rect, setRect] = useState(null);
  const [missing, setMissing] = useState(false);
  const cardRef = useRef(null);
  const [cardSize, setCardSize] = useState({ width: 360, height: 220 });
  const step = steps[Math.min(index, steps.length - 1)];
  const last = index === steps.length - 1;

  const go = useCallback(delta => setIndex(value => Math.min(steps.length - 1, Math.max(0, value + delta))), [steps.length]);

  // Find the step's element (the home page may still be loading), scroll it into view and follow it.
  useEffect(() => {
    let frame = 0;
    let element = null;
    let tries = 0;
    setRect(null); setMissing(false);
    const measure = () => {
      if (!element || !element.isConnected) element = document.querySelector(step.selector);
      if (!element) {
        if (++tries > 300) { setMissing(true); return; }
        frame = requestAnimationFrame(measure);
        return;
      }
      if (tries >= 0) {
        tries = -1;
        const behavior = pinyin || window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
        const box = element.getBoundingClientRect();
        // On small screens the tip sits at the bottom, so keep the spotlight in the space above it.
        const room = window.innerWidth <= 600 ? window.innerHeight - (cardRef.current?.offsetHeight || 260) - 24 : window.innerHeight;
        const header = document.querySelector('.site-header')?.getBoundingClientRect().bottom || 0;
        const sticky = element.closest('.pinyin-sticky');
        const pinyinBar = pinyin && !sticky ? document.querySelector('.pinyin-sticky') : null;
        const target = Math.max(header + (pinyinBar?.offsetHeight || 0) + 16, (room - box.height) / 2);
        window.scrollTo({ top: window.scrollY + box.top - target, behavior });
      }
      const box = element.getBoundingClientRect();
      setRect(previous => previous && previous.top === box.top && previous.left === box.left && previous.width === box.width && previous.height === box.height ? previous : { top: box.top, left: box.left, width: box.width, height: box.height });
      frame = requestAnimationFrame(measure);
    };
    frame = requestAnimationFrame(measure);
    return () => cancelAnimationFrame(frame);
  }, [step.selector, index, pinyin]);

  useLayoutEffect(() => {
    const card = cardRef.current;
    if (!card) return;
    const { offsetWidth: width, offsetHeight: height } = card;
    setCardSize(previous => previous.width === width && previous.height === height ? previous : { width, height });
  }, [index, rect]);

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  useEffect(() => { cardRef.current?.querySelector('.studio-tour-next')?.focus({ preventScroll: true }); }, [index]);
  useEffect(() => {
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = overflow; };
  }, []);

  const handleKeys = event => {
    if (event.key === 'ArrowRight') go(1);
    else if (event.key === 'ArrowLeft') go(-1);
  };

  const viewportWidth = window.innerWidth;
  const viewportHeight = window.innerHeight;
  const hole = rect && {
    top: Math.max(4, rect.top - PAD),
    left: Math.max(4, rect.left - PAD),
    width: Math.min(rect.width + PAD * 2, viewportWidth - 8),
    height: Math.min(rect.height + PAD * 2, viewportHeight - 8),
  };
  // Place the tip below the spotlight, else above it, else pinned to the bottom of the screen.
  let cardStyle = { left: 0, right: 0, bottom: 16, marginInline: 'auto' };
  if (hole && viewportWidth > 600) {
    const left = Math.min(Math.max(16, hole.left), viewportWidth - cardSize.width - 16);
    if (hole.top + hole.height + 16 + cardSize.height < viewportHeight) cardStyle = { left, top: hole.top + hole.height + 16 };
    else if (hole.top - 16 - cardSize.height > 0) cardStyle = { left, top: hole.top - 16 - cardSize.height };
    else {
      // Beside the spotlight, vertically centred on it.
      const top = Math.min(Math.max(16, hole.top + hole.height / 2 - cardSize.height / 2), viewportHeight - cardSize.height - 16);
      if (hole.left + hole.width + 16 + cardSize.width < viewportWidth) cardStyle = { left: hole.left + hole.width + 16, top };
      else if (hole.left - 16 - cardSize.width > 0) cardStyle = { left: hole.left - 16 - cardSize.width, top };
    }
  }

  return <dialog ref={dialogRef} className="studio-tour" aria-labelledby="studio-tour-title" aria-describedby="studio-tour-tip" onKeyDown={handleKeys} onCancel={event => { event.preventDefault(); onClose(); }}>
    {hole ? <div className="studio-tour-spotlight" style={hole} aria-hidden="true" /> : <div className="studio-tour-dim" aria-hidden="true" />}
    <div className="studio-tour-card" ref={cardRef} style={cardStyle}>
      <div className="studio-tour-meta"><span className="studio-tour-step">{pinyin ? `Step ${index + 1} of ${steps.length}` : index === 0 ? 'Studio tour' : `Tool ${index} of ${steps.length - 1}`}</span><button className="studio-tour-skip" onClick={onClose}>Skip tour</button></div>
      <h2 id="studio-tour-title">{step.title}</h2>
      <p id="studio-tour-tip" aria-live="polite">{missing ? 'This part of the page couldn’t be found. You can continue to the next step.' : <><span className="studio-tour-tip-label">Tip</span>{step.tip}</>}</p>
      <div className="studio-tour-progress" aria-hidden="true">{steps.map((_, dot) => <span key={dot} className={dot === index ? 'is-current' : dot < index ? 'is-done' : ''} />)}</div>
      <div className="studio-tour-actions">
        <button className="studio-tour-back" onClick={() => go(-1)} disabled={index === 0}>Back</button>
        <button className="studio-tour-next" onClick={() => last ? onClose() : go(1)}>{last ? 'Finish tour' : !pinyin && index === 0 ? 'Start tour' : 'Next'}</button>
      </div>
    </div>
  </dialog>;
}
