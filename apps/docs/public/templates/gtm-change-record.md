# O02 GTM change record (blank)

> Blank template. Copy to private storage before filling in. Do not include live container IDs, account details or captures.

## Change request

- Change ID / date (UTC): `[ID / DATE]`
- Requester / implementer: `[NAME] [NAME]`
- Second reviewer (required): `[NAME]`
- Environment / container placeholder: `[SANDBOX / GTM-XXXXXXX]`
- Purpose of change: `[PURPOSE]`

## Scope and review

- Affected tags / variables / triggers / templates: `[LIST]`
- Destinations (placeholder): `[G-XXXXXXXXXX / OTHER]`
- Workspace diff summary: `[SUMMARY]`
- Permissions changed? `[NO / YES — LIST]`
- Consent keys allowed (max four): `analytics_storage`, `ad_storage`, `ad_user_data`, `ad_personalization`
- Window calls allowed for consent template (max three): `exampleConsentGet`, `exampleConsentRegister`, `exampleConsentAck`
- Custom HTML added? `[NO / YES — REVIEW REF]` (consent must never use Custom HTML)
- Duplicate tags or automatic changes present? `[NO / YES — ACTION]`
- Purpose/provider/scope change requiring notice + consent reassessment? `[NO / YES — REF]`

## Evidence before publish

| Check | Result | Evidence ref (private) |
| --- | --- | --- |
| Workspace diff reviewed by second person | `[YES/NO]` | `[REF]` |
| Destinations/templates/permissions approved | `[YES/NO]` | `[REF]` |
| Sandbox Preview ordering: initialization before measurement tags | `[PASS/FAIL]` | `[REF]` |
| Firing checks: `analytics_storage` required on all 3 measurement tags, not on consent template | `[PASS/FAIL]` | `[REF]` |
| Clean-browser counts: 1 page view per transition, 1 lead per accepted submission | `[PASS/FAIL]` | `[REF]` |
| No pre-consent or post-withdrawal traffic | `[PASS/FAIL]` | `[REF]` |

## Publish

- Named version published: `[VERSION]`
- Version notes recorded: `[NOTES]`
- Published by / approved by / date: `[NAME / NAME / DATE]`
- Previous version for rollback: `[VERSION]`
- Production smoke test date / result: `[DATE / PASS-FAIL]`
- Access review / MFA confirmed: `[DATE]`

## Rollback rehearsal

- Rollback method tested: `[PREVIOUS VERSION / PAUSE TAGS / CLEAR ID + REBUILD]`
- Date / duration / result: `[DATE / MINUTES / PASS-FAIL]`
- Rollback owner: `[NAME]`
- Next access review / change review: `[DATE]`
