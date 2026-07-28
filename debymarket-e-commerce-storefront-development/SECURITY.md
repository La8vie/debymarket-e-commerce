# Security Status — Debymarket

## Next.js version

Currently on **Next.js `16.2.12`** (stable, latest as of 2026-07-26).

## Addressed CVEs (from `16.2.6` → `16.2.12`)

| GHSA | Issue | Patched in |
|------|-------|------------|
| GHSA-4633-3j49-mh5q | Server-Side Request Forgery | 15.5.15 / 16.2.6 |
| GHSA-4c39-4ccg-62r3 | DoS via unbounded request body | 15.5.18 / 16.2.6 |
| GHSA-68g3-v927-f742 | Cache poisoning of response bodies | 15.5.21 / 16.2.12 |
| GHSA-6gpp-xcg3-4w24 | Unbounded Server Action payload | 15.5.21 / 16.2.12 |
| GHSA-89xv-2m56-2m9x | SSRF via attacker-controlled rewrites | 15.5.21 / 16.2.12 |
| CVE-2025-59472 | Memory exhaustion DoS (PPR) | 16.1.5 ✅ |

Source code itself contains **no vulnerabilities** (confirmed by Herotion scan: "No vulnerabilities in your source code").

## Remaining advisories (informational)

These are flagged by `npm audit` but are either:
- **Stale advisories**: OSV/GitHub Advisory DB still lists broad ranges (e.g. `next 9.3.4-canary.0 - 16.3.0-preview.7` for CVE-2025-59472, already patched in `16.1.5`).
- **Transitive dependencies**: `sharp < 0.35.0`, `brace-expansion <= 5.0.7`, `js-yaml 4.0.0 - 4.2.0`, `postcss <= 8.5.17` — all inherited from Next.js and **cannot be upgraded independently** without breaking changes.

## Recommendations

1. Pin `next@^16.2.12` in `package.json`.
2. Re-run `npm audit` periodically; when `next@16.2.13+` is published with updated sharp, upgrade.
3. For production deployments behind NGINX / a reverse proxy, enforce `client_max_body_size 10m` as an additional defense-in-depth.
4. Monitor https://nextjs.org/security for future bulletins.

---

Last updated: 2026-07-26
