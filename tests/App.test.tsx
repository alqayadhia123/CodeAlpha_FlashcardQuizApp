import {fireEvent, render, screen} from '@testing-library/react';
import {beforeEach, describe, expect, it, vi} from 'vitest';

const repository = vi.hoisted(() => ({
  list: vi.fn(),
  save: vi.fn(),
  remove: vi.fn(),
  recordReview: vi.fn(),
  exportJson: vi.fn(),
  importJson: vi.fn(),
}));

vi.mock('../src/db/cardRepository', () => ({
  cardRepository: repository,
}));

import App from '../src/App';

describe('card editor modal', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    repository.list.mockResolvedValue([]);
  });

  it('renders the card save action as a primary form submit button', () => {
    render(<App />);

    fireEvent.click(screen.getByRole('button', {name: 'Add card'}));

    const saveButton = screen.getByRole('button', {name: 'Save card'});
    expect(saveButton).toHaveClass('primary');
    expect(saveButton).toHaveAttribute('type', 'submit');
  });
});
