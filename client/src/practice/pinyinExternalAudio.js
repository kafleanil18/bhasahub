import manifest from './pinyinAudioManifest.json';

const audioCmn = new Set(manifest.audioCmn);
const pinYinSound = new Set(manifest.pinYinSound);
const toneMarks = {
  ā: ['a', 1], á: ['a', 2], ǎ: ['a', 3], à: ['a', 4],
  ē: ['e', 1], é: ['e', 2], ě: ['e', 3], è: ['e', 4],
  ī: ['i', 1], í: ['i', 2], ǐ: ['i', 3], ì: ['i', 4],
  ō: ['o', 1], ó: ['o', 2], ǒ: ['o', 3], ò: ['o', 4],
  ū: ['u', 1], ú: ['u', 2], ǔ: ['u', 3], ù: ['u', 4],
  ǖ: ['ü', 1], ǘ: ['ü', 2], ǚ: ['ü', 3], ǜ: ['ü', 4],
};

// The two upstream projects use v for ü in numbered syllable filenames.
export function pinyinExternalAudio(syllable, tone) {
  if (!syllable || !Number.isInteger(tone) || tone < 1 || tone > 4) return null;
  const name = `${syllable.toLowerCase().replaceAll('ü', 'v')}${tone}`;
  if (audioCmn.has(name)) {
    return {
      source: 'audio-cmn',
      url: `https://raw.githubusercontent.com/hugolpz/audio-cmn/master/64k/syllabs/cmn-${name}.mp3`,
    };
  }
  if (pinYinSound.has(name)) {
    return {
      source: 'PinYinSound',
      url: `https://raw.githubusercontent.com/cmguo/PinYinSound/master/${name}.mp3`,
    };
  }
  return null;
}

// Character and reference pages store marked pinyin, while the audio files use tone numbers.
export function pinyinExternalAudioForReading(reading) {
  if (typeof reading !== 'string') return null;
  const value = reading.trim().toLowerCase().normalize('NFC');
  const numbered = value.match(/^([a-züv]+)([1-4])$/);
  if (numbered) return pinyinExternalAudio(numbered[1].replaceAll('v', 'ü'), Number(numbered[2]));
  let syllable = '';
  let tone = 0;
  for (const character of value) {
    if (toneMarks[character]) {
      if (tone) return null;
      syllable += toneMarks[character][0];
      tone = toneMarks[character][1];
    } else if (/[a-zü]/.test(character)) {
      syllable += character;
    } else {
      return null;
    }
  }
  return tone ? pinyinExternalAudio(syllable, tone) : null;
}
