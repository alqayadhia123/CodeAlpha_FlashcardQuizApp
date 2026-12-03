import {beforeEach,describe,expect,it} from 'vitest';
import {db} from '../src/db/database';import {cardRepository} from '../src/db/cardRepository';
describe('cardRepository',()=>{
 beforeEach(async()=>{await db.delete();await db.open()});
 it('creates and lists cards',async()=>{const id=await cardRepository.save({question:'What is PWA?',answer:'Progressive Web App',category:'Web'});expect(await cardRepository.list()).toMatchObject([{id,question:'What is PWA?',reviewCount:0}])});
 it('validates required fields',async()=>{await expect(cardRepository.save({question:' ',answer:'answer',category:'Web'})).rejects.toThrow('Question is required.')});
 it('updates without resetting review metrics',async()=>{const id=await cardRepository.save({question:'Q1',answer:'A1',category:'Web'});await cardRepository.recordReview(id,'good');await cardRepository.save({question:'Q2',answer:'A2',category:'Web'},id);expect(await db.cards.get(id)).toMatchObject({question:'Q2',reviewCount:1,correctCount:1})});
 it('deletes associated review history',async()=>{const id=await cardRepository.save({question:'Q',answer:'A',category:'Web'});await cardRepository.recordReview(id,'again');await cardRepository.remove(id);expect(await db.cards.count()).toBe(0);expect(await db.reviews.count()).toBe(0)});
 it('round-trips JSON backups',async()=>{await cardRepository.save({question:'Q',answer:'A',category:'Web'});const raw=await cardRepository.exportJson();await db.cards.clear();expect(await cardRepository.importJson(raw)).toBe(1);expect(await db.cards.count()).toBe(1)});
 it('rejects malformed JSON',async()=>{await expect(cardRepository.importJson('{bad')).rejects.toThrow('Backup is not valid JSON.')});
});