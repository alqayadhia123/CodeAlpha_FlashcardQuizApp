import type {AnswerComparison} from '../types';
import {normalizeArabic} from './normalizeArabic';

/**
 * Exact normalized equality is the only automatic success condition.
 * Non-empty alternatives are deliberately sent to learner self-review.
 */
export function compareAnswer(expected: string, actual: string): AnswerComparison {
  const normalizedActual = normalizeArabic(actual);
  if (!normalizedActual) return 'empty';
  const normalizedExpected = normalizeArabic(expected);
  return normalizedExpected.length > 0 && normalizedExpected === normalizedActual
    ? 'exact'
    : 'needs-review';
}
