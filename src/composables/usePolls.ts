import { useMutation, useQuery, useQueryClient } from '@tanstack/vue-query';

import { pollsApi } from '@/api/polls';

const KEY = ['polls'] as const;
/** While a poll is on screen, new hands show within this long. */
export const LIVE_MS = 2000;

export const usePolls = (isLive = false) =>
  useQuery({ queryKey: KEY, queryFn: pollsApi.mine, ...(isLive && { refetchInterval: LIVE_MS, staleTime: 0 }) });

/** A change to the polls. It is done once the page shows it. */
export function usePollChange<TInput, TResult>(change: (input: TInput) => Promise<TResult>) {
  const queryClient = useQueryClient();
  return useMutation({ mutationFn: change, onSuccess: () => queryClient.invalidateQueries({ queryKey: KEY }) });
}
