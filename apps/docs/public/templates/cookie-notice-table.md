# L03 Cookie notice table (blank)

> Blank template. Copy to private storage before filling in. Complete from the P02 inventory and reconcile with the visible notice.

## Deployment and review

- Deployment / URL: `[URL]`
- Reviewer / date: `[NAME] [DATE]`
- Devices tested: `[MOBILE / DESKTOP / BROWSERS]`
- Next review: `[DATE]`

## Necessary and optional technologies

| Category | Name / pattern | Setter / accessor | Purpose | Third parties | Data sent | Lifetime / refresh | On refusal | On withdrawal |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Necessary | `example_consent` | First-party JS | Remember choice and notice version | None | Choice JSON in browser | Fixed max (approved value: `[180 days]`), no refresh | Stored to remember refusal | Overwritten/expired; gate closed |
| Optional | `[COOKIE/PATTERN]` | `[SETTER]` | `[PURPOSE]` | `[THIRD PARTIES]` | `[DATA]` | `[LIFETIME/REFRESH]` | `[NOT SET / DELETED]` | `[DELETED WHERE VISIBLE / LIMIT]` |
| Optional | `[REQUEST/ENDPOINT]` | `[SETTER]` | `[PURPOSE]` | `[THIRD PARTIES]` | `[FIELDS]` | Per event | Not sent | Not sent |
| Optional | `[OTHER]` | `[WHO]` | `[PURPOSE]` | `[WHO]` | `[DATA]` | `[LIFETIME]` | `[EFFECT]` | `[EFFECT]` |

## Notice text check

- [ ] Necessary vs optional categories clearly separated; locked necessary item explained.
- [ ] Every actual cookie, storage item, script and request is listed (or linked to an updated table).
- [ ] Google disclosures and local rules checked on `[DATE]` (ref `[PRIVATE]`).
- [ ] Refusal effect stated: site works normally; optional analytics not loaded; choice remembered.
- [ ] Change/clear instructions cover **Cookie settings**, **Withdraw analytics** and browser site-data controls.
- [ ] Privacy notice linked.

## Preference UI check (mobile and desktop)

- [ ] Reject optional and Allow analytics have equal prominence and equal clicks.
- [ ] Optional analytics starts off; necessary storage is locked and explained.
- [ ] Closing/ignoring the banner is not consent; no preselection, no bundling, no consent wall.
- [ ] Withdrawal is one action from the footer on every page including error pages.
- [ ] Keyboard, focus return, zoom, reduced motion and screen reader labels verified.
- [ ] Rendered notice and choices match live network behavior in a clean profile.

## Outcome

- Pass / fail: `[PASS/FAIL]`
- Deviations and remediation: `[LIST or NONE]`
- Approved by / date: `[NAME] [DATE]`
