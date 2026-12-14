import manifest from './pinyinAudioManifest.json';

const audioCmn = new Set(manifest.audioCmn);
const pinYinSound = new Set(manifest.pinYinSound);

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
