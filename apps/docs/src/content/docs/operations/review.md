---
title: Recurring review
description: Define the cadence, triggers, owners and records for keeping analytics consent, notices, vendors and transfers current after launch.
---

Last reviewed: 2026-12-30.

Launch is not the end of accountability. This page sets the recurring review cadence, the events that reopen review immediately, the records to keep and the actions to take when a review finds a problem. It supports `O04` and complements [Launch sign-off](../launch/).

## Cadence

| Frequency | Review | Owner | Record |
| --- | --- | --- | --- |
| Every release or material change | Consent gate, event contract, notices/version, container diff, accessibility, rollback, Pages smoke | Engineering + privacy + analytics | Launch checklist or change record |
| Monthly | Clean-profile network and cookie scan on production and docs host; preview/order spot check; expired/removed items | Engineering | Scan result with date and sanitized summary |
| Quarterly | Access and permissions review (Google, GitHub, host, DNS); vendor register; transfer and adequacy/DPF check; deletion and retention spot test; template/guide review | Privacy + analytics + engineering | Register updates and access review record |
| Annual | Legal review of bases, notices, local law and authority guidance; staff training; full rights/deletion and incident drill; restore test | Controller + privacy lead | Approved review and training record |
| Event-driven | New technology, tag, vendor, subprocessor, market, locale, audience, legal change, vendor terms/entity change, incident, near miss, contact route change | Relevant owner | Reopen sign-off immediately |

Use the blank [recurring review calendar](../../templates/recurring-review-calendar.md) to assign dates, owners and deputies, and the [launch checklist](../../templates/launch-checklist.md) when a change requires re-approval.

## What each review checks

### Every release or material change

- Did any script, tag, variable, trigger, cookie, storage key, endpoint, header or dependency change? Update `P02` and `T02`.
- Did purpose, provider, scope or choices change? If yes, bump `noticeVersion`, update notices (`L02`–`L03`), require a fresh choice, and archive the approved version.
- Does the new build still show no Google traffic before consent and after withdrawal (`T01`)? Does Preview still show initialization before any event?
- Are placeholders resolved and contact routes working (`P03`)? Do docs links and downloads still resolve under the base path?
- Is rollback still tested and are versions recorded?

### Monthly network scan

- On a clean profile against production and the docs host, record all requests and cookies before choice, after refusal, after grant and after withdrawal. Compare with the approved inventory; any new host or item is a finding.
- Check that no expired or old-version choice keeps tracking active and that the banner appears when expected.
- Spot-check that the container published version is the approved version and no automatic workspace change slipped through.

### Quarterly access, vendor, transfer and deletion review

- Remove leavers and stale accounts; confirm least privilege and MFA for Google, GitHub, hosting and DNS.
- Re-verify vendor contracting entities, terms and subprocessors (`L05`).
- Recheck adequacy decisions and DPF certifications/scopes or SCC/TIA assumptions (`L06`); record date and next check. Suspend transfers if ineffective.
- Test one rights/deletion path with synthetic data and check retention/purge status; confirm backups expire as documented (`T03`, `O01`).

### Annual legal review and training

- Re-read primary sources (see [References](../../references/)) and local authority guidance; update the guides and reference dates.
- Revisit ePrivacy implementation, national rules, children/vulnerable rules and DPIA criteria (`P01`, `L01`, `L07`).
- Run the incident drill (`O03`), test restore and rollback, and refresh staff training on consent, data minimization and issue confidentiality.

## Change triggers that reopen review immediately

- A new tag, script, vendor, subprocessor, export, integration or tracking technology.
- A new country, language, audience or sensitive route.
- Changes to Google terms, contracting entity, regional handling, certification status or features (Signals, Ads, sharing).
- Any legal or authority guidance change affecting cookies, consent, transfers or breach duties.
- Any incident, near miss, unexpected pre-consent or post-withdrawal request, or evidence of a data leak.
- A change in reviewers, deputies, privacy contact or hosting.

## When a review finds a problem

1. Classify: does current collection violate a gate or the approved notice? If yes, stop collection (pause tags or clear `NEXT_PUBLIC_GTM_ID` and rebuild/redeploy) per [Rollback and emergency stop](../rollback/).
2. Record the finding, evidence reference, owner and due date privately.
3. Remediate and retest the affected matrix rows; update the inventory, notices and version where needed.
4. Reopen launch sign-off if the change is material; the controller records a new decision.
5. Recurrence: update the review cadence or checklist if the existing process missed the issue.

## Synthetic completed example

| Review | Date (synthetic) | Result |
| --- | --- | --- |
| Monthly scan | 2027-01-15 | No new hosts/cookies; docs host unchanged; pass |
| Quarterly review | 2027-03-15 | One leaver account removed; access review updated; DPF scope rechecked and dated; deletion test passed |
| Annual legal review | 2027-12-01 | References rechecked; notice wording updated; version bumped; training completed |

All values synthetic; templates remain blank.

## Failure action

If a due review is missed by more than its cadence window, or a finding cannot be remediated, flag it to the controller and keep or switch collection off if a consent, legal-basis, transfer or traffic gate is affected. Never leave a known failed gate running because launch already happened.

**References:** GDPR Arts 5(2), 24, 32, 44–49 (L1); EDPB guidance (L2, L4); Google terms and GA4 docs (G3–G5). Checked 2026-12-30.
