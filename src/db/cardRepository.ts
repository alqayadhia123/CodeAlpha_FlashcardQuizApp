import {DefaultScheduler, Rating as FsrsRating} from 'ts-fsrs';
import {db} from './database';
import {
  validateCard,
  type CardInput,
  type Flashcard,
  type Rating,
  type ReviewEvent,
  type SchedulerInstance,
  type SrsCard,
} from '../domain/card';

const ratings: Rating[] = ['again', 'hard', 'good', 'easy'];

// Reject oversized backups before parsing or allocating database records.
export const MAX_BACKUP_BYTES = 5 * 1024 * 1024;
type FsrsGrade = Parameters<SchedulerInstance['review']>[0]['grade'];

const schedulerPromise = DefaultScheduler({
  version: 'FSRS-7',
  desiredRetention: 0.9,
  enableFuzz: false,
});

const fsrsGrades: Record<Rating, FsrsGrade> = {
  again: FsrsRating.Again,
  hard: FsrsRating.Hard,
  good: FsrsRating.Good,
  easy: FsrsRating.Easy,
};

type UnknownRecord = Record<string, unknown>;

function isRecord(value: unknown): value is UnknownRecord {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isFiniteNumber(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value);
}

function restoreDate(value: unknown, field: string): Date {
  if (typeof value !== 'string') {
    throw new Error(`Backup contains an invalid FSRS ${field} date.`);
  }
  const date = new Date(value);
  if (!Number.isFinite(date.getTime())) {
    throw new Error(`Backup contains an invalid FSRS ${field} date.`);
  }
  return date;
}

function restoreSrsCard(value: unknown): SrsCard | undefined {
  if (value === undefined) return undefined;
  if (!isRecord(value)) throw new Error('Backup contains an invalid FSRS card.');

  const numericFields = [
    'stabilityFast',
    'stability',
    'difficulty',
    'reps',
    'lapses',
    'scheduledDays',
  ] as const;

  if (numericFields.some((field) => !isFiniteNumber(value[field]))) {
    throw new Error('Backup contains incomplete or invalid FSRS scheduling state.');
  }
  if (
    (typeof value.cardId !== 'string' && typeof value.cardId !== 'number') ||
    ![0, 1, 2, 3].includes(Number(value.state)) ||
    !['new', 'learning', 'review'].includes(String(value.scheduleStatus))
  ) {
    throw new Error('Backup contains invalid FSRS card metadata.');
  }
  if (
    value.learningStep !== undefined &&
    (!isFiniteNumber(value.learningStep) || value.learningStep < 0)
  ) {
    throw new Error('Backup contains an invalid FSRS learning step.');
  }

  const dueAt = restoreDate(value.dueAt, 'dueAt');
  const lastReviewAt =
    value.lastReviewAt === null ? null : restoreDate(value.lastReviewAt, 'lastReviewAt');

  return {...value, dueAt, lastReviewAt} as unknown as SrsCard;
}

function parseBackupCard(value: unknown): Flashcard {
  if (!isRecord(value)) throw new Error('Backup contains an invalid flashcard.');

  const {id, question, answer, category, createdAt, updatedAt, reviewCount, correctCount} = value;
  if (
    !Number.isSafeInteger(id) ||
    (id as number) <= 0 ||
    typeof question !== 'string' ||
    typeof answer !== 'string' ||
    typeof category !== 'string' ||
    !isFiniteNumber(createdAt) ||
    !isFiniteNumber(updatedAt) ||
    !Number.isSafeInteger(reviewCount) ||
    (reviewCount as number) < 0 ||
    !Number.isSafeInteger(correctCount) ||
    (correctCount as number) < 0 ||
    (correctCount as number) > (reviewCount as number)
  ) {
    throw new Error('Backup contains invalid flashcard fields.');
  }

  const validationErrors = validateCard({question, answer, category});
  if (validationErrors.length > 0) {
    throw new Error(`Backup contains an invalid flashcard: ${validationErrors.join(' ')}`);
  }

  if (value.dueAt !== undefined && !isFiniteNumber(value.dueAt)) {
    throw new Error('Backup contains an invalid due timestamp.');
  }
  if (value.lastReviewedAt !== undefined && !isFiniteNumber(value.lastReviewedAt)) {
    throw new Error('Backup contains an invalid last-reviewed timestamp.');
  }

  const srsCard = restoreSrsCard(value.srsCard);
  if (srsCard && value.dueAt !== undefined && srsCard.dueAt.getTime() !== value.dueAt) {
    throw new Error('Backup contains inconsistent FSRS and flashcard due dates.');
  }

  return {...value, srsCard} as unknown as Flashcard;
}

