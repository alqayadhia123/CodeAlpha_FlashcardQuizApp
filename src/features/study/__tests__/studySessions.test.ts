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

describe('normalizeArabic', () => {
  it('removes diacritics and tatweel', () => {
    expect(normalizeArabic('مَـرْحَباً')).toBe('مرحبا');
  });
  it('folds alef and converts Arabic-Indic digits', () => {
    expect(normalizeArabic('أحمد ١٢٣')).toBe('احمد 123');
    expect(normalizeArabic('أحمد ۱۲۳')).toBe('احمد 123');
  });
  it('preserves taa marbuta and alif maqsura by default', () => {
    expect(normalizeArabic('مدرسة')).toBe('مدرسة');
    expect(normalizeArabic('مدرسه')).not.toBe('مدرسة');
    expect(normalizeArabic('على')).toBe('على');
    expect(normalizeArabic('على', {foldYa: true})).toBe('علي');
  });
  it('folds taa marbuta only when requested', () => {
    expect(normalizeArabic('مدرسة', {foldTaMarbuta: true})).toBe('مدرسه');
  });
  it('can preserve alef distinctions when requested', () => {
    expect(normalizeArabic('أحمد', {foldAlef: false})).not.toBe(normalizeArabic('احمد'));
  });
});

describe('compareAnswer', () => {
  it('returns exact after normalization', () => {
    expect(compareAnswer('إِسْلام', 'اسلام').verdict).toBe('exact');
  });
  it('sends a one-character difference in a longer word to self-review', () => {
    expect(compareAnswer('مكتبه', 'مكتبة').verdict).toBe('needs-review');
  });
  it('classifies a short different word as wrong', () => {
    expect(compareAnswer('بيت', 'بنت').verdict).toBe('wrong');
  });
  it('classifies an empty answer as wrong', () => {
    expect(compareAnswer('  ', 'كتاب').verdict).toBe('wrong');
  });
  it('exposes normalized values and edit distance', () => {
    const result = compareAnswer('Java', 'JavaScript');
    expect(result.normalizedInput).toBe('java');
    expect(result.normalizedExpected).toBe('javascript');
    expect(result.distance).toBeGreaterThan(0);
    expect(result.verdict).toBe('wrong');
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
  it('checks an answer without accepting approximate text automatically', () => {
    const typed = writeSessionReducer(createWriteSession(), {type: 'TYPE', value: 'Java'});
    const checked = writeSessionReducer(typed, {type: 'CHECK', expected: 'JavaScript'});
    expect(checked.checked).toBe(true);
    expect(checked.comparison).toBe('wrong');
    expect(writeSessionReducer(checked, {type: 'TYPE', value: 'JavaScript'})).toBe(checked);
  });
  it('does not check an empty response', () => {
    expect(writeSessionReducer(createWriteSession(), {type: 'CHECK', expected: 'answer'}).checked).toBe(false);
  });
});
