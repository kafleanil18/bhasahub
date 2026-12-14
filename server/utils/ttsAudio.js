const TtsAudio = require('../models/TtsAudio');
const tts = require('./tts');

const inFlight = new Map();

// The saved clip for this request, or null if it has not been made yet.
async function cachedAudio(provider, request) {
  const cached = await TtsAudio.findOne({ key: tts.cacheKey(provider, request) }).select('audio').lean();
  if (!cached) return null;
  return Buffer.isBuffer(cached.audio) ? cached.audio : Buffer.from(cached.audio.buffer);
}

// Makes the clip with the provider and saves it. Two students asking for the same new clip at once
// share one provider call, so each clip is only paid for once.
function createAudio(provider, request) {
  const key = tts.cacheKey(provider, request);
  if (!inFlight.has(key)) {
    inFlight.set(key, provider.synthesize(request).then(async audio => {
      await TtsAudio.updateOne({ key }, { $setOnInsert: { key, text: tts.label(request), voice: provider.voice(request.speaker), rate: provider.rate(request.speed), audio } }, { upsert: true });
      return audio;
    }).finally(() => inFlight.delete(key)));
  }
  return inFlight.get(key);
}

function sendAudio(res, audio) {
  res.set({ 'Content-Type': 'audio/mpeg', 'Cache-Control': 'public, max-age=31536000, immutable' });
  res.send(audio);
}

module.exports = { cachedAudio, createAudio, sendAudio };
