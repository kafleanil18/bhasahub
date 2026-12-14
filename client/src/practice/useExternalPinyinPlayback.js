import { useCallback, useEffect, useRef, useState } from 'react';
import { pinyinExternalAudioForReading } from './pinyinExternalAudio';

export default function useExternalPinyinPlayback() {
  const audioRef = useRef(null);
  const [playingKey, setPlayingKey] = useState('');
  const [error, setError] = useState('');

  const stop = useCallback(() => {
    const audio = audioRef.current;
    if (audio) {
      audio.onplaying = audio.onended = audio.onerror = null;
      audio.pause();
      audioRef.current = null;
    }
    setPlayingKey('');
    setError('');
  }, []);
  useEffect(() => () => {
    const audio = audioRef.current;
    if (audio) { audio.onplaying = audio.onended = audio.onerror = null; audio.pause(); }
  }, []);

  const play = useCallback((reading, key = reading) => {
    const source = pinyinExternalAudioForReading(reading);
    stop();
    setError('');
    if (!source) { setError('No recording is available for this reading.'); return; }
    const audio = new Audio(source.url);
    audioRef.current = audio;
    audio.onplaying = () => { if (audioRef.current === audio) setPlayingKey(key); };
    audio.onended = () => { if (audioRef.current === audio) setPlayingKey(''); };
    audio.onerror = () => { if (audioRef.current === audio) { setPlayingKey(''); setError('Could not load the pronunciation. Check your connection.'); } };
    audio.play().catch(() => { if (audioRef.current === audio) { setPlayingKey(''); setError('Could not play the pronunciation. Try again.'); } });
  }, [stop]);

  return { play, stop, playingKey, error };
}
