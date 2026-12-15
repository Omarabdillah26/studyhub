'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';

const SESSION_KEY = 'studyhub-auth';

export interface StudyHubSession {
  user: { email: string };
}

interface AuthState {
  session: StudyHubSession | null;
  loading: boolean;
  signIn: (session: StudyHubSession) => void;
  signOut: () => Promise<void>;
}

const AuthContext = React.createContext<AuthState>({
  session: null,
  loading: true,
  signIn: () => {},
  signOut: async () => {},
});

export function useAuth() {
  return React.useContext(AuthContext);
}

function readStoredSession(): StudyHubSession | null {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { session?: StudyHubSession };
    if (parsed?.session?.user?.email) return parsed.session;
  } catch {
    // storage may be unavailable or corrupt
  }
  return null;
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = React.useState<StudyHubSession | null>(null);
  const [loading, setLoading] = React.useState(true);
  const router = useRouter();

  React.useEffect(() => {
    setSession(readStoredSession());
    setLoading(false);
  }, []);

  const signIn = React.useCallback((next: StudyHubSession) => {
    try {
      localStorage.setItem(SESSION_KEY, JSON.stringify({ session: next }));
    } catch {
      // storage may be unavailable
    }
    setSession(next);
  }, []);

  const signOut = React.useCallback(async () => {
    try {
      localStorage.removeItem(SESSION_KEY);
    } catch {
      // ignore
    }
    setSession(null);
    router.replace('/login');
  }, [router]);

  return (
    <AuthContext.Provider value={{ session, loading, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}
