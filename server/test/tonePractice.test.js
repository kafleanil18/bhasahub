const { test, afterEach, mock } = require('node:test');
const assert = require('node:assert/strict');
const { createHash } = require('crypto');
const Activity = require('../models/StudioActivity');
const questions = require('../data/pinyinToneQuestions.json');
const router = require('../routes/tonePractice');
const studioRouter = require('../routes/studioActivity');
const handler = (method, path) => router.stack.find(layer => layer.route?.path === path && layer.route.methods[method]).route.stack.at(-1).handle;
const response = () => ({ code: 200, headers: {}, status(code) { this.code = code; return this; }, json(body) { this.body = body; return this; }, set(key, value) { this.headers[key] = value; return this; }, send(body) { this.body = body; return this; } });
const user = { id: '507f1f77bcf86cd799439011' };
const recording = questions.find(question => question.syllable === 'ma' && question.tone === 2);
afterEach(() => mock.restoreAll());

test('questions expose only opaque IDs and toneless syllables', async () => {
  const res = response(); await handler('get', '/questions')({ user }, res);
  assert.equal(res.body.questions.length, questions.length);
  assert.deepEqual(res.body.questions.find(question => question._id === recording.id), { _id: recording.id, syllable: 'ma' });
  assert.ok(res.body.questions.every(question => question.tone === undefined && question.audioUrl === undefined));
});

test('question audio is proxied without revealing its numbered filename', async () => {
  let fetched = 0;
  mock.method(global, 'fetch', async url => {
    fetched++;
    assert.equal(url, 'https://raw.githubusercontent.com/hugolpz/audio-cmn/master/64k/syllabs/cmn-ma2.mp3');
    return { ok: true, arrayBuffer: async () => Uint8Array.from([1, 2, 3]).buffer };
  });
  const req = { params: { id: recording.id } };
  for (let index = 0; index < 2; index++) {
    const res = response(); await handler('get', '/questions/:id/audio')(req, res);
    assert.deepEqual(res.body, Buffer.from([1, 2, 3]));
    assert.equal(res.headers['Content-Type'], 'audio/mpeg');
  }
  assert.equal(fetched, 1);
  const missing = response(); await handler('get', '/questions/:id/audio')({ params: { id: 'not-a-question' } }, missing);
  assert.equal(missing.code, 404);
});

test('the quiz proxies its PinYinSound fallback through the same opaque endpoint', async () => {
  const ju4 = questions.find(question => question.syllable === 'ju' && question.tone === 4);
  assert.equal(ju4.source, 'PinYinSound');
  mock.method(global, 'fetch', async url => {
    assert.equal(url, 'https://raw.githubusercontent.com/cmguo/PinYinSound/master/ju4.mp3');
    return { ok: true, arrayBuffer: async () => Uint8Array.from([4, 4]).buffer };
  });
  const res = response(); await handler('get', '/questions/:id/audio')({ params: { id: ju4.id } }, res);
  assert.deepEqual(res.body, Buffer.from([4, 4]));
});

test('answers are graded from the private catalog, ignoring client correctness and identity', async () => {
  let saved;
  mock.method(Activity, 'updateOne', async (...args) => { saved = args; return {}; });
  const res = response();
  await handler('post', '/answer')({ user, body: { recordingId: recording.id, selectedTone: 1, correct: true, targetTone: 1, user: 'other' } }, res);
  assert.equal(res.body.correct, false);
  assert.equal(res.body.correctTone, 2);
  assert.deepEqual(saved[0], { user: user.id, eventId: createHash('sha256').update(JSON.stringify(['tones', recording.id])).digest('hex') });
  assert.deepEqual(saved[1].$setOnInsert, { studio: 'tones', itemKey: recording.id, correct: false, targetTone: 2, selectedTone: 1 });
});

test('repeated answers keep the first score and count once, including duplicate-key races', async () => {
  const rows = new Map();
  mock.method(Activity, 'updateOne', async (filter, update) => {
    if (rows.has(filter.eventId)) throw Object.assign(new Error('duplicate'), { code: 11000 });
    rows.set(filter.eventId, update.$setOnInsert);
  });
  for (const tone of [1, 2, 2]) {
    const res = response(); await handler('post', '/answer')({ user, body: { recordingId: recording.id, selectedTone: tone } }, res);
    assert.equal(res.code, 200); assert.equal(res.body.correct, tone === 2);
  }
  assert.equal(rows.size, 1); assert.equal([...rows.values()][0].correct, false);
});

