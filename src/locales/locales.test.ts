import { describe, expect, it } from 'vitest';

import { arabicPlural } from '@/app/i18n';

import ar from './ar.json';
import en from './en.json';

type Tree = { [key: string]: string | Tree };

const flat = (tree: Tree, path = ''): [string, string][] =>
  Object.entries(tree).flatMap(([key, value]) =>
    typeof value === 'string' ? [[path + key, value] as [string, string]] : flat(value, `${path}${key}.`),
  );
const blanks = (text: string) => [...new Set(text.match(/\{\w+\}/g))].sort();

describe('the two languages', () => {
  it('have the same keys, none of them empty', () => {
    expect(flat(ar).map(([key]) => key)).toEqual(flat(en).map(([key]) => key));
    for (const [key, text] of [...flat(en), ...flat(ar)]) expect(text.trim(), key).not.toBe('');
  });

  it('fill in the same blanks', () => {
    const arabic = new Map(flat(ar));
    for (const [key, text] of flat(en)) expect(blanks(arabic.get(key) ?? ''), key).toEqual(blanks(text));
  });

  it('count: Arabic has six ways to', () => {
    expect([0, 1, 2, 5, 11, 100].map((count) => arabicPlural(count, 6))).toEqual([0, 1, 2, 3, 4, 5]);
  });
});
