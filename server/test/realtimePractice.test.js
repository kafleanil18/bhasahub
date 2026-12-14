const { test, mock } = require('node:test');
const assert = require('node:assert/strict');
const router = require('../routes/realtimePractice');

const sessionHandler = router.stack.find(layer => layer.route?.path === '/session').route.stack.at(-1).handle;
function reply() {
  return {
    code: 200,
    headers: {},
    set(name, value) { this.headers[name] = value; return this; },
    status(code) { this.code = code; return this; },
    type(value) { this.contentType = value; return this; },
    json(body) { this.body = body; return this; },
    send(body) { this.body = body; return this; },
  };
}

test('Realtime session keeps the API key on the server and sends a scoped Mandarin tutor prompt', async () => {
  const prior = process.env.OPENAI_API_KEY;
  process.env.OPENAI_API_KEY = 'test-server-key';
  let upstream;
  mock.method(global, 'fetch', async (url, options) => {
    upstream = { url, options };
    return new Response('v=0\r\nanswer', { status: 201 });
  });
  try {
    const res = reply();
    await sessionHandler({ user: { id: 'student-123' }, body: { sdp: 'v=0\r\noffer', topic: 'greetings', level: 1 } }, res);
    assert.equal(res.code, 200);
    assert.equal(res.contentType, 'application/sdp');
    assert.equal(res.body, 'v=0\r\nanswer');
    assert.equal(res.headers['Cache-Control'], 'no-store');
    assert.equal(upstream.url, 'https://api.openai.com/v1/realtime/calls');
    assert.equal(upstream.options.headers.Authorization, 'Bearer test-server-key');
    assert.notEqual(upstream.options.headers['OpenAI-Safety-Identifier'], 'student-123');
    assert.equal(upstream.options.body.get('sdp'), 'v=0\r\noffer');
    const session = JSON.parse(upstream.options.body.get('session'));
    assert.equal(session.model, 'gpt-realtime-2.1-mini');
    assert.match(session.instructions, /greetings at HSK 1 level/);
    assert.equal(session.audio.input.transcription.language, 'zh');
  } finally {
    mock.restoreAll();
    if (prior === undefined) delete process.env.OPENAI_API_KEY;
    else process.env.OPENAI_API_KEY = prior;
  }
});

test('Realtime session explains exhausted API credits', async () => {
  const prior = process.env.OPENAI_API_KEY;
  process.env.OPENAI_API_KEY = 'test-server-key';
  mock.method(global, 'fetch', async () => new Response(JSON.stringify({ error: { type: 'insufficient_quota', code: 'credit_balance_exhausted' } }), { status: 429, headers: { 'Content-Type': 'application/json' } }));
  try {
    const res = reply();
    await sessionHandler({ user: { id: 'student-123' }, body: { sdp: 'v=0\r\noffer', topic: 'greetings', level: 1 } }, res);
    assert.equal(res.code, 503);
    assert.match(res.body.error, /credits are exhausted/);
  } finally {
    mock.restoreAll();
    if (prior === undefined) delete process.env.OPENAI_API_KEY;
    else process.env.OPENAI_API_KEY = prior;
  }
});
