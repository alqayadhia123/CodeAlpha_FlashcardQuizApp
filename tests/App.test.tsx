import {cleanup, fireEvent, render, screen} from '@testing-library/react';
import {afterEach, beforeEach, describe, expect, it, vi} from 'vitest';
afterEach(cleanup);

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

describe('card editor modal accessibility', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    repository.list.mockResolvedValue([]);
  });

  it('traps keyboard focus, locks background scroll, and restores focus on close', () => {
    render(<App />);
    const opener = screen.getAllByRole('button', {name: 'Add card'})[0];
    opener.focus();
    fireEvent.click(opener);

    const dialog = screen.getByRole('dialog');
    const focusable = Array.from(dialog.querySelectorAll<HTMLElement>(
      'button:not([disabled]),input:not([disabled]),textarea:not([disabled]),select:not([disabled]),[tabindex]:not([tabindex="-1"])',
    ));
    expect(document.activeElement).toBe(focusable[0]);
    expect(document.body.style.overflow).toBe('hidden');

    fireEvent.keyDown(window, {key: 'Tab', shiftKey: true});
    expect(document.activeElement).toBe(focusable[focusable.length - 1]);

    fireEvent.keyDown(window, {key: 'Escape'});
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(document.activeElement).toBe(opener);
    expect(document.body.style.overflow).toBe('');
  });
});