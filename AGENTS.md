Front-end web application containing the regulatory compliance for Copper Finch (Akadi: Student Hub).

## Rules

1. **Keep compliance policies current:** Whenever a change adds, modifies, or removes any browser storage key (`localStorage`, `sessionStorage`, `IndexedDB`, or cookies), server-recorded field or table (in `copper-finch-specs/Design/db-schema/`, `copper-finch-api/`, or `copper-finch-web/server/`), deletion behavior, or third-party service/CDN/SDK, update `app/data/compliance.ts` and the affected policy pages (`/privacy`, `/terms`, `/cookies`, `/data-deletion`) in the same change. Bump `COOKIE_CONSENT_VERSION` in `app/utils/cookieConsent.ts` if storage categories or consent semantics change, and update the effective date before publishing.
2. **Evidence-only statements:** Every statement on the compliance pages must match verified code and specifications in `copper-finch-specs/`, `copper-finch-api/`, and `copper-finch-web/`. Do not claim features, cookies, analytics, or third parties that do not exist in the codebase.
3. **Single token stylesheet:** Keep all design tokens (color, spacing, typography, radii, shadows, z-index) in `app/assets/css/tokens.css` aligned with `copper-finch-specs/Design/UI/UX/design-system.md`. Components and pages must build from `--cf-*` CSS variables.
4. **Vercel Hobby 10-second limit:** Prerender static/legal routes (`/`, `/privacy`, `/terms`, `/cookies`, `/data-deletion`) and keep any Nitro server routes minimal, bounded, and dependency-light.
5. **Cookie consent boundary:** Browser-only cookie consent persistence must remain encapsulated behind `saveCookieConsent` so it can later write to a backend `cookie_consent` table without refactoring UI components.
