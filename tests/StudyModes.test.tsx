import {cleanup, fireEvent, render, screen, waitFor} from '@testing-library/react';
import {afterEach, describe, expect, it, vi} from 'vitest';
afterEach(cleanup);
import type {Flashcard} from '../src/domain/card';
import {StudyModeSession} from '../src/StudyModes';

const card: Flashcard = {
  id: 1,
  question: 'ما معنى library؟',
  answer: 'مكتبة',
  category: 'Vocabulary',
  createdAt: 1,
  updatedAt: 1,
  reviewCount: 0,
  correctCount: 0,
};

function renderWriteMode() {
  const onReview = vi.fn(async () => undefined);
  render(
    <StudyModeSession
      mode="write"
      cards={[card]}
      lang="ar"
      onExit={vi.fn()}
      onReview={onReview}
    />,
  );
  return onReview;
}

describe('write mode answer feedback', () => {
  it('offers self-grading only for a close answer', async () => {
    const onReview = renderWriteMode();
    fireEvent.change(screen.getByRole('textbox', {name: 'اكتب إجابتك'}), {
      target: {value: 'مكتبه'},
    });
    fireEvent.click(screen.getByRole('button', {name: 'تحقق من الإجابة'}));

    expect(screen.getByRole('button', {name: 'كنت أعرفها'})).toBeInTheDocument();
    expect(screen.getByRole('button', {name: 'أحتاج إلى مراجعتها'})).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', {name: 'كنت أعرفها'}));
    await waitFor(() => expect(onReview).toHaveBeenCalledWith(1, 'good'));
    expect(await screen.findByText('اكتملت الجلسة')).toBeInTheDocument();
  });

  it('does not offer a correct self-grade for a wrong answer', () => {
    renderWriteMode();
    fireEvent.change(screen.getByRole('textbox', {name: 'اكتب إجابتك'}), {
      target: {value: 'بيت'},
    });
    fireEvent.click(screen.getByRole('button', {name: 'تحقق من الإجابة'}));

    expect(screen.getByRole('button', {name: 'أحتاج إلى مراجعتها'})).toBeInTheDocument();
    expect(screen.queryByRole('button', {name: 'كنت أعرفها'})).not.toBeInTheDocument();
  });

  it('offers only continue for an exact answer', () => {
    renderWriteMode();
    fireEvent.change(screen.getByRole('textbox', {name: 'اكتب إجابتك'}), {
      target: {value: 'مكتبة'},
    });
    fireEvent.click(screen.getByRole('button', {name: 'تحقق من الإجابة'}));

    expect(screen.getByRole('button', {name: 'متابعة'})).toBeInTheDocument();
    expect(screen.queryByRole('button', {name: 'كنت أعرفها'})).not.toBeInTheDocument();
    expect(screen.queryByRole('button', {name: 'أحتاج إلى مراجعتها'})).not.toBeInTheDocument();
  });
});
