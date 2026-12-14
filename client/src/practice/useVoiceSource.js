import { useEffect, useState } from 'react';
import { mediaUrl } from '../utils/mediaUrl';
import { checkVoiceStatus, chosenSpeaker, naturalVoiceUrl, pinyinVoiceUrl } from './naturalVoice';

/*
 * The audio source for one item on pages that play through an <audio> element.
 * The AI voice comes first when it is set up: Chinese `text`, or one `pinyin` syllable
 * ({ syllable, tone }) when the voice can say single syllables. The teacher `recording`
 * is the backup, used when the AI voice is off or its clip fails to load.
 * Returns { src, ready, isAi, fallback }: call fallback() from onError; it returns true
 * when it switched to the recording, so the page can retry instead of showing an error.
 */
export default function useVoiceSource({ text = '', pinyin = null, recording = '', speed = 'normal' } = {}) {
  const [status, setStatus] = useState(null);
  const [failedSrc, setFailedSrc] = useState('');
  useEffect(() => { let live = true; checkVoiceStatus().then(value => { if (live) setStatus(value); }); return () => { live = false; }; }, []);

  const speaker = chosenSpeaker();
  let ai = '';
  if (status?.enabled) {
    if (pinyin?.syllable && pinyin?.tone && status.pinyin) ai = pinyinVoiceUrl(pinyin.syllable, pinyin.tone, { speaker, speed });
    else if (!pinyin && text.trim()) ai = naturalVoiceUrl(text, { speaker, speed });
  }
  const backup = recording ? mediaUrl(recording) : '';
  const src = ai && ai !== failedSrc ? ai : backup;
  const fallback = () => {
    if (src === ai && ai && backup) { setFailedSrc(ai); return true; }
    return false;
  };
  return { src, ready: status !== null, isAi: Boolean(ai) && src === ai, fallback };
}
