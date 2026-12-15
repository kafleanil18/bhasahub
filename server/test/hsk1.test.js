const { test, afterEach } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const express = require('express');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const HskAttempt = require('../models/HskAttempt');
const PracticePaper = require('../models/PracticePaper');
const AuditLog = require('../models/AuditLog');
const paper = require('../data/hsk11226');
const h10901 = require('../data/hsk10901');
const h11221 = require('../data/hsk11221');
const h11112 = require('../data/hsk11112');
const { publicPaper, grade, result } = require('../utils/hsk11226');
// Independently transcribed from the PDF's printed answer key, A=0 and ✓=0.
const key = [1,1,1,0,0, 0,2,2,0,1, 3,0,4,1,5, 2,1,1,2,0, 0,1,0,0,1, 2,0,1,5,3, 2,3,1,0,4, 2,4,5,0,1];
// H10901_1.pdf page 14, independently transcribed; A=0 and ✓=0.
const h10901Key = [0,1,1,1,0, 0,0,2,0,2, 3,1,0,4,5, 1,1,2,2,1, 0,0,1,1,0, 3,5,2,0,1, 2,3,0,1,4, 5,1,4,0,2];
// H11221 printed answer sheet, transcribed independently of the paper definition.
const h11221Key = [1,0,1,1,0, 2,2,0,1,2, 5,1,4,3,0, 2,1,1,0,0, 1,0,0,1,0, 0,3,1,5,2, 3,1,2,4,0, 1,4,5,2,0];
// H11112答案.pdf, transcribed independently of the paper definition.
const h11112Key = [1,0,0,1,0, 1,0,2,1,2, 0,1,5,3,4, 2,1,0,0,2, 0,1,1,1,0, 1,3,0,2,5, 4,0,1,2,3, 1,0,5,2,4];

test('H11221 preserves the printed key, all eight examples, recreated pictures, and original audio', () => {
  const questions = h11221.groups.flatMap(group => group.questions);
  assert.equal(h11221.groups.length, 8);
  assert.ok(h11221.groups.every(group => group.questions.length === 5 && group.example));
  assert.deepEqual(questions.map(q => q.number), Array.from({ length: 40 }, (_, i) => i + 1));
  assert.deepEqual(questions.map(q => q.correctIndex), h11221Key);
  assert.ok(questions.slice(0, 20).every(q => q.listeningText));
  assert.ok(questions.slice(20).every(q => q.text && q.pinyin));
  assert.ok(questions.every(q => q.explanation));
  const images = [...h11221.groups, ...questions].flatMap(row => [row.image, row.exampleImage]).filter(Boolean);
  assert.equal(new Set(images).size, 20);
  for (const image of images) {
    assert.ok(image.startsWith('/hsk1/h11221/'));
    const data = fs.readFileSync(path.join(__dirname, '../../client/public', image));
    assert.ok(data.length > 1000, image);
    assert.equal(data.toString('ascii', 0, 4), 'RIFF', image);
    assert.equal(data.toString('ascii', 8, 12), 'WEBP', image);
  }
  const crypto = require('node:crypto');
  const audio = fs.readFileSync(path.join(__dirname, '../../client/public', h11221.audioUrl));
  assert.equal(audio.length, 6119040);
  assert.equal(h11221.listeningSeconds, 929);
  assert.equal(h11221.transferSeconds, 180);
  assert.equal(h11221.readingSeconds, 1020);
  assert.equal(crypto.createHash('sha256').update(audio).digest('hex'), '2775c6ab3dea70c63b995e3d1ffcc2084c11baf01c5d3f471c8faa397f9b7c46');
  const tools = require('../utils/hsk11226').createPaperTools(h11221);
  assert.deepEqual(tools.grade(h11221Key), { listening: 20, reading: 20, score: 40 });
  assert.deepEqual(tools.grade(Array(40).fill(null)), { listening: 0, reading: 0, score: 0 });
  const json = JSON.stringify(tools.publicPaper());
  for (const privateField of ['correctIndex', 'explanation', 'listeningText']) assert.ok(!json.includes(privateField));
});

test('H10901 preserves the printed key, picture choices, examples, and its own recording', () => {
  const questions = h10901.groups.flatMap(group => group.questions);
  assert.equal(h10901.groups.length, 8);
  assert.ok(h10901.groups.every(group => group.questions.length === 5 && group.example));
  assert.deepEqual(questions.map(q => q.number), Array.from({ length: 40 }, (_, i) => i + 1));
  assert.deepEqual(questions.map(q => q.correctIndex), h10901Key);
  assert.ok(questions.slice(0, 20).every(q => q.listeningText));
  assert.ok(questions.slice(20).every(q => q.text && q.pinyin));
  for (const image of [...h10901.groups, ...questions].flatMap(row => [row.image, row.exampleImage]).filter(Boolean)) {
    assert.ok(image.startsWith('/hsk1/h10901/'));
    assert.ok(fs.statSync(path.join(__dirname, '../../client/public', image)).size > 1000, image);
  }
  assert.deepEqual(h10901.groups.filter(group => group.exampleImage).map(group => group.id), ['l1', 'l2', 'l3', 'r1', 'r2']);
  assert.equal(h10901.audioUrl, '/hsk1/h10901/listening.mp3');
  assert.equal(fs.statSync(path.join(__dirname, '../../client/public', h10901.audioUrl)).size, 20974992);
  assert.equal(h10901.listeningSeconds, 874);
  assert.equal(h10901.transferSeconds, 180);
  assert.equal(h10901.readingSeconds, 1020);
  const tools = require('../utils/hsk11226').createPaperTools(h10901);
  assert.deepEqual(tools.grade(h10901Key), { listening: 20, reading: 20, score: 40 });
  assert.deepEqual(tools.grade(Array(40).fill(null)), { listening: 0, reading: 0, score: 0 });
  const publicJson = JSON.stringify(tools.publicPaper());
  for (const privateField of ['correctIndex', 'explanation', 'listeningText']) assert.ok(!publicJson.includes(privateField));
});

