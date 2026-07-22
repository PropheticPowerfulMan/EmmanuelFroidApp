# Phase 0 Analysis

## Verified Repository State

- Remote requested: `https://github.com/PropheticPowerfulMan/EmmanuelFroidApp.git`
- Remote verification: `git ls-remote` succeeded and returned no refs, so the GitHub repository is currently empty.
- Local workspace before initialization: `C:\Users\user\Documents\EmmanuelFroidApp`
- Existing local files before Phase 1: an empty `public/` directory only.
- Current branch after initialization: `main`
- Git history before first commit: none.

## Product Understanding

Emmanuel Froid App should become a complete commercial and operational platform for refrigeration, air conditioning, maintenance, equipment sales, quotations, scheduling, intervention tracking, customer equipment history, invoicing, payments, inventory, portals, and technical content.

## Brand Slogans

1. Maitriser le froid, livrer le confort.
2. Le froid professionnel, sans compromis.
3. Votre confort, notre precision thermique.
4. Des solutions froides pour des activites qui avancent.
5. Emmanuel Froid, l'expertise qui protege vos produits et vos espaces.

## Target Users

- Households needing installation, repair, or preventive maintenance.
- Businesses such as offices, hotels, restaurants, shops, supermarkets, and warehouses.
- Institutions such as hospitals, pharmacies, schools, churches, laboratories, and public services.
- Industrial and logistics operators with cold rooms and temperature-sensitive operations.
- Internal administrators, commercial managers, technical managers, and technicians.

## MVP Feature Set

- Premium bilingual public website in French and English-ready architecture.
- Centralized business settings.
- Service, product, project, maintenance, emergency, blog, contact, and legal page structures.
- Multi-step quotation request foundation with validation.
- Contact and emergency intake.
- Supabase-ready auth and database architecture.
- Role model and protected route plan.
- CI quality gate with lint, typecheck, tests, and build.

## Advanced Feature Set

- Customer, technician, commercial, and technical manager portals.
- Full intervention workflow with status history, photos, parts, signature, and PDF reports.
- Quotation, invoicing, payments, receipts, and reminders.
- Customer equipment registry with QR codes.
- Inventory, suppliers, warehouses, and traceable stock movements.
- Optional e-commerce module.
- WhatsApp, SMS, email, maps, calendar, analytics, payments, accounting, and chatbot integrations.

## Website Sitemap

- `/`
- `/a-propos`
- `/services`
- `/services/[slug]`
- `/produits`
- `/produits/[slug]`
- `/projets`
- `/projets/[slug]`
- `/contrats-maintenance`
- `/urgence`
- `/devis`
- `/rendez-vous`
- `/blog`
- `/blog/[slug]`
- `/faq`
- `/contact`
- `/confidentialite`
- `/conditions`
- `/cookies`
- `/conditions-vente`
- `/garantie`
- `/mentions-legales`
- `/connexion`
- `/inscription`
- `/portail/client`
- `/portail/technicien`
- `/admin`

## Recommended Technical Architecture

- Next.js App Router with server components by default.
- TypeScript strict mode and Zod validation for all inputs.
- Tailwind CSS with reusable accessible UI components.
- Supabase for PostgreSQL, authentication, storage, and row-level security.
- Domain folders under `features/` for business workflows.
- Service adapters under `services/` for integrations.
- Centralized `config/` for business settings, environment parsing, and feature flags.
- Tests under `tests/` using Vitest, with Playwright added when user journeys are available.

## Initial Database Model

Core tables: `profiles`, `roles`, `permissions`, `role_permissions`, `profile_roles`, `companies`, `customers`, `customer_addresses`, `technicians`, `technician_skills`, `services`, `service_categories`, `products`, `product_categories`, `product_images`, `inventory_items`, `inventory_movements`, `suppliers`, `quote_requests`, `quotes`, `quote_items`, `appointments`, `interventions`, `intervention_status_history`, `intervention_photos`, `intervention_parts`, `equipment`, `equipment_documents`, `maintenance_plans`, `maintenance_contracts`, `maintenance_visits`, `invoices`, `invoice_items`, `payments`, `projects`, `project_images`, `reviews`, `blog_posts`, `blog_categories`, `notifications`, `contact_messages`, `audit_logs`, and `application_settings`.

## Proposed Folder Structure

```text
app/
components/
features/
lib/
services/
hooks/
types/
schemas/
config/
constants/
emails/
public/
tests/
supabase/
docs/
scripts/
```

## Roadmap

1. Project foundation.
2. Design system.
3. Public website.
4. Business forms.
5. Authentication and authorization.
6. Administration.
7. Intervention management.
8. Quotations and invoicing.
9. Role-based portals.
10. Equipment and maintenance.
11. Inventory.
12. E-commerce.
13. Integrations.
14. Security, performance, SEO, accessibility, and deployment hardening.

## Risks And Solutions

- Scope is large: ship by coherent phases with tests and documentation.
- Sensitive customer data: enforce server authorization, RLS, storage policies, and audit logs.
- Unreliable mobile internet: use server rendering, small bundles, caching, and upload retries later.
- Placeholder business information: keep it centralized until the owner provides real values.
- Payment and messaging integrations vary by country: isolate providers behind adapters.

## Business Owner Inputs Needed

- Real phone, WhatsApp, email, address, business registration details, service areas, and social links.
- Service catalog, pricing approach, product brands, warranty terms, maintenance plan details.
- Team members, roles, technician skills, certifications, project photos, testimonials, client logos.
- Preferred payment methods, tax rules, invoice format, legal policy text, and integration providers.

## Branch And Commit Strategy

- Keep `main` stable.
- Use phase branches such as `feat/project-foundation`, `feat/design-system`, and `feat/public-website`.
- Make focused commits that pass lint, typecheck, tests, and build before pushing.
