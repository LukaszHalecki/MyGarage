import { useEffect, useState } from 'react';
import type { Session, User } from '@supabase/supabase-js';
import { supabase } from '@/lib/supabase';
import { storage, StorageKeys, setJson, getJson } from '@/lib/storage';
import { isLocalMode, LOCAL_USER_EMAIL, LOCAL_USER_ID } from '@/lib/config';

const LOCAL_USER: User = {
  id: LOCAL_USER_ID,
  email: LOCAL_USER_EMAIL,
  app_metadata: {},
  user_metadata: { name: 'Użytkownik lokalny' },
  aud: 'authenticated',
  created_at: new Date().toISOString(),
} as User;

const LOCAL_SESSION: Session = {
  access_token: 'local',
  refresh_token: 'local',
  expires_in: 999999,
  token_type: 'bearer',
  user: LOCAL_USER,
} as Session;

export function useAuth() {
  const [session, setSession] = useState<Session | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (isLocalMode()) {
      setSession(LOCAL_SESSION);
      setUser(LOCAL_USER);
      setLoading(false);
      return;
    }

    const cached = getJson<Session>(StorageKeys.SESSION);
    if (cached) {
      setSession(cached);
      setUser(cached.user);
    }

    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setUser(data.session?.user ?? null);
      if (data.session) setJson(StorageKeys.SESSION, data.session);
      setLoading(false);
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, newSession) => {
      setSession(newSession);
      setUser(newSession?.user ?? null);
      if (newSession) {
        setJson(StorageKeys.SESSION, newSession);
      } else {
        storage.delete(StorageKeys.SESSION);
      }
    });

    return () => listener.subscription.unsubscribe();
  }, []);

  return { session, user, loading, isAuthenticated: !!session };
}

export function useOnboarding() {
  const [done, setDone] = useState(
    () => storage.getBoolean(StorageKeys.ONBOARDING_DONE) ?? false
  );

  const completeOnboarding = () => {
    storage.set(StorageKeys.ONBOARDING_DONE, true);
    setDone(true);
  };

  const resetOnboarding = () => {
    storage.delete(StorageKeys.ONBOARDING_DONE);
    setDone(false);
  };

  return { onboardingDone: done, completeOnboarding, resetOnboarding };
}
