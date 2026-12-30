import { useEffect, useState } from 'react';
import { apiJson, apiUrl } from '../lib/apiClient';
import AccessDialog from '../admin/subscriptions/AccessDialog';

const when = value => value ? new Intl.DateTimeFormat(undefined, { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(value)) : 'never';

// Automatic uploads: the key the superadmin's Mac script uses to send VooV recording links.
export default function RecordingUploadKey() {
  const [status, setStatus] = useState(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [newKey, setNewKey] = useState('');
  const [confirm, setConfirm] = useState(null);
  const [copied, setCopied] = useState(false);
  const endpoint = new URL(apiUrl('/api/recorded-sessions/ingest'), window.location.href).href;
  useEffect(() => {
    apiJson('/api/recorded-sessions/ingest-key', { timeout: 15000 }).then(setStatus).catch(err => setError(err.message));
  }, []);
  const run = async method => {
    setBusy(true); setError('');
    try {
      const result = await apiJson('/api/recorded-sessions/ingest-key', { method, timeout: 15000 });
      setStatus(result); setNewKey(result.key || ''); setCopied(false); setConfirm(null);
    } catch (err) { setError(err.message); }
    finally { setBusy(false); }
  };
  const copyKey = async () => { try { await navigator.clipboard.writeText(newKey); setCopied(true); } catch { setCopied(false); } };
  return <section className="recording-automation" aria-labelledby="recording-automation-title">
    <div>
      <h2 id="recording-automation-title">Automatic uploads from VooV</h2>
      <p className="recording-help">A script on the class Mac can send each finished VooV recording link here as soon as VooV has it. Those recordings go to all live-class students, and you can edit them like any other recording. This key works only for adding VooV recording links.</p>
      <p className="recording-help">Upload address: <code>{endpoint}</code></p>
      {error && <p className="access-feedback is-error" role="alert">{error}</p>}
      {!status ? !error && <p role="status">Checking the upload key…</p>
        : status.active ? <p>Key <code>{status.prefix}…</code> is active · made {when(status.createdAt)} · last used {when(status.lastUsedAt)}</p>
          : <p>No upload key yet. Automatic uploads are off.</p>}
      {newKey && <div className="recording-new-key" role="status">
        <p><strong>Copy this key into the Mac script now.</strong> It is shown only once; if you lose it, make a new one.</p>
        <code>{newKey}</code>
        <button type="button" className="access-button" onClick={() => void copyKey()}>{copied ? 'Copied' : 'Copy key'}</button>
      </div>}
    </div>
    <div className="recording-row-actions">
      <button type="button" className="access-button" disabled={busy || !status} onClick={() => status.active ? setConfirm('rotate') : void run('POST')}>{status?.active ? 'Make a new key' : 'Make upload key'}</button>
      {status?.active && <button type="button" className="access-link is-danger" disabled={busy} onClick={() => setConfirm('revoke')}>Turn off</button>}
    </div>
    {confirm && <AccessDialog title={confirm === 'rotate' ? 'Make a new upload key?' : 'Turn off automatic uploads?'} description={confirm === 'rotate' ? 'The current key stops working at once. Put the new key in the Mac script.' : 'The Mac script will be refused until you make a new key. Recordings already added stay.'} busy={busy} onClose={() => !busy && setConfirm(null)}>
      <div className="access-dialog-actions"><button className="access-button" disabled={busy} onClick={() => setConfirm(null)}>Cancel</button><button className={`access-button ${confirm === 'rotate' ? 'is-primary' : 'is-destructive'}`} disabled={busy} onClick={() => void run(confirm === 'rotate' ? 'POST' : 'DELETE')}>{busy ? 'Working…' : confirm === 'rotate' ? 'Make new key' : 'Turn off'}</button></div>
    </AccessDialog>}
  </section>;
}
