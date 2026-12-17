# Akadi: Student Hub — Web Application

The web application for **Akadi: Student Hub** (project code name **Copper Finch**). This Nuxt application currently provides the public Akadi landing page, product previews, browser-storage consent controls, regulatory compliance pages, a lightweight health endpoint, and a protected same-origin proxy for approved back-end routes.

## About the Project

Akadi is designed as a student-first academic hub for Filipino college students. Its product concept brings grade and GWA planning, subjects, deadlines, and study workflows into one place while using the Philippine 1.00–5.00 grading scale.

The current web project is the public-facing and compliance-focused portion of the ecosystem. The landing page explains the planned student experience and includes interactive sample content; it is not yet the complete authenticated planner application.

## Project Description

The site presents Akadi's value proposition through a responsive landing page with product screenshots and sample feature cards. It also publishes static privacy, terms, cookies, and data-deletion pages. Browser consent and theme preferences are handled locally, while server-side API access is restricted to an explicit allow-list and protected by shared proxy keys.

### Current implementation boundary

- The landing page includes sample previews for GWA planning, subjects, focus sessions, streaks, tasks/calendar, profile information, and target-grade selection.
- These previews are presentation content in the current web build; the full grade-management, account, synchronization, task, and timer workflows are not implemented as web pages here.
- The web application currently sets no HTTP cookies. Consent and, when permitted, the landing-page theme preference are stored in browser `localStorage`.

## Features

- Responsive Akadi landing page with product messaging, FAQ, and calls to action.
- Product showcase using bundled home, subjects, schedule, and focus screen images.
- Interactive target-GWA preview with selectable sample targets.
- Light/dark theme toggle with system-theme fallback and consent-controlled persistence.
- Scroll-reveal and GWA count-up presentation effects that respect reduced-motion preferences.
- Browser-storage consent notice and management modal for necessary, preferences, and analytics categories.
- Prerendered public routes: `/privacy`, `/terms`, `/cookies`, and `/data-deletion`.
- Lightweight `/api/health` endpoint.
- Same-origin `/api/*` proxy with method/path allow-listing, stripped sensitive headers, upstream timeout handling, shared-key verification, and bounded `502` responses when the back end is unavailable.
- Unit and Nuxt tests for consent, theme preference, compliance data/UI, proxy behavior, and the health endpoint.

## Technologies Used

- **Nuxt 4** and **Vue 3**
- **TypeScript** with strict mode
- **Node.js 24 LTS**
- **Yarn 4.19.0** through Corepack
- **Nitro** server routes and prerendering, including Vercel function configuration
- CSS custom properties and Copper Finch design tokens in `app/assets/css/`
- **Vitest**, `@nuxt/test-utils`, `@vue/test-utils`, and `happy-dom`
- Bundled Bricolage Grotesque and Figtree fonts and local product-preview assets

## Installation and Setup

### Prerequisites

- **Node.js:** 24 LTS (`>=24 <25`)
- **Package manager:** Yarn via Corepack (`corepack yarn ...`)

### Install dependencies and start development

```powershell
corepack yarn install
corepack yarn dev
corepack yarn typecheck
corepack yarn test
corepack yarn build
```

### Environment Variables

Copy `.env.example` to `.env` before configuring deployment-specific values:

```powershell
Copy-Item .env.example .env
```

- `NUXT_PUBLIC_APP_NAME` — Display name (default: `Akadi: Student Hub`)
- `NUXT_PUBLIC_APP_URL` — Public site URL (placeholder default: `https://akadi.example`)
- `NUXT_PUBLIC_CONTACT_EMAIL` — Privacy/deletion contact email (placeholder default: `privacy@akadi.example`)
- `NUXT_PUBLIC_EFFECTIVE_DATE` — Effective date of policies (default: `2026-12-02`)
- `COPPER_FINCH_API_BASE` — Back-end base URL used by the server-side `/api/*` proxy (server-only)
- `COPPER_FINCH_WEB_PROXY_KEY` / `COPPER_FINCH_API_PROXY_KEY` — Shared keys with `copper-finch-api` (server-only, private `runtimeConfig`)

## API proxy

Browsers never call the back-end directly. `server/api/[...path].ts` forwards same-origin `/api/*`
requests on the allow-list in `server/utils/apiProxy.ts` (anything else redirects to `/`), strips
Origin, hop-by-hop, cookie, and key headers, sets `X-Forwarded-For`, adds
`X-Copper-Finch-Web-Proxy-Key`, and only passes on responses carrying a matching
`X-Copper-Finch-Api-Proxy-Key`. An unreachable or unverified back-end returns a 502 envelope
with `Back-end unavailable.`

## Architecture & Compliance Notes

- **Design system:** Spec in `../copper-finch-specs/Design/UI/UX/design-system.md`; CSS custom properties in `app/assets/css/tokens.css`.
- **Public compliance routes (prerendered):** `/privacy`, `/terms`, `/cookies`, `/data-deletion` share `app/layouts/compliance.vue` and require no authentication.
- **Consent persistence boundary:** Browser-only storage (`akadi.cookie_consent.v1`) is isolated behind `saveCookieConsent` in `app/utils/cookieConsent.ts` for future migration to a backend `cookie_consent` table.
- **Vercel Hobby compatibility:** Legal routes and `/` are prerendered at build time, and `server/api/health.get.ts` is kept lightweight with a 10-second Vercel function ceiling configured in `nuxt.config.ts`.

## Usage

Start the development server with `corepack yarn dev`, then open the local URL printed by Nuxt.

| Route | Purpose |
| --- | --- |
| `/` | Akadi landing page and product previews |
| `/privacy` | Privacy information |
| `/terms` | Terms of use and product limitations |
| `/cookies` | Cookie and browser-storage information |
| `/data-deletion` | Data-deletion guidance |
| `/api/health` | Web service health response |

Additional commands:

```powershell
corepack yarn typecheck
corepack yarn test
corepack yarn build
corepack yarn preview
```

## Project Structure

```text
copper-finch-web/
├── app/
│   ├── assets/css/       Design tokens and base styles
│   ├── components/       Reusable UI, site chrome, and consent components
│   ├── composables/      Shared Vue state, including cookie consent
│   ├── data/             Compliance metadata and navigation data
│   ├── layouts/          Default and compliance layouts
│   ├── pages/            Landing page and public compliance routes
│   └── utils/             Browser-storage and theme helpers
├── public/
│   ├── fonts/             Bundled application fonts
│   └── img/               Landing-page and product preview images
├── server/
│   ├── api/               Health endpoint and catch-all API proxy
│   └── utils/             Proxy allow-list and response handling
├── tests/
│   ├── nuxt/              Nuxt UI/integration tests
│   └── unit/              Utility and server-unit tests
├── .env.example           Environment-variable template
├── nuxt.config.ts         Nuxt, runtime, prerender, and deployment config
├── package.json           Scripts and dependencies
└── yarn.lock              Locked Yarn dependency versions
```

## Contributors

The existing web README did not list contributor names. No names have been added or inferred; add the group's approved contributor list here when it is provided.

## Related Projects

The wider Copper Finch ecosystem also contains separate Android, API, and specifications projects. This README documents only the `copper-finch-web` application.
