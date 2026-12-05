# Project memory

## Product intent & audience

- E-commerce site (B2B and B2C) selling secure document destruction equipment; French language throughout.
- Core features: product catalog with DIN security levels (e.g. DIN 66399), dynamic cart, brand filtering.
- Data comes from local TypeScript files (no backend/API layer yet).
- Associated company/brand: RBS-France; connected GitHub account is `rbsfrance` (https://github.com/rbsfrance).

## Brand personality & voice

- Professional, security-focused, trustworthy tone suited to a French document-destruction specialist.
- Communication with the user occurs in French.

## Visual design & UX direction

- Modern, production-quality e-commerce UI; stack: Vite + React, Tailwind CSS, lucide-react icons, `@/` path alias.
- Catalog UX should make DIN security levels prominent (likely badges/filters) and support brand-based filtering.

## Decisions, constraints & rationale

- Use local TypeScript data modules for products/brands/cart state rather than an external backend — keeps the app self-contained and fast to iterate.
- Global build/tooling instructions live in `.bolt/prompt` and are not restated here.

## Open questions & assumptions

- Assumption: single language (French); no i18n/multilingual need confirmed.
- Unresolved: checkout/payment flow scope, whether cart persists (localStorage) or is session-only.
- Unresolved: exact product brands and the full set of DIN levels to support in filters.