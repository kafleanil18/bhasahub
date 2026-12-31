import { useState } from 'react';
import AccessDialog from '../admin/subscriptions/AccessDialog';
import { localDate } from './recordingMedia';

export default function RecordingForm({ session, initialDate, students, busy, error, onSave, onClose }) {
  const [form, setForm] = useState(() => ({
    title: session?.title || '', sessionDate: session?.sessionDate || initialDate || localDate(), videoUrl: session?.videoUrl || '',
    passcode: session?.passcode || '', description: session?.description || '',
    // New recordings go to the whole live class; older ones saved before this choice existed were per-student.
    audience: session ? session.audience || 'selected' : 'live-class',
    allowedStudents: (session?.allowedStudents || []).filter(id => students.some(student => student._id === id)),
  }));
  const [query, setQuery] = useState('');
  const update = (key, value) => setForm(previous => ({ ...previous, [key]: value }));
  const visible = students.filter(student => `${student.name} ${student.email}`.toLowerCase().includes(query.trim().toLowerCase()));
  const toggle = id => update('allowedStudents', form.allowedStudents.includes(id) ? form.allowedStudents.filter(value => value !== id) : [...form.allowedStudents, id]);
  const submit = event => {
    event.preventDefault();
    onSave({ ...form, videoUrl: form.videoUrl.trim(), allowedStudents: form.audience === 'selected' ? form.allowedStudents : [] });
  };
  return <AccessDialog title={session ? 'Edit recorded session' : 'Add recorded session'} description="Paste the VooV recording link, pick the class date and who can watch." busy={busy} onClose={onClose}>
    <form className="recording-form" onSubmit={submit}>
      <fieldset disabled={busy} className="recording-form-fields">
        <label>Recording link<input required type="url" maxLength={2048} value={form.videoUrl} onChange={event => update('videoUrl', event.target.value)} placeholder="https://voovmeeting.com/v2/cloud-record/share?id=…" aria-describedby="recording-link-help" /></label>
        <p id="recording-link-help" className="recording-help">In VooV, open Recordings, choose the cloud recording, click Share and copy the link (it looks like https://meeting.tencent.com/crm/…). Students watch it right here on Xiao Ao. YouTube, Vimeo and Google Drive links play here too. One recording per class day.</p>
        <label>Passcode <span className="recording-optional">(optional, if the VooV share link has one)</span><input maxLength={64} value={form.passcode} onChange={event => update('passcode', event.target.value)} autoComplete="off" /></label>
        <label>Session title<input required maxLength={160} value={form.title} onChange={event => update('title', event.target.value)} placeholder="e.g. HSK 1 · Greetings & People" /></label>
        <label>Class date<input required type="date" value={form.sessionDate} onChange={event => update('sessionDate', event.target.value)} /></label>
        <label>Description <span className="recording-optional">(optional)</span><textarea rows={3} maxLength={3000} value={form.description} onChange={event => update('description', event.target.value)} /></label>
        <fieldset className="recording-students"><legend>Who can watch?</legend>
          <label className="recording-radio"><input type="radio" name="audience" checked={form.audience === 'live-class'} onChange={() => update('audience', 'live-class')} /><span><strong>All live-class students</strong><small>Everyone with live class access, including students who join later.</small></span></label>
          <label className="recording-radio"><input type="radio" name="audience" checked={form.audience === 'selected'} onChange={() => update('audience', 'selected')} /><span><strong>Only students I choose</strong><small>Leave everyone unchecked to keep this recording private.</small></span></label>
          {form.audience === 'selected' && <>
            <label>Search students<input type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Name or email" /></label>
            <div className="recording-selection-actions"><button type="button" className="access-link" onClick={() => update('allowedStudents', students.map(student => student._id))}>Select all current students</button><button type="button" className="access-link" onClick={() => update('allowedStudents', [])}>Clear selection</button></div>
            <p role="status">{form.allowedStudents.length} students selected</p>
            <div className="recording-student-list">{visible.map(student => <label key={student._id}><input type="checkbox" checked={form.allowedStudents.includes(student._id)} onChange={() => toggle(student._id)} /><span><strong>{student.name}</strong><small>{student.email}</small></span></label>)}{!visible.length && <p>{students.length ? 'No students match your search.' : 'No student accounts yet. You can save this recording privately.'}</p>}</div>
          </>}
        </fieldset>
      </fieldset>
      {error && <p className="access-feedback is-error" role="alert">{error}</p>}
      <div className="access-dialog-actions"><button type="button" className="access-button" disabled={busy} onClick={onClose}>Cancel</button><button className="access-button is-primary" disabled={busy}>{busy ? 'Saving…' : 'Save recording'}</button></div>
    </form>
  </AccessDialog>;
}