test('invalid choices and unknown question IDs cannot create practice results', async () => {
  let saves = 0;
  mock.method(Activity, 'updateOne', async () => saves++);
  for (const body of [{ recordingId: 'bad', selectedTone: 1 }, ...[0, 5, 1.5, '2', null].map(selectedTone => ({ recordingId: recording.id, selectedTone }))]) {
    const res = response(); await handler('post', '/answer')({ user, body }, res); assert.equal(res.code, 400);
  }
  const res = response(); await handler('post', '/answer')({ user, body: { recordingId: `ext-${'0'.repeat(32)}`, selectedTone: 2 } }, res);
  assert.equal(res.code, 404); assert.equal(saves, 0);
});

test('saving failures return an error so the student can retry the same question', async () => {
  mock.method(Activity, 'updateOne', async () => { throw new Error('offline'); });
  const res = response(); await handler('post', '/answer')({ user, body: { recordingId: recording.id, selectedTone: 2 } }, res);
  assert.equal(res.code, 500); assert.equal(res.body.correctTone, undefined);
});

test('tone answers cannot be fabricated through the generic studio endpoint', async () => {
  const run = studioRouter.stack.find(layer => layer.route?.path === '/' && layer.route.methods.post).route.stack.at(-1).handle;
  const res = response(); await run({ user, body: { studio: 'tones', correct: true, itemKey: recording.id, eventId: '1234567890123456' } }, res);
  assert.equal(res.code, 400);
});

const TonePairAudio = require('../models/TonePairAudio');
const pairCatalog = require('../data/tonePairs.json');
const TonePairWord = require('../models/TonePairWord');
const AuditLog = require('../models/AuditLog');
const quietAudit = () => mock.method(AuditLog, 'create', async () => ({}));
const { parseWord, toPair } = require('../utils/tonePairWords');
const marks = ['āēīōūǖ', 'áéíóúǘ', 'ǎěǐǒǔǚ', 'àèìòùǜ'];
const markedTone = syllable => marks.findIndex(set => [...set].some(mark => syllable.includes(mark))) + 1;
const plain = syllable => syllable.replace(/[ǖǘǚǜ]/g, 'ü').normalize('NFD').replace(/ü/g, 'ü').replace(/[̀-ͯ]/g, '');

test('tone pair catalog is consistent: spoken pinyin, tone changes and toneless syllables agree', () => {
  const ids = new Set();
  for (const pair of pairCatalog.pairs) {
    assert.ok(!ids.has(pair.id), `duplicate ${pair.id}`); ids.add(pair.id);
    assert.equal([...pair.hanzi].length, 2, pair.id);
    const spoken = pair.pinyin.split(' ');
    assert.deepEqual(spoken.map(markedTone), pair.tones, `${pair.id} pinyin marks`);
    assert.deepEqual((pair.writtenPinyin || pair.pinyin).split(' ').map(markedTone), pair.writtenTones, `${pair.id} written marks`);
    assert.deepEqual(spoken.map(plain), pair.syllables, `${pair.id} syllables`);
    const [first, second] = pair.writtenTones;
    const expected = pair.rule === 'third' ? (assert.deepEqual(pair.writtenTones, [3, 3]), [2, 3])
      : pair.rule === 'bu' ? (assert.equal(pair.hanzi[0], '不'), assert.equal(first, 4), [second === 4 ? 2 : 4, second])
        : pair.rule === 'yi' ? (assert.equal(pair.hanzi[0], '一'), assert.equal(first, 1), [second === 4 ? 2 : 4, second])
          : (assert.equal(pair.rule, null), [first, second]);
    assert.deepEqual(pair.tones, expected, `${pair.id} spoken tones`);
    assert.equal(Boolean(pair.writtenPinyin), pair.tones.some((tone, index) => tone !== pair.writtenTones[index]), `${pair.id} writtenPinyin only when tones change`);
  }
  const combos = new Set(pairCatalog.pairs.filter(pair => !pair.rule).map(pair => pair.tones.join('-')));
  for (const a of [1, 2, 3, 4]) for (const b of [1, 2, 3, 4]) if (!(a === 3 && b === 3)) assert.ok(combos.has(`${a}-${b}`), `missing ${a}-${b}`);
});

