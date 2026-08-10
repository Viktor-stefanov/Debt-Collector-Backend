# Client Tracker

Frontend for tracking clients, payment schedules, and debt analytics.

## Stack

- Vite + React + TypeScript
- Tailwind CSS (v4) + self-hosted fonts (`@fontsource/bodoni-moda`, `@fontsource/archivo`)
- react-router-dom
- Auth: httpOnly session cookie issued by a separate FastAPI + Postgres backend (this repo is frontend-only). `signIn(email, password, remember)` sends `remember: boolean` ("keep me signed in for 30 days") in the `POST /auth/login` body, which the backend honours by extending the session TTL.
- Access: `/auth/me` returns `is_admin`. Admins see every client and get the `Users` nav item; everyone else sees only the clients granted to them. Set `VITE_SKIP_AUTH=true` to bypass login with a fake admin during local UI work.

## Design system & theming

- `src/index.css` defines the "Client Tracker Design System v1.0" palette as Tailwind v4 `@theme` colors: NOIR (backgrounds/surfaces/borders), ASH/DIAMOND (muted text, light surfaces), GOLD (the only primary accent — one CTA per view), FERRARI (errors/overdue only), MINT (paid/settled status only).
- Semantic tokens (`bg`, `surface`, `line`, `fg`, `muted`, `accent`, `danger`, ...) are theme-aware, switching value under `<html data-theme="dark"|"light">`. Prefer semantic classes (`bg-bg`, `text-fg`, `border-line`) over raw scale classes.
- Light/dark toggle lives in `src/domains/shared/theme/ThemeContext.tsx` (`ThemeProvider` / `useTheme`), persisted to `localStorage` (`ct-theme`), defaulting to OS `prefers-color-scheme`. An inline script in `index.html` sets `data-theme` before first paint to avoid a flash.
- Display face Bodoni Moda (`font-display`, for headlines/currency/dates) + body face Archivo (default `font-sans`).

## Getting started

```bash
pnpm install
cp .env.example .env   # set VITE_API_BASE_URL to your FastAPI backend
pnpm dev
```

## Structure

```
src/
  domains/
    auth/       # LoginPage, RegisterPage, ProtectedRoute
    landing/    # public marketing page rendered at / plus its sections
    clients/    # ClientsPage, ClientDetailPage, NewClientPage — each owns the
                #   types + query/mutation it alone uses, in its own file
    users/      # UsersPage (admin only)
      hooks/    #   users.ts — useUsers + the user/grant mutations
    shared/
      types/       # client.ts, user.ts — shapes crossing more than one module
      api/         # client.ts — fetch wrapper, credentials: 'include'
                   # clients.ts, auth.ts — the endpoint calls
      hooks/       # useClients.ts — consumed by clients/ and users/
      store/       # AuthContext — AuthProvider/useAuth over TanStack Query
      theme/       # ThemeContext — ThemeProvider/useTheme, dark/light toggle
      components/
        ui/        # primitives only: Logo, TextField, CheckboxField, StatusBadge
        layout/    # NavBar, Footer — the context-aware app shell
      pages/       # ComingSoonPage, NotFoundPage — route-level stubs
      utils/       # format.ts — currency/date/rate formatters
  index.css     # design tokens (Tailwind v4 @theme) + font imports
  App.tsx       # routes (below)
```

Two rules keep the dependency graph acyclic, and both are worth preserving:

- **`shared/` imports no domain.** It is the leaf every domain depends on. A hook used by two or
  more domains belongs in `shared/` (that is why `useAuth` and `useClients` live there); a hook used
  by exactly one belongs in that domain's `hooks/`.
- **No domain imports another domain.** `users/` needs client names, so it consumes `useClients`
  from `shared/hooks` rather than reaching into `clients/`.
- **Colocate what only one component uses.** A type, endpoint call, and query used by a single
  component live in that component's file — `ClientDetailPage` owns its `ClientDetail` type and
  `useClientDetail` outright. Only shapes crossing a module boundary earn a spot under
  `shared/types`, `shared/api`, or `shared/hooks`. (`users/hooks/users.ts` is a deliberate
  exception: five hooks would have pushed `UsersPage` past 330 lines.)

Public: `/` (landing, redirects to `/dashboard` when signed in), `/login`, and
`ComingSoonPage` stubs for `/signup`, `/forgot-password`, `/request-access`,
`/privacy`, `/terms`, `/security`.

Protected, under a `NavBar`/`Footer` shell at `/dashboard`: index dashboard,
`clients`, `clients/new`, `clients/:clientId`, `users` (admin only),
`payments`, `analytics`.

