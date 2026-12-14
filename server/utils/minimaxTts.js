// MiniMax speech (international platform, https://platform.minimax.io). Speaker A is female and
// speaker B is male, so dialogues sound like two people. Voices and model can be changed in the env.
const VOICES = {
  A: process.env.MINIMAX_VOICE_A || 'Chinese (Mandarin)_Warm_Girl',
  B: process.env.MINIMAX_VOICE_B || 'Chinese (Mandarin)_Gentleman',
};
const MODEL = process.env.MINIMAX_MODEL || 'speech-2.8-hd';
// Slightly slower than native speed for learners; "slow" is for careful listening.
const RATES = { normal: 0.9, slow: 0.7 };
const ENDPOINT = process.env.MINIMAX_TTS_URL || 'https://api.minimax.io/v1/t2a_v2';

function configured() {
  return Boolean(process.env.MINIMAX_API_KEY);
}

// MiniMax reads pinyin with a tone number written in parentheses, e.g. "(ma3)".
function spokenText({ text, pinyin }) {
  return pinyin ? `(${pinyin.syllable}${pinyin.tone})` : text;
}

function buildBody(request) {
  return {
    model: MODEL,
    text: spokenText(request),
    stream: false,
    language_boost: 'Chinese',
    output_format: 'hex',
    voice_setting: { voice_id: VOICES[request.speaker], speed: RATES[request.speed], vol: 1, pitch: 0 },
    audio_setting: { sample_rate: 24000, bitrate: 64000, format: 'mp3', channel: 1 },
  };
}

async function synthesize(request, fetchImpl = fetch) {
  const response = await fetchImpl(ENDPOINT, {
    method: 'POST',
    headers: { Authorization: `Bearer ${process.env.MINIMAX_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(buildBody(request)),
    signal: AbortSignal.timeout(20000),
  });
  if (!response.ok) throw new Error(`MiniMax speech request failed (${response.status})`);
  const data = await response.json();
  const status = data?.base_resp?.status_code;
  if (status !== 0) throw new Error(`MiniMax speech error ${status}: ${data?.base_resp?.status_msg || 'unknown'}`);
  const hex = data?.data?.audio;
  if (typeof hex !== 'string' || !hex) throw new Error('MiniMax returned no audio');
  return Buffer.from(hex, 'hex');
}

module.exports = { name: 'minimax', VOICES, MODEL, RATES, supportsPinyin: true, configured, buildBody, synthesize };
