# L01 Legal-basis and necessity matrix (blank)

> Blank template. Copy to private storage before filling in. Legal review required.

## Deployment

- Controller / deployment: `[CONTROLLER] / [DEPLOYMENT]`
- Prepared by / legal reviewer / date: `[NAME] [NAME] [DATE]`
- Markets and local law references: `[MARKETS / STATUTES]`

## Matrix

| # | Operation | Data / recipients (ref P02) | ePrivacy (Art 5(3) national) assessment | GDPR basis | Necessity / proportionality rationale | Consent mechanism / UI behavior | Reviewer |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Store/read `example_consent` | `[DATA]` | `[STRICTLY NECESSARY — WHY]` | `[BASIS]` | `[RATIONALE]` | Locked necessary storage; explains choice memory | `[NAME]` |
| 2 | Load GTM / set analytics cookies | `[DATA]` | `[CONSENT REQUIRED]` | `[ART 6(1)(a)]` | `[RATIONALE]` | Explicit Allow analytics; default denied | `[NAME]` |
| 3 | Send page_view / generate_lead | `[DATA]` | `[CONSENT REQUIRED]` | `[BASIS]` | `[RATIONALE]` | Same optional analytics choice; allowlisted metadata | `[NAME]` |
| 4 | Proof receipt (if used) | `[MINIMAL FIELDS]` | `[ASSESSMENT]` | `[BASIS]` | `[RATIONALE]` | No delay to withdrawal | `[NAME]` |
| 5 | Enquiry / contact handling | `[DATA]` | `[N/A or ASSESSMENT]` | `[BASIS]` | `[RATIONALE]` | Separate from analytics | `[NAME]` |
| 6 | Host security logs | `[DATA]` | `[STRICTLY NECESSARY — WHY]` | `[ART 6(1)(f)]` | `[RATIONALE + LIA REF]` | Not optional | `[NAME]` |
| 7 | Other: `[OPERATION]` | `[DATA]` | `[ASSESSMENT]` | `[BASIS]` | `[RATIONALE]` | `[MECHANISM]` | `[NAME]` |

## Legitimate interest assessments (where relied on)

| Operation | Interest | Necessity | Balancing / safeguards | Outcome | Date |
| --- | --- | --- | --- | --- | --- |
| `[OPERATION]` | `[INTEREST]` | `[NECESSITY]` | `[BALANCING]` | `[RELIES / DOES NOT RELY]` | `[DATE]` |

## Consent quality check

- [ ] Separate choice per optional purpose; no bundling with terms or access.
- [ ] Freely given: no consent wall, no forced access, no detriment for refusing.
- [ ] Specific and informed: notice linked before choice; provider and purposes named.
- [ ] Affirmative action only: no silent assent from scroll, close, inactivity or preselection.
- [ ] Withdrawal as easy as granting; prior processing unaffected.
- [ ] Special category / children / sensitive operations excluded or separately assessed.

## Outcome

- Approved by / date: `[NAME] [DATE]`
- Open issues / no-go items: `[LIST or NONE]`
- Next review date: `[DATE]`
