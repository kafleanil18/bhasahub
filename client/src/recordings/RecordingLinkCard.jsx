import { useState } from 'react';

// One recording as a plain link: VooV plays its recordings on its own site, so students just open it.
export default function RecordingLinkCard({ session }) {
  const [copied, setCopied] = useState('');
  const copy = async (what, text) => {
    try { await navigator.clipboard.writeText(text); setCopied(what); }
    catch { setCopied('failed'); }
  };
  return <article className="recording-link-card">
    <h3>{session.title}</h3>
    {session.description && <p className="recording-description">{session.description}</p>}
    <a className="access-button is-primary recording-open" href={session.videoUrl} target="_blank" rel="noopener noreferrer">Open recording ↗</a>
    <p className="recording-url">{session.videoUrl}</p>
    {session.passcode && <p className="recording-passcode">Passcode <code>{session.passcode}</code></p>}
    <div className="recording-row-actions">
      <button type="button" className="access-link" onClick={() => void copy('link', session.videoUrl)}>Copy link</button>
      {session.passcode && <button type="button" className="access-link" onClick={() => void copy('passcode', session.passcode)}>Copy passcode</button>}
    </div>
    <p className="recording-help" role="status">{copied === 'failed' ? 'Could not copy. Select the link above and copy it.' : copied ? `Copied the ${copied}.` : ''}</p>
  </article>;
}
