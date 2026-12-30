---
title: Evidence and governance record templates
description: Download blank legal-basis, consent evidence, vendor, transfer, accountability, verification, minimization, retention and hosting records for private use.
---

Last reviewed: 2026-12-30.

These blank forms support the governance and technical evidence guides: `L01`, `L04`, `L05`, `L06`, `L07` and `T01`–`T04`. Completed records are **private evidence**. Keep them in access-controlled storage with an owner, review date and deletion schedule. Do not commit them, attach them to public issues or paste them into public threads.

## Download blank forms

| Form | Use | Related guide |
| --- | --- | --- |
| [legal-basis-necessity-matrix.md](../legal-basis-necessity-matrix.md) | Operation-by-operation ePrivacy/GDPR basis, necessity and consent quality review | [L01](../../compliance/legal/) |
| [consent-evidence-record.md](../consent-evidence-record.md) | Evidence method, version snapshots, receipt fields, failure and renewal tests | [L04](../../compliance/legal/) |
| [vendor-roles-register.md](../vendor-roles-register.md) | Vendors, contracting entities, roles, terms and Art 28/26 status | [L05](../../compliance/legal/) |
| [transfer-decision-record.md](../transfer-decision-record.md) | Transfer map, adequacy/DPF check, SCC/TIA and supplementary measures | [L06](../../compliance/legal/) |
| [accountability-risk-screen.md](../accountability-risk-screen.md) | Art 30, DPO/representative, DPIA criteria and approvals | [L07](../../compliance/legal/) |
| [network-storage-test-log.md](../network-storage-test-log.md) | Clean-profile verification matrix with sanitized results | [T01](../../compliance/technical/) |
| [ga4-minimization-checklist.md](../ga4-minimization-checklist.md) | GA4/GTM minimization, IP handling and payload review | [T02](../../compliance/technical/) |
| [retention-cleanup-record.md](../retention-cleanup-record.md) | Retention per store, renewal, cleanup and restore tests | [T03](../../compliance/technical/) |
| [hosting-security-checklist.md](../hosting-security-checklist.md) | TLS, headers/CSP, logs, access, patching and recovery | [T04](../../compliance/technical/) |

## Storage rules for completed records

- Store completed forms in private, access-controlled storage with MFA and a named owner.
- Record only minimized metadata: avoid raw IPs, fingerprints, full URLs, form data, cookies from real visitors or GA joins unless a specific approved basis requires otherwise.
- Set a deletion schedule per record type and apply the same retention discipline as the data they describe (`T03`).
- Keep version snapshots of the notice text, options, locale, policy, build SHA and container version that a consent record refers to.
- When a record is requested for an audit or authority, share through an approved secure channel, not a public repository or issue.
- Record **reviewer, date, evidence reference and next review**. If a gate cannot be evidenced, it stays open and analytics stays off.

## Synthetic completed example

A network test log row might read (all fake): `Grant → reload | Clean profile / Chromium 000 | Expected 1 gtm.js + 1 page_view | Observed 1 + 1 | Pass | 2026-12-01 | build abc1234 | container v8`. A transfer record might read: `Exporter Example GmbH → Google Ireland → Google LLC (US) | DPF check [DATE] active for [scope] or SCC Module 2 + TIA [ref] | next recheck [DATE]`. These examples appear only in the guides; the downloadable forms are blank.

## Review and failure action

- **Review trigger:** every release, any new vendor, region, store or processor; quarterly review of vendors, transfers, permissions and deletion; annual legal review; after any incident.
- **Failure action:** if required evidence is missing, a vendor or transfer route is ineffective, or a test fails, stop or keep analytics off until resolved and re-recorded. Do not backfill records to look complete.
- **Never collect responses:** these are offline downloads; the docs site has no intake endpoint.

**References:** GDPR Arts 5(2), 7, 28, 30, 32, 35, 44–49 (L1); EDPB guidance and supplementary measures (L2, L4); Google terms (G5); GA user deletion (G6). Checked 2026-12-30.
