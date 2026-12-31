const { test } = require('node:test');
const assert = require('node:assert/strict');
const express = require('express');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const RecordedSession = require('../models/RecordedSession');
const AuditLog = require('../models/AuditLog');
const PlanRequest = require('../models/PlanRequest');
const ids = { boss: '111111111111111111111111', helper: '222222222222222222222222', learner: '333333333333333333333333', other: '444444444444444444444444', session: '555555555555555555555555' };

async function withServer(run) {
  const saved = [];
  const stub = (object, key, value) => { saved.push(() => { object[key] = value; }); object[key] = value; };
  const secret = process.env.JWT_SECRET;
  process.env.JWT_SECRET = 'recording-test';
  let rows = [];
  const roles = { [ids.boss]: 'superadmin', [ids.helper]: 'admin', [ids.learner]: 'student', [ids.other]: 'student' };
  // Students are in live classes unless a test says otherwise (see utils/liveClassAccess.js).
  const joined = new Set([ids.learner, ids.other]);
  const paid = [];
  const seenAt = {};
  stub(User, 'findById', id => ({ select: () => { const user = { _id: id, role: roles[id], liveClassAccess: joined.has(id), recordingsSeenAt: seenAt[id] || null }; const found = Promise.resolve(user); found.lean = async () => user; return found; } }));
  stub(PlanRequest, 'find', filter => ({ select() { return this; }, lean: async () => paid.filter(row => row.user === filter.user) }));
  stub(User, 'countDocuments', async filter => filter._id.$in.filter(id => roles[id] === 'student').length);
  stub(User, 'updateOne', async (filter, update) => { seenAt[filter._id] = update.$set.recordingsSeenAt; return {}; });
  stub(User, 'find', () => ({ select() { return this; }, sort() { return this; }, lean: async () => [{ _id: ids.learner, name: 'Sita' }, { _id: ids.other, name: 'Ram' }] }));
  const query = (filter = {}, one = false) => {
    let fields;
    return { select(value) { fields = value.split(' '); return this; }, sort() { return this; }, lean: async () => {
      const visible = row => !filter.$or || filter.$or.some(rule => rule.audience ? row.audience === rule.audience : row.allowedStudents.includes(rule.allowedStudents));
      const matches = rows.filter(row => (!filter._id || row._id === filter._id) && visible(row) && (!filter.sessionDate || row.sessionDate === filter.sessionDate));
      const result = matches.map(row => fields ? Object.fromEntries(['_id', ...fields].map(key => [key, row[key]])) : { ...row });
      return one ? result[0] || null : result;
    } };
  };
  stub(RecordedSession, 'find', filter => query(filter));
  stub(RecordedSession, 'findOne', filter => query(filter, true));
  const visibleRow = (row, filter) => !filter.$or || filter.$or.some(rule => rule.audience ? row.audience === rule.audience : row.allowedStudents.includes(rule.allowedStudents));
  stub(RecordedSession, 'exists', async filter => rows.some(row => row.sessionDate === filter.sessionDate && (!filter._id || row._id !== filter._id.$ne)) ? { _id: 'x' } : null);
  stub(RecordedSession, 'countDocuments', async filter => rows.filter(row => visibleRow(row, filter) && (!filter.createdAt || row.createdAt > filter.createdAt.$gt)).length);
  stub(RecordedSession, 'create', async data => { const row = { ...data, _id: data._id || ids.session, createdAt: new Date() }; rows.push(row); return row; });
  stub(RecordedSession, 'findByIdAndUpdate', async (id, update) => { const row = rows.find(item => item._id === id); if (!row) return null; Object.assign(row, update.$set); return row; });
  stub(RecordedSession, 'findByIdAndDelete', async id => { const row = rows.find(item => item._id === id); rows = rows.filter(item => item._id !== id); return row || null; });
  stub(AuditLog, 'create', async () => ({}));
  const app = express(); app.use(express.json()); app.use('/api/recorded-sessions', require('../routes/recordedSessions'));
  const server = app.listen(0, '127.0.0.1');
  await new Promise(resolve => server.once('listening', resolve));
  const request = (path = '', who = 'boss', method = 'GET', body) => fetch(`http://127.0.0.1:${server.address().port}/api/recorded-sessions${path}`, {
    method, headers: { 'Content-Type': 'application/json', ...(who ? { Authorization: `Bearer ${jwt.sign({ id: ids[who] }, process.env.JWT_SECRET)}` } : {}) }, ...(body ? { body: JSON.stringify(body) } : {}),
  });
  try { await run(request, { joined, paid }); }
  finally { server.closeAllConnections(); await new Promise(resolve => server.close(resolve)); saved.reverse().forEach(restore => restore()); if (secret === undefined) delete process.env.JWT_SECRET; else process.env.JWT_SECRET = secret; }
}
const input = { title: 'Greetings & People', description: 'Review the class', sessionDate: '2026-11-28', videoUrl: 'https://example.com/lesson.mp4', allowedStudents: [ids.learner] };

