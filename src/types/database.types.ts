export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export type Database = {
  showhands: {
    Tables: {
      answers: {
        Row: {
          poll_id: string;
          voter: string;
          answer: string;
          created_at: string;
        };
        Insert: {
          poll_id: string;
          voter: string;
          answer: string;
          created_at?: string;
        };
        Update: {
          poll_id?: string;
          voter?: string;
          answer?: string;
          created_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'answers_poll_id_fkey';
            columns: ['poll_id'];
            isOneToOne: false;
            referencedRelation: 'polls';
            referencedColumns: ['id'];
          },
        ];
      };
      polls: {
        Row: {
          id: string;
          owner_id: string;
          code: string;
          kind: 'choice' | 'scale' | 'words';
          question: string;
          options: string[];
          is_many: boolean;
          is_open: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          owner_id: string;
          code: string;
          kind: 'choice' | 'scale' | 'words';
          question: string;
          options?: string[];
          is_many?: boolean;
          is_open?: boolean;
          created_at?: string;
        };
        Update: {
          id?: string;
          owner_id?: string;
          code?: string;
          kind?: 'choice' | 'scale' | 'words';
          question?: string;
          options?: string[];
          is_many?: boolean;
          is_open?: boolean;
          created_at?: string;
        };
        Relationships: [];
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      answer: {
        Args: { code: string; voter: string; answers: string[] };
        Returns: undefined;
      };
      clear_poll: {
        Args: { poll: string };
        Returns: undefined;
      };
      create_poll: {
        Args: { kind: string; question: string; options: string[]; is_many: boolean };
        Returns: string;
      };
      delete_poll: {
        Args: { poll: string };
        Returns: undefined;
      };
      fill_demo: {
        Args: { language: string };
        Returns: undefined;
      };
      get_poll: {
        Args: { code: string; voter: string };
        Returns: Json;
      };
      my_polls: {
        Args: never;
        Returns: Json;
      };
      set_open: {
        Args: { poll: string; is_open: boolean };
        Returns: undefined;
      };
    };
    Enums: Record<never, never>;
    CompositeTypes: Record<never, never>;
  };
};