test('all forty questions agree with the printed answer key and every picture exists', () => {
  const questions = paper.groups.flatMap(group => group.questions);
  assert.equal(paper.groups.length, 8);
  assert.ok(paper.groups.every(group => group.questions.length === 5));
  assert.deepEqual(questions.map(q => q.number), Array.from({ length: 40 }, (_, i) => i + 1));
  assert.deepEqual(questions.map(q => q.correctIndex), key);
  assert.ok(paper.groups.every(group => group.example), 'Every part includes its worked example');
  assert.deepEqual(paper.groups.filter(group => group.exampleImage).map(group => group.id), ['l1', 'l2', 'l3', 'r1', 'r2']);
  for (const image of [...paper.groups, ...questions].flatMap(row => [row.image, row.exampleImage]).filter(Boolean)) {
    assert.ok(fs.existsSync(path.join(__dirname, '../../client/public', image)), image);
  }
  const audio = fs.readFileSync(path.join(__dirname, '../../client/public', paper.audioUrl));
  assert.equal(audio.subarray(4, 8).toString(), 'ftyp');
  assert.equal(audio.subarray(8, 12).toString(), 'M4A ');
});
test('grading handles perfect, blank, mixed, and malformed answers without trusting client scores', () => {
  assert.deepEqual(grade(key), { listening: 20, reading: 20, score: 40 });
  assert.deepEqual(grade(Array(40).fill(null)), { listening: 0, reading: 0, score: 0 });
  const mixed = [...key]; mixed[0] = null; mixed[21] = 0;
  assert.deepEqual(grade(mixed), { listening: 19, reading: 19, score: 38 });
  for (const invalid of [[], {}, Array(40).fill(-1), Array(40).fill('0'), Array(40).fill(6), [...key.slice(0, 39), 1.5]]) assert.throws(() => grade(invalid));
});
test('student paper and unfinished attempts never disclose answers or explanations', () => {
  const json = JSON.stringify(publicPaper());
  assert.ok(!json.includes('correctIndex'));
  assert.ok(!json.includes('explanation'));
  assert.ok(!JSON.stringify(result({ status: 'started', user: 'private-id' })).includes('private-id'));
});

const restorations = [];
const servers = [];
const mock = (object, property, replacement) => {
  const original = object[property]; object[property] = replacement;
  restorations.push(() => { object[property] = original; });
};
afterEach(async () => {
  for (const server of servers.splice(0)) { server.closeAllConnections(); await new Promise(resolve => server.close(resolve)); }
  restorations.reverse().forEach(restore => restore()); restorations.length = 0;
});
async function setup({ testsUnlocked = true } = {}) {
  mock(process.env, 'JWT_SECRET', 'hsk-test-secret');
  mock(User, 'findById', id => ({ select: async () => ({ _id: id, role: ['admin', 'superadmin'].includes(id) ? id : 'student' }) }));
  mock(require('../models/AccessRequest'), 'exists', async () => testsUnlocked);
  // No plan and no course subscription, so only a free week can unlock the papers.
  mock(require('../models/PlatformPass'), 'findOne', () => ({ select: () => ({ lean: async () => null }) }));
  mock(require('../models/Subscription'), 'exists', async () => false);
  const publications = new Map();
  mock(PracticePaper, 'findById', async id => publications.get(id));
  mock(PracticePaper, 'find', async () => [...publications.values()]);
  mock(PracticePaper, 'create', async fields => { publications.set(fields._id, structuredClone(fields)); return fields; });
  mock(PracticePaper, 'findByIdAndUpdate', async (id, update) => {
    const saved = { ...publications.get(id), _id: id, ...update.$set }; publications.set(id, saved); return saved;
  });
  mock(AuditLog, 'create', async () => ({}));
  // Site settings hold the free paper; none saved means H11226.
  const settings = {};
  const SiteSettings = require('../models/SiteSettings');
  mock(SiteSettings, 'findOne', () => ({ select: () => ({ lean: async () => ({ ...settings }) }) }));
  mock(SiteSettings, 'findOneAndUpdate', async (filter, update) => Object.assign(settings, update.$set));
  let stored;
  const matches = filter => stored && Object.entries(filter).every(([key, value]) => String(stored[key]) === String(value));
  mock(HskAttempt, 'create', async fields => (stored = { ...fields, _id: '507f1f77bcf86cd799439013', status: 'started', startedAt: new Date() }));
  mock(HskAttempt, 'findOne', async filter => matches(filter) ? structuredClone(stored) : null);
  mock(HskAttempt, 'findOneAndUpdate', async (filter, update) => {
    if (!matches(filter)) return null;
    Object.assign(stored, update.$set); return structuredClone(stored);
  });
  const app = express(); app.use(express.json()); app.use('/api/hsk1', require('../routes/hsk1'));
  const server = await new Promise((resolve, reject) => { const item = app.listen(0, '127.0.0.1', error => error ? reject(error) : resolve(item)); item.on('error', reject); });
  servers.push(server);
  const headers = id => ({ Authorization: `Bearer ${jwt.sign({ id }, process.env.JWT_SECRET)}`, 'Content-Type': 'application/json' });
  return { app, settings, base: `http://127.0.0.1:${server.address().port}/api/hsk1/h11226`, headers: headers('507f1f77bcf86cd799439011'), other: headers('507f1f77bcf86cd799439012'), admin: headers('admin'), superadmin: headers('superadmin') };
}

