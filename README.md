# copper-finch-web

Front-end web application and regulatory compliance portal for **Akadi: Student Hub** (project code name **Copper Finch**), built with Nuxt 4 on Node.js 24 LTS and Yarn via Corepack.

## Prerequisites

- **Node.js:** 24 LTS (`>=24 <25`)
- **Package manager:** Yarn via Corepack (`corepack yarn ...`)

## Commands

```powershell
corepack yarn install
corepack yarn dev
corepack yarn typecheck
corepack yarn test
corepack yarn build
```

## Environment Variables

Copy `.env.example` to configure public compliance metadata:

- `NUXT_PUBLIC_APP_NAME` — Display name (default: `Akadi: Student Hub`)
- `NUXT_PUBLIC_APP_URL` — Public site URL (placeholder default: `https://akadi.example`)
- `NUXT_PUBLIC_CONTACT_EMAIL` — Privacy/deletion contact email (placeholder default: `privacy@akadi.example`)
- `NUXT_PUBLIC_EFFECTIVE_DATE` — Effective date of policies (default: `2026-12-02`)

## Architecture & Compliance Notes

- **Design system:** Spec in `../copper-finch-specs/Design/UI/UX/design-system.md`; CSS custom properties in `app/assets/css/tokens.css`.
- **Public compliance routes (prerendered):** `/privacy`, `/terms`, `/cookies`, `/data-deletion` share `app/layouts/compliance.vue` and require no authentication.
- **Consent persistence boundary:** Browser-only storage (`akadi.cookie_consent.v1`) is isolated behind `saveCookieConsent` in `app/utils/cookieConsent.ts` for future migration to a backend `cookie_consent` table.
- **Vercel Hobby compatibility:** Legal routes and `/` are prerendered at build time, and `server/api/health.get.ts` is kept lightweight with a 10-second Vercel function ceiling configured in `nuxt.config.ts`.
