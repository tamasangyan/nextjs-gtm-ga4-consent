---
title: Operations (O01–O04)
description: Rights and deletion runbook, GTM publishing and rollback, incident response drill, and launch sign-off and recurring review guides with blank templates.
---

Last reviewed: 2026-12-30.

These four guides keep the deployment accountable after launch. They cover responding to rights requests, controlling tag changes, handling incidents and deciding whether to launch or continue. Blank templates are downloadable under [Templates](../../templates/rights/); copy them to private storage before filling them in. Never publish real request details, receipts, contracts, account screenshots or incident evidence.

**Public closure means the guide exists. Each adopting controller separately opens private deployment tasks, records reviewer, date, evidence and next review, justifies inapplicability and keeps unresolved gates off.**

## O01 Rights and deletion runbook

**Why and accountable role:** the privacy desk must respond to data subject rights and deletion requests and be able to evidence the outcome. Clearing a browser cookie is not the same as erasing historical analytics data.

**Owner:** privacy desk with engineering and analytics support. **Review trigger:** every request (for procedure), legal change, new processor or export, annual test, annual legal review.

**Definition of done for an adopter:** secure intake, proportionate identity verification and access/copy, correction, erasure, restriction, portability, objection and withdrawal are tested where applicable. Requests are answered without undue delay and normally within one month; if a necessary extension of up to two further months applies, the person is informed within that month with reasons. Refusals and remedies are documented. GA user deletion with a permitted existing identifier, recipient notifications, processors, exports and backups are tested. Article 11 limits are explained without collecting extra identifiers solely for linkage. It is clear that cookie clearing does not erase past data.

### Procedure

1. Publish and test a secure intake channel (for example a monitored privacy email or form) and a private request log. Do not collect extra identifiers solely to link analytics data; explain Art 11 limits where the controller cannot identify the person in analytics data.
2. Verify identity proportionately to the risk of the request; do not over-collect. Acknowledge promptly and track the one-month deadline. If an extension of up to two further months is necessary (complexity or volume), inform the person within one month of receipt with the reasons.
3. For each right — access/copy, rectification, erasure, restriction, portability, objection, withdrawal — determine applicable scope. Withdrawal stops future collection via the preference gate; it does not erase prior data. Clearing cookies in the browser removes client-side identifiers only.
4. For **GA4 erasure**, use the Admin API user deletion capability with an identifier the deployment legitimately already holds (for example a GA4 client ID or user ID when permitted and available), confirm current API availability and required permissions, and record the request reference. Notify recipients/processors as required, and cover exports, proof receipts, logs and backups according to the retention register (`T03`). Explain to the requester what was deleted and any limits (for example aggregate reports or backups pending expiry).
5. Document refusals with the legal reason and the remedy (complaint to the supervisory authority and judicial remedy). Test the runbook at least annually and after process changes.
6. Record each request privately with minimal details, timestamps, actions, outcome, recipient notifications and review date.

**Blank evidence:** rights request log and runbook test record ([download](../../templates/rights-request-log.md)): synthetic request ID, right, received/acknowledged/responded dates, verification, scope, systems searched, deletion reference (private), recipient notifications, outcome, reviewer.

**Synthetic completed example:** Request `REQ-2026-014` (synthetic): erasure received 2026-11-03, acknowledged 2026-11-04, identity verified proportionately, GA4 client ID supplied by requester in the sandbox; GA4 user deletion submitted 2026-11-06 for the synthetic property; confirmation recorded; records searched: receipts (none in demo), logs (none containing the ID), exports (none), backups (expire 2026-12-05); response sent 2026-11-10 explaining deletion and backup expiry; cookie-clearing instructions included; closed within one month. All data fake.

**Failure action:** if a request cannot be completed within the statutory deadline, inform the requester of the extension or refusal and remedies, escalate to the controller and record the reason. If deletion cannot reach an export or processor, suspend reliance on that store until remediated. Never include real request details in public issues.

**References:** GDPR Arts 11–22, 12(3)–(4), 5(1)(e) (L1); GA4 Admin API user deletion (G6) — confirm current availability and permissions before use; Commission individual rights (L3). Checked 2026-12-30.

## O02 GTM publishing and rollback procedure

**Why and accountable role:** tag administrators can change processing independently of app releases, so container changes need the same review discipline as code. The analytics or tag admin owner maintains the procedure; a second reviewer approves.

