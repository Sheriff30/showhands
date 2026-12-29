import { computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';

type Options<TKey extends string> = { sortable: readonly TKey[]; defaultSort: TKey };

/**
 * A list's page, search and order, kept in the address: a link opens the same list, and Back undoes the last step.
 * Searching and sorting start again from the first page.
 */
export function useListState<TKey extends string>({ sortable, defaultSort }: Options<TKey>) {
  const route = useRoute();
  const router = useRouter();
  const read = (name: string) => (typeof route.query[name] === 'string' ? route.query[name] : '');

  const change = (part: Record<string, string | undefined>, isStep: boolean) => {
    const query = { ...route.query, ...part };
    for (const [name, value] of Object.entries(query)) if (!value) delete query[name];
    void (isStep ? router.push({ query }) : router.replace({ query }));
  };

  const page = computed({
    get: () => Math.max(1, Math.trunc(Number(read('page'))) || 1),
    set: (next) => change({ page: next > 1 ? String(next) : undefined }, true),
  });
  const search = computed({
    get: () => read('search'),
    set: (next) => change({ search: next, page: undefined }, false),
  });
  const order = computed({
    get: () => ({
      key: sortable.find((key) => key === read('sort')) ?? defaultSort,
      isDescending: read('order') === 'desc',
    }),
    set: ({ key, isDescending }) =>
      change(
        { sort: key === defaultSort ? undefined : key, order: isDescending ? 'desc' : undefined, page: undefined },
        false,
      ),
  });

  return { page, search, order };
}
