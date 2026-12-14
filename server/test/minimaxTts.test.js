const { test } = require('node:test');
const assert = require('node:assert/strict');
const minimax = require('../utils/minimaxTts');
const tts = require('../utils/tts');

function withEnv(values, fn) {
  const saved = {};
  for (const key of Object.keys(values)) { saved[key] = process.env[key]; if (values[key] === undefined) delete process.env[key]; else process.env[key] = values[key]; }
  try { return fn(); } finally { for (const key of Object.keys(saved)) { if (saved[key] === undefined) delete process.env[key]; else process.env[key] = saved[key]; } }
}

test('requests accept short Chinese text or one pinyin syllable with a tone', () => {
  assert.deepEqual(tts.normalizeRequest({ text: ' 你好 ', speaker: 'B', speed: 'slow' }), { text: '你好', speaker: 'B', speed: 'slow' });
  assert.deepEqual(tts.normalizeRequest({ pinyin: 'Ma3' }), { text: '', pinyin: { syllable: 'ma', tone: 3 }, speaker: 'A', speed: 'normal' });
  assert.deepEqual(tts.normalizeRequest({ pinyin: 'lv4' }).pinyin, { syllable: 'lü', tone: 4 });
  assert.deepEqual(tts.normalizeRequest({ pinyin: 'ma5' }).pinyin, { syllable: 'ma', tone: 5 });
  assert.equal(tts.normalizeRequest({ pinyin: 'ma' }), null);
  assert.equal(tts.normalizeRequest({ pinyin: 'ma6' }), null);
  assert.equal(tts.normalizeRequest({ pinyin: '<x>1' }), null);
  assert.equal(tts.normalizeRequest({ text: 'hello' }), null);
});

test('MiniMax is chosen when its key is set, and TTS_PROVIDER can force one', () => {
  withEnv({ MINIMAX_API_KEY: 'm', AZURE_SPEECH_KEY: 'a', AZURE_SPEECH_REGION: 'eastasia', TTS_PROVIDER: undefined }, () => {
    assert.equal(tts.activeProvider().name, 'minimax');
    process.env.TTS_PROVIDER = 'azure';
    assert.equal(tts.activeProvider().name, 'azure');
  });
  withEnv({ MINIMAX_API_KEY: undefined, AZURE_SPEECH_KEY: undefined, AZURE_SPEECH_REGION: undefined, TTS_PROVIDER: undefined }, () => {
    assert.equal(tts.activeProvider(), null);
  });
  withEnv({ MINIMAX_API_KEY: undefined, TTS_PROVIDER: 'minimax' }, () => assert.equal(tts.activeProvider(), null));
});

test('cache keys differ by provider, speaker and pinyin vs text', () => {
  const { minimax: m, azure: a } = tts.PROVIDERS;
  const hao = { text: '好', speaker: 'A', speed: 'normal' };
  assert.notEqual(tts.cacheKey(m, hao), tts.cacheKey(a, hao));
  assert.notEqual(tts.cacheKey(m, hao), tts.cacheKey(m, { ...hao, speaker: 'B' }));
  assert.notEqual(tts.cacheKey(m, { ...hao, text: '', pinyin: { syllable: 'hao', tone: 3 } }), tts.cacheKey(m, { ...hao, text: 'hao3' }));
});

test('MiniMax body reads pinyin as a toned syllable and uses the speaker voice', () => {
  const body = minimax.buildBody({ text: '', pinyin: { syllable: 'ma', tone: 3 }, speaker: 'B', speed: 'slow' });
  assert.equal(body.text, '(ma3)');
  assert.equal(body.voice_setting.voice_id, minimax.VOICES.B);
  assert.equal(body.voice_setting.speed, minimax.RATES.slow);
  assert.equal(body.language_boost, 'Chinese');
  assert.equal(body.audio_setting.format, 'mp3');
  assert.equal(minimax.buildBody({ text: '你好', speaker: 'A', speed: 'normal' }).text, '你好');
});

test('MiniMax synthesize decodes hex audio and reports API errors', async () => {
  process.env.MINIMAX_API_KEY = 'secret';
  let call;
  const audio = await minimax.synthesize({ text: '你好', speaker: 'A', speed: 'normal' }, async (url, options) => {
    call = { url, options };
    return { ok: true, json: async () => ({ data: { audio: '010203', status: 2 }, base_resp: { status_code: 0, status_msg: 'success' } }) };
  });
  assert.equal(call.url, 'https://api.minimax.io/v1/t2a_v2');
  assert.equal(call.options.headers.Authorization, 'Bearer secret');
  assert.equal(JSON.parse(call.options.body).text, '你好');
  assert.deepEqual([...audio], [1, 2, 3]);
  await assert.rejects(minimax.synthesize({ text: '你', speaker: 'A', speed: 'normal' }, async () => ({ ok: true, json: async () => ({ base_resp: { status_code: 1004, status_msg: 'auth failed' } }) })), /1004/);
  await assert.rejects(minimax.synthesize({ text: '你', speaker: 'A', speed: 'normal' }, async () => ({ ok: false, status: 500 })), /500/);
  delete process.env.MINIMAX_API_KEY;
});