**Owner:** tag admin/analytics owner with privacy reviewer. **Review trigger:** every container change; access review quarterly; vendor/terms change; incident; annual review.

**Definition of done for an adopter:** named least-privilege accounts, MFA, access reviews, workspace diff, approved destinations/templates and permissions, second reviewer, sandbox proof, version notes, production smoke test and tested rollback are in place. Custom HTML, automatic changes and duplicate tags are restricted. Notices and consent are reassessed before purpose changes.

### Procedure

1. Maintain a named list of GTM and Google account users with least privilege, MFA enforced, no shared logins, and quarterly access reviews recorded.
2. Require a change record ([download](../../templates/gtm-change-record.md)) for every container change: purpose, tags/variables/triggers/templates affected, destinations, permissions, consent review, reviewer, sandbox evidence reference, version notes, rollback version and production smoke test.
3. Restrict Custom HTML (not used for consent; any Custom HTML needs explicit security and privacy review), block automatic workspace changes where possible, and prevent duplicate Google tags or containers.
4. Before publishing: review the workspace diff with a second person, confirm destinations/templates/permissions are approved (consent template limited to the four consent keys and three bridge calls), reproduce the change in sandbox and verify ordering and counts in Preview and clean browser (`D03`, `T01`). If a purpose or provider changes, reassess notices (`L02`–`L03`), legal basis (`L01`) and notice version before publishing.
5. Publish a **named version** with notes including reviewer, date, evidence reference and rollback version. Run a production smoke test after publishing.
6. Test rollback periodically: publish or restore the previous named version (or pause tags), repeat the smoke test and record timing and result. Document both container rollback and app/ID rollback (`verify/troubleshooting`).

**Blank evidence:** GTM change record ([download](../../templates/gtm-change-record.md)): dates, requester/reviewer, diff summary, permission list, evidence reference, version numbers, smoke test, rollback test.

**Synthetic completed example:** Change `GTM-2026-07`: no functional change beyond version notes; reviewer 2; workspace diff shows only the consent template comment; permissions unchanged (4 consent keys write, 3 bridge calls); Preview evidence reference private; version `v8` published 2026-12-03; clean-browser smoke test passed; rollback to `v7` rehearsed on sandbox in 4 minutes; access review next 2027-02-28. Synthetic only.

**Failure action:** if a change bypasses review, adds unapproved tags or permissions, uses Custom HTML for consent or cannot be rolled back, pause the affected tags, restore the previous version and investigate. Changes to purpose without updated notices and consent must be reverted.

**References:** GDPR Arts 5, 24, 25, 28, 32 (L1); GTM consent checks and template APIs (G1, G2); Analytics processing terms (G5). Checked 2026-12-30.

## O03 Incident response drill

**Why and accountable role:** the security lead must respond to accidental pre-consent tracking or data leakage, including breach assessment and notification duties. A tested drill makes the difference between a plan and a hope.

**Owner:** security lead with controller and privacy lead. **Review trigger:** at least annually, after any incident, after a major architecture or vendor change, before first launch.

**Definition of done for an adopter:** the drill exercises disabling GTM, containing exposure, preserving limited evidence, processor escalation without undue delay and risk assessment. Every personal data breach is documented. The supervisory authority is notified unless the breach is unlikely to pose a risk, without undue delay and where feasible within 72 hours of awareness, with reasons for any delay. Affected people are notified without undue delay for high risk unless an exception applies. Remediation and retest are recorded.

### Procedure

1. Define scenarios (for example a tag published before consent, a leaked form value in a GA event, a misconfigured container on a new environment, a compromised account). Prepare a synthetic drill on the sandbox with a named incident lead and recorder.
2. During the drill: disable collection first (pause container tags or clear the ID and rebuild/redeploy), contain the exposure (revoke sessions/keys, scope affected routes), and start a timeline with UTC times. Preserve only limited, necessary evidence privately — avoid copying personal data or secrets into tickets.
3. Escalate to processors as required without undue delay. Assess risk to rights and freedoms (data type, sensitivity, volume, identifiers, likelihood of misuse, mitigations).
4. Document the breach regardless of notification. If it is likely to pose a risk, prepare notification to the supervisory authority without undue delay and where feasible within 72 hours of awareness; if the 72-hour window cannot be met, document the reasons for the delay. If high risk to individuals, notify them without undue delay unless an exception applies.
5. Remediate, retest the fix (`T01`), update the register, notice/version if needed and runbooks. Record lessons learned, owners and due dates.
6. Record the drill date, scenario, participants, time to disable collection, evidence handling, escalation path and follow-ups.

