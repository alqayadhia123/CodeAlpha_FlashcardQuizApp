import {describe,expect,it} from 'vitest';
import {answersMatch,buildLearnQueue,buildMatchPairs,buildMockQuestion,normalizeAnswer,requeueMissed} from './studyModes';
import type {Flashcard} from './card';
const cards:Flashcard[]=[
 {id:1,question:'Capital of Yemen?',answer:'صنعاء',category:'Geography',createdAt:1,updatedAt:1,reviewCount:0,correctCount:0},
 {id:2,question:'2 + 2?',answer:'4',category:'Math',createdAt:1,updatedAt:1,reviewCount:0,correctCount:0},
 {id:3,question:'Largest ocean?',answer:'Pacific',category:'Geography',createdAt:1,updatedAt:1,reviewCount:0,correctCount:0},
 {id:4,question:'Red planet?',answer:'Mars',category:'Science',createdAt:1,updatedAt:1,reviewCount:0,correctCount:0},
];
describe('study modes',()=>{
 it('normalizes Arabic diacritics',()=>expect(normalizeAnswer('إِسْلَامٌ')).toBe('اسلام'));
 it('compares normalized answers',()=>expect(answersMatch('صَنْعَاء','صنعاء')).toBe(true));
 it('rejects approximate and partial answers',()=>{expect(answersMatch('JavaScript','Java')).toBe(false);expect(answersMatch('صنعاء','صنعاء تقريباً')).toBe(false);});
 it('builds matching pairs for persisted cards',()=>expect(buildMatchPairs(cards)).toHaveLength(4));
 it('creates unique multiple-choice options',()=>{const q=buildMockQuestion(cards[0],cards,()=>0.4);expect(q.options).toContain(q.correctAnswer);expect(new Set(q.options).size).toBe(q.options.length);expect(q.options.length).toBe(4);});
 it('limits learn rounds and requeues misses',()=>{const q=buildLearnQueue(cards,()=>0,3);expect(q).toHaveLength(3);expect(requeueMissed(q,cards[0],false)).toHaveLength(4);expect(requeueMissed(q,cards[0],true)).toHaveLength(3);});
});
