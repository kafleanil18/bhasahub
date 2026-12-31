const { test } = require('node:test');
const assert = require('node:assert/strict');
const express = require('express');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const RecordedSession = require('../models/RecordedSession');
const RecordingIngestKey = require('../models/RecordingIngestKey');
const AuditLog = require('../models/AuditLog');
const { classDate } = require('../utils/recordingInput');
const ids = { boss: '111111111111111111111111', helper: '222222222222222222222222', learner: '333333333333333333333333' };
const VOOV = 'https://voovmeeting.com/v2/cloud-record/share?id=abc123&from=3';

async function withServer(run) {
  const saved = [];
  const stub = (object, key, value) => { saved.push(() => { object[key] = value; }); object[key] = value; };
  const secret = process.env.JWT_SECRET;
  process.env.JWT_SECRET = 'ingest-test';
  const roles = { [ids.boss]: 'superadmin', [ids.helper]: 'admin', [ids.learner]: 'student' };
  let keys = [];
  const rows = [];
  stub(User, 'findById', id => ({ select: () => Promise.resolve({ _id: id, role: roles[id] }) }));
  const lean = value => ({ lean: async () => value, sort() { return this; } });
  const sameRow = (row, filter) => Object.entries(filter).every(([key, value]) => key === '$or' ? value.some(rule => sameRow(row, rule)) : row[key] === value);
  stub(RecordingIngestKey, 'findOne', () => ({ sort() { return this; }, lean: async () => keys.at(-1) || null }));
  stub(RecordingIngestKey, 'deleteMany', async () => { const deletedCount = keys.length; keys = []; return { deletedCount }; });
  stub(RecordingIngestKey, 'create', async data => { const row = { ...data, _id: `key${keys.length}`, createdAt: new Date(), lastUsedAt: null }; keys.push(row); return row; });
  stub(RecordingIngestKey, 'findOneAndUpdate', (filter, update) => { const row = keys.find(key => key.keyHash === filter.keyHash); if (row) Object.assign(row, update.$set); return lean(row || null); });
  stub(RecordedSession, 'findOne', filter => lean(rows.find(row => sameRow(row, filter)) || null));
  stub(RecordedSession, 'exists', async filter => rows.some(row => row.sessionDate === filter.sessionDate) ? { _id: 'x' } : null);
  stub(RecordedSession, 'create', async data => { const row = { ...data, _id: `rec${rows.length}` }; rows.push(row); return row; });
  stub(AuditLog, 'create', async () => ({}));
  const app = express(); app.use(express.json());
  app.use('/api/recorded-sessions/ingest', require('../routes/recordingIngest'));
  app.use('/api/recorded-sessions', require('../routes/recordedSessions'));
  const server = app.listen(0, '127.0.0.1');
  await new Promise(resolve => server.once('listening', resolve));
  const base = `http://127.0.0.1:${server.address().port}/api/recorded-sessions`;
  const asUser = (path, who, method = 'GET') => fetch(`${base}${path}`, { method, headers: { Authorization: `Bearer ${jwt.sign({ id: ids[who] }, process.env.JWT_SECRET)}` } });
  const upload = (key, body, method = 'POST', path = '') => fetch(`${base}/ingest${path}`, { method, headers: { 'Content-Type': 'application/json', ...(key ? { Authorization: `Bearer ${key}` } : {}) }, ...(body ? { body: JSON.stringify(body) } : {}) });
  try { await run({ asUser, upload, rows, keys: () => keys }); }
  finally { server.closeAllConnections(); await new Promise(resolve => server.close(resolve)); saved.reverse().forEach(restore => restore()); if (secret === undefined) delete process.env.JWT_SECRET; else process.env.JWT_SECRET = secret; }
}

