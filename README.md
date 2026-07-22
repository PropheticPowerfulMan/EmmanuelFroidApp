# Emmanuel Froid App

Production-grade web platform for Emmanuel Froid, a refrigeration and air-conditioning company serving Kinshasa and the Democratic Republic of the Congo.

## Current Status

Phase 0 analysis is documented and Phase 1 foundation has been started on `feat/project-foundation`. The application uses Next.js App Router, React, TypeScript strict mode, Tailwind CSS, centralized business/site configuration, Supabase placeholders, Vitest, ESLint, Prettier, and GitHub Actions.

## Getting Started

```bash
npm install
npm run dev
```

Copy `.env.example` to `.env.local` and provide real integration values when available. Do not commit secrets.

If npm is slow or unstable on Windows, use Node 20 LTS where possible and retry with a clean `node_modules` directory.

## Quality Commands

```bash
npm run lint
npm run typecheck
npm run test
npm run build
```

## Documentation

- `docs/phase-0-analysis.md`
- `docs/architecture.md`
- `docs/database.md`
- `docs/security.md`
- `docs/deployment.md`
- `docs/roles-and-permissions.md`
- `docs/integrations.md`
- `docs/testing.md`
- `docs/roadmap.md`
- `docs/admin-guide.md`
- `docs/technician-guide.md`
- `docs/customer-guide.md`
