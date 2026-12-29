import type { Poll } from '@/api/polls';

export type Row = { key: string; label: string; count: number; share: number };

const SCORES = ['1', '2', '3', '4', '5'];

/** The answers of a poll in order, each with its share of the people who answered. */
export const rowsOf = ({
  kind,
  options,
  counts,
  people,
}: Pick<Poll, 'kind' | 'options' | 'counts' | 'people'>): Row[] => {
  const keys =
    kind === 'choice' ? options.map((_, index) => String(index)) : kind === 'scale' ? SCORES : Object.keys(counts);
  return keys.map((key) => {
    const count = counts[key] ?? 0;
    return {
      key,
      label: kind === 'choice' ? (options[Number(key)] ?? '') : key,
      count,
      share: people ? count / people : 0,
    };
  });
};

/** The middle of all the scores; null before anyone has answered. */
export const averageOf = ({ counts, people }: Pick<Poll, 'counts' | 'people'>): number | null =>
  people ? SCORES.reduce((sum, score) => sum + Number(score) * (counts[score] ?? 0), 0) / people : null;

/** The words, the most said in the middle and the rest around it, each with a size from 0 to 1. */
export const cloudOf = (counts: Poll['counts']) => {
  const words = Object.entries(counts)
    .map(([word, count]) => ({ word, count }))
    .sort((a, b) => b.count - a.count || a.word.localeCompare(b.word));
  const most = words[0]?.count ?? 1;
  const sized = words.map(({ word, count }, index) => ({
    word,
    count,
    place: index,
    size: most > 1 ? (count - 1) / (most - 1) : 0.5,
  }));
  const row: typeof sized = [];
  for (const each of sized) {
    if (row.length % 2) row.push(each);
    else row.unshift(each);
  }
  return row;
};
