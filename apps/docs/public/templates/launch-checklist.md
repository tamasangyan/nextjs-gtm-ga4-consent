# O04 Launch checklist and sign-off (blank)

> Blank template. Copy to private storage before filling in. Record only dates, names, versions and private evidence references — never real receipts, IDs, captures or contracts.

## Release identity

- Deployment / environment: `[DEPLOYMENT / URL]`
- Release / test date: `[DATE / DATE]`
- Build SHA / container version / notice version: `[SHA / VERSION / VERSION]`
- Evidence pack location (private): `[REF]`

## Reviewers and deputies

| Role | Reviewer | Deputy | Sign-off date |
| --- | --- | --- | --- |
| Engineering owner | `[NAME]` | `[NAME]` | `[DATE]` |
| Privacy lead | `[NAME]` | `[NAME]` | `[DATE]` |
| Analytics / GTM owner | `[NAME]` | `[NAME]` | `[DATE]` |
| Controller approver | `[NAME]` | `[NAME]` | `[DATE]` |

## Gate checklist

| Gate | Reviewed? | Evidence ref (private) | Notes / N/A justification |
| --- | --- | --- | --- |
| P01 Controller and audience worksheet | `[YES/NO]` | `[REF]` | `[NOTES]` |
| P02 Data-flow and storage inventory | `[YES/NO]` | `[REF]` | `[NOTES]` |
| P03 Deployment and copy validation (0 placeholders) | `[YES/NO]` | `[REF]` | `[NOTES]` |
| L01 Legal-basis and necessity matrix | `[YES/NO]` | `[REF]` | `[NOTES]` |
| L02 Privacy notice complete, localized, linked, archived | `[YES/NO]` | `[REF]` | `[NOTES]` |
| L03 Cookie notice and preference review | `[YES/NO]` | `[REF]` | `[NOTES]` |
| L04 Consent proof and renewal protocol | `[YES/NO]` | `[REF]` | `[NOTES]` |
| L05 Vendor roles and contract register | `[YES/NO]` | `[REF]` | `[NOTES]` |
| L06 International transfer decision record | `[YES/NO]` | `[REF]` | `[NOTES]` |
| L07 Accountability and risk screening (DPIA if required) | `[YES/NO]` | `[REF]` | `[NOTES]` |
| T01 Network and storage verification matrix | `[YES/NO]` | `[REF]` | `[NOTES]` |
| T02 GA4 minimization and IP review | `[YES/NO]` | `[REF]` | `[NOTES]` |
| T03 Retention configuration and cleanup | `[YES/NO]` | `[REF]` | `[NOTES]` |
| T04 Hosting and security controls | `[YES/NO]` | `[REF]` | `[NOTES]` |
| O01 Rights and deletion runbook tested | `[YES/NO]` | `[REF]` | `[NOTES]` |
| O02 GTM publishing and rollback procedure | `[YES/NO]` | `[REF]` | `[NOTES]` |
| O03 Incident response drill | `[YES/NO]` | `[REF]` | `[NOTES]` |
| O04 Recurring review owners and calendar set | `[YES/NO]` | `[REF]` | `[NOTES]` |
| Deterministic checks pass (`pnpm check:docs`; app tests when shipped) | `[YES/NO]` | `[REF]` | `[NOTES]` |
| Sandbox Preview ordering and clean-browser counts match | `[YES/NO]` | `[REF]` | `[NOTES]` |
| Docs Pages deployment verified under base path, no analytics | `[YES/NO]` | `[REF]` | `[NOTES]` |
| Disabled-ID build verified (no Google requests; form works) | `[YES/NO]` | `[REF]` | `[NOTES]` |
| Rollback owners, methods and timings tested | `[YES/NO]` | `[REF]` | `[NOTES]` |

## Open risks and acceptance

| Risk | Owner | Controller acceptance rationale | Expiry / review date |
| --- | --- | --- | --- |
| `[RISK]` | `[NAME]` | `[RATIONALE]` | `[DATE]` |

## Decision

- Decision: `[APPROVE / APPROVE WITH CONDITIONS / REJECT]`
- Conditions (non-blocking only, with owner and deadline): `[LIST or NONE]`
- No-go conditions present? If yes, decision must be REJECT and analytics stays off: `[NONE / LIST]`
- Controller signature / date: `[NAME] [DATE]`

## Change triggers and next review

- Reopen immediately on: new technology/tag/vendor, legal or vendor change, new route/market/locale/audience, incident or near miss, failed review.
- Next monthly scan: `[DATE]`
- Next quarterly access/vendor/transfer/deletion review: `[DATE]`
- Next annual legal review and training: `[DATE]`
