const KEY = 'showhands-voter';

let kept: string | undefined;

/** A random number that stands for this browser, so that a second answer replaces the first. It says nothing about anyone. */
export const voterId = (): string => {
  if (kept) return kept;
  try {
    kept = localStorage.getItem(KEY) ?? undefined;
  } catch {
    // Storage blocked: it lasts for this visit.
  }
  kept ??= crypto.randomUUID();
  try {
    localStorage.setItem(KEY, kept);
  } catch {
    // The same.
  }
  return kept;
};
