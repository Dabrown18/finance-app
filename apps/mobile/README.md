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
  app/                 Routes only (Expo Router). Each file re-exports a feature screen.
    _layout.tsx        Providers + Stack.Protected guards: (app) when signed in, (auth) otherwise
    (auth)/            Signed-out stack
    (app)/             Signed-in tabs: Home, Activity, Payments, Profile
  core/                Shared infrastructure. Must not import from features/.
    config/            Typed env (EXPO_PUBLIC_*)
    storage/           MMKV (non-sensitive, sync) + SecureStore (tokens)
    session/           Session slice, restore-on-launch, sign-in/out side effects
    api/               RTK Query baseApi, auth header + single-flight token refresh, mock backend
    store/             Redux store and typed hooks
    navigation/        Shared navigator options, tab bar styles, tab icons, navigation theme
    ui/
      theme/           Tokens, Theme type, AppThemeProvider, useTheme, useThemedStyles
      components/      button/ card/ screen/ text/ text-field/ — one folder each
  features/<name>/     One folder per feature; import only via its index.ts
    auth/              Login/logout endpoints, sign-in screen
    dashboard/         Home screen
    transactions/      Activity screen
    payments/          Payments screen
    profile/           Profile screen + sign out
```

### Module shape

Every component and screen is a folder with the same three files:

```
button/
  button.tsx          Markup and behaviour only — no style objects
  button.styles.ts    createButtonStyles(theme) => StyleSheet.create({...})
  index.ts            Public exports
```

Styles are theme-aware factories consumed with `useThemedStyles(createButtonStyles)`,
which rebuilds the sheet only when the theme (light/dark) changes. No inline `style={{...}}`
objects in components or screens.

### Dependency rules

- `app/` → `features/` → `core/`. Never the other direction.
- Features do not import each other's internals; only `@/features/<name>` (its `index.ts`).
- One Redux store (`core/store`). Each feature owns the code for its state in its own folder:
  - server data → RTK Query endpoints injected from the feature (never copied into a slice)
  - local UI state → `useState`
  - client state shared across a feature's screens → a feature slice, registered with
    `rootReducer.inject(slice)`; only when the first two don't fit
- Session and the API cache are cross-cutting, so they stay in `core`.
- Access token: memory only. Refresh token: SecureStore only. Neither goes in MMKV.