**Blank evidence:** incident drill log ([download](../../templates/incident-drill-log.md)): scenario, timeline (UTC), containment actions, evidence preserved, escalation, risk assessment, breach documentation reference, notification decisions and reasons, remediation and retest.

**Synthetic completed example:** Drill 2026-11-28 10:00–10:35 UTC: synthetic container with a `generate_lead` tag missing the `analytics_storage` check on sandbox; detected by Preview review; container paused at 10:06; synthetic evidence recorded; processor escalation email drafted at 10:15; risk assessment: synthetic data only, no real individuals, no notification required in the drill; fix published as `v9` with firing check; retest passed; drill report private; next drill 2027-11-28. In a real case with personal data at risk, the 72-hour and individual notification rules would apply and be documented.

**Failure action:** any suspected or confirmed real breach starts the actual procedure immediately — disable collection, contain, preserve limited evidence, assess and notify as required. Do not wait for a scheduled drill; never hide or delay notification without documented legal assessment.

**References:** GDPR Arts 33–34 and Art 5(2) accountability (L1); national supervisory authority breach guidance; Google processor incident channels in your contract (L5/G5). Checked 2026-12-30.

## O04 Launch sign-off and recurring review

**Why and accountable role:** the controller needs continuing accountability, not a one-time launch. Sign-off records who approved which version, with which evidence and risks, and when it must be revisited.

**Owner:** controller; reviewers are engineering, privacy and analytics owners with named deputies. **Review trigger:** every release or material change, monthly network scans, quarterly permissions/vendor/transfer/deletion review, annual legal review and training; immediately on new technology, legal or vendor changes.

**Definition of done for an adopter:** engineering, privacy and analytics reviewers and deputies are assigned. A signed private checklist records test date, build and container versions, open risks and next review. The review cadence is scheduled and followed. Review reopens immediately on new technologies, legal or vendor changes, and analytics is disabled on failed gates.

### Procedure

1. Assign reviewers and deputies with contact routes. No single point of failure; if neither reviewer is available, launch waits.
2. Complete the [launch checklist](../../templates/launch-checklist.md) privately before enabling production: all `P01`–`O03` gates reviewed, blockers closed or explicitly accepted by the controller with rationale, evidence references stored privately, environment and container versions recorded, rollback owner named and rollback tested, open risks and next review date set.
3. Verify the technical launch gates: zero pre-consent traffic (`T01`), container ordering and counts (`D03`), disabled-ID build, withdrawal, accessibility checks, docs deployment smoke, and production build matches the tested SHA.
4. Use the [launch sign-off operations guide](../../operations/launch/) and record the release decision: **approve**, **approve with conditions** or **reject**. If any gate fails, the decision is reject and analytics stays off.
5. Schedule recurring reviews: every release or material change; monthly network scans; quarterly permissions, vendor, transfer and deletion review; annual legal review and staff training. Reopen immediately on new technology, legal or vendor change.
6. On material change, bump `noticeVersion` where purpose, provider or scope changes and require a fresh choice; retest and update the evidence pack. Retain prior approved notice snapshots per the retention register.

**Blank evidence:** launch checklist and sign-off ([download](../../templates/launch-checklist.md)), recurring review calendar and meeting record, risk acceptance record with owner and expiry.

**Synthetic completed example:** Release 2026-12-15: reviewers Engineering (synthetic), Privacy (synthetic), Analytics (synthetic) with deputies; build SHA `abc1234`; container `v8`; tests `T01` passed; open risk: synthetic backup expiry date; decision approve; next review 2027-01-15 monthly scan, 2027-03-15 quarterly permissions/vendor/transfer/deletion review, 2027-12-01 annual legal review; evidence held privately. All names and values fake.

**Failure action:** on any failed gate, unresolved placeholder, missing reviewer, unexpected traffic or unverified rollback, **disable analytics or keep it off** and reject launch; reopen review immediately. Record the rejection and remediation privately.

**References:** GDPR Arts 5(2), 24, 32 and 35–36 (L1); Commission obligations (L3); EDPB consent guidelines (L2); GitHub Pages and workflow docs for deployment review (D2). Checked 2026-12-30.
