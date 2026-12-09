# @finance/mobile

Expo (SDK 58, React Native 0.88, New Architecture) app for the personal finance project.
All financial data is fictional; the app talks to an in-app mock API until the backend exists.

## Run it

```bash
nvm use                       # Node >= 22.13 (repo root .nvmrc)
npm install                   # from the repo root (npm workspaces)
npx expo run:ios              # dev build — MMKV is a native module, so Expo Go is not enough
```

Mock sign-in: `demo@finance.test` / `demo1234`. Mock access tokens expire after 60s so the
refresh flow runs during normal use.

Config lives in `.env.local` (copy `.env.example`). Only `EXPO_PUBLIC_*` vars reach the app,
and they ship inside the bundle — never put secrets there.

## Layout

```
src/
  app/                 Routes only (Expo Router). Thin files that render feature screens.
    _layout.tsx        Providers + Stack.Protected guards: (app) when signed in, (auth) otherwise
    (auth)/            Signed-out stack
    (app)/             Signed-in tabs: Home, Activity, Payments, Profile
  core/                Shared infrastructure. Must not import from features/.
    config/            Typed env (EXPO_PUBLIC_*)
    storage/           MMKV (non-sensitive, sync) + SecureStore (tokens)
    session/           Session slice, restore-on-launch, sign-in/out side effects
    api/               RTK Query baseApi, auth header + single-flight token refresh, mock backend
    store/             Redux store and typed hooks
    ui/                Design tokens, theme (light/dark), Screen/Text/Button/TextField/Card
  features/<name>/     One folder per feature; import only via its index.ts
    auth/              Login/logout endpoints, sign-in screen
```

### Dependency rules

- `app/` → `features/` → `core/`. Never the other direction.
- Features do not import each other's internals; only `@/features/<name>` (its `index.ts`).
- Server data lives in the RTK Query cache, not copied into slices.
- Access token: memory only. Refresh token: SecureStore only. Neither goes in MMKV.
