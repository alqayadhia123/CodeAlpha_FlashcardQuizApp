import type { Flashcard } from './card';
import { normalizeArabic } from '../features/study/text/normalizeArabic';

export type StudyMode = 'flashcards' | 'learn' | 'write' | 'match' | 'mock-test';

export interface MatchPair {
  id: number;
  prompt: string;
  answer: string;
}

export interface QuizQuestion {
  id: number;
  prompt: string;
  correctAnswer: string;
  options: string[];
}

export function normalizeAnswer(value: string): string {
  // Share Arabic normalization with Write mode while preserving technical
  // operators such as + and # (C++ !== C). Folding alif maqsura is an
  // explicit policy for this strict study-mode matcher.
  return normalizeArabic(value, { foldYa: true, stripPunctuation: false })
    .replace(/[.,!?؟،؛:(){}"'\u2018\u2019\u201C\u201D]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function answersMatch(expected: string, actual: string): boolean {
  const left = normalizeAnswer(expected);
  const right = normalizeAnswer(actual);
  return left.length > 0 && left === right;
}

export function shuffle<T>(items: readonly T[], random: () => number = Math.random): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

export function buildMatchPairs(cards: readonly Flashcard[], limit = 8): MatchPair[] {
  return cards
    .filter((card): card is Flashcard & { id: number } => typeof card.id === 'number')
    .slice(0, Math.max(0, limit))
    .map((card) => ({ id: card.id, prompt: card.question, answer: card.answer }));
}

export function buildMockQuestion(
  card: Flashcard,
  pool: readonly Flashcard[],
  random: () => number = Math.random,
): QuizQuestion {
  const normalizedTarget = normalizeAnswer(card.answer);
  const seenAnswers = new Set<string>();

  const distractors = shuffle(
    pool.filter((candidate) => {
      const isCurrentCard =
        card.id !== undefined && candidate.id !== undefined
          ? candidate.id === card.id
          : candidate === card;
      const normalized = normalizeAnswer(candidate.answer);

      if (isCurrentCard || !normalized || normalized === normalizedTarget || seenAnswers.has(normalized)) {
        return false;
      }

      seenAnswers.add(normalized);
      return true;
    }),
    random,
  )
    .map((candidate) => candidate.answer.trim())
    .slice(0, 3);

  return {
    id: card.id ?? -1,
    prompt: card.question,
    correctAnswer: card.answer,
    options: shuffle([card.answer, ...distractors], random),
  };
}

export function buildLearnQueue(
  cards: readonly Flashcard[],
  random: () => number = Math.random,
  roundSize = 7,
): Flashcard[] {
  return shuffle(cards, random).slice(0, Math.max(0, roundSize));
}

export function requeueMissed(
  queue: readonly Flashcard[],
  card: Flashcard,
  wasCorrect: boolean,
): Flashcard[] {
  return wasCorrect ? [...queue] : [...queue, card];
}