test('only superadmin can manage recordings or see the student roster', () => withServer(async request => {
  assert.equal((await request('', null)).status, 401);
  for (const role of ['learner', 'helper']) {
    for (const [path, method] of [['', 'GET'], ['/students', 'GET'], ['', 'POST'], [`/${ids.session}`, 'PUT'], [`/${ids.session}`, 'DELETE']]) {
      assert.equal((await request(path, role, method, method === 'GET' ? undefined : input)).status, 403);
    }
  }
}));

test('selected students alone can find and watch a session; revocation and deletion take effect', () => withServer(async request => {
  assert.equal((await request('', 'boss', 'POST', input)).status, 201);
  const own = await request('/mine?date=2026-11-28', 'learner');
  assert.equal(own.headers.get('cache-control'), 'no-store');
  const list = await own.json(); assert.equal(list.length, 1);
  // Students get the link itself to open, but never the list of who else can watch.
  assert.equal(list[0].videoUrl, input.videoUrl); assert.equal(list[0].allowedStudents, undefined); assert.equal(list[0].audience, undefined);
  assert.equal((await (await request('/mine?date=2026-11-27', 'learner')).json()).length, 0);
  assert.equal((await (await request('/mine', 'other')).json()).length, 0);
  assert.equal((await request(`/${ids.session}/watch`, 'other')).status, 404);
  assert.equal((await request(`/${ids.session}/watch`, 'helper')).status, 403);
  assert.equal((await (await request(`/${ids.session}/watch`, 'learner')).json()).videoUrl, input.videoUrl);
  assert.equal((await request(`/${ids.session}`, 'boss', 'PUT', { ...input, allowedStudents: [ids.other] })).status, 200);
  assert.equal((await request(`/${ids.session}/watch`, 'learner')).status, 404);
  assert.equal((await request(`/${ids.session}/watch`, 'other')).status, 200);
  assert.equal((await request(`/${ids.session}`, 'boss', 'PUT', { ...input, allowedStudents: [] })).status, 200);
  assert.equal((await request(`/${ids.session}/watch`, 'other')).status, 404);
  assert.equal((await request(`/${ids.session}`, 'boss', 'DELETE')).status, 200);
  assert.equal((await (await request()).json()).length, 0);
}));

test('invalid dates, unsafe URLs and nonstudent recipients are rejected', () => withServer(async request => {
  for (const changes of [{ title: '' }, { sessionDate: '2026-02-30' }, { sessionDate: '2026-13-01' }, { videoUrl: 'javascript:alert(1)' }, { videoUrl: 'http://example.com/video' }, { videoUrl: 'https://user:password@example.com/video' }, { allowedStudents: [ids.helper] }, { allowedStudents: ['bad'] }, { allowedStudents: 'all' }, { description: 123 }]) {
    assert.equal((await request('', 'boss', 'POST', { ...input, ...changes })).status, 400, JSON.stringify(changes));
  }
  assert.equal((await request('/mine?date=bad', 'learner')).status, 400);
  assert.equal((await request('/bad/watch', 'learner')).status, 404);
}));

