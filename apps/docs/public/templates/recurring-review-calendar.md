# O04 Recurring review calendar (blank)

> Blank template. Copy to private storage before filling in.

## Owners

| Role | Name | Deputy | Contact |
| --- | --- | --- | --- |
| Engineering owner | `[NAME]` | `[NAME]` | `[CONTACT]` |
| Privacy lead | `[NAME]` | `[NAME]` | `[CONTACT]` |
| Analytics / GTM owner | `[NAME]` | `[NAME]` | `[CONTACT]` |
| Controller approver | `[NAME]` | `[NAME]` | `[CONTACT]` |

## Schedule

| Cadence | Review | Owner | Next date | Last completed | Outcome / record ref |
| --- | --- | --- | --- | --- | --- |
| Every release / material change | Consent gate, event contract, notices/version, container diff, accessibility, rollback, Pages smoke | `[ENG + PRIVACY + ANALYTICS]` | `[DATE]` | `[DATE]` | `[REF]` |
| Monthly | Clean-profile network/cookie scan production + docs host; Preview spot check; old-version/expiry check | `[ENGINEERING]` | `[DATE]` | `[DATE]` | `[REF]` |
| Quarterly | Access/permissions review; vendor register; transfer/adequacy/DPF check; deletion/retention spot test; guide/template review | `[PRIVACY + ANALYTICS + ENG]` | `[DATE]` | `[DATE]` | `[REF]` |
| Annual | Legal review of bases/notices/local law; training; rights/deletion drill; incident drill; restore test | `[CONTROLLER + PRIVACY]` | `[DATE]` | `[DATE]` | `[REF]` |
| Event-driven | Reopen sign-off immediately | Relevant owner | As triggered | `[DATE]` | `[REF]` |

## Immediate reopen triggers

- [ ] New tag, script, vendor, subprocessor, export, integration or tracking technology.
- [ ] New country, language, audience, sensitive route or business model.
- [ ] Change to Google terms, contracting entity, regional handling, certification status or features (Signals, Ads, sharing).
- [ ] Legal or supervisory-authority change affecting cookies, consent, transfers or breach duties.
- [ ] Incident, near miss, unexpected pre-consent or post-withdrawal request, or suspected data leak.
- [ ] Change in reviewers, deputies, privacy contact or hosting.

## Finding and escalation log

| Date | Finding | Classification | Action / owner | Due date | Retest / closure | Sign-off |
| --- | --- | --- | --- | --- | --- | --- |
| `[DATE]` | `[FINDING]` | `[GATE FAILURE / OBSERVATION]` | `[ACTION / OWNER]` | `[DATE]` | `[RESULT]` | `[NAME]` |

## Rule

If a gate is affected by an unresolved finding, stop collection per the rollback guide and keep analytics off until remediated, retested and signed off by the controller.
