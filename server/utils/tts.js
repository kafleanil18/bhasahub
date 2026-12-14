const crypto = require('node:crypto');
const azure = require('./azureTts');
const minimax = require('./minimaxTts');

const MAX_LENGTH = azure.MAX_LENGTH;
const CHINESE = /[㐀-鿿]/;
// A pinyin syllable with a tone number (5 = neutral). ü may be written as v or ü.
const PINYIN = /^([a-zü]{1,6})([1-5])$/;

const azureProvider = {
  name: 'azure',
  supportsPinyin: false,
  configured: azure.azureConfigured,
  voice: speaker => azure.VOICES[speaker],
  rate: speed => azure.RATES[speed],
  synthesize: (request, fetchImpl) => azure.synthesize(request, fetchImpl),
};
const minimaxProvider = {
  name: 'minimax',
  supportsPinyin: true,
  configured: minimax.configured,
  voice: speaker => `${minimax.MODEL}:${minimax.VOICES[speaker]}`,
  rate: speed => String(minimax.RATES[speed]),
  synthesize: (request, fetchImpl) => minimax.synthesize(request, fetchImpl),
};
const PROVIDERS = { azure: azureProvider, minimax: minimaxProvider };

// TTS_PROVIDER picks one explicitly; otherwise MiniMax when its key is set, then Azure.
function activeProvider() {
  const chosen = PROVIDERS[(process.env.TTS_PROVIDER || '').toLowerCase()];
  if (chosen) return chosen.configured() ? chosen : null;
  return [minimaxProvider, azureProvider].find(provider => provider.configured()) || null;
}

// Returns the cleaned request, or null when it is neither short Chinese text nor one pinyin syllable.
function normalizeRequest({ text, pinyin, speaker, speed }) {
  const base = { speaker: speaker === 'B' ? 'B' : 'A', speed: speed === 'slow' ? 'slow' : 'normal' };
  if (typeof pinyin === 'string' && pinyin) {
    const match = pinyin.normalize('NFC').trim().toLowerCase().replace(/v/g, 'ü').match(PINYIN);
    return match ? { ...base, text: '', pinyin: { syllable: match[1], tone: Number(match[2]) } } : null;
  }
  const clean = typeof text === 'string' ? text.normalize('NFC').replace(/\s+/g, ' ').trim() : '';
  if (!clean || clean.length > MAX_LENGTH || !CHINESE.test(clean)) return null;
  return { ...base, text: clean };
}

function label(request) {
  return request.pinyin ? `${request.pinyin.syllable}${request.pinyin.tone}` : request.text;
}

function cacheKey(provider, request) {
  return crypto.createHash('sha256')
    .update(JSON.stringify([provider.name, provider.voice(request.speaker), provider.rate(request.speed), request.pinyin ? 'pinyin' : 'text', label(request)]))
    .digest('hex');
}

module.exports = { PROVIDERS, MAX_LENGTH, activeProvider, normalizeRequest, cacheKey, label };
