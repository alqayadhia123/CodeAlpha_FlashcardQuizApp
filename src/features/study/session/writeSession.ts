import type {Rating} from '../../../domain/card';
import {compareAnswer} from '../text/compareAnswer';
import type {AnswerComparison} from '../types';

export interface WriteSessionState {
  answer: string;
  checked: boolean;
  comparison: AnswerComparison;
}

export type WriteSessionAction =
  | {type: 'TYPE'; value: string}
  | {type: 'CHECK'; expected: string}
  | {type: 'RESET'};

export function createWriteSession(): WriteSessionState {
  return {answer: '', checked: false, comparison: 'empty'};
}

export function writeSessionReducer(
  state: WriteSessionState,
  action: WriteSessionAction,
): WriteSessionState {
  switch (action.type) {
    case 'TYPE':
      return state.checked ? state : {...state, answer: action.value, comparison: 'empty'};
    case 'CHECK':
      if (state.checked || !state.answer.trim()) return state;
      return {...state, checked: true, comparison: compareAnswer(state.answer, action.expected).verdict};
    case 'RESET':
      return createWriteSession();
  }
}

/** Keep FSRS rating decisions explicit; text similarity never chooses a rating. */
export function selfGradeWriteAnswer(rating: Rating): Rating {
  return rating;
}
