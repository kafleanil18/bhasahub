const { test } = require('node:test');
const assert = require('node:assert/strict');
const { MAX_CONVERSATION_LESSONS, conversationLessonIdMatches } = require('../utils/conversationLessons');

test('conversation lesson ids accept HSK 1 and HSK 2 lessons with matching numbers and levels', () => {
  assert.ok(conversationLessonIdMatches({ id: 'lesson-4', number: '04' }));
  assert.ok(conversationLessonIdMatches({ id: 'lesson-59', number: '59' }));
  assert.ok(conversationLessonIdMatches({ id: 'hsk2-lesson-1', number: '01', level: 2 }));
  assert.ok(conversationLessonIdMatches({ id: 'hsk2-lesson-15', number: '15', level: 2 }));
  assert.ok(!conversationLessonIdMatches({ id: 'lesson-3', number: '03' }), 'HSK 1 lessons 1–3 are fixed');
  assert.ok(!conversationLessonIdMatches({ id: 'hsk2-lesson-16', number: '16', level: 2 }));
  assert.ok(!conversationLessonIdMatches({ id: 'hsk2-lesson-2', number: '03', level: 2 }), 'number must match id');
  assert.ok(!conversationLessonIdMatches({ id: 'hsk2-lesson-2', number: '02' }), 'HSK 2 ids need level 2');
  assert.ok(!conversationLessonIdMatches({ id: 'lesson-5', number: '05', level: 2 }), 'HSK 1 ids cannot claim level 2');
  assert.ok(!conversationLessonIdMatches({ id: 42, number: '42' }));
  assert.ok(MAX_CONVERSATION_LESSONS >= 12 + 15 + 44, 'room for every built-in and studio lesson');
});
