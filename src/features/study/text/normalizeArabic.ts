/**
 * Conservative, deterministic normalization for study-answer comparison.
 * It preserves taa marbuta and alif maqsura; only the existing product
 * equivalences (alif variants and diacritics) are applied.
 */
export function normalizeArabic(value: string): string {
  return value.normalize('NFKC').toLocaleLowerCase()
    .replace(/[ًٌٍَُِّْـ]/g, '')
    .replace(/[أإآ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/[.,!?؟،؛:(){}"'']/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}
