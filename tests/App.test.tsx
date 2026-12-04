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

describe('workspace navigation and document language', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    repository.list.mockResolvedValue([{
      id: 1,
      question: 'What is a PWA?',
      answer: 'Progressive Web App',
      category: 'Web',
      createdAt: 1,
      updatedAt: 1,
      reviewCount: 0,
      correctCount: 0,
    }]);
    repository.recordReview.mockResolvedValue(undefined);
  });

  it('resets the study session when switching between study modes', async () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', {name: /Learn/}));
    fireEvent.click(await screen.findByRole('button', {name: 'Show answer'}));
    fireEvent.click(screen.getByRole('button', {name: 'I knew it'}));
    expect(await screen.findByText('Session complete')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', {name: 'Write the answer'}));
    expect(await screen.findByText('What is a PWA?')).toBeInTheDocument();
  });

  it('updates the document language and direction when Arabic is selected', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', {name: 'التبديل إلى العربية'}));
    expect(document.documentElement).toHaveAttribute('lang', 'ar');
    expect(document.documentElement).toHaveAttribute('dir', 'rtl');
  });
});
