import DragonOrnament from '../components/DragonOrnament';
import './PinyinLandscape.css';

export default function PinyinLandscape() {
  return <div className="pinyin-landscape-wrap" aria-hidden="true">
    <div className="pinyin-landscape">
      <DragonOrnament />
    </div>
  </div>;
}
