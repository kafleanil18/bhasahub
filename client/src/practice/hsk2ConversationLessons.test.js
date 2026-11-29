import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { hsk2Lessons } from './hsk2ConversationLessons.js';
import { bookLessons, groupByLevel, lessonLevel, mergeStoredLessons } from './conversationLessons.js';

const { conversationLessonIdMatches } = createRequire(import.meta.url)('../../../server/utils/conversationLessons.js');

test('HSK 2 has fifteen complete lessons the server will accept when saved', () => {
  assert.equal(hsk2Lessons.length, 15);
  hsk2Lessons.forEach((lesson, i) => {
    assert.equal(lesson.id, `hsk2-lesson-${i + 1}`);
    assert.equal(lessonLevel(lesson), 2);
    assert.ok(conversationLessonIdMatches(lesson), lesson.id);
    for (const key of ['title', 'subtitle', 'topic', 'image', 'imageAlt', 'intro']) assert.ok(lesson[key], `${lesson.id} ${key}`);
    assert.equal(lesson.exchanges.length, 3);
    for (const exchange of lesson.exchanges) for (const turn of exchange.turns) {
      assert.ok(['A', 'B'].includes(turn.speaker));
      assert.ok(turn.chinese && turn.pinyin && turn.english, `${lesson.id}: ${turn.chinese}`);
    }
    assert.ok(lesson.words.length >= 8);
    for (const word of lesson.words) assert.ok(word.chinese && word.pinyin && word.type && word.meaning, `${lesson.id}: ${word.chinese}`);
  });
  assert.equal(new Set(hsk2Lessons.map(lesson => lesson.image)).size, 15, 'each lesson has its own picture');
});

test('levels sort and group HSK 1 before HSK 2, and saved edits replace built-in lessons', () => {
  const edited = { ...hsk2Lessons[0], title: 'edited' };
  const merged = mergeStoredLessons([...hsk2Lessons, ...bookLessons], [edited, { ...bookLessons[0], id: 'lesson-16', number: '16' }]);
  assert.deepEqual(merged.slice(0, 2).map(lesson => lesson.id), ['lesson-4', 'lesson-5']);
  assert.equal(merged.find(lesson => lesson.id === 'hsk2-lesson-1').title, 'edited');
  assert.deepEqual(groupByLevel(merged).map(([level, group]) => [level, group.length]), [[1, 13], [2, 15]]);
});