test('H11112 preserves the printed key, has bundled artwork, and retains the original audio', () => {
  const questions = h11112.groups.flatMap(group => group.questions);
  assert.equal(h11112.groups.length, 8);
  assert.ok(h11112.groups.every(group => group.questions.length === 5 && group.example));
  assert.deepEqual(questions.map(q => q.number), Array.from({ length: 40 }, (_, i) => i + 1));
  assert.deepEqual(questions.map(q => q.correctIndex), h11112Key);
  assert.ok(questions.slice(0, 20).every(q => q.listeningText));
  assert.ok(questions.slice(20).every(q => q.text && q.pinyin));
  assert.ok(questions.every(q => q.explanation));
  const images = [...h11112.groups, ...questions].flatMap(row => [row.image, row.exampleImage]).filter(Boolean);
  assert.equal(new Set(images).size, 20);
  for (const image of images) {
    assert.match(image, /^\/hsk1\/h11112\/[\w-]+\.webp$/);
    const bytes = fs.readFileSync(path.join(__dirname, '../../client/public', image));
    assert.equal(bytes.toString('ascii', 0, 4), 'RIFF', image);
    assert.equal(bytes.toString('ascii', 8, 12), 'WEBP', image);
  }
  const crypto = require('node:crypto');
  const audio = fs.readFileSync(path.join(__dirname, '../../client/public', h11112.audioUrl));
  assert.equal(crypto.createHash('sha256').update(audio).digest('hex'), 'abb0680e126b15589a87e8108bc39f3870ffaf017c4626d73fdc93dc991c0478');
  assert.equal(h11112.listeningSeconds, 922);
  assert.equal(h11112.transferSeconds, 180);
  assert.equal(h11112.readingSeconds, 1020);
  const tools = require('../utils/hsk11226').createPaperTools(h11112);
  assert.deepEqual(tools.grade(h11112Key), { listening: 20, reading: 20, score: 40 });
  const json = JSON.stringify(tools.publicPaper());
  for (const privateField of ['correctIndex', 'explanation', 'listeningText']) assert.ok(!json.includes(privateField));
});

