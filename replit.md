# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Structure

```text
artifacts-monorepo/
├── artifacts/              # Deployable applications
│   ├── api-server/         # Express API server
│   └── redeemly/           # Arabic digital marketplace frontend (React + Vite)
├── lib/                    # Shared libraries
│   ├── api-spec/           # OpenAPI spec + Orval codegen config
│   ├── api-client-react/   # Generated React Query hooks
│   ├── api-zod/            # Generated Zod schemas from OpenAPI
│   └── db/                 # Drizzle ORM schema + DB connection
├── scripts/                # Utility scripts (single workspace package)
│   └── src/                # Individual .ts scripts, run via `pnpm --filter @workspace/scripts run <script>`
├── pnpm-workspace.yaml     # pnpm workspace (artifacts/*, lib/*, lib/integrations/*, scripts)
├── tsconfig.base.json      # Shared TS options (composite, bundler resolution, es2022)
├── tsconfig.json           # Root TS project references
└── package.json            # Root package with hoisted devDeps
```

## Redeemly — Arabic Digital Marketplace

**ريديملي (Redeemly)** is a premium Arabic RTL digital marketplace for instant game top-ups, gift cards, telecom recharge, and streaming subscriptions.

### Features
- Full Arabic RTL layout (dir="rtl")
- Dark cinematic theme with orange (#FF6200) accent
- Pages: Home, Shop, Product Detail, Cart, Dashboard, Login, Register
- Noto Kufi Arabic font for crisp Arabic typography
- 20 seed products across 8 categories (PUBG, Free Fire, Roblox, Netflix, Spotify, PlayStation, Google Play, Amazon, Vodafone, etc.)
- Mobile-first: hamburger navbar with Sheet drawer (categories, nav links, auth)
- Shop sidebar hidden on mobile, replaced with filter drawer via button
- Footer: trust badges (delivery, security, 24/7, support), payment methods, links, copyright
- Homepage sections: Hero, Stats, Categories (horizontal scroll mobile), Featured Products, How It Works (4 steps), Testimonials (4 cards), Why Choose Us (4 features)
- Dashboard with tabbed sidebar nav: Overview, Orders, Codes, Wallet, Support, Settings — mobile-responsive via Sheet drawer

### Tech
- React 18 + Vite + TypeScript
- Shadcn/UI + Tailwind CSS v4
- Framer Motion animations
- Wouter routing
- TanStack React Query (via Orval-generated hooks)

### API Routes
- `GET /api/categories` — all categories
- `GET /api/products` — paginated products with filters (categoryId, search, featured)
- `GET /api/products/featured` — featured products for homepage
- `GET /api/products/:id` — product detail
- `GET /api/products/:id/related` — related products
- `GET /api/stats` — platform stats (users, orders, products, countries)
- `GET/POST /api/cart` — cart management (in-memory, session-based)
- `DELETE /api/cart/:productId` — remove from cart
- `GET/POST /api/orders` — order management
- `GET /api/orders/:id` — order detail
- `POST /api/auth/login` — login
- `POST /api/auth/register` — register
- `GET /api/dashboard/summary` — dashboard overview

### DB Schema
- `categories` — product categories with icons and colors
- `products` — digital products with prices, images, badges
- `orders` — user orders with status and digital codes

## TypeScript & Composite Projects

Every package extends `tsconfig.base.json` which sets `composite: true`. The root `tsconfig.json` lists all packages as project references.

- **Always typecheck from the root** — run `pnpm run typecheck`
- **`emitDeclarationOnly`** — we only emit `.d.ts` files during typecheck
- **Project references** — when package A depends on package B, A's `tsconfig.json` must list B in its `references` array.

## Root Scripts

- `pnpm run build` — runs `typecheck` first, then recursively runs `build` in all packages that define it
- `pnpm run typecheck` — runs `tsc --build --emitDeclarationOnly` using project references
- `pnpm --filter @workspace/api-spec run codegen` — regenerate React Query hooks and Zod schemas from OpenAPI spec

## Packages

### `artifacts/redeemly` (`@workspace/redeemly`)

React + Vite frontend for the Redeemly marketplace. All text in Arabic, RTL layout.

### `artifacts/api-server` (`@workspace/api-server`)

Express 5 API server. Routes in `src/routes/`.

### `lib/db` (`@workspace/db`)

Database layer using Drizzle ORM. Schema: categories, products, orders.

### `lib/api-spec` (`@workspace/api-spec`)

OpenAPI 3.1 spec for the Redeemly marketplace API.
