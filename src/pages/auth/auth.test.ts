import { fireEvent, screen, waitFor } from '@testing-library/vue';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { i18n } from '@/app/i18n';
import { renderApp } from '@/testing/renderApp';

const authApi = vi.hoisted(() => ({
  watch: vi.fn(),
  startDemo: vi.fn(),
  signIn: vi.fn(),
  signUp: vi.fn(),
  requestPasswordReset: vi.fn(),
}));
vi.mock('@/api/auth', () => ({ authApi }));

const LINA = { id: '7', email: 'lina@example.com', name: 'Lina Haddad', isGuest: false };
const fill = (label: RegExp, value: string) => fireEvent.update(screen.getByLabelText(label), value);
const press = (name: string) => fireEvent.click(screen.getByRole('button', { name }));

beforeEach(() => {
  authApi.watch.mockImplementation(async (onChange: (user: null) => void) => onChange(null));
});

describe('signing in', () => {
  it('continues to where the person was going', async () => {
    authApi.signIn.mockResolvedValue(LINA);
    const { router } = await renderApp('/auth/login?next=/app/settings');
    await fill(/^Email/, 'lina@example.com');
    await fill(/^Password/, 'long-enough');
    await press('Sign in');
    await waitFor(() => expect(router.currentRoute.value.fullPath).toBe('/app/settings'));
  });

  it('asks for what is missing, and goes to the first of them, before calling anyone', async () => {
    await renderApp('/auth/login');
    await press('Sign in');
    expect(screen.getAllByRole('alert').map(({ textContent }) => textContent)).toEqual([
      'Enter a valid email address.',
      'Enter your password.',
    ]);
    await waitFor(() => expect(document.activeElement).toBe(screen.getByLabelText(/^Email/)));
    await fill(/^Email/, 'lina@example.com');
    expect(screen.getAllByRole('alert')).toHaveLength(1);
    expect(authApi.signIn).not.toHaveBeenCalled();
  });

  it('tells a wrong password from a bad connection', async () => {
    await renderApp('/auth/login');
    await fill(/^Email/, 'lina@example.com');
    await fill(/^Password/, 'wrong');
    authApi.signIn.mockRejectedValueOnce({ code: 'invalid_credentials' });
    await press('Sign in');
    expect(await screen.findByText('The email or password is incorrect.')).toBeTruthy();
    authApi.signIn.mockRejectedValueOnce(new TypeError('Failed to fetch'));
    await press('Sign in');
    expect(await screen.findByText(/Check your connection/)).toBeTruthy();
  });

  it('reads in Arabic, its problems too when the language changes under them', async () => {
    await renderApp('/auth/login');
    await press('Sign in');
    i18n.global.locale.value = 'ar';
    expect(await screen.findByRole('heading', { name: 'تسجيل الدخول' })).toBeTruthy();
    expect(await screen.findByText('اكتب كلمة المرور.')).toBeTruthy();
    expect(document.documentElement.dir).toBe('rtl');
  });
});

describe('the demo', () => {
  it('opens without an account, and offers one', async () => {
    authApi.startDemo.mockResolvedValue({ id: '9', email: '', name: '', isGuest: true });
    const { router } = await renderApp('/demo');
    await waitFor(() => expect(router.currentRoute.value.path).toBe('/app'));
    expect(await screen.findByRole('link', { name: 'Create an account' })).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Guest’s account' })).toBeTruthy();
  });

  it('says so when it can’t start', async () => {
    authApi.startDemo.mockRejectedValue(new TypeError('Failed to fetch'));
    await renderApp('/demo');
    expect(await screen.findByRole('button', { name: 'Try again' })).toBeTruthy();
  });
});

describe('creating an account', () => {
  it('says where the link went when the address has to be confirmed', async () => {
    authApi.signUp.mockResolvedValue(null);
    await renderApp('/auth/sign-up');
    await fill(/^Your name/, ' Lina ');
    await fill(/^Email/, 'lina@example.com');
    await fill(/^Password/, 'long-enough');
    await press('Create the account');
    expect(await screen.findByText(/Check lina@example.com for a link/)).toBeTruthy();
    expect(authApi.signUp).toHaveBeenCalledWith({ name: 'Lina', email: 'lina@example.com', password: 'long-enough' });
  });
});
