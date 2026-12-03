import {beforeEach, describe, expect, it} from 'vitest';
import {db} from '../src/db/database';
import {cardRepository} from '../src/db/cardRepository';

describe('cardRepository', () => {
  beforeEach(async () => {
    await db.delete();
    await db.open();
  });

  it('creates and lists cards', async () => {
    const id = await cardRepository.save({
      question: 'What is PWA?',
      answer: 'Progressive Web App',
      category: 'Web',
    });
    expect(await cardRepository.list()).toMatchObject([
      {id, question: 'What is PWA?', reviewCount: 0},
    ]);
  });

  it('validates required fields', async () => {
    await expect(cardRepository.save({
      question: ' ',
      answer: 'answer',
      category: 'Web',
    })).rejects.toThrow('Question is required.');
  });

  it('updates without resetting review metrics', async () => {
    const id = await cardRepository.save({question: 'Q1', answer: 'A1', category: 'Web'});
    await cardRepository.recordReview(id, 'good');
    await cardRepository.save({question: 'Q2', answer: 'A2', category: 'Web'}, id);
    expect(await db.cards.get(id)).toMatchObject({question: 'Q2', reviewCount: 1, correctCount: 1});
  });

  it('deletes associated review history', async () => {
    const id = await cardRepository.save({question: 'Q', answer: 'A', category: 'Web'});
    await cardRepository.recordReview(id, 'again');
    await cardRepository.remove(id);
    expect(await db.cards.count()).toBe(0);
    expect(await db.reviews.count()).toBe(0);
  });

  it('round-trips a reviewed FSRS card and restores its dates', async () => {
    const id = await cardRepository.save({question: 'Q', answer: 'A', category: 'Web'});
    await cardRepository.recordReview(id, 'good');

    const backup = await cardRepository.exportJson();
    await db.cards.clear();
    await db.reviews.clear();

    expect(await cardRepository.importJson(backup)).toBe(1);
    const restored = (await db.cards.toArray())[0];

    expect(restored.srsCard?.dueAt).toBeInstanceOf(Date);
    expect(restored.srsCard?.lastReviewAt).toBeInstanceOf(Date);
    expect(await db.reviews.count()).toBe(1);

    await cardRepository.recordReview(restored.id as number, 'easy');
    expect((await db.cards.get(restored.id as number))?.reviewCount).toBe(2);
  });

  it('rejects backups larger than 5 MiB before parsing', async () => {
    const oversized = ' '.repeat(5 * 1024 * 1024 + 1);
    await expect(cardRepository.importJson(oversized)).rejects.toThrow(
      'Backup file exceeds the 5 MiB size limit.',
    );
    expect(await db.cards.count()).toBe(0);
    expect(await db.reviews.count()).toBe(0);
  });

  it('rejects malformed JSON', async () => {
    await expect(cardRepository.importJson('{bad')).rejects.toThrow('Backup is not valid JSON.');
  });

  it('rejects unsupported backup schemas', async () => {
    await expect(cardRepository.importJson(JSON.stringify({
      schemaVersion: 99,
      cards: [],
      reviews: [],
    }))).rejects.toThrow('Invalid or unsupported backup file.');
  });
});
