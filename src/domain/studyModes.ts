import type {Flashcard} from './card';

export type StudyMode='flashcards'|'learn'|'write'|'match'|'mock-test';
export interface MatchPair { id:number; prompt:string; answer:string }
export interface QuizQuestion { id:number; prompt:string; correctAnswer:string; options:string[] }

export function normalizeAnswer(value:string):string {
 return value.normalize('NFKC').toLocaleLowerCase()
  .replace(/[\\u064B-\\u065F\\u0670\\u0640]/g,'')
  .replace(/[أإآ]/g,'ا').replace(/ى/g,'ي')
  .replace(/[.,!?؟،؛:()[\\]{}\"']/g,' ')
  .replace(/\\s+/g,' ').trim();
}
export function answersMatch(expected:string,actual:string):boolean {
 const left=normalizeAnswer(expected),right=normalizeAnswer(actual);
 return left.length>0 && left===right;
}
export function shuffle<T>(items:readonly T[],random:()=>number=Math.random):T[] {
 const result=[...items];
 for(let i=result.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[result[i],result[j]]=[result[j],result[i]];}
 return result;
}
export function buildMatchPairs(cards:readonly Flashcard[],limit=8):MatchPair[] {
 return cards.filter(c=>typeof c.id==='number').slice(0,Math.max(0,limit)).map(c=>({id:c.id as number,prompt:c.question,answer:c.answer}));
}
export function buildMockQuestion(card:Flashcard,pool:readonly Flashcard[],random:()=>number=Math.random):QuizQuestion {
 const distractors=shuffle(pool.filter(c=>c.id!==card.id && c.answer.trim()!==card.answer.trim()),random).map(c=>c.answer.trim()).filter((a,i,all)=>all.indexOf(a)===i).slice(0,3);
 return {id:card.id??-1,prompt:card.question,correctAnswer:card.answer,options:shuffle([card.answer,...distractors],random)};
}
export function buildLearnQueue(cards:readonly Flashcard[],random:()=>number=Math.random,roundSize=7):Flashcard[] {return shuffle(cards,random).slice(0,Math.max(0,roundSize));}
export function requeueMissed(queue:readonly Flashcard[],card:Flashcard,wasCorrect:boolean):Flashcard[] {return wasCorrect?[...queue]:[...queue,card];}
