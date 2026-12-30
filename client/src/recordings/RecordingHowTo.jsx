// Plain step-by-step help for the superadmin, closed until opened.
export default function RecordingHowTo() {
  return <details className="recording-howto">
    <summary>How to add recordings (step by step)</summary>
    <div className="recording-howto-body">
      <section>
        <h3>Way 1: Paste the link yourself</h3>
        <ol>
          <li>Finish the class in VooV and wait until VooV says the recording is ready.</li>
          <li>In VooV, open <strong>Recordings</strong>, pick the class and click <strong>Share</strong>. Copy the link, and the passcode if one is shown.</li>
          <li>Here, click the class day on the calendar.</li>
          <li>Paste the link, type a short title and add the passcode if there is one.</li>
          <li>Keep <strong>All live-class students</strong> ticked, or choose <strong>Only students I choose</strong> and tick names.</li>
          <li>Click <strong>Save recording</strong>. Students now see it on that day in their calendar.</li>
        </ol>
      </section>
      <section>
        <h3>Way 2: Automatic, from the class Mac</h3>
        <ol>
          <li>At the bottom of this page, click <strong>Make upload key</strong> and copy the key. It is shown only once.</li>
          <li>Put the key on the class Mac (whoever sets up the Mac will ask for it). Do not send it to anyone else.</li>
          <li>After each class, the recording appears here by itself, marked <strong>VooV upload</strong>, and all live-class students can see it.</li>
          <li>If you want, click <strong>Edit & access</strong> to change its title or who can watch.</li>
        </ol>
        <p className="recording-help">Lost the key, or shared it by mistake? Click <strong>Make a new key</strong>: the old one stops working at once. <strong>Turn off</strong> stops automatic uploads. The class Mac part is still being set up, so use Way 1 until then.</p>
      </section>
    </div>
  </details>;
}