// The four papers added from the user's 2026 source files (docs/h11009-test-portal.md and siblings).
// Keys are typed from the printed answer sheets (H11552 has none yet: its key was worked out and
// still needs checking). Pictures are cut out of the booklets for now.
const newPapers = [
  { id: 'h11009', key: [1,1,0,1,0, 0,1,0,2,1, 0,1,4,3,5, 2,2,0,1,2, 0,1,0,1,0, 1,5,2,0,3, 2,4,1,3,0, 5,2,1,0,4], audio: '7009027df216ad5b27c66c43ed4e4c476088f99f53edecaf8979a741c26e1008', seconds: 935 },
  { id: 'h11332', key: [0,0,1,1,0, 2,0,1,2,1, 0,5,3,4,1, 0,0,1,2,2, 0,0,1,1,1, 3,1,5,0,2, 2,1,4,3,0, 2,0,5,1,4], audio: '95c5512bb84683dc44ad5e25a19c4108e7dc6b2319c7066625e33556f4bcccd8', seconds: 897 },
  { id: 'h11440', key: [1,1,1,0,0, 1,0,2,1,2, 3,4,5,1,0, 0,0,2,2,1, 0,0,1,1,0, 3,2,5,1,0, 4,1,0,2,3, 2,5,0,4,1], audio: '91f698a1b56f2916b88aeb21b8aa8e261703335bd1376584e9da8dcfbbfc604a', seconds: 900 },
  { id: 'h11552', key: [0,0,1,1,1, 0,0,2,0,2, 0,3,4,1,5, 1,1,1,2,2, 0,0,1,0,1, 0,2,5,3,1, 1,4,0,3,2, 4,5,0,2,1], audio: 'b997ec40db06236fe3ae418d669f189668a568fedb93558453c42e8cc1437a75', seconds: 864 },
  // The 18 papers added on 30 November 2026 (docs/hsk1-papers-batch-2026-11-30.md). H11224, H11225 and
  // H11227 keys are typed from their scanned answer pages; H11451 has no printed key yet (worked out).
  { id: 'h10902', key: [1,1,1,0,0, 1,0,2,0,1, 4,5,3,1,0, 2,0,2,2,1, 1,0,1,0,0, 0,1,2,3,5, 2,4,1,3,0, 1,4,0,5,2], audio: '8c9b3d28b58fa12cbbc50c0f2e6f79e107bc2f0a29431decef1c7bf52282c6a7', seconds: 867 },
  { id: 'h11003', key: [1,0,0,1,1, 2,0,2,1,2, 4,5,0,1,3, 0,2,0,1,1, 1,0,0,0,1, 1,0,5,2,3, 3,2,0,4,1, 4,5,2,1,0], audio: 'e51e142310cc66c0f0309f110e2fbc53655ed85139604f3983c9418464ffddb1', seconds: 884 },
  { id: 'h11004', key: [1,1,0,0,0, 0,1,2,1,1, 0,3,1,5,4, 2,0,2,2,0, 0,0,1,1,1, 3,1,0,2,5, 1,4,3,0,2, 1,2,5,4,0], audio: '5ba4abb9255b5fed60b8a8b854694e080b30cacb71dbed642894124dfcf031bf', seconds: 878 },
  { id: 'h11005', key: [0,0,1,1,1, 0,0,1,1,2, 0,1,3,4,5, 2,1,0,2,2, 1,1,0,0,0, 1,0,5,2,3, 3,4,2,1,0, 2,5,4,1,0], audio: '6a045aba7848f5484e0f907d20358db14e2f751fe87a706d5b505c499a82825f', seconds: 923 },
  { id: 'h11006', key: [1,1,0,1,0, 0,2,1,2,0, 4,3,0,5,1, 1,0,1,2,2, 0,1,0,0,1, 3,2,1,5,0, 3,0,4,1,2, 5,2,1,4,0], audio: '059e6580f46eac703d2ff01acacfb859bd37fd48ffa6d752f9db239ea807d806', seconds: 903 },
  { id: 'h11007', key: [0,1,1,0,1, 0,2,1,0,1, 1,5,4,0,3, 2,2,1,2,0, 0,1,1,0,0, 5,3,0,2,1, 0,4,3,1,2, 0,2,5,1,4], audio: '99c63fa9b6736fb6ba4fd4386cce8e2b9094db8c7d2f5f408b7e196cfbe496c9', seconds: 921 },
  { id: 'h11008', key: [1,0,1,0,0, 0,2,2,0,1, 5,4,3,1,0, 1,2,1,0,2, 0,1,1,0,1, 2,3,1,5,0, 4,1,2,3,0, 4,2,1,5,0], audio: '036308603bd8c4874c0ca5c7d82d3e167e69bdf7fb35d847939637e2e2f138dd', seconds: 907 },
  { id: 'h11113', key: [0,1,1,0,0, 0,2,2,1,0, 1,3,4,5,0, 1,0,2,2,1, 1,1,0,0,1, 1,3,2,5,0, 4,0,1,2,3, 4,2,5,1,0], audio: '24e0b16c7f7ae091b5c06f4c0d09538fd37992b3ee1f61936bddc78f388d9718', seconds: 921 },
  { id: 'h11220', key: [0,1,1,1,0, 2,1,0,2,1, 0,5,4,3,1, 2,2,0,0,1, 1,0,0,1,0, 3,5,0,2,1, 4,3,1,2,0, 5,4,1,2,0], audio: 'e9c65994a47e976a317fadaad8f77c466f3c11b5dbe1a10637ce02feca44613d', seconds: 921 },
  { id: 'h11222', key: [0,1,0,1,0, 2,2,1,1,2, 3,5,4,0,1, 0,0,2,1,0, 1,0,1,1,0, 5,3,2,1,0, 3,0,1,2,4, 4,1,0,2,5], audio: '2775c6ab3dea70c63b995e3d1ffcc2084c11baf01c5d3f471c8faa397f9b7c46', seconds: 929 },
  { id: 'h11223', key: [1,0,1,0,1, 1,0,2,2,2, 5,3,0,1,4, 0,1,0,2,1, 0,1,0,1,0, 1,5,3,2,0, 3,4,0,2,1, 4,5,2,1,0], audio: '02fc5e0caeb1534b8b336a97fa5e8da9b5bb13c86ac0a71c7786c2cc0627ee10', seconds: 910 },
  { id: 'h11224', key: [0,1,0,1,1, 2,0,2,2,1, 0,4,1,3,5, 0,1,0,2,1, 0,1,0,1,0, 5,0,3,2,1, 4,0,1,2,3, 0,2,5,1,4], audio: 'ab4dd70edd0f95c4a38f180e85d483d5ad1407ef29fc24f0e726c287c1f50609', seconds: 918 },
  { id: 'h11225', key: [1,1,1,0,0, 0,0,2,1,2, 1,4,3,0,5, 1,0,2,1,2, 1,0,1,0,0, 5,2,1,3,0, 4,1,0,2,3, 4,1,0,5,2], audio: 'be460f1c2be517c1064fc42622c28ab507c7896479cfa48282d0548567776ba6', seconds: 912 },
  { id: 'h11227', key: [1,1,0,1,0, 2,2,1,1,0, 5,0,1,3,4, 2,0,1,0,2, 1,1,0,0,0, 2,0,5,1,3, 2,0,4,3,1, 1,4,0,5,2], audio: '68eb81a76cd777c3936d70ac7f45cffe8b09dfef3156eba22d5301aa14de8ca4', seconds: 922 },
  { id: 'h11329', key: [0,1,1,1,0, 2,1,2,0,1, 1,4,5,0,3, 0,2,1,2,0, 1,0,0,0,1, 3,1,5,0,2, 2,4,1,3,0, 5,4,0,2,1], audio: '068e7b2d8964a485cdf701a981416ad5e5cc7cf3c59be9f0ffae07eed2ab5e0a', seconds: 904 },
  { id: 'h11330', key: [1,0,0,1,0, 0,0,1,2,2, 5,1,0,3,4, 0,2,1,2,1, 1,0,1,1,0, 1,3,0,5,2, 4,0,1,2,3, 4,5,2,0,1], audio: 'a2828c9af31c36b4183bdf33e0c29d7677d65254970d03bb29aa135cdc6cd19e', seconds: 900 },
  { id: 'h11331', key: [1,0,0,0,1, 2,0,1,1,2, 1,4,0,5,3, 2,2,0,1,0, 1,1,0,0,1, 1,3,5,0,2, 3,4,0,1,2, 4,2,5,1,0], audio: 'd095e856bc3a326264d344a8ee6e6612aab8aa03f008a2a273696d7bf6ea9784', seconds: 907 },
  { id: 'h11451', key: [0,1,0,0,1, 0,2,1,2,1, 1,5,3,0,4, 2,2,0,0,1, 1,0,1,1,0, 5,0,2,1,3, 1,0,2,3,4, 2,0,4,1,5], audio: '48d87ddbb1eadb54a5678d116bb8aa395383522fc5181044ede9de0880eb60d0', seconds: 901 },
];
for (const { id, key, audio, seconds } of newPapers) test(`${id.toUpperCase()} keeps its answer key, pictures and audio, and starts hidden`, () => {
  const paper = require('../data/hskPapers')[id];
  const questions = paper.groups.flatMap(group => group.questions);
  assert.equal(paper.groups.length, 8);
  assert.ok(paper.groups.every(group => group.questions.length === 5 && group.example));
  assert.deepEqual(questions.map(q => q.number), Array.from({ length: 40 }, (_, i) => i + 1));
  assert.deepEqual(questions.map(q => q.correctIndex), key);
  assert.ok(questions.slice(0, 20).every(q => q.listeningText));
  assert.ok(questions.slice(20).every(q => q.text && q.pinyin));
  assert.ok(questions.every(q => q.explanation));
  const images = [...paper.groups, ...questions].flatMap(row => [row.image, row.exampleImage]).filter(Boolean);
  assert.equal(new Set(images).size, 20);
  for (const image of images) {
    assert.ok(image.startsWith(`/hsk1/${id}/`), image);
    const bytes = fs.readFileSync(path.join(__dirname, '../../client/public', image));
    assert.equal(bytes.toString('ascii', 0, 4), 'RIFF', image);
    assert.equal(bytes.toString('ascii', 8, 12), 'WEBP', image);
  }
  if (audio) {
    const crypto = require('node:crypto');
    const bytes = fs.readFileSync(path.join(__dirname, '../../client/public', paper.audioUrl));
    assert.equal(crypto.createHash('sha256').update(bytes).digest('hex'), audio);
  }
  assert.equal(paper.listeningSeconds, seconds);
  assert.deepEqual([paper.transferSeconds, paper.readingSeconds, paper.publishedByDefault], [180, 1020, false]);
  const tools = require('../utils/hsk11226').createPaperTools(paper);
  assert.deepEqual(tools.grade(key), { listening: 20, reading: 20, score: 40 });
});

