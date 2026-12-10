import { useCallback, useMemo } from 'react';
import { practiceTools } from './practiceTools';
import { useShowsFreeMockTest } from '../tests/useShowsFreeMockTest';
import SpotlightTour from '../components/SpotlightTour';

export const TOUR_SEEN_KEY = 'studioTourSeen';

const tips = {
  tests: 'Sit a full HSK 1 paper for free, timed the way the real exam runs, then review every answer you missed. With a free week or a plan, every mock test is on your HSK course pages.',
  pinyin: 'Tap any syllable to hear it. Say it out loud straight after, then replay to compare. Getting the four tones right early saves a lot of relearning later.',
  trace: 'Watch the strokes animate, trace over them, then try writing the character from memory. Stroke order matters, so follow the numbers.',
  listening: 'Hear a word, then choose what it means. Headphones help. Replay as often as you like before you answer.',
  sentences: 'Put the words in the right order to build a sentence. Chinese usually goes: who → when → where → action → what.',
  measures: 'Choose the right counting word for each thing. 个 works as a fallback, but learning 本, 张 and 只 makes you sound natural.',
  numbers: 'Practise the numbers you meet every day: prices, times and dates. Say each answer aloud before you type it.',
  dictation: 'Listen to a recording and write what you hear. Short daily sessions train your ear faster than one long one.',
  conversation: 'Work through guided conversations line by line. Speak each line aloud and repeat it until it feels natural.',
};

// The free mock test stop appears only when the studio shows it (see useShowsFreeMockTest);
// students with every mock test find them on their HSK course pages instead.
function tourSteps(withFreeTest) {
  const tools = practiceTools.filter(([id]) => id !== 'tests' || withFreeTest);
  return [
    { selector: '#practice-studio .hero-practice-heading', title: 'Welcome to your practice studio', tip: `There are ${tools.length} ways to practise here. Let’s take a quick look at each one. You can leave the tour at any time.` },
    ...tools.map(([id, title]) => ({ selector: `#practice-studio .hero-practice-${id}`, title: id === 'tests' ? 'HSK 1 free mock test' : title, tip: tips[id] })),
  ];
}

export default function StudioTour({ onClose, user }) {
  const withFreeTest = useShowsFreeMockTest(user);
  const steps = useMemo(() => tourSteps(withFreeTest), [withFreeTest]);
  const finish = useCallback(() => {
    try { localStorage.setItem(TOUR_SEEN_KEY, '1'); } catch { /* storage may be unavailable */ }
    onClose();
  }, [onClose]);

  return <SpotlightTour steps={steps} onClose={finish} />;
}
