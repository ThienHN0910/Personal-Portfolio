# ADR-0012: Security Hardening, Protected Contact Disclosure, and Tiered Case Study Showcase

- **Status:** Accepted
- **Date:** 2026-12-16
- **Deciders:** Hồ Ngọc Thiện

## Context

An engineering and OpSec review of the live portfolio (`thienhn.io.vn`) and repository surfaced several concrete gaps:
1. **CORS allowlist fallback**: `backend/src/server.ts` reflected any request origin with `credentials: true` in its fallback branch and used `.endsWith('thienhn.io.vn')`.
2. **OAuth2 login flow**: `backend/src/routes/auth.ts` lacked an OAuth2 `state` CSRF parameter and returned the JWT via `?token=...` query string.
3. **Missing HTTP security headers & open-source security files**: `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, `SECURITY.md`, and `.github/dependabot.yml` were absent.
4. **Public PII exposure**: The owner's phone number was hardcoded in `fe/src/utils/aboutPresentation.ts` and rendered in plaintext across every page's footer and prerendered HTML.
5. **Canonical pinning**: `fe/src/utils/seo.ts` adopted `window.location.origin` instead of pinning production canonicals to `https://thienhn.io.vn`.
6. **Portfolio positioning**: 12 projects of varying depth (from 1-week MVPs to 6-month production systems) were displayed flatly at equal visual weight, and internal AI template docs were public in `docs/`.

## Decisions

1. **Strict CORS Allowlist (`backend/src/server.ts`)**: Replaced the permissive fallback with `isAllowedOrigin()` checking exact allowlisted origins, `thienhn.io.vn` subdomains via parsed `URL.hostname`, and scoped Vercel preview hosts via regex, returning `callback(null, false)` for unknown origins.
2. **OAuth2 `state` CSRF & Fragment Token (`backend/src/routes/auth.ts`, `fe/src/views/AuthCallbackView.vue`)**: Added `HttpOnly; SameSite=Lax` cookie-bound `state` verification using `crypto.timingSafeEqual` and switched the redirect token to `#token=...` with immediate `history.replaceState` scrubbing (keeping `?token=` fallback during deploy skew).
3. **HTTP Security Headers & Repo Posture**: Added global security headers in `backend/src/server.ts` and `fe/vercel.json`, added `SECURITY.md` and `.github/dependabot.yml`, and removed `docs/PORTFOLIO_BLOG_TEMPLATES.md` and `docs/AGENT_REPLICATION_PLAYBOOK.md`.
4. **Protected Contact Disclosure (`backend/src/routes/about.ts`, `fe/src/utils/aboutPresentation.ts`, `Footer.vue`, `ContactView.vue`)**: Removed hardcoded phone numbers from frontend source; unauthenticated `GET /api/about` responses strip `contactInfo.phone` and provide reversed-Base64 `contactInfo.phoneEncoded`, decoded only when a user clicks **Reveal phone**.
5. **Canonical SEO Pinning (`fe/src/utils/seo.ts`)**: Pinned non-localhost canonical URLs to `https://thienhn.io.vn`.
6. **Tiered Case Study Showcase (`fe/src/views/ProjectsView.vue`)**: Separated **Flagship Case Studies** (5 multi-month systems in the bento grid) from **Labs & Experiments** (7 compact cards below), synced project durations/statuses with actual git histories, removed unneeded Pillars/Tenets blocks, renamed certifications to **Courses & Certificates**, and corrected the `Template-P` blog post terminology from "Dynamic Command Injection" to "Upstream CLI Delegation".

## Consequences

- Public frontend bundles and prerendered HTML contain zero plaintext phone numbers.
- Unknown origins can no longer make credentialed cross-origin requests to the API.
- All existing `/projects/:slug` and `/blog/:slug` URLs remain intact for SEO and Vercel redirects.
