import { onScopeDispose, type Ref, watch } from 'vue';

const PAUSE_MS = 300;

/** Calls `onSettled` once `value` has stopped changing for a moment: a search that waits for the typing. */
export function useDebounced<T>(value: Ref<T>, onSettled: (value: T) => void) {
  let timer: ReturnType<typeof setTimeout> | undefined;
  watch(value, (next) => {
    clearTimeout(timer);
    timer = setTimeout(() => onSettled(next), PAUSE_MS);
  });
  onScopeDispose(() => clearTimeout(timer));
}
