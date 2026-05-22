# MyGarage

Aplikacja React Native (Expo) do zarządzania pojazdami, naprawami, ubezpieczeniami i przeglądami technicznymi.

## Stack

- Expo SDK 51 + Expo Router
- Supabase (Auth, PostgreSQL, Storage)
- NativeWind + React Native Paper
- React Hook Form + Zod
- React Query + MMKV

## Uruchomienie (tryb lokalny — bez Supabase)

**Ważne:**
- Używaj `npm start` (lokalny Expo 51), **nie** `npx expo start` — ta druga komenda pobiera najnowsze Expo i wymaga Node 20+.
- Projekt na **pCloud** — jeśli `npm install` kończy się błędem `ENOSYS symlink`, skopiuj folder poza pCloud (np. `~/MyGarage`) albo zostaw plik `.npmrc` (już jest w projekcie).
- Zalecany **Node.js 20 LTS** ([nodejs.org](https://nodejs.org)); na Node 18 mogą pojawiać się ostrzeżenia `EBADENGINE`.

```bash
npm install
npm start
```

Po onboardingu aplikacja działa od razu — dane (pojazdy, naprawy itd.) zapisują się **lokalnie na urządzeniu** (MMKV). Nie potrzebujesz `.env.local` ani konta GitHub.

## Później: Supabase (chmura)

1. Skopiuj zmienne środowiskowe:

```bash
cp .env.local.example .env.local
```

2. Uzupełnij `EXPO_PUBLIC_SUPABASE_URL` i `EXPO_PUBLIC_SUPABASE_ANON_KEY` z panelu Supabase.

3. Wykonaj schemat bazy w Supabase SQL Editor:

```bash
# plik: supabase/schema.sql
```

4. Utwórz buckety Storage: `vehicles`, `receipts`, `documents` (publiczne).

5. Włącz providery Auth: Email, Google, Facebook w Supabase Dashboard.

6. Zainstaluj zależności i uruchom:

```bash
npm install
npx expo start
```

## EAS Build

```bash
npm install -g eas-cli
eas login
eas build:configure
eas build --platform android
```

## Struktura

- `app/` — ekrany (Expo Router)
- `components/` — komponenty UI
- `hooks/` — React Query + logika
- `lib/` — Supabase, auth, powiadomienia
- `supabase/schema.sql` — schemat PostgreSQL + RLS