function pairAudio(rows = []) { mock.method(TonePairAudio, 'find', () => ({ select: () => ({ lean: async () => rows }) })); }
function customWords(rows = []) { mock.method(TonePairWord, 'find', () => ({ sort: () => ({ lean: async () => rows }) })); }

test('students receive pairs with toneless syllables and recordings, but no answer key', async () => {
  pairAudio([{ pairId: 'ni-hao', audioUrl: 'https://example.com/nihao.webm' }]); customWords();
  const res = response(); await handler('get', '/pairs')({ user: { ...user, role: 'student' } }, res);
  assert.equal(res.body.pairs.length, pairCatalog.pairs.length);
  const nihao = res.body.pairs.find(pair => pair.id === 'ni-hao');
  assert.deepEqual(nihao, { id: 'ni-hao', hanzi: '你好', syllables: ['ni', 'hao'], english: 'hello', audioUrl: 'https://example.com/nihao.webm', toneRule: true });
  assert.equal(res.body.pairs.find(pair => pair.id === 'jin-tian').toneRule, false);
  assert.equal(res.body.pairs.find(pair => pair.id === 'jin-tian').audioUrl, '');
  assert.ok(res.body.pairs.every(pair => pair.tones === undefined && pair.pinyin === undefined));
});

test('pair answers are graded on spoken tones and saved once per word', async () => {
  const rows = new Map();
  mock.method(Activity, 'updateOne', async (filter, update) => {
    if (rows.has(filter.eventId)) throw Object.assign(new Error('duplicate'), { code: 11000 });
    rows.set(filter.eventId, update.$setOnInsert);
  });
  let res = response();
  await handler('post', '/pairs/answer')({ user, body: { pairId: 'ni-hao', selectedTones: [3, 3], correct: true } }, res);
  assert.equal(res.body.correct, false);
  assert.deepEqual(res.body.correctTones, [2, 3]);
  assert.equal(res.body.toneChange, true);
  assert.equal(res.body.writtenPinyin, 'nǐ hǎo');
  res = response();
  await handler('post', '/pairs/answer')({ user, body: { pairId: 'ni-hao', selectedTones: [2, 3] } }, res);
  assert.equal(res.code, 200); assert.equal(res.body.correct, true);
  assert.equal(rows.size, 1);
  const eventId = createHash('sha256').update(JSON.stringify(['tones', 'pair:ni-hao'])).digest('hex');
  assert.deepEqual(rows.get(eventId), { studio: 'tones', itemKey: 'pair:ni-hao', correct: false, targetTones: [2, 3], selectedTones: [3, 3] });
});

test('invalid pair answers and unknown words are rejected without saving', async () => {
  let saves = 0;
  mock.method(Activity, 'updateOne', async () => saves++);
  for (const selectedTones of [[1], [1, 2, 3], [0, 1], [1, 5], ['1', 2], null, [1.5, 2]]) {
    const res = response(); await handler('post', '/pairs/answer')({ user, body: { pairId: 'ni-hao', selectedTones } }, res);
    assert.equal(res.code, 400);
  }
  for (const pairId of ['missing', { $ne: null }, '__proto__']) {
    const res = response(); await handler('post', '/pairs/answer')({ user, body: { pairId, selectedTones: [1, 1] } }, res);
    assert.equal(res.code, 404);
  }
  assert.equal(saves, 0);
});

const wordId = '507f1f77bcf86cd799439099';
const savedWord = { _id: wordId, hanzi: '旅游', syllables: ['lü', 'you'], tones: [3, 2], writtenTones: [3, 2], english: 'travel', rule: null };

