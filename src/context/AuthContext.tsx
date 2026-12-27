'use client';

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

export interface AuthUser {
  uid: string;
  email: string;
  name: string;
  isAdmin: boolean;
}

interface AuthContextType {
  /** False until Firebase keys are in .env.local. */
  enabled: boolean;
  /** True once we know whether somebody is signed in. */
  ready: boolean;
  user: AuthUser | null;
  signIn: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
  logout: () => Promise<void>;
  /** Calls one of our /api routes, signed in when possible. Throws an Error with a readable message. */
  api: <T>(path: string, init?: { method?: string; body?: unknown }) => Promise<T>;
}

const key = process.env.NEXT_PUBLIC_FIREBASE_API_KEY || '';
const ENABLED = Boolean(key) && !key.includes('your-');

// Loaded only when needed, so it doesn't slow down the first page.
const firebase = async () => {
  const [{ clientAuth }, sdk] = await Promise.all([import('../lib/firebase/client'), import('firebase/auth')]);
  return { auth: clientAuth(), sdk };
};

export class ApiError extends Error {}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [ready, setReady] = useState(!ENABLED);

  useEffect(() => {
    if (!ENABLED) return;
    let stop = () => {};
    let cancelled = false;
    firebase()
      .then(({ auth, sdk }) => {
        if (cancelled) return;
        stop = sdk.onIdTokenChanged(auth, async (u) => {
          const claims = u ? (await u.getIdTokenResult()).claims : null;
          if (cancelled) return;
          setUser(
            u
              ? {
                  uid: u.uid,
                  email: u.email || '',
                  name: u.displayName || (u.email || '').split('@')[0],
                  isAdmin: claims?.kelmeAdmin === true,
                }
              : null
          );
          setReady(true);
        });
      })
      .catch((e) => {
        console.error('auth:', e);
        setReady(true);
      });
    return () => {
      cancelled = true;
      stop();
    };
  }, []);

  const signIn = useCallback(async (email: string, password: string) => {
    const { auth, sdk } = await firebase();
    await sdk.signInWithEmailAndPassword(auth, email, password);
  }, []);

  const register = useCallback(async (name: string, email: string, password: string) => {
    const { auth, sdk } = await firebase();
    const { user: u } = await sdk.createUserWithEmailAndPassword(auth, email, password);
    await sdk.updateProfile(u, { displayName: name });
    await u.getIdToken(true);
  }, []);

  const resetPassword = useCallback(async (email: string) => {
    const { auth, sdk } = await firebase();
    await sdk.sendPasswordResetEmail(auth, email);
  }, []);

  const logout = useCallback(async () => {
    const { auth, sdk } = await firebase();
    await sdk.signOut(auth);
  }, []);

  const api = useCallback(
    async <T,>(path: string, init: { method?: string; body?: unknown } = {}): Promise<T> => {
      const token = ENABLED ? await (await firebase()).auth.currentUser?.getIdToken() : undefined;
      const res = await fetch(path, {
        method: init.method ?? (init.body ? 'POST' : 'GET'),
        headers: {
          ...(init.body ? { 'Content-Type': 'application/json' } : {}),
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: init.body ? JSON.stringify(init.body) : undefined,
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new ApiError(data.error || `HTTP ${res.status}`);
      return data as T;
    },
    []
  );

  const value = useMemo(
    () => ({ enabled: ENABLED, ready, user, signIn, register, resetPassword, logout, api }),
    [ready, user, signIn, register, resetPassword, logout, api]
  );
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
