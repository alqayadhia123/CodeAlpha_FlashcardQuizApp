import Dexie,{type EntityTable} from 'dexie';
import type {Flashcard,ReviewEvent} from '../domain/card';
class RecallDatabase extends Dexie{
 cards!:EntityTable<Flashcard,'id'>;reviews!:EntityTable<ReviewEvent,'id'>;
 constructor(){super('codealpha-recall');this.version(1).stores({cards:'++id, category, createdAt, updatedAt, lastReviewedAt',reviews:'++id, cardId, reviewedAt, rating'});}
}
export const db=new RecallDatabase();