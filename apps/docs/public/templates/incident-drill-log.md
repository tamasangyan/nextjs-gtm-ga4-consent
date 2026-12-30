# O03 Incident drill log (blank)

> Blank template. Copy to private storage before filling in. Never include real personal data, secrets, live IDs or raw captures.

## Drill or incident

- Type: `[DRILL / REAL INCIDENT]`
- Reference / date: `[REF / DATE]`
- Incident lead / recorder / participants: `[NAMES]`
- Scenario summary: `[SCENARIO]`
- Environment: `[SANDBOX / PRODUCTION]`

## Timeline (UTC)

| Time (UTC) | Event / action | Owner | Notes (no personal data) |
| --- | --- | --- | --- |
| `[HH:MM]` | Detected / reported by `[HOW]` | `[NAME]` | `[NOTES]` |
| `[HH:MM]` | Collection disabled (`[PAUSE TAGS / CLEAR ID + REBUILD / BOTH]`) | `[NAME]` | `[NOTES]` |
| `[HH:MM]` | Exposure contained (`[ROUTES / ACCOUNTS / SECRETS ROTATED]`) | `[NAME]` | `[NOTES]` |
| `[HH:MM]` | Processor escalation sent | `[NAME]` | `[NOTES]` |
| `[HH:MM]` | Risk assessment completed | `[NAME]` | `[NOTES]` |
| `[HH:MM]` | Fix verified / collection resumed | `[NAME]` | `[NOTES]` |

## Evidence and containment

- Evidence preserved (limited, private): `[REF]`
- Time from awareness to collection stopped: `[MINUTES]`
- Affected systems / routes / data categories: `[LIST]`
- Secrets rotated / sessions revoked: `[YES/NO/N/A]`
- Vendor failures not blocking service? `[CONFIRMED]`

## Breach assessment (for real or simulated incidents)

- Personal data involved? `[YES/NO/UNKNOWN]`
- Nature, scope, likely consequences and risk to individuals: `[ASSESSMENT]`
- Breach documented in internal register? `[YES — REF / N/A]`
- Supervisory authority notification required? `[YES/NO]` — reason: `[REASON]`
- Notified within 72 hours of awareness? `[YES / NO — REASONS FOR DELAY]`
- Affected individuals notification required (high risk)? `[YES/NO — EXCEPTION]`
- Notified without undue delay? `[YES / NO — REASON]`
- Processor escalation timing / reference: `[TIME / REF]`

## Remediation and follow-up

| Action | Owner | Due date | Status | Retest result |
| --- | --- | --- | --- | --- |
| `[ACTION]` | `[NAME]` | `[DATE]` | `[OPEN/DONE]` | `[PASS/FAIL]` |

- Lessons learned / runbook updates: `[NOTES]`
- Sign-off / date / next drill date: `[NAME / DATE / DATE]`
