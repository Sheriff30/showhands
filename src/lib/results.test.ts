import { describe, expect, it } from 'vitest';

import { averageOf, cloudOf, rowsOf } from './results';

describe('results', () => {
  it('list every option, those nobody chose too', () => {
    const rows = rowsOf({ kind: 'choice', options: ['Sea', 'City'], counts: { '0': 3 }, people: 4 });
    expect(rows).toEqual([
      { key: '0', label: 'Sea', count: 3, share: 0.75 },
      { key: '1', label: 'City', count: 0, share: 0 },
    ]);
    expect(rowsOf({ kind: 'scale', options: [], counts: {}, people: 0 }).map(({ share }) => share)).toEqual([
      0, 0, 0, 0, 0,
    ]);
  });

  it('average the scores, once there are some', () => {
    expect(averageOf({ counts: { '5': 1, '2': 2 }, people: 3 })).toBe(3);
    expect(averageOf({ counts: {}, people: 0 })).toBeNull();
  });

  it('put the word said most in the middle', () => {
    const cloud = cloudOf({ rain: 1, fast: 5, good: 3, long: 1, calm: 2 });
    expect(cloud.map(({ word }) => word)).toEqual(['rain', 'calm', 'fast', 'good', 'long']);
    expect(cloud[2]?.size).toBe(1);
  });
});
