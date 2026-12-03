import type {Flashcard} from '../../../domain/card';
import {buildLearnQueue} from '../../../domain/studyModes';

export interface LearnSessionState {
  queue: Flashcard[];
  position: number;
  revealed: boolean;
  retriedIds: ReadonlySet<number>;
  completed: boolean;
}

export type LearnSessionAction =
  | {type: 'REVEAL'}
  | {type: 'GRADE'; cardId: number; known: boolean}
  | {type: 'RESTART'; cards: readonly Flashcard[]};

export function createLearnSession(
  cards: readonly Flashcard[],
  random: () => number = Math.random,
): LearnSessionState {
  const queue = buildLearnQueue(cards, random);
  return {
    queue,
    position: 0,
    revealed: false,
    retriedIds: new Set<number>(),
    completed: queue.length === 0,
  };
}

export function currentLearnCard(state: LearnSessionState): Flashcard | undefined {
  return state.completed ? undefined : state.queue[state.position];
}

export function learnSessionReducer(
  state: LearnSessionState,
  action: LearnSessionAction,
): LearnSessionState {
  if (action.type === 'RESTART') return createLearnSession(action.cards);
  if (state.completed) return state;

  if (action.type === 'REVEAL') {
    return state.revealed ? state : {...state, revealed: true};
  }

  const current = currentLearnCard(state);
  if (!state.revealed || current?.id !== action.cardId) return state;

  const retriedIds = new Set(state.retriedIds);
  const queue = [...state.queue];
  if (!action.known && !retriedIds.has(action.cardId)) {
    retriedIds.add(action.cardId);
    queue.push(current);
  }

  const position = state.position + 1;
  return {
    queue,
    position,
    revealed: false,
    retriedIds,
    completed: position >= queue.length,
  };
}
