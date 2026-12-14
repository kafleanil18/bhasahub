const express = require('express');
const rateLimit = require('express-rate-limit');
const tts = require('../utils/tts');
const { cachedAudio, createAudio, sendAudio } = require('../utils/ttsAudio');

const router = express.Router();
// Only new phrases cost provider characters, so only cache misses have a tight limit.
const newPhraseLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, max: 120,
  standardHeaders: true, legacyHeaders: false,
  message: { error: 'Too many new phrases. Please wait a moment.' },
});
const playLimiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 1500, standardHeaders: true, legacyHeaders: false });

router.get('/status', (req, res) => {
  const provider = tts.activeProvider();
  res.json({ enabled: Boolean(provider), provider: provider?.name || null, pinyin: Boolean(provider?.supportsPinyin) });
});

// GET /api/tts?text=你好 or ?pinyin=ma3, plus speaker=A|B&speed=normal|slow → MP3
// (public so <audio> can load it without headers).
router.get('/', playLimiter, async (req, res, next) => {
  const provider = tts.activeProvider();
  if (!provider) return res.status(503).json({ error: 'Natural voice is not set up.' });
  const request = tts.normalizeRequest(req.query);
  if (!request) return res.status(400).json({ error: `Send Chinese text up to ${tts.MAX_LENGTH} characters, or one pinyin syllable with a tone number.` });
  if (request.pinyin && !provider.supportsPinyin) return res.status(400).json({ error: 'This voice cannot read single pinyin syllables.' });
  try {
    const cached = await cachedAudio(provider, request);
    if (cached) return sendAudio(res, cached);
  } catch (error) { return next(error); }
  newPhraseLimiter(req, res, async () => {
    try {
      sendAudio(res, await createAudio(provider, request));
    } catch (error) {
      console.error(`${provider.name} TTS failed:`, error.message);
      res.status(502).json({ error: 'Could not create the audio. Please try again.' });
    }
  });
});

module.exports = router;
