import { useEffect, useRef, useState } from 'react';
import { apiFetch } from '../lib/apiClient';

function waitForIce(peer) {
  if (peer.iceGatheringState === 'complete') return Promise.resolve();
  return new Promise(resolve => {
    const done = () => { peer.removeEventListener('icegatheringstatechange', check); clearTimeout(timer); resolve(); };
    const check = () => { if (peer.iceGatheringState === 'complete') done(); };
    const timer = setTimeout(done, 5000);
    peer.addEventListener('icegatheringstatechange', check);
  });
}

export default function RealtimeConversation({ lesson, level, onClose }) {
  const [state, setState] = useState('idle');
  const [error, setError] = useState('');
  const [muted, setMuted] = useState(false);
  const [turns, setTurns] = useState([]);
  const peerRef = useRef(null);
  const streamRef = useRef(null);
  const audioRef = useRef(null);
  const runRef = useRef(0);
  const timeLimitRef = useRef(null);

  const closeMedia = () => {
    clearTimeout(timeLimitRef.current);
    peerRef.current?.close();
    peerRef.current = null;
    streamRef.current?.getTracks().forEach(track => track.stop());
    streamRef.current = null;
    if (audioRef.current) audioRef.current.srcObject = null;
  };
  useEffect(() => () => { runRef.current += 1; closeMedia(); }, []);

  const end = () => {
    runRef.current += 1;
    closeMedia();
    setMuted(false);
    setState('idle');
  };

  const start = async () => {
    const run = ++runRef.current;
    setError('');
    setTurns([]);
    setState('connecting');
    try {
      if (!navigator.mediaDevices?.getUserMedia || !window.RTCPeerConnection) {
        throw new Error('This browser does not support live microphone conversations.');
      }
      const stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } });
      if (run !== runRef.current) { stream.getTracks().forEach(track => track.stop()); return; }
      streamRef.current = stream;
      const peer = new RTCPeerConnection();
      peerRef.current = peer;
      peer.ontrack = event => { if (audioRef.current) audioRef.current.srcObject = event.streams[0]; };
      peer.onconnectionstatechange = () => {
        if (run !== runRef.current) return;
        if (peer.connectionState === 'connected') setState('connected');
        if (peer.connectionState === 'failed' || peer.connectionState === 'disconnected') {
          setError('The voice connection ended. You can start again.');
          end();
        }
      };
      stream.getTracks().forEach(track => peer.addTrack(track, stream));
      const channel = peer.createDataChannel('oai-events');
      channel.onmessage = event => {
        let data;
        try { data = JSON.parse(event.data); } catch { return; }
        if (data.type === 'error') {
          setError(data.error?.message || 'The voice session reported an error.');
          return;
        }
        const isLearner = data.type === 'conversation.item.input_audio_transcription.completed';
        const isTutor = data.type === 'response.output_audio_transcript.done';
        if (!isLearner && !isTutor) return;
        const text = data.transcript?.trim();
        if (!text) return;
        const id = data.item_id || data.event_id;
        setTurns(previous => previous.some(turn => turn.id === id)
          ? previous.map(turn => turn.id === id ? { ...turn, text } : turn)
          : [...previous, { id, speaker: isLearner ? 'You' : 'Tutor', text }]);
      };
      const offer = await peer.createOffer();
      await peer.setLocalDescription(offer);
      await waitForIce(peer);
      if (run !== runRef.current) return;
      const response = await apiFetch('/api/realtime-practice/session', {
        method: 'POST',
        json: { sdp: peer.localDescription.sdp, topic: lesson.topic, level },
        timeout: 30000,
      });
      if (!response.ok) {
        const detail = await response.json().catch(() => null);
        throw new Error(detail?.error || 'Could not start live speaking practice.');
      }
      const sdp = await response.text();
      if (run !== runRef.current) return;
      await peer.setRemoteDescription({ type: 'answer', sdp });
      timeLimitRef.current = setTimeout(() => {
        if (run === runRef.current) {
          setError('This practice session reached its 10 minute limit. Start another when you are ready.');
          end();
        }
      }, 10 * 60 * 1000);
    } catch (cause) {
      if (run !== runRef.current) return;
      closeMedia();
      setState('idle');
      setError(cause.name === 'NotAllowedError' ? 'Allow microphone access to start speaking practice.' : cause.message || 'Could not start speaking practice.');
    }
  };

  const toggleMute = () => {
    const next = !muted;
    streamRef.current?.getAudioTracks().forEach(track => { track.enabled = !next; });
    setMuted(next);
  };

  return <section className="cp-live" aria-label="Live speaking practice">
    <div className="cp-live-head">
      <div><p className="cp-eyebrow">LIVE SPEAKING PRACTICE</p><h2 id="cp-title">Talk about {lesson.topic.toLowerCase()}</h2></div>
      <button type="button" className="cp-live-close" onClick={() => { end(); onClose(); }} aria-label="Close live practice">×</button>
    </div>
    <p className="cp-live-intro">Speak with an AI Mandarin tutor. Try short sentences; ask for help in English when you need it.</p>
    <p className="cp-live-disclosure">The tutor's voice is AI generated. Your microphone audio is sent to OpenAI during this session.</p>
    <audio ref={audioRef} autoPlay playsInline />
    <div className="cp-live-actions">
      {state === 'idle' ? <button type="button" className="cp-primary" onClick={start}>Start speaking</button>
        : <><span className="cp-live-state" role="status">{state === 'connecting' ? 'Connecting…' : muted ? 'Microphone muted' : 'Listening…'}</span>
          <button type="button" className="cp-secondary" onClick={toggleMute} disabled={state !== 'connected'}>{muted ? 'Unmute' : 'Mute'}</button>
          <button type="button" className="cp-secondary" onClick={end}>End conversation</button></>}
    </div>
    {error && <p className="cp-live-error" role="alert">{error}</p>}
    {turns.length > 0 && <ol className="cp-live-transcript" aria-label="Conversation transcript">
      {turns.map(turn => <li key={turn.id}><strong>{turn.speaker}</strong><span lang={turn.speaker === 'Tutor' ? 'zh-CN' : undefined}>{turn.text}</span></li>)}
    </ol>}
  </section>;
}
