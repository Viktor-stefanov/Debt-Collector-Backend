# Creditor Tracker

Frontend for tracking creditors, payment schedules, and debt analytics.

## Stack

- Vite + React + TypeScript
- Tailwind CSS (v4) — black / diamond-white / gold theme
- react-router-dom
- Auth: httpOnly session cookie issued by a separate FastAPI + Postgres backend (this repo is frontend-only)

## Getting started

```bash
pnpm install
cp .env.example .env   # set VITE_API_BASE_URL to your FastAPI backend
pnpm dev
```

## Structure

```
src/
  auth/        # AuthContext, ProtectedRoute, LoginPage
  lib/api.ts   # fetch wrapper, credentials: 'include' for the session cookie
  App.tsx      # route definitions
```
