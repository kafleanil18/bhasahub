import './DragonOrnament.css';

export default function DragonOrnament({ className = '' }) {
  return <img
    className={`dragon-ornament ${className}`}
    src="/images/dragon-ornament.webp"
    alt=""
    aria-hidden="true"
    draggable={false}
    decoding="async"
  />;
}
