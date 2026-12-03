import type {DefaultScheduler} from 'ts-fsrs';

export type SchedulerInstance = Awaited<ReturnType<typeof DefaultScheduler<'FSRS-7'>>>;
export type SrsCard = Parameters<SchedulerInstance['review']>[0]['card'];

export type Rating = 'again' | 'hard' | 'good' | 'easy';

export interface Flashcard {
  id?: number;
  question: string;
  answer: string;
  category: string;
  createdAt: number;
  updatedAt: number;
  reviewCount: number;
  correctCount: number;
  lastReviewedAt?: number;
  srsCard?: SrsCard;
  dueAt?: number;
}

export interface ReviewEvent {
  id?: number;
  cardId: number;
  rating: Rating;
  reviewedAt: number;
}

export type CardInput = Pick<Flashcard, 'question' | 'answer' | 'category'>;

export function validateCard(input: CardInput): string[] {
  const errors: string[] = [];
  if (!input.question.trim()) errors.push('Question is required.');
  if (!input.answer.trim()) errors.push('Answer is required.');
  if (!input.category.trim()) errors.push('Category is required.');
  if (input.question.length > 500) errors.push('Question must be 500 characters or fewer.');
  if (input.answer.length > 1000) errors.push('Answer must be 1000 characters or fewer.');
  if (input.category.length > 60) errors.push('Category must be 60 characters or fewer.');
  return errors;
}

export function accuracy(correct: number, attempts: number): number {
  return attempts > 0 ? Math.round(correct / attempts * 100) : 0;
}
