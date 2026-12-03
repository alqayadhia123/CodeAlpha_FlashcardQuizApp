export interface NormalizeOptions {
  foldAlef?: boolean;
  foldYa?: boolean;
  foldTaMarbuta?: boolean;
  stripPunctuation?: boolean;
}

const DEFAULTS: Required<NormalizeOptions> = {
  foldAlef: true,
  foldYa: false,
  foldTaMarbuta: false,
  stripPunctuation: true,
};

const ARABIC_INDIC = '٠١٢٣٤٥٦٧٨٩';
const EXT_INDIC = '۰۱۲۳۴۵۶۷۸۹';

function toLatinDigits(text: string): string {
  return text.replace(/[٠-٩۰-۹]/g, (ch) => {
    const arabicIndex = ARABIC_INDIC.indexOf(ch);
    return String(arabicIndex >= 0 ? arabicIndex : EXT_INDIC.indexOf(ch));
  });
}

export function normalizeArabic(input: string, options: NormalizeOptions = {}): string {
  const o = { ...DEFAULTS, ...options };
  let t = String(input ?? '').normalize('NFKC');

  t = toLatinDigits(t);
  t = t.replace(/[\u200B-\u200F\u202A-\u202E\u2066-\u2069\uFEFF]/g, '');
  t = t.replace(/[\u064B-\u065F\u0670]/g, '');
  t = t.replace(/\u0640/g, '');

  if (o.foldAlef) t = t.replace(/[أإآٱ]/g, 'ا');
  if (o.foldYa) t = t.replace(/ى/g, 'ي');
  if (o.foldTaMarbuta) t = t.replace(/ة/g, 'ه');

  t = t.toLowerCase();

  if (o.stripPunctuation) {
    t = t.replace(/[\u060C\u061B\u061F\u066A-\u066D]/g, ' ');
    t = t.replace(/[^\p{L}\p{N}\s]/gu, ' ');
  }

  return t.replace(/\s+/g, ' ').trim();
}
