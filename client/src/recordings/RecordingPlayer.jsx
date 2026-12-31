import { useState } from 'react';
import { isPhoneBrowser, recordingEmbed } from './recordingMedia';
import { ExternalIcon, PlayIcon } from './recordingIcons';

// Plays a recording inside Xiao Ao. Links that can't be embedded fall back to opening in a new tab.
export default function RecordingPlayer({ session }) {
  const embed = recordingEmbed(session.videoUrl);
  const phoneTencent = embed?.provider === 'tencent' && isPhoneBrowser();
  const media = phoneTencent ? null : embed;
  const [copied, setCopied] = useState('');
  const copy = async (what, text) => {
    try { await navigator.clipboard.writeText(text); setCopied(what); }
    catch { setCopied('failed'); }
  };
  return <article className="recording-watch" aria-label={`Recording: ${session.title}`}>
    <div className="recording-watch-heading">
      <h3 tabIndex={-1}>{session.title}</h3>
      {session.passcode && <p className="recording-passcode">Passcode <code>{session.passcode}</code> <button type="button" className="access-link" onClick={() => void copy('passcode', session.passcode)}>Copy</button></p>}
    </div>
    {media?.type === 'page' && <iframe className="recording-frame is-page" src={media.src} title={`Recording: ${session.title}`} allow="autoplay; fullscreen; picture-in-picture; clipboard-write" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />}
    {media?.type === 'video-frame' && <iframe className="recording-frame is-video" src={media.src} title={`Recording: ${session.title}`} allow="autoplay; fullscreen; picture-in-picture; encrypted-media" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />}
    {media?.type === 'video' && <video className="recording-frame is-video" controls preload="metadata" src={media.src} aria-label={`Recording: ${session.title}`} />}
    {phoneTencent && <a className="recording-phone-play" href={session.videoUrl} target="_blank" rel="noopener noreferrer">
      <span className="recording-phone-play-icon"><PlayIcon /></span>
      <span><strong>Play recording</strong><small>Opens in Tencent Meeting’s player. Come back here when you’re done.</small></span>
    </a>}
    {!media && !phoneTencent && <p className="recording-help">This recording opens on its own website.</p>}
    {media?.provider === 'tencent' && <p className="recording-help">Press play on the video. {session.passcode ? 'If it asks for a passcode, use the one above. ' : ''}Use the full-screen button for a bigger view.</p>}
    {session.description && <p className="recording-description">{session.description}</p>}
    <div className="recording-row-actions">
      {!phoneTencent && <a className={`access-button${media ? '' : ' is-primary'}`} href={session.videoUrl} target="_blank" rel="noopener noreferrer">{media ? 'Not playing? Open in a new tab' : 'Open recording'}<ExternalIcon /></a>}
      <button type="button" className="access-link" onClick={() => void copy('link', session.videoUrl)}>Copy link</button>
    </div>
    <p className="recording-help" role="status">{copied === 'failed' ? 'Could not copy. Open the recording and copy the address instead.' : copied ? `Copied the ${copied}.` : ''}</p>
  </article>;
}