test('only the superadmin can make, see or revoke the upload key; only its hash is stored', () => withServer(async ({ asUser, keys }) => {
  for (const who of ['helper', 'learner']) {
    for (const method of ['GET', 'POST', 'DELETE']) assert.equal((await asUser('/ingest-key', who, method)).status, 403);
  }
  assert.deepEqual(await (await asUser('/ingest-key', 'boss')).json(), { active: false });
  const made = await (await asUser('/ingest-key', 'boss', 'POST')).json();
  assert.match(made.key, /^xa_rec_[\w-]{40,}$/);
  assert.equal(keys().length, 1);
  assert.notEqual(keys()[0].keyHash, made.key);
  assert.ok(!JSON.stringify(keys()).includes(made.key), 'the plain key is not saved');
  const status = await (await asUser('/ingest-key', 'boss')).json();
  assert.equal(status.active, true); assert.equal(status.key, undefined, 'the key is shown only once');
  assert.equal((await asUser('/ingest-key', 'boss', 'DELETE')).status, 200);
  assert.equal(keys().length, 0);
}));

test('the upload API needs the current key; a replaced or revoked key stops working', () => withServer(async ({ asUser, upload }) => {
  assert.equal((await upload(null, { videoUrl: VOOV })).status, 401);
  assert.equal((await upload('xa_rec_not-a-real-key-but-long-enough-000000', { videoUrl: VOOV })).status, 401);
  const studentToken = jwt.sign({ id: ids.boss }, process.env.JWT_SECRET);
  assert.equal((await upload(studentToken, { videoUrl: VOOV })).status, 401, 'a sign-in token is not an upload key');
  const first = (await (await asUser('/ingest-key', 'boss', 'POST')).json()).key;
  const ping = await (await upload(first, null, 'GET', '/ping')).json();
  assert.equal(ping.ok, true);
  const second = (await (await asUser('/ingest-key', 'boss', 'POST')).json()).key;
  assert.equal((await upload(first, { videoUrl: VOOV })).status, 401, 'making a new key replaces the old one');
  assert.equal((await upload(second, null, 'GET', '/ping')).status, 200);
  await asUser('/ingest-key', 'boss', 'DELETE');
  assert.equal((await upload(second, null, 'GET', '/ping')).status, 401);
}));

test('uploads accept only VooV links, reach every live-class student, and are not added twice', () => withServer(async ({ asUser, upload, rows }) => {
  const key = (await (await asUser('/ingest-key', 'boss', 'POST')).json()).key;
  for (const body of [{}, { videoUrl: 'https://youtube.com/watch?v=abcdefghijk' }, { videoUrl: 'http://voovmeeting.com/x' }, { videoUrl: 'https://voovmeeting.com.evil.com/x' }, { videoUrl: VOOV, sessionDate: '2026-02-30' }, { videoUrl: VOOV, title: 5 }, { videoUrl: VOOV, passcode: 'x'.repeat(65) }]) {
    assert.equal((await upload(key, body)).status, 400, JSON.stringify(body));
  }
  const res = await upload(key, { videoUrl: VOOV, passcode: '8890', externalId: 'voov-rec-1' });
  assert.equal(res.status, 201);
  const { session } = await res.json();
  assert.equal(session.audience, 'live-class'); assert.equal(session.source, 'api'); assert.equal(session.createdBy, ids.boss);
  assert.equal(session.sessionDate, classDate()); assert.equal(session.title, `Live class – ${classDate()}`); assert.equal(session.passcode, '8890');
  const again = await upload(key, { videoUrl: VOOV, externalId: 'voov-rec-1' });
  assert.equal(again.status, 200); assert.equal((await again.json()).created, false);
  assert.equal((await upload(key, { videoUrl: VOOV })).status, 200, 'the same link is matched too');
  assert.equal((await upload(key, { videoUrl: 'https://meeting.tencent.com/v2/cloud-record/share?id=zz', title: 'HSK 1 · Lesson 4', sessionDate: '2026-12-29' })).status, 201);
  const clash = await upload(key, { videoUrl: 'https://meeting.tencent.com/crm/OtherClass1', sessionDate: '2026-12-29' });
  assert.equal(clash.status, 409, 'a different recording for a day that has one is refused');
  assert.equal((await clash.json()).code, 'DAY_TAKEN');
  assert.equal(rows.length, 2);
}));
