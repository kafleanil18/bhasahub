// Facts for the "About HSK" page: the HSK 3.0 exam, given worldwide since 13 December 2026.
// Word counts are cumulative, from the November 2025 syllabus. Questions, times and scores are from
// Chinese Testing International (chinesetest.cn); times include filling in candidate details and the answer sheet.
export const hskLevels = [
  { level: 1, words: 300, questions: 40, goodFor: 'A first milestone and a confidence boost', minutes: 40, score: 200, pass: 120, skills: ['listening', 'reading'], can: 'Greet people, count, and introduce yourself.' },
  { level: 2, words: 500, questions: 60, goodFor: 'Short trips and basic daily needs in China', minutes: 60, score: 300, pass: 180, skills: ['listening', 'reading', 'writing'], can: 'Chat simply about everyday things.' },
  { level: 3, words: 1000, questions: 70, goodFor: 'Many scholarships and Chinese language programmes', minutes: 83, score: 300, pass: 180, skills: ['listening', 'reading', 'writing'], can: 'Get by in daily life, study and travel in China.' },
  { level: 4, words: 2000, questions: 70, goodFor: 'Most bachelor’s degrees taught in Chinese', minutes: 85, score: 300, pass: 180, skills: ['listening', 'reading', 'writing'], can: 'Talk fluently with native speakers on many topics.' },
  { level: 5, words: 3600, questions: 72, goodFor: 'Master’s degrees and jobs that use Chinese', minutes: 110, score: 300, pass: 180, skills: ['listening', 'reading', 'writing'], can: 'Read newspapers, watch films and give a talk.' },
  { level: 6, words: 5400, questions: 82, goodFor: 'Translation work and the most demanding programmes', minutes: 125, score: 300, pass: 180, skills: ['listening', 'reading', 'writing'], can: 'Understand almost anything and express yourself with ease.' },
];

export const skills = {
  listening: { icon: 'headphones', name: 'Listening', zh: '听力', text: 'Hear short dialogues and talks, then choose the right picture or answer.' },
  reading: { icon: 'book', name: 'Reading', zh: '阅读', text: 'Match sentences, fill gaps and answer questions on passages. HSK 1–2 show pinyin.' },
  writing: { icon: 'brush', name: 'Writing', zh: '书写', text: 'From HSK 2: starts with short tasks and builds up to longer texts.' },
};

export const registerSteps = [
  ['target', 'Find your level', 'Take a mock test and aim for the level you can pass comfortably.'],
  ['pencil', 'Register online', 'Book at chinesetest.cn: choose paper or computer, a test centre and a date.'],
  ['file', 'Sit the exam', 'Bring your admission ticket and the ID you registered with.'],
  ['checkCircle', 'Get your results', 'About 2 weeks for computer tests, about a month for paper tests.'],
];
