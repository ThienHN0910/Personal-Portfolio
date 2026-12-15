# Security Policy

## Supported Scope

This policy covers the public portfolio web application (`fe/`), backend API (`backend/`), and build/prerender tooling in `ThienHN0910/Personal-Portfolio` (`main` branch and live deployment at `https://thienhn.io.vn`).

## Reporting a Vulnerability

If you discover a security vulnerability, exposed secret, or privacy issue, please report it privately before disclosing it publicly:

- **Email**: `contact@thienhn.io.vn`
- **Subject**: `[SECURITY] Personal-Portfolio — <short description>`

Please include:
- Affected endpoint, file path, or route
- Steps to reproduce or proof-of-concept
- Potential impact assessment

## Response SLA

- **Acknowledgment**: Within 48 hours of receipt
- **Triage & Fix**: Critical and high-severity issues are prioritized for immediate remediation; medium/low issues are scheduled in the next release cycle.
- **Disclosure**: Coordinated disclosure once a fix is verified and deployed.

## Security Practices

- Zero secrets or credentials in source code or documentation (environment variables only)
- Client-side HTML sanitization via `DOMPurify` (`sanitizeRichContent`)
- Strict CORS origin allowlist, OAuth 2.0 `state` CSRF validation, and HTTP security headers
- Protected contact disclosure (no plaintext phone numbers in public frontend bundles or static snapshots)
