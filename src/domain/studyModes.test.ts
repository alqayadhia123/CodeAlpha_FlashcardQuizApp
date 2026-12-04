import { describe, expect, it } from 'vitest';
import {
  answersMatch,
  buildLearnQueue,
  buildMatchPairs,
  buildMockQuestion,
  normalizeAnswer,
  requeueMissed,
} from './studyModes';
import type { Flashcard } from './card';

const cards: Flashcard[] = [
  { id: 1, question: 'Capital of Yemen?', answer: 'صنعاء', category: 'Geography', createdAt: 1, updatedAt: 1, reviewCount: 0, correctCount: 0 },
  { id: 2, question: '2 + 2?', answer: '4', category: 'Math', createdAt: 1, updatedAt: 1, reviewCount: 0, correctCount: 0 },
  { id: 3, question: 'Largest ocean?', answer: 'Pacific', category: 'Geography', createdAt: 1, updatedAt: 1, reviewCount: 0, correctCount: 0 },
  { id: 4, question: 'Red planet?', answer: 'Mars', category: 'Science', createdAt: 1, updatedAt: 1, reviewCount: 0, correctCount: 0 },
];

describe('study modes', () => {
  it('normalizes Arabic diacritics', () => {
    expect(normalizeAnswer('إِسْلَامٌ')).toBe('اسلام');
  });

  it('uses shared Arabic normalization for bidi controls and Arabic digits', () => {
    expect(normalizeAnswer('أحمد ١٢٣')).toBe('احمد 123');
    expect(normalizeAnswer('\u202Eصنعاء\u202C')).toBe('صنعاء');
  });

  it('compares normalized answers', () => {
    expect(answersMatch('صَنْعَاء', 'صنعاء')).toBe(true);
  });

  it('rejects approximate and partial answers', () => {
    expect(answersMatch('JavaScript', 'Java')).toBe(false);
    expect(answersMatch('صنعاء', 'صنعاء تقريباً')).toBe(false);
  });

  it('preserves technical-significant plus and hash characters', () => {
    expect(answersMatch('C++', 'C')).toBe(false);
    expect(answersMatch('C#', 'C')).toBe(false);
    expect(answersMatch('C++', 'c++')).toBe(true);
  });

  it('builds matching pairs for persisted cards', () => {
    expect(buildMatchPairs(cards)).toHaveLength(4);
  });

  it('creates unique multiple-choice options', () => {
    const question = buildMockQuestion(cards[0], cards, () => 0.4);
    expect(question.options).toContain(question.correctAnswer);
    expect(new Set(question.options).size).toBe(question.options.length);
    expect(question.options).toHaveLength(4);
  });

  it('filters distractors equivalent to the correct answer after normalization', () => {
    const target = { ...cards[0], answer: 'إِسْلَامٌ' };
    const equivalent = { ...cards[1], answer: 'اسلام' };
    const question = buildMockQuestion(target, [target, equivalent, cards[2], cards[3]], () => 0.5);

    expect(question.options.some((option) => normalizeAnswer(option) === normalizeAnswer(target.answer))).toBe(true);
    expect(question.options.filter((option) => normalizeAnswer(option) === normalizeAnswer(target.answer))).toHaveLength(1);
  });

  it('deduplicates distractors by normalized answer', () => {
    const first = { ...cards[1], answer: 'Pacific' };
    const second = { ...cards[2], answer: ' PACIFIC ' };
    const question = buildMockQuestion(cards[0], [cards[0], first, second, cards[3]], () => 0.5);

    expect(question.options.filter((option) => normalizeAnswer(option) === 'pacific')).toHaveLength(1);
  });

  it('does not exclude unrelated cards when IDs are missing', () => {
    const current: Flashcard = { ...cards[0], id: undefined };
    const other: Flashcard = { ...cards[1], id: undefined };
    const question = buildMockQuestion(current, [current, other, cards[2]], () => 0.5);

    expect(question.options).toContain(other.answer);
  });

  it('limits learn rounds and requeues misses', () => {
    const queue = buildLearnQueue(cards, () => 0, 3);
    expect(queue).toHaveLength(3);
    expect(requeueMissed(queue, cards[0], false)).toHaveLength(4);
    expect(requeueMissed(queue, cards[0], true)).toHaveLength(3);
  });
});
