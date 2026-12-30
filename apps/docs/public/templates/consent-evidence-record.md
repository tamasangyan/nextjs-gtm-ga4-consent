# L04 Consent evidence record (blank)

> Blank template. Copy to private storage before filling in. Never commit real receipts or personal data. The demo collects no receipts.

## Protocol decision

- Deployment / controller: `[DEPLOYMENT / CONTROLLER]`
- Is durable proof required? `[YES/NO]` — rationale: `[RATIONALE]`
- Approved method and lawful basis: `[METHOD / BASIS]`
- Storage location, encryption, access, MFA: `[CONTROLS]`
- Retention and deletion schedule: `[RETENTION / DELETION]`
- Approved by / date: `[NAME] [DATE]`

## Minimized receipt fields (if used)

| Field | Included? | Example format (synthetic) | Purpose | Justification |
| --- | --- | --- | --- | --- |
| Random reference | `[YES]` | `r-7f3a…` | Link records without identity | Minimization |
| UTC timestamp | `[YES]` | ISO 8601 | When choice was made | Art 7 evidence |
| Notice version / locale | `[YES]` | `[VERSION / LOCALE]` | Which text was shown | Version traceability |
| Choice(s) | `[YES]` | `analytics:true/false` | What was chosen | Art 7 evidence |
| Method | `[YES]` | `banner-save` / `preferences-save` | How chosen | Context |
| Build SHA / container version | `[YES/NO]` | `abc1234 / v8` | Which release applied | Traceability |
| Revocation history | `[YES]` | `[LIST]` | When withdrawn | Lifecycle |
| Raw IP / fingerprint / full URL / form data / GA ID | `[NO]` | — | — | Avoid unless separately justified and approved |

## Version snapshots kept

| Version | Banner text | Options/UI | Locale | Policy versions | Build SHA | Container version | Approved by/date | Archive ref |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `[VERSION]` | `[REF]` | `[REF]` | `[LOCALE]` | `[REFS]` | `[SHA]` | `[VERSION]` | `[NAME/DATE]` | `[PRIVATE REF]` |

## Policy and adapter behavior

- Grant recording required before activation? `[YES/NO — BEHAVIOR ON FAILURE]`
- Withdrawal stops collection first, then records? `[YES — CONFIRM]`
- Retry and incident handling for failed receipts: `[PROCEDURE]`
- Stale-session risk on notice change and mitigation: `[NOTES]`

## Tests (use synthetic data)

| Test | Date | Expected | Observed | Pass/fail |
| --- | --- | --- | --- | --- |
| Reconstruct synthetic receipt | `[DATE]` | Fields and version resolve | `[NOTES]` | `[P]` |
| Grant receipt failure | `[DATE]` | Tracking stays off; failure surfaced | `[NOTES]` | `[P]` |
| Withdrawal receipt failure | `[DATE]` | Collection stops first; retry queued | `[NOTES]` | `[P]` |
| Expiry (180-day fixed) | `[DATE]` | Banner returns; tracking off | `[NOTES]` | `[P]` |
| Notice version bump | `[DATE]` | Old choice rejected; new choice required | `[NOTES]` | `[P]` |
| Retention deletion | `[DATE]` | Records deleted per schedule | `[NOTES]` | `[P]` |

## Weak-proof acknowledgment

- Why an editable browser cookie alone is not treated as sufficient proof: `[RATIONALE]`
- Supporting role of the cookie value if used: `[NOTES]`
- Reviewer / date: `[NAME] [DATE]`
- Next review: `[DATE]`
