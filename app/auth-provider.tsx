"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import type { User } from "@supabase/supabase-js";
import supabase from "@/lib/supabase";

type AuthContextType = {
  user: User | null;
  loading: boolean;
  error: string | null;
  // Rejects on failure so callers can avoid redirecting after a failed logout.
  logout: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const mountedRef = useRef(false);
  const revisionRef = useRef(0);
  const logoutRef = useRef<Promise<void> | null>(null);

  useEffect(() => {
    let active = true;
    mountedRef.current = true;
    const initialRevision = ++revisionRef.current;

    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        if (!active) return;
        revisionRef.current += 1;
        // Keep this callback synchronous and free of further Supabase calls.
        setUser(session?.user ?? null);
        setLoading(false);
        setError(null);
      },
    );

    async function restoreSession() {
      try {
        const { data, error: sessionError } = await supabase.auth.getSession();
        // A newer auth event takes precedence over this initial request.
        if (!active || revisionRef.current !== initialRevision) return;
        if (sessionError) throw sessionError;
        setUser(data.session?.user ?? null);
        setLoading(false);
        setError(null);
      } catch {
        if (!active || revisionRef.current !== initialRevision) return;
        setUser(null);
        setLoading(false);
        setError("We could not restore your session. Please sign in again.");
      }
    }

    void restoreSession();
    return () => {
      active = false;
      mountedRef.current = false;
      revisionRef.current += 1;
      listener.subscription.unsubscribe();
    };
  }, []);

  const logout = useCallback((): Promise<void> => {
    if (logoutRef.current) return logoutRef.current;
    const revision = revisionRef.current;
    if (mountedRef.current) setError(null);

    const request = Promise.resolve()
      .then(async () => {
        try {
          const { error: logoutError } = await supabase.auth.signOut();
          if (logoutError) throw logoutError;
          if (mountedRef.current && revisionRef.current === revision) {
            revisionRef.current += 1;
            setUser(null);
            setLoading(false);
            setError(null);
          }
        } catch {
          const message = "We could not sign you out. Please try again.";
          if (mountedRef.current && revisionRef.current === revision) setError(message);
          throw new Error(message);
        }
      })
      .finally(() => {
        logoutRef.current = null;
      });

    logoutRef.current = request;
    return request;
  }, []);

  // This context supplies UI state. Database/server rules protect private data.
  const value = useMemo(
    () => ({ user, loading, error, logout }),
    [user, loading, error, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within an AuthProvider.");
  return context;
}



