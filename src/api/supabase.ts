import type { SupabaseClient } from '@supabase/supabase-js';

import type { Database } from '@/types/database.types';

/** The Supabase project is shared by several apps, each in a schema of its own. */
const SCHEMA = 'showhands';

let client: Promise<SupabaseClient<Database, typeof SCHEMA>> | undefined;

/** Loaded when it is first needed: a visitor reading the public pages never downloads it. */
export const supabase = () =>
  (client ??= import('@supabase/supabase-js').then(({ createClient }) =>
    createClient<Database, typeof SCHEMA>(
      import.meta.env.VITE_SUPABASE_URL,
      import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY,
      {
        db: { schema: SCHEMA },
      },
    ),
  ));