test('a super admin chooses which paper is free; it opens without access and can’t be hidden or deleted', async () => {
  const { base, headers, admin, superadmin } = await setup({ testsUnlocked: false });
  const root = base.replace('/h11226', '');
  assert.deepEqual(await (await fetch(`${root}/free`)).json(), { id: 'h11226', code: 'H11226' }, 'H11226 by default, and public');
  const listing = await (await fetch(root, { headers: admin })).json();
  assert.deepEqual(listing.filter(row => row.free).map(row => row.id), ['h11226']);
  assert.ok(listing.every(row => row.addedAt), 'every paper has an added date for sorting');
  assert.equal((await fetch(`${root}/h11221`, { headers })).status, 403);

  assert.equal((await fetch(`${root}/h11221/free`, { method: 'PUT', headers: admin })).status, 403, 'super admins only');
  assert.equal((await fetch(`${root}/h11009/free`, { method: 'PUT', headers: superadmin })).status, 409, 'a hidden paper can’t be the free one');
  assert.equal((await fetch(`${root}/h11221/free`, { method: 'PUT', headers: superadmin })).status, 200);
  assert.deepEqual(await (await fetch(`${root}/free`)).json(), { id: 'h11221', code: 'H11221' });
  assert.equal((await fetch(`${root}/h11221`, { headers })).status, 200, 'the new free paper opens without access');
  assert.equal((await fetch(base, { headers })).status, 403, 'H11226 is locked again');
  assert.deepEqual((await (await fetch(root, { headers })).json()).filter(row => row.free).map(row => row.id), ['h11221']);

  assert.equal((await fetch(`${root}/h11221/publication`, { method: 'PUT', headers: admin, body: JSON.stringify({ published: false }) })).status, 409);
  assert.equal((await fetch(`${root}/h11221`, { method: 'DELETE', headers: superadmin })).status, 409);
});

test('without approved access only the free paper opens; staff bypass the lock', async () => {
  const { base, headers, admin } = await setup({ testsUnlocked: false });
  const free = await (await fetch(base, { headers })).json();
  assert.equal(free.id, 'h11226');
  const lockedUrl = base.replace('/h11226', '/h11221');
  const locked = await fetch(lockedUrl, { headers });
  assert.equal(locked.status, 403);
  assert.equal((await locked.json()).code, 'TESTS_LOCKED');
  assert.equal((await fetch(`${lockedUrl}/attempts`, { method: 'POST', headers })).status, 403);
  assert.equal((await fetch(`${base}/attempts`, { method: 'POST', headers })).status, 201);
  assert.equal((await fetch(lockedUrl, { headers: admin })).status, 200);
});

test('H11221 starts and grades isolated attempts, preserves results, and supports visibility controls', async () => {
  const { base, headers, other, admin, superadmin } = await setup();
  const url = base.replace('/h11226', '/h11221');
  assert.equal((await fetch(url)).status, 401);
  const content = await (await fetch(url, { headers })).json();
  assert.equal(content.code, 'H11221');
  assert.equal(content.audioUrl, '/hsk1/h11221/listening.mp3');
  for (const field of ['correctIndex', 'explanation', 'listeningText']) assert.ok(!JSON.stringify(content).includes(field));
  const created = await (await fetch(`${url}/attempts`, { method: 'POST', headers })).json();
  assert.equal(created.paper, 'h11221');
  assert.equal(created.paperDefinition.id, 'h11221');
  const attemptUrl = `${url}/attempts/${created._id}`;
  assert.equal((await fetch(attemptUrl, { headers: other })).status, 404);
  assert.equal((await fetch(`${base}/attempts/${created._id}`, { headers })).status, 404);
  const submitted = await (await fetch(`${attemptUrl}/submit`, { method: 'POST', headers, body: JSON.stringify({ answers: h11221Key }) })).json();
  assert.equal(submitted.score, 40);
  assert.equal(submitted.listening, 20);
  assert.equal(submitted.reading, 20);
  assert.equal(submitted.review.length, 40);
  const retry = await (await fetch(`${attemptUrl}/submit`, { method: 'POST', headers, body: JSON.stringify({ answers: Array(40).fill(null) }) })).json();
  assert.equal(retry.score, 40);
  assert.equal((await fetch(`${url}/editor`, { headers: superadmin })).status, 200);
  await fetch(`${url}/publication`, { method: 'PUT', headers: admin, body: JSON.stringify({ published: false }) });
  assert.equal((await fetch(url, { headers })).status, 404);
  assert.equal((await fetch(url, { headers: admin })).status, 200);
});
test('authenticated owner gets a server-graded result; retries cannot change the published score', async () => {
  const { base, headers, other } = await setup();
  assert.equal((await fetch(base)).status, 401);
  const content = await (await fetch(base, { headers })).json();
  assert.ok(!JSON.stringify(content).includes('correctIndex'));
  const started = await (await fetch(`${base}/attempts`, { method: 'POST', headers })).json();
  const url = `${base}/attempts/${started._id}`;
  assert.equal((await fetch(url, { headers: other })).status, 404);
  assert.equal((await fetch(`${url}/submit`, { method: 'POST', headers: other, body: JSON.stringify({ answers: key }) })).status, 404);
  assert.equal((await fetch(`${url}/submit`, { method: 'POST', headers, body: JSON.stringify({ answers: [], score: 40 }) })).status, 400);
  const submitted = await (await fetch(`${url}/submit`, { method: 'POST', headers, body: JSON.stringify({ answers: key, score: 0 }) })).json();
  assert.equal(submitted.score, 40); assert.equal(submitted.percent, 100);
  assert.equal(submitted.listening, 20); assert.equal(submitted.reading, 20);
  assert.equal(submitted.review.length, 40); assert.ok(!submitted.user);
  const retry = await (await fetch(`${url}/submit`, { method: 'POST', headers, body: JSON.stringify({ answers: Array(40).fill(null) }) })).json();
  assert.equal(retry.score, 40); assert.deepEqual(retry.answers, key);
  assert.equal((await (await fetch(url, { headers })).json()).score, 40);
});

