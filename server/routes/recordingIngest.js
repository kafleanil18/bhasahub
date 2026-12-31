const express = require('express');
const rateLimit = require('express-rate-limit');
const RecordedSession = require('../models/RecordedSession');
const RecordingIngestKey = require('../models/RecordingIngestKey');
const { logActivity } = require('../utils/auditLog');
const { validDate, classDate, safeHttpsUrl, isVoovUrl, hashIngestKey, looksLikeIngestKey } = require('../utils/recordingInput');

// The VooV upload API: the superadmin's Mac sends a finished VooV cloud-recording link and it appears
// on the students' Recorded sessions calendar. It does only this one thing, and only with the upload
// key generated on Admin > Recorded sessions (sent as "Authorization: Bearer xa_rec_…").
// See docs/voov-recording-upload-api.md.
const router = express.Router();
router.use((_req, res, next) => { res.set('Cache-Control', 'no-store'); next(); });
router.use(rateLimit({ windowMs: 15 * 60 * 1000, limit: 60, standardHeaders: 'draft-7', legacyHeaders: false, message: { error: 'Too many uploads. Please wait a few minutes.' } }));

async function requireIngestKey(req, res, next) {
  const header = req.headers.authorization || '';
  const key = header.startsWith('Bearer ') ? header.slice(7).trim() : '';
  if (!looksLikeIngestKey(key)) return res.status(401).json({ error: 'A valid upload key is required' });
  try {
    // Looked up by hash: the key itself is never stored or compared in plain text.
    const saved = await RecordingIngestKey.findOneAndUpdate({ keyHash: hashIngestKey(key) }, { $set: { lastUsedAt: new Date() } }, { new: true }).lean();
    if (!saved) return res.status(401).json({ error: 'This upload key was revoked or replaced' });
    // Audit entries and new recordings are credited to the superadmin who made the key.
    req.user = { id: String(saved.createdBy), role: 'superadmin' };
    req.ingestKey = saved;
    next();
  } catch { res.status(500).json({ error: 'Could not check the upload key' }); }
}
router.use(requireIngestKey);

// GET /api/recorded-sessions/ingest/ping — lets the script check its key without uploading anything.
router.get('/ping', (req, res) => res.json({ ok: true, key: req.ingestKey.prefix, classDate: classDate() }));

function readUpload(body) {
  const fail = message => { const error = new Error(message); error.status = 400; throw error; };
  const url = safeHttpsUrl(body.videoUrl);
  if (!url) fail('videoUrl must be an HTTPS link');
  if (!isVoovUrl(url)) fail('videoUrl must be a VooV Meeting recording link (voovmeeting.com)');
  const sessionDate = body.sessionDate === undefined ? classDate() : body.sessionDate;
  if (!validDate(sessionDate)) fail('sessionDate must be a real date written YYYY-MM-DD');
  const text = (name, max) => {
    const value = body[name];
    if (value === undefined || value === null) return '';
    if (typeof value !== 'string' || value.trim().length > max) fail(`${name} must be text of up to ${max} characters`);
    return value.trim();
  };
  const title = text('title', 160) || `Live class – ${sessionDate}`;
  const externalId = text('externalId', 200);
  return { title, sessionDate, videoUrl: url.href, description: text('description', 3000), passcode: text('passcode', 64), ...(externalId ? { externalId } : {}) };
}

// POST /api/recorded-sessions/ingest — add one VooV recording for every live-class student.
// Sending the same link (or externalId) again returns the saved recording instead of adding a copy.
router.post('/', async (req, res) => {
  const input = readUpload(req.body || {});
  const duplicate = await RecordedSession.findOne(input.externalId ? { $or: [{ externalId: input.externalId }, { videoUrl: input.videoUrl }] } : { videoUrl: input.videoUrl }).lean();
  if (duplicate) return res.status(200).json({ created: false, session: duplicate });
  // One recording per class day: a different recording for a day that has one is refused, not lost silently.
  if (await RecordedSession.exists({ sessionDate: input.sessionDate })) return res.status(409).json({ error: `${input.sessionDate} already has a recording. Replace it on the admin page, or send another sessionDate.`, code: 'DAY_TAKEN' });
  let session;
  try {
    session = await RecordedSession.create({ ...input, audience: 'live-class', allowedStudents: [], source: 'api', createdBy: req.user.id });
  } catch (err) {
    // Two uploads of the same recording at once: the unique externalId keeps just one.
    if (err.code === 11000) return res.status(200).json({ created: false, session: await RecordedSession.findOne({ externalId: input.externalId }).lean() });
    throw err;
  }
  logActivity(req, { action: 'create', resourceType: 'recorded-session', resourceId: session._id, label: `${session.title} (VooV upload, all live-class students)` });
  res.status(201).json({ created: true, session });
});

router.use((err, _req, res, _next) => {
  if (err.status === 400) return res.status(400).json({ error: err.message });
  console.error('Recording upload error:', err);
  res.status(500).json({ error: 'Could not save the recording. Please try again.' });
});
module.exports = router;
