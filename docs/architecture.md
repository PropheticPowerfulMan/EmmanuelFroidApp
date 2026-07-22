# Architecture

The platform uses Next.js App Router, TypeScript strict mode, Tailwind CSS, Supabase, Zod, React Hook Form, and domain-oriented feature folders. Business configuration is centralized in `config/business.ts`, while environment parsing lives in `config/env.ts`.

## Enterprise Principles

- Feature-first organization keeps business workflows isolated and testable.
- Server components are preferred for public content, dashboards, and read-heavy views.
- Server actions or route handlers own mutations, validation, authorization, rate limiting, and audit logging.
- Supabase Auth, PostgreSQL row-level security, and storage policies enforce access beyond UI visibility.
- Integration providers are hidden behind service adapters so WhatsApp, SMS, email, maps, payments, analytics, and accounting can be swapped without rewriting features.
- Public pages must remain fast on unstable mobile connections through server rendering, optimized assets, limited client JavaScript, and progressive enhancement.

## Current Foundation Modules

- `app/`: App Router pages, layouts, metadata, and global styles.
- `components/`: reusable UI building blocks.
- `config/`: business, site, and environment configuration.
- `constants/`: stable product constants such as roles, routes, and business domains.
- `features/`: domain workflows such as quotation requests.
- `lib/`: shared utilities and infrastructure clients.
- `docs/`: architecture, roadmap, security, database, deployment, testing, and role documentation.
- `tests/`: unit tests for critical domain logic.