test('resuming an older H11226 snapshot includes new examples without changing its questions or timer', async () => {
  const { base, headers } = await setup();
  const snapshot = structuredClone(paper);
  for (const group of snapshot.groups) {
    for (const field of ['example', 'exampleImage', 'exampleImageAlt', 'exampleImageCompact']) delete group[field];
  }
  snapshot.listeningSeconds = 901;
  snapshot.groups[0].questions[0].text = 'Original saved question';
  const answers = Array(40).fill(null); answers[0] = 1;
  mock(HskAttempt, 'findOne', async () => ({ _id: '507f1f77bcf86cd799439013', paper: 'h11226', user: 'private-id', status: 'started', startedAt: '2026-11-05T00:00:00.000Z', answers, paperSnapshot: snapshot }));
  const response = await fetch(`${base}/attempts/507f1f77bcf86cd799439013`, { headers });
  assert.equal(response.status, 200);
  const resumed = await response.json();
  assert.deepEqual(resumed.answers, answers);
  assert.equal(resumed.startedAt, '2026-11-05T00:00:00.000Z');
  assert.equal(resumed.paperDefinition.listeningSeconds, 901);
  assert.equal(resumed.paperDefinition.groups[0].questions[0].text, 'Original saved question');
  for (const group of resumed.paperDefinition.groups) {
    assert.equal(group.example, paper.groups.find(current => current.id === group.id).example);
  }
  assert.equal(resumed.paperDefinition.groups[0].exampleImage, '/hsk1/h11226/examples/l1.webp');
  assert.ok(!JSON.stringify(resumed).includes('correctIndex'));
  assert.ok(!JSON.stringify(resumed).includes('explanation'));
  assert.ok(!resumed.user);
  assert.ok(!snapshot.groups[0].example, 'Stored snapshot remains unchanged');
});

test('H10901 uses the shared portal with isolated attempts, publication, and immutable reference content', async () => {
  const { base, headers, other, admin, superadmin } = await setup();
  const root = base.replace('/h11226', '');
  const url = `${root}/h10901`;
  assert.equal((await fetch(url)).status, 401);
  const listing = await (await fetch(root, { headers })).json();
  assert.deepEqual(listing.map(row => row.id), ['h11226', 'h10901', 'h11556', 'h11221']);
  assert.ok(listing.every(row => !row.custom && row.published));
  const response = await fetch(url, { headers });
  assert.equal(response.status, 200);
  assert.equal(response.headers.get('cache-control'), 'no-store');
  const content = await response.json();
  assert.equal(content.code, 'H10901');
  assert.equal(content.groups.flatMap(g => g.questions).length, 40);
  assert.ok(!JSON.stringify(content).includes('listeningText'));
  const created = await (await fetch(`${url}/attempts`, { method: 'POST', headers })).json();
  assert.equal(created.paper, 'h10901');
  assert.equal(created.paperDefinition.id, 'h10901');
  const attemptUrl = `${url}/attempts/${created._id}`;
  assert.equal((await fetch(attemptUrl, { headers: other })).status, 404);
  assert.equal((await fetch(`${base}/attempts/${created._id}`, { headers })).status, 404);
  const submitted = await (await fetch(`${attemptUrl}/submit`, { method: 'POST', headers, body: JSON.stringify({ answers: h10901Key }) })).json();
  assert.equal(submitted.score, 40);
  assert.equal(submitted.review.length, 40);
  const retry = await (await fetch(`${attemptUrl}/submit`, { method: 'POST', headers, body: JSON.stringify({ answers: Array(40).fill(null) }) })).json();
  assert.equal(retry.score, 40);
  assert.equal((await fetch(`${url}/editor`, { headers: admin })).status, 403);
  assert.equal((await fetch(`${url}/content`, { method: 'PUT', headers: admin, body: JSON.stringify(h10901) })).status, 403);
  const hidden = await fetch(`${url}/publication`, { method: 'PUT', headers: admin, body: JSON.stringify({ published: false }) });
  assert.equal(hidden.status, 200);
  assert.equal((await fetch(url, { headers })).status, 404);
  assert.equal((await fetch(url, { headers: admin })).status, 200);
  assert.equal((await fetch(base, { headers })).status, 200);
  assert.deepEqual((await (await fetch(root, { headers })).json()).map(row => row.id), ['h11226', 'h11556', 'h11221']);
  assert.equal((await fetch(attemptUrl, { headers })).status, 200);
});

test('H11112 starts hidden from students until staff publish it', async () => {
  const { base, headers, admin } = await setup();
  const root = base.replace('/h11226', '');
  const url = `${root}/h11112`;
  assert.ok(!(await (await fetch(root, { headers })).json()).some(row => row.id === 'h11112'));
  assert.equal((await fetch(url, { headers })).status, 404);
  const staffRow = (await (await fetch(root, { headers: admin })).json()).find(row => row.id === 'h11112');
  assert.deepEqual([staffRow.published, staffRow.custom], [false, false]);
  assert.equal((await fetch(url, { headers: admin })).status, 200);
  assert.equal((await fetch(`${url}/publication`, { method: 'PUT', headers: admin, body: JSON.stringify({ published: true }) })).status, 200);
  assert.equal((await (await fetch(url, { headers })).json()).code, 'H11112');
  assert.ok((await (await fetch(root, { headers })).json()).some(row => row.id === 'h11112'));
});

