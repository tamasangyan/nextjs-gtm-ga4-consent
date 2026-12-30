---
title: Privacy notice templates
description: Download blank privacy notice, controller worksheet and copy validation forms, and learn how to complete and archive them privately.
---

Last reviewed: 2026-12-30.

These blank forms support `L02` (privacy notice), `P01` (controller and audience worksheet) and `P03` (deployment and copy validation). They are **Markdown templates**, not legal advice, and they are not legal notices until your controller fills, reviews and approves them. Download a copy, move it to private storage and complete it there.

**Do not fill in real controller details, contacts, contracts, receipts or screenshots inside this repository or in public issues.** The forms here stay blank; completed copies belong in private storage with version history and approval records.

## Download blank forms

| Form | Use | Related guide |
| --- | --- | --- |
| [privacy-notice-outline.md](../privacy-notice-outline.md) | Privacy notice outline covering GDPR Arts 12–14 fields, analytics explanation and withdrawal | [L02](../../compliance/legal/) |
| [controller-worksheet.md](../controller-worksheet.md) | Controller identity, markets, languages, authorities, audiences and exclusions | [P01](../../compliance/personalize/) |
| [deployment-copy-validation.md](../deployment-copy-validation.md) | Placeholder scan, visible copy vs settings vs inventory, contact and comprehension tests | [P03](../../compliance/personalize/) |

## How to use the privacy notice template

1. Download the outline and replace every bracketed placeholder (`[CONTROLLER LEGAL NAME]`, `[PRIVACY CONTACT]`, `[RETENTION]`, and so on). Do not leave a placeholder in a published notice.
2. Fill each field from your approved worksheet (`P01`), inventory (`P02`) and legal-basis matrix (`L01`). Remove sections that genuinely do not apply and say why in your private notes.
3. Keep the analytics section concrete: optional measurement through Google Tag Manager and GA4; the allowlisted page path/title and event names; what is not collected (no form values, raw referrer or advertising use); how to withdraw via the footer.
4. Link the approved notice from the banner **before** any choice, from the preferences dialog, from the footer on every page including errors, and at any form collecting personal data.
5. Archive the approved localized version with locale, version, approval date, approver and next review date. Bump the notice version when purpose, provider or scope changes; old choices must not be reused.
6. Check readability, mobile layout, zoom and screen-reader access. Keep the notice consistent with the cookie notice and the actual network behavior.

## How to use the controller and validation forms

- Complete the controller worksheet once per deployment and refresh it whenever a market, language, audience or entity changes.
- Complete the copy validation record before production readiness: every placeholder gone, every locale checked, visible copy compared against preference settings and the live network inventory, contact routes tested with synthetic requests, and a plain-language comprehension check recorded.
- If any token remains, copy disagrees with behavior, or the contact route fails, production readiness **fails** and analytics stays off.

## Synthetic completed example

A filled row in the controller worksheet might read (all values fake): controller `Example GmbH`, contact `privacy@example.test`, market `[Country]`, authority `[National authority]`, audience `adult general visitors`, excluded routes `/account/*`. A validation record might show `Placeholders remaining: 0`, `Comprehension: 2/2 readers identified optional analytics and withdrawal`, `Notice version: 2026-12-30`, `Approved by: [Privacy lead] on [DATE]`.

The completed example lives in the guide pages, not in the downloadable blank forms, so a filled file is never mistaken for real evidence.

## Review and failure action

- **Review trigger:** every release or material copy change, locale addition, provider or retention change, and annual legal review.
- **Failure action:** if the notice is incomplete, inconsistent with actual processing or not linked before collection, do not enable analytics or personal-data collection until corrected and approved.
- **Never collect responses:** the templates are downloads only. They do not submit anywhere and the docs site has no analytics.

**References:** GDPR Arts 12–14 (L1); Commission obligations (L3); EDPB consent guidelines (L2). Checked 2026-12-30.
