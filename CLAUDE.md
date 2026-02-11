# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- **Dev server:** `npm run dev`
- **Build:** `npm run build`
- **Production start:** `npm run start`
- **Lint:** `npm run lint` (ESLint with Next.js core-web-vitals and TypeScript rules)

No test framework is currently configured.

## Architecture

SkillLearn is an online training platform built with **Next.js 16** (App Router), **React 19**, **TypeScript 5**, and **Tailwind CSS 4**.

### Data Layer

There is no backend API or database. All data lives in static JSON files under `src/data/` (courses, instructors, categories, liveClasses). Authentication is mock-based using React Context (`src/contexts/AuthContext.tsx`) with localStorage persistence (key: `training-platform-user`).

### Routing

Uses Next.js App Router. Dynamic routes use `[slug]` pattern with `generateStaticParams()` for SSG. Course and instructor detail pages generate SEO metadata via `generateMetadata()`.

- Public routes: `/`, `/courses`, `/courses/[slug]`, `/instructors`, `/instructors/[slug]`, `/live-classes`, `/login`, `/register`
- Protected routes: `/dashboard/*` — guarded by auth check in `src/app/dashboard/layout.tsx`

### Component Organization

- `src/components/ui/` — Base UI primitives (Button with CVA variants, Card with subcomponents)
- `src/components/layout/` — Header, Footer, DashboardSidebar
- `src/components/` — Feature cards (CourseCard, InstructorCard, LiveClassCard, etc.), FilterPanel, CurriculumAccordion

Components needing client-side state use the `'use client'` directive. The root layout (`src/app/layout.tsx`) wraps the app in `AuthProvider`.

### Styling

Tailwind CSS 4 with custom CSS variables defined in `src/app/globals.css`. Design tokens: primary (#2563eb blue), secondary (#f97316 orange), plus semantic colors. Component variants use `class-variance-authority`. The `cn()` utility in `src/lib/utils.ts` handles class merging via `clsx`.

### Key Utilities (`src/lib/utils.ts`)

`formatPrice()` — INR currency formatting. `formatDate()` — Indian locale date formatting. `slugify()` — URL slug generation.

### Type Definitions

All shared interfaces (User, Course, Instructor, Category, LiveClass, etc.) are in `src/types/index.ts`. User roles: `'student' | 'instructor' | 'admin'`.

### Path Alias

`@/*` maps to `./src/*` (configured in tsconfig.json).

### Build Config

`next.config.ts` has `typescript.ignoreBuildErrors: true` — TypeScript errors won't fail the build.
