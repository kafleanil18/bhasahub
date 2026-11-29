// HSK 1: built-in lessons 4–15 plus studio lessons up to 59. HSK 2: built-in lessons 1–15.
// The studio saves the whole list, so the cap covers both levels.
const MAX_CONVERSATION_LESSONS = 80;
const CONVERSATION_LESSON_ID = /^(lesson-(?:[4-9]|[1-5]\d)|hsk2-lesson-(?:[1-9]|1[0-5]))$/;
const conversationLessonIdMatches = lesson => {
  const id = typeof lesson?.id === 'string' ? lesson.id : '';
  if (!CONVERSATION_LESSON_ID.test(id)) return false;
  const level = id.startsWith('hsk2-') ? 2 : 1;
  return (Number(lesson.level) || 1) === level && String(lesson.number).replace(/^0+/, '') === id.slice(id.lastIndexOf('-') + 1);
};

module.exports = { MAX_CONVERSATION_LESSONS, conversationLessonIdMatches };
