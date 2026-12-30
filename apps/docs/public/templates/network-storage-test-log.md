# T01 Network and storage test log (blank)

> Blank template. Copy to private storage before filling in. Record sanitized results only: no live IDs, cookies, captures or personal data.

## Test run

- Date / UTC time: `[DATE / TIME]`
- Tester / reviewer: `[NAME] [NAME]`
- Environment / origin: `[ENVIRONMENT / SANDBOX ORIGIN]`
- Build SHA / container version: `[SHA / VERSION]`
- Browsers: `[CHROMIUM / FIREFOX / WEBKIT / VERSIONS]`
- Proxy or capture method (if any): `[METHOD — PRIVATE]`
- Sanitized evidence reference: `[PRIVATE REF]`

## Matrix

| # | Scenario | Expected | Observed | Pass/fail | Deviation / remediation |
| --- | --- | --- | --- | --- | --- |
| 1 | Unknown first load `/` | 0 Google loads/requests/hints; no `_ga*`; banner visible | `[OBSERVED]` | `[P/F]` | `[NOTES]` |
| 2 | Refuse optional | 0 Google requests; `example_consent` `analytics:false`, fixed ≤180-day expiry | `[OBSERVED]` | `[P/F]` | `[NOTES]` |
| 3 | Reload after refusal | 0 Google requests; expiry unchanged (no refresh) | `[OBSERVED]` | `[P/F]` | `[NOTES]` |
| 4 | Grant on current page | 1 `gtm.js`; consent init denied→granted analytics only; 1 `page_view` canonical route | `[OBSERVED]` | `[P/F]` | `[NOTES]` |
| 5 | Reload after grant | 1 `gtm.js`; 1 `page_view`; grant restored after mount | `[OBSERVED]` | `[P/F]` | `[NOTES]` |
| 6 | Navigate `/`→`/about`→`/contact`→`/about` | 1 view per distinct path; A→B→A emits; no duplicates | `[OBSERVED]` | `[P/F]` | `[NOTES]` |
| 7 | Synthetic lead once (granted) | `accepted`; 1 `generate_lead`; no form/token params | `[OBSERVED]` | `[P/F]` | `[NOTES]` |
| 8 | Lead refused / mid-request withdrawal | No lead event; token marked; no replay after grant | `[OBSERVED]` | `[P/F]` | `[NOTES]` |
| 9 | Withdraw analytics | Gate closes sync; 4 keys denied; no new requests; owned `_ga*` removed; sibling cookies intact; tabs notified | `[OBSERVED]` | `[P/F]` | `[NOTES]` |
| 10 | Reload after withdrawal | Denied document; 0 Google requests; remnant check | `[OBSERVED]` | `[P/F]` | `[NOTES]` |
| 11 | Cross-tab withdrawal | Other tab closes gate; no collection | `[OBSERVED]` | `[P/F]` | `[NOTES]` |
| 12 | Expired / malformed / duplicate / wrong version cookie | Banner; effective denial; 0 Google requests | `[OBSERVED]` | `[P/F]` | `[NOTES]` |
| 13 | Blocked storage on accept | Warning + reset instructions; tracking off | `[OBSERVED]` | `[P/F]` | `[NOTES]` |
| 14 | Blocked/slow GTM script + late load/withdraw | Queue discarded; no stale event; navigation/form work | `[OBSERVED]` | `[P/F]` | `[NOTES]` |
| 15 | Regrant after withdrawal/expiry | Fresh load and 1 eligible page view; old queue not replayed | `[OBSERVED]` | `[P/F]` | `[NOTES]` |
| 16 | JavaScript disabled | Page usable; no Google script in initial HTML | `[OBSERVED]` | `[P/F]` | `[NOTES]` |
| 17 | Proxy / hint check | No preconnect, DNS hint, pixel, iframe or hidden collection before grant | `[OBSERVED]` | `[P/F]` | `[NOTES]` |

## Transition ping review

- Requests observed during/after withdrawal action: `[NONE / SANITIZED NOTE]`
- Assessment: `[ACCEPTABLE / BLOCK LAUNCH AND INVESTIGATE]`

## Sign-off

- All deviations resolved and retested? `[YES/NO]`
- Tester / reviewer / date: `[NAME / NAME / DATE]`
- Next test trigger: every release or tag change, monthly spot check, after incident.
