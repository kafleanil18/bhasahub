const express = require('express');
const { Types } = require('mongoose');
const RecordedSession = require('../models/RecordedSession');
const RecordingIngestKey = require('../models/RecordingIngestKey');
const User = require('../models/User');
const { requireAuth, requireSuperAdmin } = require('../middleware/auth');
const { logActivity } = require('../utils/auditLog');
const { liveClassStatus } = require('../utils/liveClassAccess');
const { AUDIENCES, validDate, safeHttpsUrl, newIngestKey, hashIngestKey } = require('../utils/recordingInput');

const router = express.Router();
router.use(requireAuth);
router.use((_req, res, next) => { res.set('Cache-Control', 'no-store'); next(); });
const validId = id => typeof id === 'string' && /^[a-f\d]{24}$/i.test(id) && Types.ObjectId.isValid(id);
// Students in live classes see every live-class recording, plus any shared with them by name.
const studentFields = 'title description sessionDate videoUrl passcode';
const visibleTo = userId => ({ $or: [{ audience: 'live-class' }, { allowedStudents: userId }] });
const studentOnly = (req, res, next) => req.user.role === 'student' ? next() : res.status(403).json({ error: 'Student access required' });

// Recordings are for students in live classes (paid at checkout, or marked joined by a super admin).
const LOCKED = { error: 'Recorded sessions are for students in live classes.', code: 'RECORDED_LOCKED' };
const liveClassOnly = async (req, res, next) => {
  try { return (await liveClassStatus(req.user.id)).allowed ? next() : res.status(403).json(LOCKED); }
  catch { return res.status(500).json({ error: 'Could not check your access' }); }
};

// GET /api/recorded-sessions/access — student: whether Recorded sessions is open to them, and
// `unseen`: how many recordings were added since they last opened the page (0 when locked).
router.get('/access', studentOnly, async (req, res) => {
  try {
    const [status, user] = await Promise.all([liveClassStatus(req.user.id), User.findById(req.user.id).select('recordingsSeenAt').lean()]);
    const since = user?.recordingsSeenAt;
    const unseen = status.allowed ? await RecordedSession.countDocuments({ ...visibleTo(req.user.id), ...(since ? { createdAt: { $gt: since } } : {}) }) : 0;
    res.json({ ...status, unseen });
  } catch { res.status(500).json({ error: 'Could not check your access' }); }
});

// POST /api/recorded-sessions/seen — student opened the page, so nothing is new any more.
router.post('/seen', studentOnly, liveClassOnly, async (req, res) => {
  await User.updateOne({ _id: req.user.id }, { $set: { recordingsSeenAt: new Date() } });
  res.json({ unseen: 0 });
});

router.get('/mine', studentOnly, liveClassOnly, async (req, res) => {
  if (req.query.date !== undefined && !validDate(req.query.date)) return res.status(400).json({ error: 'Choose a valid session date' });
  const filter = visibleTo(req.user.id);
  if (req.query.date) filter.sessionDate = req.query.date;
  const sessions = await RecordedSession.find(filter).select(studentFields).sort({ sessionDate: -1, createdAt: -1 }).lean();
  res.json(sessions);
});

// One recording, checked again for access (kept for links to a single session).
router.get('/:id/watch', studentOnly, liveClassOnly, async (req, res) => {
  if (!validId(req.params.id)) return res.status(404).json({ error: 'Recording not found or no longer shared with you' });
  const session = await RecordedSession.findOne({ _id: req.params.id, ...visibleTo(req.user.id) })
    .select(studentFields).lean();
  if (!session) return res.status(404).json({ error: 'Recording not found or no longer shared with you' });
  res.json(session);
});

router.use(requireSuperAdmin);
router.get('/students', async (_req, res) => {
  res.json(await User.find({ role: 'student' }).select('name email').sort({ name: 1 }).lean());
});
router.get('/', async (_req, res) => {
  res.json(await RecordedSession.find().sort({ sessionDate: -1, createdAt: -1 }).lean());
});

