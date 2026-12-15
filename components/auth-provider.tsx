'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import { createClient, type SupabaseClient, type Session } from '@supabase/supabase-js';

const SESSION_KEY = 'studyhub-auth';

let client: SupabaseClient | null = null;

async function getSupabase(): Promise<SupabaseClient> {
  if (!client) {
    const res = await fetch('/api/auth/login');
    if (!res.ok) throw new Error('Auth config unavailable');
    const cfg = await res.json();
    if (!cfg?.url || !cfg?.anonKey) throw new Error('Auth config unavailable');
    client = createClient(cfg.url, cfg.anonKey);
  }
  return client;
}

interface AuthState {
  session: Session | null;
  loading: boolean;
  signOut: () => Promise<void>;
}

const AuthContext = React.createContext<AuthState>({
  session: null,
  loading: true,
  signOut: async () => {},
});

export function useAuth() {
  return React.useContext(AuthContext);
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = React.useState<Session | null>(null);
  const [loading, setLoading] = React.useState(true);
  const router = useRouter();

  React.useEffect(() => {
    const setup = async () => {
      try {
        const c = await getSupabase();
        c.auth.onAuthStateChange((_event, newSession) => {
          setSession(newSession);
          try {
            if (newSession) {
              localStorage.setItem(SESSION_KEY, JSON.stringify({ session: newSession }));
            } else {
              localStorage.removeItem(SESSION_KEY);
            }
          } catch {
            // storage may be unavailable
          }
        });
        const { data } = await c.auth.getSession();
        setSession(data.session ?? null);
      } catch {
        setSession(null);
      } finally {
        setLoading(false);
      }
    };

    void setup();
  }, []);

  const signOut = React.useCallback(async () => {
    try {
      const c = await getSupabase();
      await c.auth.signOut();
    } catch {
      // client unavailable; still clear local state
    } finally {
      try {
        localStorage.removeItem(SESSION_KEY);
      } catch {
        // ignore
      }
      setSession(null);
      router.replace('/login');
    }
  }, [router]);

  return (
    <AuthContext.Provider value={{ session, loading, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}
