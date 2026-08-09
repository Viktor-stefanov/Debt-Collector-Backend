# Creditor Tracker

Frontend for tracking creditors, payment schedules, and debt analytics.

## Stack

- Vite + React + TypeScript
- Tailwind CSS (v4) + self-hosted fonts (`@fontsource/bodoni-moda`, `@fontsource/archivo`)
- react-router-dom
- Auth: httpOnly session cookie issued by a separate FastAPI + Postgres backend (this repo is frontend-only). `signIn(email, password, remember)` now also sends `remember: boolean` ("keep me signed in for 30 days") in the `POST /auth/login` body — **new field; the backend doesn't support it yet.**

## Design system & theming

- `src/index.css` defines the "Creditor Tracker Design System v1.0" palette as Tailwind v4 `@theme` colors: NOIR (backgrounds/surfaces/borders), ASH/DIAMOND (muted text, light surfaces), GOLD (the only primary accent — one CTA per view), FERRARI (errors/overdue only), MINT (paid/settled status only).
- Semantic tokens (`bg`, `surface`, `line`, `fg`, `muted`, `accent`, `danger`, ...) are theme-aware, switching value under `<html data-theme="dark"|"light">`. Prefer semantic classes (`bg-bg`, `text-fg`, `border-line`) over raw scale classes.
- Light/dark toggle lives in `src/theme/ThemeContext.tsx` (`ThemeProvider` / `useTheme`), persisted to `localStorage` (`ct-theme`), defaulting to OS `prefers-color-scheme`. An inline script in `index.html` sets `data-theme` before first paint to avoid a flash.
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
  auth/         # AuthContext (signIn/signOut), ProtectedRoute, LoginPage
  components/   # Logo, NavBar, Footer, StatusBadge, ComingSoonPage
  theme/        # ThemeContext — ThemeProvider/useTheme, dark/light toggle
  lib/api.ts    # fetch wrapper, credentials: 'include' for the session cookie
  index.css     # design tokens (Tailwind v4 @theme) + font imports
  App.tsx       # routes: /login, /forgot-password, /request-access, /privacy, /terms, /security (public) · NavBar/Footer shell wraps / · /creditors · /payments · /analytics (protected)
```