async function readInput(body) {
  const fail = message => { const error = new Error(message); error.status = 400; throw error; };
  if (typeof body.title !== 'string' || !body.title.trim() || body.title.trim().length > 160) fail('Enter a title of up to 160 characters');
  if (!validDate(body.sessionDate)) fail('Choose a valid session date');
  if (body.description !== undefined && (typeof body.description !== 'string' || body.description.length > 3000)) fail('Keep the description within 3,000 characters');
  const url = safeHttpsUrl(body.videoUrl);
  if (!url) fail('Enter a valid HTTPS video link');
  if (body.passcode !== undefined && (typeof body.passcode !== 'string' || body.passcode.trim().length > 64)) fail('Keep the passcode within 64 characters');
  const audience = body.audience === undefined ? 'selected' : body.audience;
  if (!AUDIENCES.includes(audience)) fail('Choose who can watch this recording');
  if (!Array.isArray(body.allowedStudents) || body.allowedStudents.some(id => !validId(id))) fail('Choose valid student accounts');
  const allowedStudents = [...new Set(body.allowedStudents)];
  if (allowedStudents.length) {
    const count = await User.countDocuments({ _id: { $in: allowedStudents }, role: 'student' });
    if (count !== allowedStudents.length) fail('Some selected students are no longer available. Refresh the student list.');
  }
  return { title: body.title.trim(), description: (body.description || '').trim(), sessionDate: body.sessionDate, videoUrl: url.href, passcode: (body.passcode || '').trim(), audience, allowedStudents };
}
const audienceLabel = input => input.audience === 'live-class' ? 'all live-class students' : `${input.allowedStudents.length} students`;

// The VooV upload script's key (see routes/recordingIngest.js). One key at a time; the key is shown once.
const keyStatus = key => key ? { active: true, prefix: key.prefix, createdAt: key.createdAt, lastUsedAt: key.lastUsedAt } : { active: false };
router.get('/ingest-key', async (_req, res) => {
  res.json(keyStatus(await RecordingIngestKey.findOne().sort({ createdAt: -1 }).lean()));
});
router.post('/ingest-key', async (req, res) => {
  const key = newIngestKey();
  await RecordingIngestKey.deleteMany({});
  const saved = await RecordingIngestKey.create({ keyHash: hashIngestKey(key), prefix: key.slice(0, 12), createdBy: req.user.id });
  logActivity(req, { action: 'create', resourceType: 'recording-ingest-key', resourceId: saved._id, label: `Upload key ${saved.prefix}…` });
  res.status(201).json({ ...keyStatus(saved), key });
});
router.delete('/ingest-key', async (req, res) => {
  const { deletedCount } = await RecordingIngestKey.deleteMany({});
  if (deletedCount) logActivity(req, { action: 'delete', resourceType: 'recording-ingest-key', label: 'Upload key revoked' });
  res.json({ active: false });
});

// One recording per class day (the current plan): a second one for the same day is refused.
const DAY_TAKEN = { error: 'This day already has a recording. Edit that one instead, or pick another day.', code: 'DAY_TAKEN' };
const dayTaken = (sessionDate, exceptId) => RecordedSession.exists({ sessionDate, ...(exceptId ? { _id: { $ne: exceptId } } : {}) });

router.post('/', async (req, res) => {
  const input = await readInput(req.body || {});
  if (await dayTaken(input.sessionDate)) return res.status(409).json(DAY_TAKEN);
  const session = await RecordedSession.create({ ...input, createdBy: req.user.id });
  logActivity(req, { action: 'create', resourceType: 'recorded-session', resourceId: session._id, label: `${session.title} (${audienceLabel(input)})` });
  res.status(201).json(session);
});
router.put('/:id', async (req, res) => {
  if (!validId(req.params.id)) return res.status(404).json({ error: 'Recording not found' });
  const input = await readInput(req.body || {});
  if (await dayTaken(input.sessionDate, req.params.id)) return res.status(409).json(DAY_TAKEN);
  const session = await RecordedSession.findByIdAndUpdate(req.params.id, { $set: input }, { new: true, runValidators: true });
  if (!session) return res.status(404).json({ error: 'Recording not found' });
  logActivity(req, { action: 'update', resourceType: 'recorded-session', resourceId: session._id, label: `${session.title} (${audienceLabel(input)})` });
  res.json(session);
});
router.delete('/:id', async (req, res) => {
  if (!validId(req.params.id)) return res.status(404).json({ error: 'Recording not found' });
  const session = await RecordedSession.findByIdAndDelete(req.params.id);
  if (!session) return res.status(404).json({ error: 'Recording not found' });
  logActivity(req, { action: 'delete', resourceType: 'recorded-session', resourceId: session._id, label: session.title });
  res.json({ message: 'Recording removed' });
});
router.use((err, _req, res, _next) => {
  if (err.status === 400) return res.status(400).json({ error: err.message });
  console.error('Recorded sessions error:', err);
  res.status(500).json({ error: 'Could not load or save recorded sessions. Please try again.' });
});
module.exports = router;
