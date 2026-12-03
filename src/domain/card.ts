import type {DefaultScheduler} from 'ts-fsrs';
export type SchedulerInstance=Awaited<ReturnType<typeof DefaultScheduler>>;
export type SrsCard=ReturnType<SchedulerInstance['newCard']>;
export type Rating='again'|'hard'|'good'|'easy';
export interface Flashcard{id?:number;question:string;answer:string;category:string;createdAt:number;updatedAt:number;reviewCount:number;correctCount:number;lastReviewedAt?:number;srsCard?:SrsCard;dueAt?:number}
export interface ReviewEvent{id?:number;cardId:number;rating:Rating;reviewedAt:number}
export type CardInput=Pick<Flashcard,'question'|'answer'|'category'>;
export function validateCard(input:CardInput):string[]{const e:string[]=[];if(!input.question.trim())e.push('Question is required.');if(!input.answer.trim())e.push('Answer is required.');if(!input.category.trim())e.push('Category is required.');if(input.question.length>500)e.push('Question must be 500 characters or fewer.');if(input.answer.length>1000)e.push('Answer must be 1000 characters or fewer.');if(input.category.length>60)e.push('Category must be 60 characters or fewer.');return e}
export function accuracy(correct:number,attempts:number):number{return attempts?Math.round(correct/attempts*100):0}