test('superadmin edits a live built-in paper, keeps it live, and can restore the original', async () => {
  const { base, headers, admin, superadmin } = await setup();
  const root = base.replace('/h11226', '');
  const url = `${root}/h11221`;
  const loaded = await fetch(`${url}/editor`, { headers: superadmin });
  assert.equal(loaded.status, 200);
  const draft = await loaded.json();
  assert.equal(draft.code, 'H11221');
  draft.title = 'HSK 1 · H11221 (revised)';
  draft.groups[0].questions[0].image = 'https://res.cloudinary.com/demo/image/upload/new-q1.jpg';
  const saved = await fetch(`${url}/content`, { method: 'PUT', headers: superadmin, body: JSON.stringify(draft) });
  assert.equal(saved.status, 200);
  const savedBody = await saved.json();
  assert.deepEqual([savedBody.published, savedBody.edited, savedBody.notice], [true, true, undefined]);
  const studentView = await (await fetch(url, { headers })).json();
  assert.equal(studentView.title, 'HSK 1 · H11221 (revised)');
  assert.equal(studentView.groups[0].questions[0].image, 'https://res.cloudinary.com/demo/image/upload/new-q1.jpg');
  // Worked-example pictures survive the round trip through the editor.
  assert.equal(studentView.groups[0].exampleImage, h11221.groups[0].exampleImage);
  const created = await (await fetch(`${url}/attempts`, { method: 'POST', headers })).json();
  assert.equal(created.paperDefinition.title, 'HSK 1 · H11221 (revised)');
  // Removing a required picture from a live paper hides it instead of breaking it for students.
  draft.groups[0].questions[1].image = '';
  const incomplete = await (await fetch(`${url}/content`, { method: 'PUT', headers: superadmin, body: JSON.stringify(draft) })).json();
  assert.equal(incomplete.published, false);
  assert.match(incomplete.notice, /Question 2: upload a question picture/);
  assert.equal((await fetch(url, { headers })).status, 404);
  assert.equal((await fetch(`${url}/publication`, { method: 'PUT', headers: admin, body: JSON.stringify({ published: true }) })).status, 400);
  assert.equal((await fetch(`${url}/content`, { method: 'DELETE', headers: admin })).status, 403);
  const restored = await fetch(`${url}/content`, { method: 'DELETE', headers: superadmin });
  assert.equal(restored.status, 200);
  assert.equal((await restored.json()).edited, false);
  assert.equal((await (await fetch(`${url}/editor`, { headers: superadmin })).json()).title, h11221.title);
  assert.equal((await fetch(`${base}/content`.replace('/h11226', '/paper-0123456789abcdef01234567'), { method: 'DELETE', headers: superadmin })).status, 404);
});

test('superadmin soft-deletes and restores papers; deleted papers are closed to students', async () => {
  const { base, headers, admin, superadmin } = await setup();
  const root = base.replace('/h11226', '');
  const url = `${root}/h11556`;
  assert.equal((await fetch(url, { method: 'DELETE', headers: admin })).status, 403);
  const removed = await fetch(url, { method: 'DELETE', headers: superadmin });
  assert.deepEqual(await removed.json(), { deleted: true, published: false });
  assert.ok(!(await (await fetch(root, { headers })).json()).some(row => row.id === 'h11556'));
  assert.equal((await fetch(url, { headers })).status, 404);
  assert.equal((await fetch(`${url}/attempts`, { method: 'POST', headers })).status, 404);
  const staffRow = (await (await fetch(root, { headers: admin })).json()).find(row => row.id === 'h11556');
  assert.deepEqual([staffRow.deleted, staffRow.published], [true, false]);
  assert.equal((await fetch(url, { headers: superadmin })).status, 200);
  assert.equal((await fetch(`${url}/publication`, { method: 'PUT', headers: admin, body: JSON.stringify({ published: true }) })).status, 400);
  assert.equal((await fetch(`${url}/restore`, { method: 'POST', headers: admin })).status, 403);
  assert.deepEqual(await (await fetch(`${url}/restore`, { method: 'POST', headers: superadmin })).json(), { deleted: false, published: false });
  assert.equal((await fetch(url, { headers })).status, 404, 'restored papers stay hidden until made live');
  assert.equal((await fetch(`${url}/publication`, { method: 'PUT', headers: admin, body: JSON.stringify({ published: true }) })).status, 200);
  assert.equal((await fetch(url, { headers })).status, 200);
});

test('admins control publication; hidden papers block students but allow staff preview', async () => {
  const { base, headers, admin, superadmin, settings } = await setup();
  // H11226 is hidden below, so another paper is the free one (the free paper can't be hidden).
  settings.freePaperId = 'h11221';
  const url = `${base}/publication`;
  const setVisibility = (auth, published) => fetch(url, { method: 'PUT', headers: auth, body: JSON.stringify({ published }) });
  assert.equal((await fetch(url)).status, 401);
  assert.deepEqual(await (await fetch(url, { headers })).json(), { published: true });
  assert.equal((await setVisibility(headers, false)).status, 403);
  assert.equal((await setVisibility(admin, 'false')).status, 400);
  assert.equal((await setVisibility(admin, false)).status, 200);
  assert.deepEqual(await (await fetch(url, { headers })).json(), { published: false });
  assert.equal((await fetch(base, { headers })).status, 404);
  assert.equal((await fetch(`${base}/attempts`, { method: 'POST', headers })).status, 404);
  for (const staff of [admin, superadmin]) {
    const response = await fetch(base, { headers: staff });
    assert.equal(response.status, 200);
    assert.ok(!JSON.stringify(await response.json()).includes('correctIndex'));
    assert.equal((await fetch(`${base}/attempts`, { method: 'POST', headers: staff })).status, 201);
  }
  assert.equal((await setVisibility(superadmin, true)).status, 200);
  assert.equal((await fetch(base, { headers })).status, 200);
  assert.equal((await fetch(`${base}/attempts`, { method: 'POST', headers })).status, 201);
});

test('hiding a paper preserves an existing student attempt and its saved result', async () => {
  const { base, headers, admin } = await setup();
  const started = await (await fetch(`${base}/attempts`, { method: 'POST', headers })).json();
  await fetch(`${base}/publication`, { method: 'PUT', headers: admin, body: JSON.stringify({ published: false }) });
  const url = `${base}/attempts/${started._id}`;
  assert.equal((await fetch(url, { headers })).status, 200);
  const submitted = await fetch(`${url}/submit`, { method: 'POST', headers, body: JSON.stringify({ answers: key }) });
  assert.equal(submitted.status, 200);
  assert.equal((await submitted.json()).score, 40);
  assert.equal((await (await fetch(url, { headers })).json()).score, 40);
});

