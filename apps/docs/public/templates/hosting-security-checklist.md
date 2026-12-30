# T04 Hosting and security controls (blank)

> Blank template. Copy to private storage before filling in. Do not record secrets, tokens or private logs here.

## Scope

- Environment / origin / docs host: `[ENVIRONMENT / ORIGIN / HOST]`
- Engineering owner / reviewer / date: `[NAME] [NAME] [DATE]`
- Next review date: `[DATE]`

## Controls

| Control | Required / expected | Configured / test method | Test date | Result | Exception / remediation |
| --- | --- | --- | --- | --- | --- |
| TLS and HTTPS redirect | Valid TLS; HTTPS outside localhost; HSTS as appropriate | `[TEST]` | `[DATE]` | `[P/F]` | `[NOTES]` |
| Choice cookie flags | Host-only, `Path=/`, `SameSite=Lax`, `Secure` on HTTPS, not a credential | `[TEST]` | `[DATE]` | `[P/F]` | `[NOTES]` |
| Referrer-Policy | Restrictive (e.g. strict-origin-when-cross-origin or stricter) | `[TEST]` | `[DATE]` | `[P/F]` | `[NOTES]` |
| Content-Security-Policy | Reviewed for Next + GTM/GA; no unrelated origins; default-deny where feasible | `[TEST]` | `[DATE]` | `[P/F]` | `[NOTES]` |
| Other headers | `X-Content-Type-Options`, frame restrictions, no unneeded preconnect | `[TEST]` | `[DATE]` | `[P/F]` | `[NOTES]` |
| Log minimization | No bodies/tokens/form data; short retention; restricted access | `[TEST]` | `[DATE]` | `[P/F]` | `[NOTES]` |
| Secrets hygiene | No secrets in public bundles/builds/source maps/traces/tickets | `[SCAN/TEST]` | `[DATE]` | `[P/F]` | `[NOTES]` |
| No unrelated scripts/embeds | Only reviewed origins after consent; docs static | `[TEST]` | `[DATE]` | `[P/F]` | `[NOTES]` |
| Access limits and MFA | Named accounts, least privilege, MFA on Google/GitHub/host/DNS | `[REVIEW]` | `[DATE]` | `[P/F]` | `[NOTES]` |
| Patching and dependencies | Documented update process; lockfile; reviewed actions pinned | `[REVIEW]` | `[DATE]` | `[P/F]` | `[NOTES]` |
| Recovery and backups | Backup/restore tested; contacts and rollback documented | `[DRILL]` | `[DATE]` | `[P/F]` | `[NOTES]` |
| Vendor-failure resilience | Blocking GTM keeps navigation/preferences/form usable | `[TEST]` | `[DATE]` | `[P/F]` | `[NOTES]` |
| Docs host controls | Pages deploy only from `main` after checks; minimal permissions | `[REVIEW]` | `[DATE]` | `[P/F]` | `[NOTES]` |

## Access review

| Account / service | Name (private) | Role | MFA? | Last reviewed | Action |
| --- | --- | --- | --- | --- | --- |
| `[SERVICE]` | `[NAME — PRIVATE]` | `[ROLE]` | `[YES/NO]` | `[DATE]` | `[KEEP/REMOVE]` |

## Outcome

- Failed controls / launch blockers: `[LIST or NONE]`
- Approved by / date: `[NAME] [DATE]`
- Next review trigger: infrastructure, header, CSP, dependency, host or access change; release; incident; annual review.
