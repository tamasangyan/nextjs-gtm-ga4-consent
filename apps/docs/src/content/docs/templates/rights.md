---
title: Rights, incidents and change templates
description: Download blank rights request log, GTM change record, incident drill log, launch checklist and recurring review calendar templates.
---

Last reviewed: 2026-12-30.

These blank forms support the operations guides `O01`–`O04` and the launch/review pages. They are private-use records about real people, providers and releases; keep completed copies in access-controlled storage and never in this repository or public issues.

## Download blank forms

| Form | Use | Related guide |
| --- | --- | --- |
| [rights-request-log.md](../rights-request-log.md) | Secure intake, verification, deadlines, actions, deletion references, recipient notifications and outcome | [O01](../../compliance/operations/) |
| [gtm-change-record.md](../gtm-change-record.md) | Request, diff, permissions, reviewer, evidence, version, smoke test and rollback | [O02](../../compliance/operations/) |
| [incident-drill-log.md](../incident-drill-log.md) | Scenario timeline, containment, evidence, escalation, risk and notification assessment, remediation | [O03](../../compliance/operations/) |
| [launch-checklist.md](../launch-checklist.md) | Release gates, reviewer sign-offs, versions, open risks, decision and next review | [O04](../../compliance/operations/) |
| [recurring-review-calendar.md](../recurring-review-calendar.md) | Monthly, quarterly, annual and trigger-based review schedule with owners | [Review](../../operations/review/) |

## How to use the rights log

1. Open one record per request with a reference ID that does not itself contain personal data.
2. Record the right, received/acknowledged/responded dates, proportionate verification, systems searched, actions, deletion reference or recipient notifications, outcome and reviewer.
3. Track the one-month deadline; if a necessary extension of up to two further months applies, record that the person was informed within one month with reasons. Document refusals and remedies.
4. Remember that browser cookie clearing is not historical erasure. Test the GA4 user deletion route with a permitted existing identifier and cover exports, proof records, logs and backups per `T03`.

## How to use the change and incident forms

- **GTM change record:** every container change gets a record before publishing — purpose, affected tags/variables/triggers/templates, destinations, permissions, consent review, second reviewer, sandbox evidence reference, version notes, smoke test and rollback version. Reassess notices and consent before any purpose change.
- **Incident drill log:** run at least annually and before first launch. Record UTC timeline, time to disable collection, containment, minimal evidence preserved, processor escalation, risk assessment, breach documentation reference, notification decision and reasons, remediation and retest. For a real breach, document every breach and notify the authority unless unlikely to pose a risk, without undue delay and where feasible within 72 hours of awareness; notify affected people without undue delay for high risk unless an exception applies.
- **Launch checklist and calendar:** assign engineering, privacy and analytics reviewers plus deputies; record test date, build SHA, container version, open risks and next review; decide approve, approve with conditions or reject. If any gate fails, reject and keep analytics off.

## Synthetic completed example

A rights log row (all fake): `REQ-2026-014 | Erasure | Received 2026-11-03, acknowledged 2026-11-04, responded 2026-11-10 | Proportional verification | GA4 user deletion submitted 2026-11-06, recipient notified | Closed within one month`. A launch sign-off (fake): `Build abc1234, container v8, T01 passed, open risk synthetic backup expiry, decision approve, next review 2027-01-15`. The downloadable templates remain blank.

## Review and failure action

- **Review trigger:** every rights request, every GTM change, annual drill, every release or material change, monthly network scans, quarterly permissions/vendor/transfer/deletion review, annual legal review and training; immediately on new technology, legal or vendor changes.
- **Failure action:** missed deadlines, unreviewed tag changes, delayed breach notification or a failed launch gate require escalation to the controller; keep or switch analytics off and document remediation.
- **Never collect responses:** these forms are offline downloads; nothing is submitted to the docs site.

**References:** GDPR Arts 5(2), 12–22, 33–34 (L1); GA4 Admin API user deletion (G6); GTM consent checks (G2); Pages workflow security (D2). Checked 2026-12-30.
