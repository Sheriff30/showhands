import { QueryClient } from '@tanstack/vue-query';

/** One retry, and never for what a second try can't change: signed out, not allowed, not found. */
const shouldRetry = (failures: number, error: unknown) => {
  const status = (error as { status?: number } | null)?.status ?? 0;
  return failures < 1 && !(status >= 400 && status < 500);
};

export const queryClient = new QueryClient({
  defaultOptions: { queries: { staleTime: 30_000, retry: shouldRetry }, mutations: { retry: false } },
});
