import { computed, ref } from 'vue';

export type Theme = 'light' | 'dark';

const theme = ref<Theme>(document.documentElement.classList.contains('dark') ? 'dark' : 'light');

/** The theme for the whole app, remembered for the next visit. `index.html` applies it before the first paint. */
export function useTheme() {
  const setTheme = (next: Theme) => {
    theme.value = next;
    document.documentElement.classList.toggle('dark', next === 'dark');
    try {
      localStorage.setItem('theme', next);
    } catch {
      // Storage blocked: it lasts for this visit.
    }
  };

  return { theme: computed(() => theme.value), setTheme };
}