test('superadmin creates and edits complete papers; incomplete drafts cannot be made live', async () => {
  const { base, headers, admin, superadmin } = await setup();
  const root = base.replace('/h11226', '');
  const content = structuredClone(paper); content.title = 'Teacher paper'; content.code = 'CLASS02';
  const send = (url, auth, body, method = 'POST') => fetch(url, { method, headers: auth, body: JSON.stringify(body) });
  assert.equal((await send(root, headers, content)).status, 403);
  assert.equal((await send(root, admin, content)).status, 403);
  assert.equal((await send(root, superadmin, { ...content, groups: [] })).status, 400);
  const draft = { ...content, audioUrl: '' };
  const createdResponse = await send(root, superadmin, draft);
  assert.equal(createdResponse.status, 201);
  const created = await createdResponse.json();
  assert.match(created.id, /^paper-[a-f0-9]{24}$/);
  assert.equal(created.published, false);
  const url = `${root}/${created.id}`;
  assert.equal((await fetch(`${url}/editor`, { headers })).status, 403);
  assert.equal((await fetch(`${url}/editor`, { headers: admin })).status, 403);
  const editor = await (await fetch(`${url}/editor`, { headers: superadmin })).json();
  assert.equal(editor.title, 'Teacher paper');
  assert.equal(editor.groups[0].questions[0].correctIndex, 1);
  assert.equal((await send(`${url}/content`, admin, content, 'PUT')).status, 403);
  assert.equal((await send(`${url}/publication`, admin, { published: true }, 'PUT')).status, 400);
  assert.equal((await send(`${url}/attempts`, superadmin, {})).status, 400);
  assert.equal((await fetch(url, { headers })).status, 404);
  const bundled = Object.values(require('../data/hskPapers'));
  const bundledCount = bundled.length;
  const studentVisibleCount = bundled.filter(row => row.publishedByDefault !== false).length;
  assert.equal((await (await fetch(root, { headers })).json()).length, studentVisibleCount);
  assert.equal((await (await fetch(root, { headers: superadmin })).json()).length, bundledCount + 1);
  assert.equal((await send(`${url}/content`, superadmin, content, 'PUT')).status, 200);
  assert.equal((await send(`${url}/publication`, admin, { published: true }, 'PUT')).status, 200);
  const publicResponse = await fetch(url, { headers });
  assert.equal(publicResponse.status, 200);
  const publicContent = await publicResponse.json();
  assert.equal(publicContent.code, 'CLASS02');
  assert.ok(!JSON.stringify(publicContent).includes('correctIndex'));
  assert.ok(!JSON.stringify(publicContent).includes('explanation'));
  const listing = await (await fetch(root, { headers })).json();
  assert.ok(listing.some(row => row.id === created.id));
  assert.ok(!JSON.stringify(listing).includes('correctIndex'));
  assert.equal((await fetch(root + '/hg1002', { headers: superadmin })).status, 404);
  // Built-in papers are editable too; the edit is stored as a replacement for the bundled file.
  assert.equal((await send(`${base}/content`, superadmin, content, 'PUT')).status, 200);
});

test('editing a live custom paper keeps it live and preserves grading and questions of existing attempts', async () => {
  const { base, headers, superadmin } = await setup();
  const root = base.replace('/h11226', '');
  const content = structuredClone(paper); content.title = 'Original teacher version';
  const created = await (await fetch(root, { method: 'POST', headers: superadmin, body: JSON.stringify(content) })).json();
  const url = `${root}/${created.id}`;
  await fetch(`${url}/publication`, { method: 'PUT', headers: superadmin, body: JSON.stringify({ published: true }) });
  const started = await (await fetch(`${url}/attempts`, { method: 'POST', headers })).json();
  assert.ok(started.paperDefinition);
  assert.ok(!JSON.stringify(started).includes('paperSnapshot'));
  assert.ok(!JSON.stringify(started).includes('correctIndex'));
  const changed = structuredClone(content); changed.title = 'Revised teacher version';
  changed.groups[0].questions[0].correctIndex = 0;
  await fetch(`${url}/content`, { method: 'PUT', headers: superadmin, body: JSON.stringify(changed) });
  assert.equal((await (await fetch(url, { headers })).json()).title, 'Revised teacher version');
  assert.equal((await fetch(`${base}/attempts/${started._id}`, { headers })).status, 404);
  const submitted = await fetch(`${url}/attempts/${started._id}/submit`, { method: 'POST', headers, body: JSON.stringify({ answers: key }) });
  assert.equal(submitted.status, 200);
  const saved = await submitted.json();
  assert.equal(saved.score, 40);
  assert.equal(saved.paperDefinition.title, content.title);
  assert.equal(saved.review[0].correctIndex, 1);
  assert.ok(!JSON.stringify(saved.paperDefinition).includes('correctIndex'));
});

test('manual paper validation rejects broken sections, unsafe media, and missing answer keys', () => {
  const { cleanContent, validateReady } = require('../utils/practicePaperContent');
  const content = cleanContent(structuredClone(paper));
  assert.doesNotThrow(() => validateReady(content));
  const missingKey = structuredClone(content); missingKey.groups[0].questions[0].correctIndex = null;
  assert.throws(() => validateReady(missingKey), /correct answer/);
  const missingPicture = structuredClone(content); missingPicture.groups[1].questions[0].image = '';
  assert.throws(() => validateReady(missingPicture), /picture/);
  const wrongSection = structuredClone(content); wrongSection.groups[0].id = 'r1';
  assert.throws(() => cleanContent(wrongSection), /order/);
  const unsafe = structuredClone(content); unsafe.audioUrl = 'javascript:alert(1)';
  assert.throws(() => cleanContent(unsafe), /uploaded file URL/);
});

test('superadmin can upload question pictures and audio; students cannot upload', async () => {
  const { app, base, headers, superadmin } = await setup();
  const cloud = require('../utils/cloudinary');
  mock(cloud, 'uploadFileToCloudinary', async filePath => {
    assert.equal(fs.readFileSync(filePath, 'utf8'), 'uploaded fixture');
    return { secure_url: 'https://example.com/uploaded-file' };
  });
  app.use('/api/upload', require('../routes/upload'));
  const url = base.replace('/api/hsk1/h11226', '/api/upload');
  for (const [name, mime] of [['question.png', 'image/png'], ['listening.mp3', 'audio/mpeg']]) {
    const body = new FormData(); body.append('file', new Blob(['uploaded fixture'], { type: mime }), name);
    const response = await fetch(url, { method: 'POST', headers: { Authorization: superadmin.Authorization }, body });
    assert.equal(response.status, 201);
    assert.equal((await response.json()).url, 'https://example.com/uploaded-file');
  }
  const denied = new FormData(); denied.append('file', new Blob(['picture']), 'question.png');
  assert.equal((await fetch(url, { method: 'POST', headers: { Authorization: headers.Authorization }, body: denied })).status, 403);
});
