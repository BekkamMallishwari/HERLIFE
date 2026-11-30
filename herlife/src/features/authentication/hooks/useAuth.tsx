import { useState, useEffect, createContext, useContext, ReactNode } from 'react';
import { Session, User } from '@supabase/supabase-js';
import { supabase } from '@/services/supabase/client';
import { guestStore } from '@/services/storage/guestStore';

interface AuthContextValue {
  user: User | null;
  session: Session | null;
  isGuest: boolean;
  isLoading: boolean;
  signOut: () => Promise<void>;
  setGuest: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [isGuest, setIsGuest] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check for existing session
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setUser(data.session?.user ?? null);
      if (!data.session) {
        const guestFlag = localStorage.getItem('herlife_guest');
        if (guestFlag === 'true') setIsGuest(true);
      }
      setIsLoading(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, s) => {
      setSession(s);
      setUser(s?.user ?? null);
      if (s) setIsGuest(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  const signOut = async () => {
    await supabase.auth.signOut();
    localStorage.removeItem('herlife_guest');
    setIsGuest(false);
  };

  const setGuest = () => {
    localStorage.setItem('herlife_guest', 'true');
    setIsGuest(true);
  };

  return (
    <AuthContext.Provider value={{ user, session, isGuest, isLoading, signOut, setGuest }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}

// Re-export guestStore for convenience
export { guestStore };