function parseReviewEvent(value: unknown): ReviewEvent {
  if (
    !isRecord(value) ||
    !Number.isSafeInteger(value.cardId) ||
    (value.cardId as number) <= 0 ||
    !ratings.includes(value.rating as Rating) ||
    !isFiniteNumber(value.reviewedAt)
  ) {
    throw new Error('Backup contains an invalid review event.');
  }
  return {
    cardId: value.cardId as number,
    rating: value.rating as Rating,
    reviewedAt: value.reviewedAt,
  };
}

export const cardRepository = {
  async list(): Promise<Flashcard[]> {
    return db.cards.orderBy('updatedAt').reverse().toArray();
  },

  async dueCount(now = Date.now()): Promise<number> {
    return db.cards.filter((card) => card.dueAt === undefined || card.dueAt <= now).count();
  },

  async categories(): Promise<string[]> {
    const rows = await db.cards.orderBy('category').toArray();
    return Array.from(new Set(rows.map((card) => card.category)));
  },

  async save(input: CardInput, id?: number): Promise<number> {
    const errors = validateCard(input);
    if (errors.length > 0) throw new Error(errors.join(' '));

    const clean = {
      question: input.question.trim(),
      answer: input.answer.trim(),
      category: input.category.trim(),
    };
    const now = Date.now();

    if (id !== undefined) {
      if (!(await db.cards.get(id))) throw new Error('Flashcard not found.');
      await db.cards.update(id, {...clean, updatedAt: now});
      return id;
    }

    const createdId = await db.cards.add({
      ...clean,
      createdAt: now,
      updatedAt: now,
      reviewCount: 0,
      correctCount: 0,
    });
    if (createdId === undefined) throw new Error('Could not create flashcard.');
    return createdId;
  },

  async remove(id: number): Promise<void> {
    await db.transaction('rw', db.cards, db.reviews, async () => {
      await db.cards.delete(id);
      await db.reviews.where('cardId').equals(id).delete();
    });
  },

  async recordReview(id: number, rating: Rating): Promise<void> {
    if (!ratings.includes(rating)) throw new Error('Invalid review rating.');

    await db.transaction('rw', db.cards, db.reviews, async () => {
      const card = await db.cards.get(id);
      if (!card) throw new Error('Flashcard not found.');

      const now = Date.now();
      const scheduler = await schedulerPromise;
      const srsCard = card.srsCard ?? scheduler.newCard({now: new Date(card.createdAt)});
      const scheduled = scheduler.review({
        card: srsCard,
        grade: fsrsGrades[rating],
        now: new Date(now),
      });

      await db.reviews.add({cardId: id, rating, reviewedAt: now});
      await db.cards.update(id, {
        srsCard: scheduled.card,
        dueAt: scheduled.card.dueAt.getTime(),
        reviewCount: card.reviewCount + 1,
        correctCount: card.correctCount + (rating === 'good' || rating === 'easy' ? 1 : 0),
        lastReviewedAt: now,
        updatedAt: now,
      });
    });
  },

  async exportJson(): Promise<string> {
    return JSON.stringify({
      schemaVersion: 1,
      exportedAt: new Date().toISOString(),
      cards: await db.cards.toArray(),
      reviews: await db.reviews.toArray(),
    }, null, 2);
  },

  async importJson(raw: string): Promise<number> {
    if (typeof raw !== 'string' || new TextEncoder().encode(raw).byteLength > MAX_BACKUP_BYTES) {
      throw new Error('Backup file exceeds the 5 MiB size limit.');
    }

    let data: unknown;
    try {
      data = JSON.parse(raw);
    } catch {
      throw new Error('Backup is not valid JSON.');
    }

    if (
      !isRecord(data) ||
      data.schemaVersion !== 1 ||
      !Array.isArray(data.cards) ||
      !Array.isArray(data.reviews)
    ) {
      throw new Error('Invalid or unsupported backup file.');
    }

    const cards = data.cards.map(parseBackupCard);
    const reviews = data.reviews.map(parseReviewEvent);
    const oldIds = new Set<number>();

    for (const card of cards) {
      if (card.id === undefined || oldIds.has(card.id)) {
        throw new Error('Backup contains missing or duplicate flashcard IDs.');
      }
      oldIds.add(card.id);
    }
    if (reviews.some((review) => !oldIds.has(review.cardId))) {
      throw new Error('Backup contains a review event for an unknown flashcard.');
    }

    await db.transaction('rw', db.cards, db.reviews, async () => {
      const idMap = new Map<number, number>();

      for (const {id: oldId, ...card} of cards) {
        const newId = await db.cards.add(card);
        if (newId === undefined) throw new Error('Could not import flashcard.');
        idMap.set(oldId as number, newId);
      }

      for (const review of reviews) {
        const newCardId = idMap.get(review.cardId);
        if (newCardId === undefined) throw new Error('Could not map imported review event.');
        await db.reviews.add({
          cardId: newCardId,
          rating: review.rating,
          reviewedAt: review.reviewedAt,
        });
      }
    });

    return cards.length;
  },
};
