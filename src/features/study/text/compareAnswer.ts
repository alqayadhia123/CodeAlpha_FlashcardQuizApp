import { normalizeArabic, type NormalizeOptions } from './normalizeArabic';

export type AnswerVerdict = 'exact' | 'needs-review' | 'wrong';

export interface CompareResult {
  verdict: AnswerVerdict;
  normalizedInput: string;
  normalizedExpected: string;
  distance: number;
}

export interface CompareOptions extends NormalizeOptions {
  /** Maximum edit distance that is sent to self-review. */
  reviewThreshold?: (expectedLength: number) => number;
}

const defaultThreshold = (len: number): number => {
  if (len < 4) return 0;
  if (len < 9) return 1;
  return 2;
};

export function levenshtein(a: string, b: string): number {
  if (a === b) return 0;
  const s = Array.from(a);
  const t = Array.from(b);
  if (!s.length) return t.length;
  if (!t.length) return s.length;

  let prev = Array.from({ length: t.length + 1 }, (_, i) => i);
  for (let i = 1; i <= s.length; i++) {
    const cur = [i];
    for (let j = 1; j <= t.length; j++) {
      const cost = s[i - 1] === t[j - 1] ? 0 : 1;
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + cost);
    }
    prev = cur;
  }
  return prev[t.length];
}

/**
 * exact        → full equality after normalization.
 * needs-review → close answer; never accepted automatically.
 * wrong        → no close match; show the expected answer.
 */
export function compareAnswer(
  input: string,
  expected: string,
  options: CompareOptions = {},
): CompareResult {
  const { reviewThreshold = defaultThreshold, ...norm } = options;
  const a = normalizeArabic(input, norm);
  const b = normalizeArabic(expected, norm);

  if (!a || !b) {
    return {
      verdict: 'wrong',
      normalizedInput: a,
      normalizedExpected: b,
      distance: Math.max(Array.from(a).length, Array.from(b).length),
    };
  }
  if (a === b) {
    return { verdict: 'exact', normalizedInput: a, normalizedExpected: b, distance: 0 };
  }

  const distance = levenshtein(a, b);
  const verdict: AnswerVerdict =
    distance <= reviewThreshold(Array.from(b).length) ? 'needs-review' : 'wrong';

  return { verdict, normalizedInput: a, normalizedExpected: b, distance };
}
