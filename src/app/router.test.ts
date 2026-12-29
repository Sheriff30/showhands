import { screen } from '@testing-library/vue';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import type { User } from '@/api/auth';
import { renderApp } from '@/testing/renderApp';

import { safeNext } from './router';

const LINA: User = { id: '7', email: 'lina@example.com', name: 'Lina Haddad', isGuest: false };

let user: User | null;
vi.mock('@/api/auth', () => ({
  authApi: { watch: async (onChange: (user: User | null) => void) => onChange(user) },
}));

beforeEach(() => {
  user = null;
});

describe('the router', () => {
  it('sends a visitor to sign in, and remembers where they were going', async () => {
    const { router } = await renderApp('/app/settings');
    expect(router.currentRoute.value.fullPath).toBe('/auth/login?next=/app/settings');
  });

  it('lets a member in, and past the sign-in page', async () => {
    user = LINA;
    const { router } = await renderApp('/auth/login?next=/app/settings');
    expect(router.currentRoute.value.fullPath).toBe('/app/settings');
    expect(screen.getByRole('button', { name: 'Lina Haddad’s account' })).toBeTruthy();
  });

  it('has a page for an address that leads nowhere', async () => {
    await renderApp('/nowhere/at/all');
    expect(screen.getByRole('heading', { name: 'Page not found' })).toBeTruthy();
  });

  it('never follows a next that leaves the app', () => {
    for (const next of [
      '//evil.example',
      '/\\evil.example',
      'https://evil.example',
      'javascript:alert(1)',
      undefined,
      ['/a'],
    ])
      expect(safeNext(next)).toBe('/app');
    expect(safeNext('/app/settings?page=2')).toBe('/app/settings?page=2');
  });
});
