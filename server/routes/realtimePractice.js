const crypto = require('node:crypto');
const express = require('express');
const rateLimit = require('express-rate-limit');
const { requireAuth } = require('../middleware/auth');
const { hasTestAccess } = require('../utils/testAccess');

const router = express.Router();
const limiter = rateLimit({ windowMs: 60 * 60 * 1000, max: 10, standardHeaders: true, legacyHeaders: false });
async function requirePracticeAccess(req, res, next) {
  try {
    if (!await hasTestAccess(req.user)) return res.status(403).json({ error: 'Practice access is required.' });
    next();
  } catch { res.status(503).json({ error: 'Could not check practice access.' }); }
}

router.get('/status', requireAuth, requirePracticeAccess, (_req, res) => {
  res.set('Cache-Control', 'no-store').json({ enabled: Boolean(process.env.OPENAI_API_KEY) });
});

router.post('/session', requireAuth, requirePracticeAccess, limiter, async (req, res) => {
  res.set('Cache-Control', 'no-store');
  if (!process.env.OPENAI_API_KEY) return res.status(503).json({ error: 'Live speaking practice is not configured yet.' });
  const sdp = req.body?.sdp;
  if (typeof sdp !== 'string' || !sdp.startsWith('v=0') || sdp.length > 65536) {
    return res.status(400).json({ error: 'A valid WebRTC offer is required.' });
  }
  const topic = typeof req.body?.topic === 'string' ? req.body.topic.trim().slice(0, 80) : '';
  const level = req.body?.level === 2 ? 2 : 1;
  const session = {
    type: 'realtime',
    model: 'gpt-realtime-2.1-mini',
    instructions: [
      'You are a patient Mandarin speaking partner for an adult beginner.',
      `Practise a short conversation about ${topic || 'everyday greetings'} at HSK ${level} level.`,
      'Speak mostly in short, natural Mandarin sentences. Use English briefly when the learner asks for help.',
      'Ask one question at a time, give the learner time to answer, and gently correct one important mistake at a time.',
      'Do not claim to score pronunciation precisely. Keep responses brief and conversational.',
    ].join(' '),
    audio: { output: { voice: 'marin' }, input: { transcription: { model: 'gpt-transcribe', language: 'zh' } } },
  };
  const form = new FormData();
  form.set('sdp', sdp);
  form.set('session', JSON.stringify(session));
  try {
    const upstream = await fetch('https://api.openai.com/v1/realtime/calls', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
        'OpenAI-Safety-Identifier': crypto.createHash('sha256').update(req.user.id).digest('hex'),
      },
      body: form,
      signal: AbortSignal.timeout(20000),
    });
    if (!upstream.ok) {
      const detail = await upstream.json().catch(() => ({}));
      const code = detail.error?.code;
      console.error('OpenAI Realtime session failed:', upstream.status, code || 'unknown');
      if (code === 'credit_balance_exhausted' || detail.error?.type === 'insufficient_quota') {
        return res.status(503).json({ error: 'OpenAI API credits are exhausted. Add credits to the project to use live speaking practice.' });
      }
      if (upstream.status === 429) return res.status(429).json({ error: 'OpenAI is receiving too many requests. Try again shortly.' });
      if (upstream.status === 401 || upstream.status === 403) {
        return res.status(503).json({ error: 'The OpenAI API key does not have access to Realtime. Check the project key and permissions.' });
      }
      return res.status(502).json({ error: 'Could not start live speaking practice. Please try again.' });
    }
    res.type('application/sdp').send(await upstream.text());
  } catch (error) {
    console.error('OpenAI Realtime connection failed:', error.message);
    res.status(502).json({ error: 'Could not connect to live speaking practice.' });
  }
});

module.exports = router;
