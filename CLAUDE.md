# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm install       # Install dependencies
npm run dev       # Start development server (http://localhost:3000)
npm run build     # Build for production
npm run lint      # Run ESLint
```

## Architecture

Next.js 14 App Router demo app with TypeScript, Tailwind CSS, and shadcn/ui primitives.

**Key directories:**
- `app/` — Pages using App Router conventions (`layout.tsx`, `page.tsx` per route)
- `components/` — Shared UI components (charts, tiles, table, shell)
- `components/ui/` — shadcn/ui base primitives (button, card, badge, etc.)
- `lib/mockData.ts` — All mock data (80+ transactions, 6 categories, budgets, trends)
- `lib/utils.ts` — Utility helpers (primarily `cn()` for class merging)

**Route structure:**
- `/` — Welcome/hero page
- `/dashboard` — KPIs, donut chart, line chart, recent transactions
- `/categories` — Category list with budget tracking
- `/categories/[slug]` — Per-category drill-down
- `/transactions` — Full filterable transaction table
- `/about` — App info

**Data flow:** All data originates from `lib/mockData.ts` — no API calls, no external data sources. Components consume this directly.

**Design system:** Nubank purple palette (`#8A05BE`, `#6C0399`, `#EED9FB`), Inter font, glassmorphism cards, Framer Motion page transitions.

**Charts:** Recharts for donut and line charts; custom `sparkline.tsx` for inline trend visuals.

**Layout shell:** `components/nu-shell.tsx` provides the sidebar + top nav wrapper used across all inner pages.