test('studio words are validated and normalised before saving', () => {
  assert.deepEqual(parseWord({ hanzi: ' 旅游 ', syllables: ['LV3', 'yóu'], tones: [3, 2], english: ' travel ' }).word,
    { hanzi: '旅游', syllables: ['lü', 'you'], tones: [3, 2], writtenTones: [3, 2], english: 'travel', rule: null });
  for (const body of [
    { hanzi: '你', syllables: ['ni', 'hao'], tones: [3, 3], english: 'x' },
    { hanzi: 'ab', syllables: ['ni', 'hao'], tones: [3, 3], english: 'x' },
    { hanzi: '你好', syllables: ['ni'], tones: [3, 3], english: 'x' },
    { hanzi: '你好', syllables: ['n1', 'hao'], tones: [3, 3], english: 'x' },
    { hanzi: '你好', syllables: ['ni', 'hao'], tones: [0, 3], english: 'x' },
    { hanzi: '你好', syllables: ['ni', 'hao'], tones: [3, 3], english: '' },
  ]) assert.ok(parseWord(body).error, JSON.stringify(body));
  assert.deepEqual(toPair({ ...savedWord, syllables: ['ni', 'hao'], tones: [2, 3], writtenTones: [3, 3], rule: 'third' }),
    { id: `w-${wordId}`, hanzi: '旅游', syllables: ['ni', 'hao'], pinyin: 'ní hǎo', tones: [2, 3], writtenTones: [3, 3], english: 'travel', rule: 'third', writtenPinyin: 'nǐ hǎo', custom: true });
});

test('super admin can add a word; duplicates of built-in or added words are refused', async () => {
  quietAudit();
  mock.method(TonePairWord, 'exists', async () => null);
  mock.method(TonePairWord, 'create', async doc => ({ ...doc, _id: wordId, toObject() { return { ...doc, _id: wordId }; } }));
  let res = response();
  await handler('post', '/pairs')({ user, body: { hanzi: '旅游', syllables: ['lv', 'you'], tones: [3, 2], english: 'travel' } }, res);
  assert.equal(res.code, 201);
  assert.equal(res.body.pair.id, `w-${wordId}`); assert.equal(res.body.pair.pinyin, 'lǚ yóu'); assert.equal(res.body.pair.toneRule, false);
  res = response();
  await handler('post', '/pairs')({ user, body: { hanzi: '你好', syllables: ['ni', 'hao'], tones: [2, 3], writtenTones: [3, 3], english: 'hello' } }, res);
  assert.equal(res.code, 409);
  res = response(); await handler('post', '/pairs')({ user, body: { hanzi: '你' } }, res);
  assert.equal(res.code, 400);
});

test('added words appear in practice and are graded like built-in words', async () => {
  pairAudio([{ pairId: `w-${wordId}`, audioUrl: 'https://example.com/lvyou.webm' }]); customWords([savedWord]);
  let res = response(); await handler('get', '/pairs')({ user: { ...user, role: 'student' } }, res);
  assert.deepEqual(res.body.pairs.at(-1), { id: `w-${wordId}`, hanzi: '旅游', syllables: ['lü', 'you'], english: 'travel', audioUrl: 'https://example.com/lvyou.webm', toneRule: false });
  mock.method(TonePairWord, 'findById', () => ({ lean: async () => savedWord }));
  mock.method(Activity, 'updateOne', async () => ({}));
  res = response(); await handler('post', '/pairs/answer')({ user, body: { pairId: `w-${wordId}`, selectedTones: [3, 2] } }, res);
  assert.equal(res.body.correct, true); assert.equal(res.body.pinyin, 'lǚ yóu');
});

test('only added words can be deleted, and their recording goes with them', async () => {
  quietAudit();
  let res = response(); await handler('delete', '/pairs/:id')({ user, params: { id: 'ni-hao' } }, res);
  assert.equal(res.code, 400);
  mock.method(TonePairWord, 'findByIdAndDelete', async id => (assert.equal(id, wordId), savedWord));
  let removed; mock.method(TonePairAudio, 'deleteOne', async filter => { removed = filter; });
  res = response(); await handler('delete', '/pairs/:id')({ user, params: { id: `w-${wordId}` } }, res);
  assert.equal(res.code, 200); assert.deepEqual(removed, { pairId: `w-${wordId}` });
});
