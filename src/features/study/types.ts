import type {Flashcard, Rating} from '../../domain/card';

export type AnswerComparison = 'exact' | 'needs-review' | 'wrong' | 'empty';

export interface StudyReviewPort {
  recordReview(cardId: number, rating: Rating): Promise<void>;
}

export type PersistedFlashcard = Flashcard & {id: number};
