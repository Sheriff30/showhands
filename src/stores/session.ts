import { defineStore } from 'pinia';
import { shallowRef } from 'vue';

import { authApi, type Credentials, type NewAccount, type User } from '@/api/auth';
import { queryClient } from '@/app/query';

/** Who is signed in. Supabase keeps and refreshes the session itself; this only follows it. */
export const useSessionStore = defineStore('session', () => {
  const user = shallowRef<User | null>(null);
  let watching: Promise<void> | undefined;

  const setUser = (next: User | null) => {
    // What the last person loaded is not the next one's to see.
    if (user.value && user.value.id !== next?.id) queryClient.clear();
    user.value = next;
  };

  /** Settles once it is known whether anyone is signed in. */
  const ready = () => (watching ??= authApi.watch(setUser));

  const signIn = async (credentials: Credentials) => setUser(await authApi.signIn(credentials));

  const startDemo = async (language: string) => setUser(await authApi.startDemo(language));

  /** False when the address has to be confirmed first. */
  const signUp = async (account: NewAccount) => {
    const created = await authApi.signUp(account);
    if (created) setUser(created);
    return !!created;
  };

  const signOut = async () => {
    // Signed out here whatever the network says.
    try {
      await authApi.signOut();
    } finally {
      setUser(null);
    }
  };

  return { user, ready, signIn, startDemo, signUp, signOut };
});
