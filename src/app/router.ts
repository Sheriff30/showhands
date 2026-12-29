import { createRouter, createWebHistory, type RouteRecordRaw, type RouterHistory } from 'vue-router';

import { useSessionStore } from '@/stores/session';

declare module 'vue-router' {
  // eslint-disable-next-line @typescript-eslint/consistent-type-definitions
  interface RouteMeta {
    /** `member`: signed in only. `guest`: signed out only. Left out: everyone. */
    access?: 'member' | 'guest';
  }
}

export const routes: RouteRecordRaw[] = [
  { path: '/', name: 'landing', component: () => import('@/pages/landing/LandingPage.vue') },
  {
    path: '/auth',
    component: () => import('@/layouts/AuthLayout.vue'),
    children: [
      {
        path: 'login',
        name: 'login',
        meta: { access: 'guest' },
        component: () => import('@/pages/auth/LoginPage.vue'),
      },
      {
        path: 'sign-up',
        name: 'sign-up',
        meta: { access: 'guest' },
        component: () => import('@/pages/auth/SignUpPage.vue'),
      },
      {
        path: 'forgot-password',
        name: 'forgot-password',
        component: () => import('@/pages/auth/ForgotPasswordPage.vue'),
      },
      // The reset email's link signs the person in, so this page is not for guests only.
      { path: 'reset-password', name: 'reset-password', component: () => import('@/pages/auth/ResetPasswordPage.vue') },
    ],
  },
  { path: '/demo', name: 'demo', component: () => import('@/pages/DemoPage.vue') },
  {
    path: '/app',
    meta: { access: 'member' },
    component: () => import('@/layouts/AppLayout.vue'),
    children: [
      { path: '', name: 'polls', component: () => import('@/pages/polls/PollsPage.vue') },
      { path: 'polls/:id', name: 'poll', component: () => import('@/pages/poll/PollPage.vue') },
      { path: 'settings', name: 'settings', component: () => import('@/pages/settings/SettingsPage.vue') },
    ],
  },
  { path: '/:code([A-Za-z2-9]{5})', name: 'vote', component: () => import('@/pages/vote/VotePage.vue') },
  { path: '/:path(.*)*', name: 'not-found', component: () => import('@/pages/NotFoundPage.vue') },
];

/** A page of this app, never another site: `//evil.example` and `https://…` go home instead. */
export const safeNext = (next: unknown) => (typeof next === 'string' && /^\/(?![/\\])/.test(next) ? next : '/app');

export function createAppRouter(history: RouterHistory = createWebHistory()) {
  const router = createRouter({
    history,
    routes,
    scrollBehavior: (to, _from, saved) => saved ?? (to.hash ? { el: to.hash } : { top: 0 }),
  });

  // For showing the right page only. What a person may read or change is Row Level Security's decision.
  router.beforeEach(async (to) => {
    const { access } = to.meta;
    if (!access) return;
    const session = useSessionStore();
    await session.ready();
    if (access === 'member' && !session.user) return { name: 'login', query: { next: to.fullPath } };
    if (access === 'guest' && session.user && !session.user.isGuest) return safeNext(to.query.next);
  });

  return router;
}
