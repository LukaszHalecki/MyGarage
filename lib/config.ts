/** Czy Supabase ma skonfigurowane klucze w .env.local */
export function isSupabaseConfigured(): boolean {
  const url = process.env.EXPO_PUBLIC_SUPABASE_URL ?? '';
  const key = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY ?? '';
  return Boolean(url && key && !url.includes('your_supabase'));
}

/** Tryb lokalny: dane w MMKV, bez Supabase. Domyślnie włączony, dopóki nie skonfigurujesz .env.local */
export function isLocalMode(): boolean {
  if (process.env.EXPO_PUBLIC_LOCAL_MODE === 'false') return false;
  if (process.env.EXPO_PUBLIC_LOCAL_MODE === 'true') return true;
  return !isSupabaseConfigured();
}

export const LOCAL_USER_ID = 'local-user-00000000-0000-0000-0000-000000000001';
export const LOCAL_USER_EMAIL = 'lokalny@mygarage.app';