test('recordings are only for students in live classes: paid at checkout or marked joined', () => withServer(async (request, { joined, paid }) => {
  assert.equal((await request('', 'boss', 'POST', input)).status, 201);
  joined.delete(ids.learner);
  const access = await (await request('/access', 'learner')).json();
  assert.equal(access.allowed, false);
  const mine = await request('/mine', 'learner');
  assert.equal(mine.status, 403);
  assert.equal((await mine.json()).code, 'RECORDED_LOCKED');
  assert.equal((await request(`/${ids.session}/watch`, 'learner')).status, 403);

  // Live classes paid at checkout open it while the plan length runs.
  paid.push({ user: ids.learner, liveClass: true, status: 'approved', reviewedAt: new Date(Date.now() - 5 * 86400000), days: 30 });
  assert.equal((await (await request('/access', 'learner')).json()).allowed, true);
  assert.equal((await request('/mine', 'learner')).status, 200);
  paid[0].reviewedAt = new Date(Date.now() - 40 * 86400000);
  assert.equal((await (await request('/access', 'learner')).json()).allowed, false, 'it closes when the paid period ends');

  joined.add(ids.learner);
  assert.deepEqual(await (await request('/access', 'learner')).json(), { allowed: true, granted: true, paidUntil: null, unseen: 1 });
  assert.equal((await request('/access', 'helper')).status, 403);
}));

test('a live-class recording reaches every live-class student without picking names', () => withServer(async (request, { joined }) => {
  assert.equal((await request('', 'boss', 'POST', { ...input, audience: 'live-class', allowedStudents: [], passcode: ' 1234 ' })).status, 201);
  const [row] = await (await request('/mine', 'other')).json();
  assert.equal(row.videoUrl, input.videoUrl);
  assert.equal(row.passcode, '1234');
  joined.delete(ids.other);
  assert.equal((await request('/mine', 'other')).status, 403, 'still only for students in live classes');
  for (const changes of [{ audience: 'everyone' }, { passcode: 'x'.repeat(65) }, { passcode: 5 }]) {
    assert.equal((await request('', 'boss', 'POST', { ...input, ...changes })).status, 400, JSON.stringify(changes));
  }
}));

test('the header counts recordings added since the student last opened the page', () => withServer(async (request, { joined }) => {
  assert.equal((await (await request('/access', 'learner')).json()).unseen, 0);
  assert.equal((await request('', 'boss', 'POST', input)).status, 201);
  assert.equal((await (await request('/access', 'learner')).json()).unseen, 1, 'never opened, so it is new');
  assert.equal((await (await request('/access', 'other')).json()).unseen, 0, 'not shared with this student');
  assert.equal((await request('/seen', 'learner', 'POST')).status, 200);
  assert.equal((await (await request('/access', 'learner')).json()).unseen, 0, 'opening the page clears it');
  await new Promise(resolve => setTimeout(resolve, 5));
  assert.equal((await request('', 'boss', 'POST', { ...input, _id: '666666666666666666666666', sessionDate: '2026-11-29', audience: 'live-class', allowedStudents: [] })).status, 201);
  assert.equal((await (await request('/access', 'learner')).json()).unseen, 1, 'a newer recording lights it up again');
  assert.equal((await (await request('/access', 'other')).json()).unseen, 1);
  joined.delete(ids.other);
  assert.equal((await (await request('/access', 'other')).json()).unseen, 0, 'nothing is new when the page is locked');
  assert.equal((await request('/seen', 'other', 'POST')).status, 403);
  assert.equal((await request('/seen', 'boss', 'POST')).status, 403);
}));

test('one recording per class day: a second one for the same day is refused', () => withServer(async request => {
  assert.equal((await request('', 'boss', 'POST', input)).status, 201);
  const second = await request('', 'boss', 'POST', { ...input, title: 'Evening class' });
  assert.equal(second.status, 409);
  assert.equal((await second.json()).code, 'DAY_TAKEN');
  assert.equal((await request(`/${ids.session}`, 'boss', 'PUT', { ...input, title: 'Renamed' })).status, 200, 'editing the day’s own recording is fine');
}));
