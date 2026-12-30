---
title: Launch sign-off
description: Assemble the private evidence pack, review every compliance gate, record reviewer roles and make the release decision before enabling analytics.
---

Last reviewed: 2026-12-30.

Launch sign-off is the controller's decision that the deployment is ready to collect optional analytics — or that it stays off. It brings together every guide on this site into one private checklist with named reviewers, versions, open risks and a next review date. The public checklist is blank; completed copies live in private storage.

**This page is not evidence that any deployment is compliant.** No real evidence, approvals, screenshots, contracts or identifiers belong in public assets or issues.

## Reviewers and deputies

Before review starts, name at least these roles and a deputy for each:

| Role | Responsibility | Named person (private) | Deputy (private) |
| --- | --- | --- | --- |
| Engineering owner | Build, consent gate, headers, hosting, rollback, tests | `[NAME]` | `[NAME]` |
| Privacy lead | Controller worksheet, notices, legal basis, vendors, transfers, risk, rights | `[NAME]` | `[NAME]` |
| Analytics / GTM owner | GA4 settings, container, tags, retention, Preview and clean-browser proof | `[NAME]` | `[NAME]` |
| Controller approver | Final release decision and risk acceptance | `[NAME]` | `[NAME]` |

If a required reviewer or deputy is unavailable, launch waits.

## Gate checklist

Download the blank [launch checklist](../../templates/launch-checklist.md) and tick each gate only with a dated private evidence reference. Every guide must be reviewed; record "not applicable" only with a written justification.

### Personalization

