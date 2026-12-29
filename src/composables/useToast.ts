import { readonly, ref } from 'vue';

export type Toast = { id: number; title: string; tone: 'success' | 'danger' | 'info' };

const toasts = ref<Toast[]>([]);
let last = 0;

/** Short messages about something that just happened. `AppToaster` shows them. */
export function useToast() {
  const toast = (title: string, tone: Toast['tone'] = 'success') => {
    // One at a time: a second one replaces the first.
    toasts.value = [{ id: ++last, title, tone }];
  };
  const dismiss = (id: number) => {
    toasts.value = toasts.value.filter((entry) => entry.id !== id);
  };

  return { toasts: readonly(toasts), toast, dismiss };
}
