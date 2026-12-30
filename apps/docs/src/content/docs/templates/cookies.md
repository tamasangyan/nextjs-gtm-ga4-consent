---
title: Cookie notice and inventory templates
description: Download blank cookie notice, data-flow and storage inventory forms and learn how to keep them accurate for mobile and desktop choices.
---

Last reviewed: 2026-12-30.

These blank forms support `L03` (cookie notice and preference review) and `P02` (data-flow and storage inventory). They help you describe every technology that stores or accesses information on a visitor's device — including the ones Google sets automatically.

**Do not put real cookies, captures, account details or controller information in this repository or in public issues.** Download the templates to private storage and fill them there.

## Download blank forms

| Form | Use | Related guide |
| --- | --- | --- |
| [cookie-notice-table.md](../cookie-notice-table.md) | Necessary/optional table: name or pattern, setter, purpose, third parties, lifetime, refresh, refusal effect | [L03](../../compliance/legal/) |
| [data-flow-storage-inventory.md](../data-flow-storage-inventory.md) | End-to-end flow and inventory of cookies, storage, requests, processors and host logs before/after each choice | [P02](../../compliance/personalize/) |

## How to complete the cookie notice

1. Fill one row per cookie, storage key, pixel, endpoint or script. Include first-party items, Google tags/cookies, any proof store and the docs host (GitHub Pages logs separately).
2. For each item record: category (necessary or optional), name or pattern, who sets and accesses it, purpose, third parties, lifespan and whether activity refreshes it, what happens on refusal, and how it is deleted on withdrawal.
3. Explain the necessary choice cookie (`example_consent`) as strictly necessary to remember and honour the visitor's choice. Explain optional `_ga*` cookies and GA4 requests as set only after **Allow analytics** and not used for advertising.
4. State the refusal effect plainly: the site works normally, optional cookies and requests do not occur, and the choice cookie remains to remember the refusal. Explain how to reopen **Cookie settings**, use **Withdraw analytics** in the footer, and clear cookies in the browser.
5. Review the rendered notice and preferences on mobile and desktop. Confirm **Reject optional** and **Allow analytics** have equal prominence and equal clicks, optional categories start off, closing or ignoring the banner is not consent, there is no consent wall, and withdrawal takes one action from any page including errors.
6. Check Google's current disclosures and your local rules, then record reviewer, date and devices tested.

## How to complete the inventory

- Capture the four states: before any choice, after refusal, after grant and after withdrawal. Use a clean profile and dev tools or an authorized proxy.
- Trace browser → web host/logs → CDN/security → docs host → GTM → GA4 (and any export, proof store, form/email processor, support access and backup).
- Record actual fields, recipients, geography, domains, paths, lifetimes and renewal. Reconcile every row with the privacy notice, cookie notice and vendor register; remove anything unnecessary.

## Synthetic completed example

| Category | Name / pattern | Setter / access | Purpose | Third parties | Lifetime / refresh | On refusal |
| --- | --- | --- | --- | --- | --- | --- |
| Necessary | `example_consent` | First-party JS | Remember choice and notice version | None | 180 days fixed, no refresh | Stored to remember refusal; locked |
| Optional | `_ga`, `_ga_*` | Google tag via GTM | Distinguish visits for analytics | Google Ireland/Google LLC | GA4 setting; set only after grant | Not set; visible owned cookies removed on withdrawal |
| Optional | `region1.google-analytics.com/g/collect` | Google tag via GTM | Send allowlisted events | Google | Per event | Not sent |

Synthetic values only. The downloadable template stays blank.

## Review and failure action

- **Review trigger:** any new cookie, storage key, script, endpoint, vendor or host; any UI copy change; quarterly preference review; annual legal review.
- **Failure action:** if the table is inaccurate or incomplete, refusal is harder than acceptance, a consent wall exists, or withdrawal is not one action on mobile, block release until fixed and rechecked.
- **Never collect responses:** templates download only; nothing is submitted or tracked by the docs site.

**References:** ePrivacy Art 5(3) national implementations (L1); EDPB cookie banner task force report (L2); Google consent mode and cookies (G1, G4); GitHub Pages data collection (D3). Checked 2026-12-30.
