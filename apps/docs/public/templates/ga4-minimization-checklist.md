# T02 GA4 minimization and IP review (blank)

> Blank template. Copy to private storage before filling in. Keep property/stream identifiers private.

## Review scope

- Environment / property placeholder: `[SANDBOX PROPERTY] / G-XXXXXXXXXX`
- Reviewer / date: `[NAME] [DATE]`
- Next review date: `[DATE]`

## Settings checklist

| Setting / feature | Required baseline | Configured value | Evidence / note | Pass/fail |
| --- | --- | --- | --- | --- |
| Enhanced Measurement (all) | Off | `[VALUE]` | `[REF]` | `[P/F]` |
| History-change page views | Off | `[VALUE]` | `[REF]` | `[P/F]` |
| Form interactions | Off | `[VALUE]` | `[REF]` | `[P/F]` |
| Google signals | Off unless approved | `[VALUE]` | `[REF]` | `[P/F]` |
| Ads linking / remarketing | Off | `[VALUE]` | `[REF]` | `[P/F]` |
| User-provided data | Off | `[VALUE]` | `[REF]` | `[P/F]` |
| User-ID | Off | `[VALUE]` | `[REF]` | `[P/F]` |
| Optional data sharing | Off | `[VALUE]` | `[REF]` | `[P/F]` |
| Granular location/device | Off where available/unnecessary | `[VALUE]` | `[REF]` | `[P/F]` |
| BigQuery / exports | Off unless separately approved | `[VALUE]` | `[REF]` | `[P/F]` |
| URL passthrough | Off | `[VALUE]` | `[REF]` | `[P/F]` |
| Cross-domain linking | Off / documented | `[VALUE]` | `[REF]` | `[P/F]` |
| Automatic parameters / redaction / defaults audited | Minimal | `[VALUE]` | `[REF]` | `[P/F]` |
| Data filters | Documented, not a substitute for minimization | `[VALUE]` | `[REF]` | `[P/F]` |

## IP handling review

- Collection region / Google regional handling: `[REGION / MECHANISM]`
- Where IPs may be logged or processed: `[NOTES]`
- Statement that GA4 IP handling does **not** anonymize users: `[ACKNOWLEDGED — LINK TO L01]`
- No obsolete Universal Analytics IP flags relied on: `[ACKNOWLEDGED]`
- Lawful basis / necessity conclusion for IP processing: `[REF]`

## Outbound payload and canary inspection

| Test | Canary / sensitive input | Observed outbound fields | Referrer / query / ad grant present? | Pass/fail |
| --- | --- | --- | --- | --- |
| `page_view` on `/about` | fake email-like string, query, referrer | `[FIELDS]` | `[NO/YES]` | `[P/F]` |
| `generate_lead` after accepted | fake token, form canary | `[FIELDS]` | `[NO/YES]` | `[P/F]` |
| Automatic hits / default events | n/a | `[FIELDS]` | `[NO/YES]` | `[P/F]` |

- Tag/event-level `page_location`, `page_title`, `page_referrer` settings checked: `[YES/NO — NOTES]`
- `Referrer-Policy` header checked with T04: `[REF]`

## Outcome

- Open findings and remediation: `[LIST or NONE]`
- Approved by / date: `[NAME] [DATE]`
- Next review trigger: any GA4/GTM setting change, new feature, release, regional/legal change, quarterly review.
