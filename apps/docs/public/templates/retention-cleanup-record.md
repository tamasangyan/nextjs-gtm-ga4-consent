# T03 Retention configuration and cleanup (blank)

> Blank template. Copy to private storage before filling in. No universal 180-day legal rule is assumed; record rationale.

## Scope

- Deployment / owner: `[DEPLOYMENT / OWNER]`
- Reviewer / date: `[NAME] [DATE]`
- Next review date: `[DATE]`

## Retention register

| Store / data | Purpose | Approved retention | Renewal / refresh | Cleanup mechanism | Test performed / date | Result | Owner |
| --- | --- | --- | --- | --- | --- | --- | --- |
| GA4 event data | Analytics | `[E.G. 2 MONTHS]` | n/a | GA4 retention setting | `[SETTING VERIFIED / DATE]` | `[P/F]` | `[NAME]` |
| GA4 user data | Analytics | `[E.G. 2 MONTHS]` | Reset-on-activity: `[OFF/ON — RATIONALE]` | GA4 retention setting | `[VERIFIED / DATE]` | `[P/F]` | `[NAME]` |
| Aggregate reporting | Reporting | `[NOTES]` | n/a | Google-managed aggregate | `[NOTES]` | `[P/F]` | `[NAME]` |
| `_ga` / `_ga_*` cookies | Analytics | `[LIFETIME]` | `[RENEWED BY TAG? YES/NO]` | Withdrawal deletion + browser expiry | `[CLEAN-PROFILE TEST / DATE]` | `[P/F]` | `[NAME]` |
| `example_consent` | Remember choice | 180 days fixed (or `[APPROVED]`) | No rolling refresh | Overwrite / expire / user clear | `[RELOAD TEST / DATE]` | `[P/F]` | `[NAME]` |
| Consent proof receipts (if used) | Art 7 evidence | `[RETENTION]` | n/a | Deletion job | `[TEST / DATE]` | `[P/F]` | `[NAME]` |
| Host / app logs | Security | `[RETENTION]` | n/a | Rotation | `[VERIFIED / DATE]` | `[P/F]` | `[NAME]` |
| Exports (if any) | `[PURPOSE]` | `[RETENTION]` | n/a | `[MECHANISM]` | `[TEST / DATE]` | `[P/F]` | `[NAME]` |
| Backups | Recovery | `[RETENTION]` | n/a | Expiry; restore exclusions | `[RESTORE TEST / DATE]` | `[P/F]` | `[NAME]` |

## Verification checks

- [ ] GA4 Admin retention values saved and re-read after saving.
- [ ] Reset-on-activity choice documented separately from aggregate reporting.
- [ ] Cookie lifetime and renewal observed in a clean profile.
- [ ] Choice cookie fixed lifetime with no rolling refresh observed on reload.
- [ ] Automated purge tested; restoration does not resurrect data beyond approved retention or bypass consent.
- [ ] Retention rationale linked to L01/L02; no blanket 180-day claim.

## Outcome

- Deviations and remediation: `[LIST or NONE]`
- Approved by / date: `[NAME] [DATE]`
- Next review trigger: retention setting change, new store/export/backup, vendor change, quarterly, annual legal review.
