import {describe, expect, it} from 'vitest';
import type {Flashcard} from '../../../domain/card';
import {compareAnswer} from '../text/compareAnswer';
import {normalizeArabic} from '../text/normalizeArabic';
import {
  createLearnSession,
  currentLearnCard,
  learnSessionReducer,
} from '../session/learnSession';
import {
  createWriteSession,
  writeSessionReducer,
} from '../session/writeSession';

const cards: Flashcard[] = [
  {id: 1, question: 'Q1', answer: 'إِسْلَامٌ', category: 'A', createdAt: 1, updatedAt: 1, reviewCount: 0, correctCount: 0},
  {id: 2, question: 'Q2', answer: 'صنعاء', category: 'A', createdAt: 1, updatedAt: 1, reviewCount: 0, correctCount: 0},
];

describe('study text policy', () => {
  it('normalizes Arabic diacritics and existing alef/ya variants', () => {
    expect(normalizeArabic('إِسْلَامٌ')).toBe('اسلام');
    expect(normalizeArabic('على')).toBe('علي');
  });
  it('does not collapse taa marbuta into haa', () => {
    expect(normalizeArabic('مدرسة')).not.toBe(normalizeArabic('مدرسه'));
  });
  it('marks only normalized exact matches as exact', () => {
    expect(compareAnswer('صَنْعَاء', 'صنعاء')).toBe('exact');
    expect(compareAnswer('JavaScript', 'Java')).toBe('needs-review');
    expect(compareAnswer('Answer', '   ')).toBe('empty');
  });
});

describe('learn session reducer', () => {
  it('requires reveal before grading and retries a missed card once', () => {
    const initial = createLearnSession(cards, () => 0);
    const first = currentLearnCard(initial)!;
    expect(learnSessionReducer(initial, {type: 'GRADE', cardId: first.id!, known: true})).toBe(initial);
    const revealed = learnSessionReducer(initial, {type: 'REVEAL'});
    const graded = learnSessionReducer(revealed, {type: 'GRADE', cardId: first.id!, known: false});
    expect(graded.queue).toHaveLength(3);
    expect(graded.retriedIds.has(first.id!)).toBe(true);
    const second = currentLearnCard(graded)!;
    const secondTurn = learnSessionReducer(
      learnSessionReducer(graded, {type: 'REVEAL'}),
      {type: 'GRADE', cardId: second.id!, known: true},
    );
    expect(secondTurn.position).toBe(2);
  });
  it('handles an empty session as completed', () => {
    expect(createLearnSession([]).completed).toBe(true);
    expect(currentLearnCard(createLearnSession([]))).toBeUndefined();
  });
});

describe('write session reducer', () => {
  it('checks an answer without accepting approximate text', () => {
    const typed = writeSessionReducer(createWriteSession(), {type: 'TYPE', value: 'Java'});
    const checked = writeSessionReducer(typed, {type: 'CHECK', expected: 'JavaScript'});
    expect(checked.checked).toBe(true);
    expect(checked.comparison).toBe('needs-review');
    expect(writeSessionReducer(checked, {type: 'TYPE', value: 'JavaScript'})).toBe(checked);
  });
  it('does not check an empty response', () => {
    expect(writeSessionReducer(createWriteSession(), {type: 'CHECK', expected: 'answer'}).checked).toBe(false);
  });
});
