import { supabase } from './supabase';

export const KINDS = ['choice', 'scale', 'words'] as const;
export type Kind = (typeof KINDS)[number];

export type Poll = {
  id: string;
  /** What people type to join. */
  code: string;
  kind: Kind;
  question: string;
  options: string[];
  isMany: boolean;
  isOpen: boolean;
  /** How many have answered. */
  people: number;
  /** How many hands for each answer: an option's place, a score, or a word. */
  counts: Record<string, number>;
};
/** A poll as someone answering it sees it, with what they said. */
export type Ballot = Poll & { mine: string[] };
export type PollDraft = Pick<Poll, 'kind' | 'question' | 'options' | 'isMany'>;

export const pollsApi = {
  async mine(): Promise<Poll[]> {
    const { data, error } = await (await supabase()).rpc('my_polls');
    if (error) throw error;
    return data as unknown as Poll[];
  },

  async create({ kind, question, options, isMany: is_many }: PollDraft): Promise<string> {
    const { data, error } = await (await supabase()).rpc('create_poll', { kind, question, options, is_many });
    if (error) throw error;
    return data;
  },

  async setOpen({ poll, isOpen: is_open }: { poll: string; isOpen: boolean }): Promise<void> {
    const { error } = await (await supabase()).rpc('set_open', { poll, is_open });
    if (error) throw error;
  },

  async clear(poll: string): Promise<void> {
    const { error } = await (await supabase()).rpc('clear_poll', { poll });
    if (error) throw error;
  },

  async remove(poll: string): Promise<void> {
    const { error } = await (await supabase()).rpc('delete_poll', { poll });
    if (error) throw error;
  },

  async ballot(code: string, voter: string): Promise<Ballot | null> {
    const { data, error } = await (await supabase()).rpc('get_poll', { code, voter });
    if (error) throw error;
    return data as unknown as Ballot | null;
  },

  /** Says it, in place of whatever was said before. */
  async answer(vote: { code: string; voter: string; answers: string[] }): Promise<void> {
    const { error } = await (await supabase()).rpc('answer', vote);
    if (error) throw error;
  },
};
