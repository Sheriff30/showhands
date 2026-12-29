import { fireEvent, screen, waitFor } from '@testing-library/vue';
import axe from 'axe-core';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import type { Ballot } from '@/api/polls';
import { renderApp } from '@/testing/renderApp';

vi.mock('@/api/auth', () => ({ authApi: { watch: async (onChange: (user: null) => void) => onChange(null) } }));
const api = vi.hoisted(() => ({ ballot: vi.fn(), answer: vi.fn() }));
vi.mock('@/api/polls', async (load) => ({ ...(await load<object>()), pollsApi: api }));

let poll: Ballot;
beforeEach(() => {
  poll = {
    id: 'p1',
    code: 'ABCDE',
    kind: 'choice',
    question: 'Sea or city?',
    options: ['Sea', 'City'],
    isMany: false,
    isOpen: true,
    people: 0,
    counts: {},
    mine: [],
  };
  api.ballot.mockImplementation(async () => poll);
  api.answer.mockImplementation(async ({ answers }: { answers: string[] }) => {
    poll = {
      ...poll,
      mine: answers,
      people: answers.length,
      counts: Object.fromEntries(answers.map((each) => [each, 1])),
    };
  });
});

describe('answering', () => {
  it('takes one press, shows the results, and can be changed', async () => {
    const { container } = await renderApp('/ABCDE');
    await fireEvent.click(await screen.findByRole('button', { name: 'City' }));
    expect(await screen.findByText('Your hand is up')).toBeTruthy();
    expect(screen.getByText('100%')).toBeTruthy();
    const { violations } = await axe.run(container, { rules: { 'color-contrast': { enabled: false } } });
    expect(violations.map(({ id, nodes }) => [id, nodes[0]?.html])).toEqual([]);
    await fireEvent.click(screen.getByRole('button', { name: 'Change my answer' }));
    expect(await screen.findByRole('button', { name: 'Sea' })).toBeTruthy();
  });

  it('waits for several, and for words, until they are sent', async () => {
    poll = { ...poll, isMany: true };
    const { unmount } = await renderApp('/ABCDE');
    await fireEvent.click(await screen.findByRole('button', { name: 'Sea' }));
    await fireEvent.click(screen.getByRole('button', { name: 'City' }));
    expect(api.answer).not.toHaveBeenCalled();
    await fireEvent.click(screen.getByRole('button', { name: 'Raise my hand' }));
    await waitFor(() => expect(api.answer.mock.calls[0]?.[0]).toMatchObject({ code: 'ABCDE', answers: ['0', '1'] }));
    unmount();
  });

  it('says so when it closed in the meantime', async () => {
    api.answer.mockImplementation(async () => {
      poll = { ...poll, isOpen: false };
      throw new Error('The poll is closed');
    });
    await renderApp('/ABCDE');
    await fireEvent.click(await screen.findByRole('button', { name: 'Sea' }));
    expect(await screen.findByText('This poll is closed')).toBeTruthy();
    expect(screen.queryByRole('alert')).toBeNull();
  });

  it('offers the code again when there is no such poll', async () => {
    api.ballot.mockResolvedValue(null);
    await renderApp('/ZZZZZ');
    expect(await screen.findByRole('textbox', { name: 'Poll code' })).toBeTruthy();
  });
});
