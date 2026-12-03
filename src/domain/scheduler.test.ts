import {describe,expect,it} from 'vitest';
import {DefaultScheduler,Rating} from 'ts-fsrs';

describe('FSRS-7 review scheduling',()=>{
  it('creates a new card and schedules a successful recall',async()=>{
    const scheduler=await DefaultScheduler({version:'FSRS-7',desiredRetention:0.9,enableFuzz:false});
    const now=new Date('2026-12-03T12:00:00.000Z');
    const card=scheduler.newCard({now});
    const result=scheduler.review({card,grade:Rating.Good,now});
    expect(result.card.dueAt).toBeInstanceOf(Date);
    expect(result.card.dueAt.getTime()).toBeGreaterThan(now.getTime());
    expect(result.card.reps).toBe(1);
  });

  it('keeps the source card immutable when a review is applied',async()=>{
    const scheduler=await DefaultScheduler({version:'FSRS-7',enableFuzz:false});
    const now=new Date('2026-12-03T12:00:00.000Z');
    const card=scheduler.newCard({now});
    const result=scheduler.review({card,grade:Rating.Again,now});
    expect(card.reps).toBe(0);
    expect(result.card.reps).toBe(1);
  });
});
