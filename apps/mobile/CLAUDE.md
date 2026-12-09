@AGENTS.md

# Architecture rules (finance app)

## Module layout

- `src/app/` holds routes only. Each route file re-exports a screen from a feature.
- `src/core/` holds shared infrastructure (api, session, store, storage, config, navigation, ui).
- `src/features/<name>/` holds everything for one feature: screens, styles, API endpoints, and state.
- Dependency direction is one-way: `app → features → core`. `core` never imports from `features`.
- Import a module only through its `index.ts` (e.g. `@/features/auth`, `@/core/ui`), never its internal files.
- Every component and screen is a folder: `name.tsx`, `name.styles.ts`, `index.ts`. No inline `style={{...}}`;
  styles are `createXStyles(theme)` factories consumed with `useThemedStyles`.

## State management

- There is ONE Redux store, assembled in `src/core/store`. Never create a second store.
- Each feature owns the code for its state, inside its own folder.
- Choose where state lives in this order:
  1. **Server data** (accounts, transactions, balances, payments): RTK Query endpoints added with
     `baseApi.injectEndpoints(...)` from the feature folder, e.g. `features/payments/payments-api.ts`.
     Never copy server data into a slice.
  2. **Local UI state** (form inputs, toggles, open/closed): `useState` in the component.
  3. **Client state shared by several screens of one feature** (e.g. a multi-step payment draft):
     a slice in that feature's folder, added to the store with `rootReducer.inject(slice)` from the feature.
     Only create a slice when 1 and 2 don't fit. Do not add empty or speculative slices.
- Cross-cutting state that every feature depends on stays in `core`: the session (`core/session`) and the
  RTK Query cache (`core/api`).
- Secrets never go in Redux or MMKV: access token in memory (session slice), refresh token in SecureStore only.
