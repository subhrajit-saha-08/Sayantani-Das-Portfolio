
# Portfolio Project — Context & Change Log

## Overview
- **Stack:** React + Vite + Tailwind CSS + TypeScript (`vite-plugin-singlefile` enabled)
- **Client / Subject:** Ananya Sharma — BFSI Content Developer (sample content; client will provide final copy, blogs, and certificate images later)
- **Run locally:** `npm install` then `npm run dev` (build with `npm run build`)

## Current Structure
- `src/App.tsx`: Hash-based routing (`home`, `about`, `blogs`, `achievements`, `contact`) and `go(page, postId?)` navigation.
- `src/data.ts`: Central editable data (`SITE`, `IMG`, `NAV`, `STATS`, `CLIENTS`, `SERVICES`, `POSTS`, `ACHIEVEMENTS`).
- `src/pages/Home.tsx`: Hero, Stats, Clients, Creations (Featured Blogs), About Preview, Services, Testimonial, CTA.
- `src/pages/Blogs.tsx`: Filterable/searchable blog list; supports `selectedPostId` to scroll to and highlight a specific post.
- `src/pages/Achievements.tsx`: Filterable achievements/certificates grid (`Certificate`, `Recognition`, `Milestone`) with a modal image preview.
- `src/pages/About.tsx`: Bio, skills, and journey timeline.
- `src/pages/Contact.tsx`: Contact info + inquiry form (currently local state only; ready to wire to Web3Forms/Formspree).

## Pending / Future Work
- Replace sample text, stats, and Pexels image URLs in `src/data.ts` with final client content.
- Add real certificate images (e.g., in `src/assets/certificates/`) and import them into `ACHIEVEMENTS` in `src/data.ts`.
- Connect `src/pages/Contact.tsx` form to the client's email using Web3Forms or Formspree.
- Discuss any updates to the Home page Service cards (left untouched for now).

---

## Change Log

### 2026-12-16 — Home Page Architecture (Phase 1 & Phase 2)
- **Phase 1 (`src/pages/Home.tsx`):**
  - Moved the **Creations (Blogs)** section up to sit right after **Clients** (before **About Preview** and **Services**) per client feedback.
  - Tightened vertical section padding (`py-20` → `py-14`) across Home sections.
- **Phase 2 (`src/pages/Home.tsx`, `src/App.tsx`, `src/pages/Blogs.tsx`):**
  - Fixed mobile Hero floating badge positioning (`-left-6` → `left-2 sm:-left-6`) to prevent clipping on narrow screens.
  - Updated `go` to accept an optional `postId` so clicking `Read more` on Home blog cards navigates to `Blogs`, resets filters, scrolls to the post, and highlights it.

### 2026-12-16 — Replace Videos & Product Guides with Achievements
- Removed `src/pages/Videos.tsx` and `src/pages/Guides.tsx`, and removed `VIDEOS`/`GUIDES` from `src/data.ts`.
- Added `src/pages/Achievements.tsx` with category filters (`All`, `Certificate`, `Recognition`, `Milestone`) and a certificate preview modal.
- Updated `Page` and `NAV` in `src/data.ts`, routing in `src/App.tsx`, and Subject dropdown options in `src/pages/Contact.tsx`.
- Verified with `npx tsc --noEmit` and `npm run build`.
