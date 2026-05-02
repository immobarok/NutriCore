# NutriCore - Project Overview

## Summary

NutriCore is a Next.js App Router project focused on a modern, science-led nutrition brand experience. The UI emphasizes editorial storytelling, product discovery, and research credibility.

## Tech Stack

- Framework: Next.js 16 (App Router)
- Language: TypeScript + React 19
- Styling: Tailwind CSS v4, shadcn/ui, tw-animate-css
- UI Motion: Framer Motion / Motion
- State: Zustand (store)

## Key App Routes (App Router)

- / (home)
- /about
- /science
- /learn
- /shop
- /shop/[slug]
- /cart
- /contact

## Layout and UI Structure

- Root layout: app/layout.tsx (global fonts, header, footer)
- Global styles: app/globals.css
- Shared layout components: components/layout/
- Shared UI components: components/ui/
- Feature sections: app/(home)/\_components/ and app/\*/\_components/

## Data and API Layer

- Client hooks: hooks/api/useFetch, hooks/api/useApi
- HTTP engines: services/api/client.ts (client) and services/api/server.ts (server)
- Service entry points: services/ and services/api/

## Notable Areas

- Animations: components/animate-ui/
- SEO helpers: lib/seo.ts
- Config: config/env.ts
- State store: store/useStore.ts

## Scripts

- dev: next dev
- build: next build
- start: next start
- lint: eslint

## Running Locally

1. Install dependencies
2. Run: npm run dev (or yarn/pnpm/bun)
3. Open: http://localhost:3000

## Conventions

- Server components by default; use "use client" where hooks/state are needed.
- Prefer server data fetching in Server Components for SEO, use client hooks for interactions.
- Keep UI sections modular under each route's \_components directory.