- [ ] **P01 Controller and audience worksheet** — controller, representative/DPO, markets, authorities, children/vulnerable rules verified; unsupported audiences/routes excluded. [Guide](../../compliance/personalize/#p01-controller-and-audience-worksheet) · [Template](../../templates/controller-worksheet.md)
- [ ] **P02 Data-flow and storage inventory** — browser → host/logs → GTM → GA4, processors, support, forms, proof stores, backups and docs host inventoried before/after each choice. [Guide](../../compliance/personalize/#p02-data-flow-and-storage-inventory) · [Template](../../templates/data-flow-storage-inventory.md)
- [ ] **P03 Deployment and copy validation** — every placeholder replaced in every locale; visible copy matches settings and network inventory; contact route and comprehension tested; notice version reviewed. [Guide](../../compliance/personalize/#p03-deployment-and-copy-validation) · [Template](../../templates/deployment-copy-validation.md)

### Legal and policy

- [ ] **L01 Legal-basis and necessity matrix** — ePrivacy and GDPR basis documented per operation; choice cookie strictly necessary justification; no bundling, forced access, silent assent or preselection. [Guide](../../compliance/legal/#l01-legal-basis-and-necessity-matrix) · [Template](../../templates/legal-basis-necessity-matrix.md)
- [ ] **L02 Privacy notice template** — Arts 12–14 information complete, localized, linked before choice and at forms, archived. [Guide](../../compliance/legal/#l02-privacy-notice-template) · [Template](../../templates/privacy-notice-outline.md)
- [ ] **L03 Cookie notice and preference review** — accurate necessary/optional table; equal choice, no consent wall, one-action withdrawal verified on mobile and desktop. [Guide](../../compliance/legal/#l03-cookie-notice-and-preference-review) · [Template](../../templates/cookie-notice-table.md)
- [ ] **L04 Consent proof and renewal protocol** — proportionate method approved; snapshots, receipt fields, failure, expiry and notice-change tests recorded; withdrawal never delayed. [Guide](../../compliance/legal/#l04-consent-proof-and-renewal-protocol) · [Template](../../templates/consent-evidence-record.md)
- [ ] **L05 Vendor roles and contract register** — Google entity, separate Analytics and GTM terms, subprocessors, roles and Art 28/26 status recorded. [Guide](../../compliance/legal/#l05-vendor-roles-and-contract-register) · [Template](../../templates/vendor-roles-register.md)
- [ ] **L06 International transfer decision record** — transfers mapped; adequacy/DPF or SCC + TIA + supplementary measures dated and rechecked; suspend if ineffective. [Guide](../../compliance/legal/#l06-international-transfer-decision-record) · [Template](../../templates/transfer-decision-record.md)
- [ ] **L07 Accountability and risk screening** — Art 30, DPO/representative, DPIA criteria and outcome, approvals recorded; DPIA/authority consultation completed before any high-risk processing. [Guide](../../compliance/legal/#l07-accountability-and-risk-screening) · [Template](../../templates/accountability-risk-screen.md)

### Technical controls

- [ ] **T01 Network and storage verification matrix** — clean-profile matrix passed, zero pre-grant and post-withdrawal Google traffic, sanitized results recorded. [Guide](../../compliance/technical/#t01-network-and-storage-verification-matrix) · [Template](../../templates/network-storage-test-log.md)
- [ ] **T02 GA4 minimization and IP review** — Enhanced Measurement and ad/personalization features off, IP handling documented, payload canaries clean. [Guide](../../compliance/technical/#t02-ga4-minimization-and-ip-review) · [Template](../../templates/ga4-minimization-checklist.md)
- [ ] **T03 Retention configuration and cleanup** — retention per store recorded and verified, cleanup/restore tested, no assumed universal 180-day rule. [Guide](../../compliance/technical/#t03-retention-configuration-and-cleanup) · [Template](../../templates/retention-cleanup-record.md)
- [ ] **T04 Hosting and security controls** — TLS, scoped cookies, headers/CSP, referrer policy, minimal logs, MFA/access, patching and recovery tested; vendor failure does not block service. [Guide](../../compliance/technical/#t04-hosting-and-security-controls) · [Template](../../templates/hosting-security-checklist.md)

### Operations

- [ ] **O01 Rights and deletion runbook** — secure intake, deadlines, rights handling and GA4 deletion route tested; cookie clearing distinguished from historical erasure. [Guide](../../compliance/operations/#o01-rights-and-deletion-runbook) · [Template](../../templates/rights-request-log.md)
- [ ] **O02 GTM publishing and rollback procedure** — least-privilege access, workspace diff, second reviewer, sandbox proof, named version, smoke test and tested rollback in place. [Guide](../../compliance/operations/#o02-gtm-publishing-and-rollback-procedure) · [Template](../../templates/gtm-change-record.md)
- [ ] **O03 Incident response drill** — drill completed; disable, contain, preserve limited evidence, escalate and assess risk; breach notification duties recorded. [Guide](../../compliance/operations/#o03-incident-response-drill) · [Template](../../templates/incident-drill-log.md)
- [ ] **O04 Launch sign-off and recurring review** — this sign-off completed; cadence, owners and review dates set; analytics disabled on failed gates. [Guide](../../compliance/operations/#o04-launch-sign-off-and-recurring-review) · [Template](../../templates/launch-checklist.md)

### Delivery and release gates

- [ ] Build passes deterministic checks (`pnpm check:docs` for docs; app tests `A08`/`A09` when implemented) and the tested build SHA is the one being released.
- [ ] Sandbox container version is named, reviewed and recorded; Preview ordering and clean-browser counts match ([GTM runbook](../../setup/gtm/), [Tag Assistant](../../verify/tag-assistant/)).
- [ ] Docs Pages deployment is verified under the base path with no analytics ([Build and deploy](../../setup/deploy/)); PR artifacts cannot deploy.
- [ ] Disabled-ID build verified: blank `NEXT_PUBLIC_GTM_ID` produces no Google requests and still supports preferences and synthetic leads.
- [ ] Rollback owners, methods and timings are tested and recorded ([Rollback and emergency stop](../rollback/)).
- [ ] All placeholders are gone; open risks are listed with owner, acceptance rationale and expiry; next review date is set.

## Release decision

Record one decision in the private launch checklist:

- **Approve** — all gates pass, open risks are accepted by the controller with rationale, evidence is filed privately, versions and next review recorded.
- **Approve with conditions** — only non-blocking conditions with owner and deadline are allowed; any consent, legal-basis, transfer, traffic or security gate cannot be conditional.
- **Reject** — analytics stays off. Record the failed gates, owner, remediation actions and the date review reopens.

**No-go conditions** (any one requires rejection and keeping `NEXT_PUBLIC_GTM_ID` blank / container paused):

- No documented legal basis or unresolved local review; required DPIA not approved; no effective transfer route.
- Any placeholder still visible in production or material notice change without version review.
- Any pre-consent Google request, unexpected post-withdrawal traffic, missing owned-cookie cleanup or unexplained residual ping.
- Consent initialization not demonstrated before measurement tags, or firing checks missing.
- Missing reviewer/deputy, missing rollback test or missing privacy contact.

## Change triggers

Reopen sign-off immediately when any of these occurs: new release or material change; new route, audience, market or locale; new script, tag, vendor, subprocessor, export or storage item; change in Google settings, terms or contracting entity; transfer or legal change; any incident or near miss; a failed periodic review. The routine cadence is in [Recurring review](../review/).

## Synthetic completed example

| Field | Synthetic value |
| --- | --- |
| Release date / test date | 2026-12-15 / 2026-12-13 |
| Build SHA / container version | `abc1234` / `v8` |
| Reviewers | Engineering `[A]`, Privacy `[B]`, Analytics `[C]`, Controller `[D]` (all fake) |
| Gates | P01–P03, L01–L07, T01–T04, O01–O04 reviewed; evidence refs private |
| Open risk | Backup expiry date `[DATE]` — accepted by controller `[D]` |
| Decision | Approve |
| Next review | 2027-01-15 (monthly scans), 2027-03-15 (quarterly), 2027-12-01 (annual legal) |

All values are synthetic; the downloadable template remains blank.

## References

See [Authoritative references](../../references/) for L1–L4, G1–G6 and D1–D3. Checked 2026-12-30.
