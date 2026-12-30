---
title: Legal and policy (L01–L07)
description: Legal basis and necessity, privacy notice, cookie notice, consent proof, vendor roles, international transfers and accountability guides with blank evidence templates.
---

Last reviewed: 2026-12-30.

These seven guides cover the legal and policy decisions a controller must make **before** enabling analytics. They use EU/EEA law (GDPR and ePrivacy) as a baseline; national implementations, supervisory-authority guidance and vendor terms differ and change. Nothing here is legal advice. Blank templates are downloadable under [Templates](../../templates/evidence/); copy them to private storage before filling them in.

**Public closure means the guide exists. Each adopting controller separately opens private deployment tasks, records reviewer, date, evidence and next review, justifies inapplicability and keeps unresolved gates off.** Never collect actual consent receipts, requests, contracts, account screenshots or network captures in public issues.

## L01 Legal-basis and necessity matrix

**Why and accountable role:** the controller must distinguish strictly necessary terminal access from subsequent processing and be able to name a lawful basis for each operation. The privacy lead prepares the matrix; the controller approves it.

**Owner:** controller, supported by the privacy lead. **Review trigger:** new purpose, tool, data field, market, legal change or annual review.

**Definition of done for an adopter:** the national ePrivacy implementation and a GDPR basis are documented for each operation. Any strictly necessary choice storage is justified. Analytics relies on freely given, specific, informed, affirmative consent under the example model. Enquiry handling, evidence and host security grounds are separated. Legitimate interest assessments are recorded where relied on. No bundled consent, forced access, silent assent or optional preselection exists.

### Procedure

1. List every operation: storing/reading `example_consent`, loading the GTM script, setting `_ga*` cookies, sending GA4 events, recording a proof receipt if used, handling enquiries, keeping security logs, exports and backups.
2. For each operation, document:
   - **Data and recipients:** fields, cookies, recipients and geography (link to `P02`).
   - **ePrivacy rule:** how the national implementation of Art 5(3) ePrivacy Directive applies (consent or strict necessity for terminal access). Justify the choice cookie as strictly necessary to remember and honour the visitor's choice, not as optional analytics.
   - **GDPR basis:** for optional analytics under this example, consent under Arts 4(11), 6(1)(a) and 7; separate bases for enquiry handling (for example steps prior to a contract or legitimate interest), consent evidence (legal obligation where applicable) and host security (legitimate interest).
   - **Necessity and proportionality:** why this data and retention are needed; why a less intrusive option is not used.
3. Complete a legitimate interest assessment (three-part test: interest, necessity, balancing) for each operation relying on Art 6(1)(f), including host logs and security.
4. Check the design against consent quality rules: no bundling with terms, no forced access or consent wall, no silent assent from scrolling or closing, no preselected optional categories, separate choices per purpose, withdrawal as easy as granting.
5. Confirm local law and authority guidance do not require a stricter basis or additional formalities; record the reviewer and date.

**Blank evidence:** use the legal-basis and necessity matrix ([download](../../templates/legal-basis-necessity-matrix.md)): operation, data, ePrivacy assessment, GDPR basis, necessity/proportionality, consent mechanism, reviewer and date.

**Synthetic completed example:**

| Operation | ePrivacy assessment | GDPR basis | Notes (synthetic) |
| --- | --- | --- | --- |
| Store/read `example_consent` | Strictly necessary to record and honour choice | Art 6(1)(c) with Art 7(1) evidence, or Art 6(1)(f) if no legal obligation applies | Locked in preferences; not used for analytics or ads |
| Load GTM and set `_ga*` | Consent required under national Art 5(3) rule | Art 6(1)(a) consent | Only after explicit Allow analytics; four keys denied by default |
| Send `page_view` / `generate_lead` | Consent required | Art 6(1)(a) consent | Fixed route map; no form values or raw referrer |
| Host security logs (docs/site) | Strictly necessary for service security | Art 6(1)(f) legitimate interest | Private LIA: short retention, access restricted |
| Synthetic demo lead | Not personal data (demo only) | Not applicable in demo | A real deployment needs separate enquiry basis |

**Failure action:** if any operation lacks a documented basis or necessity justification, or if consent would be bundled or forced, disable that operation and keep analytics off until the controller approves a compliant design.

**References:** GDPR Arts 5–8, 11–22, 24–30, 32–39, 44–49 (L1); ePrivacy amendment replacing Art 5(3) (L1); national statute and authority guidance for each market; EDPB consent guidelines (L2). Checked 2026-12-30.

## L02 Privacy notice template

**Why and accountable role:** the privacy lead must inform people before collection and keep the notice accurate. Transparency is an independent duty from consent.

**Owner:** privacy lead; approved by the controller. **Review trigger:** material change to purpose, data, recipients, transfers, retention, rights contacts or law; each release; annual review.

**Definition of done for an adopter:** the notice covers GDPR Arts 12–14 as applicable — controller/contact, purposes and bases, legitimate interests, data and sources, recipients, international transfers and how to obtain safeguard copies, retention, required vs optional data and consequences, automated decisions, rights, complaint route and withdrawal without affecting prior lawfulness. It is linked before choice and at forms. Approved localized versions are archived.

### Procedure

1. Start from the outline ([download](../../templates/privacy-notice-outline.md)) and fill every field from `P01`, `P02` and `L01`. Remove any sentence that is not true for your deployment.
2. Cover: identity and contact of controller (and representative/DPO if applicable); purposes and legal bases; legitimate interests; categories of data and sources; recipients and processors; international transfers and how to request a copy of safeguards; retention periods per store; whether data is required and consequences of not providing it; automated decision-making (the example has none); rights (access, rectification, erasure, restriction, portability, objection, withdrawal of consent, complaint to a supervisory authority); and the right to withdraw at any time without affecting prior processing.
3. Explain the analytics choice in plain language: optional measurement via Google Tag Manager/GA4, what is collected (page path/title and minimal event metadata), what is not collected (no form values, no raw referrer, no ads), and how to withdraw.
4. Link the notice from the banner before any choice, from the preferences dialog, from the footer on every page including errors, and at any form where personal data is collected.
5. Test readability and accessibility on mobile and desktop; keep localized versions under version control (privately for production copies) and archive an approved snapshot whenever the notice changes.
6. Confirm the notice matches the network/storage inventory (`P02`) and cookie notice (`L03`) word for word in substance.

**Blank evidence:** privacy notice outline ([download](../../templates/privacy-notice-outline.md)) plus an archived approved version record: locale, version, approval date, approver, next review date.

**Synthetic completed example:** Example GmbH privacy notice v1.0 (2026-12-01) names `privacy@example.test` as contact, lists optional analytics under consent, names Google Ireland/Google LLC as recipients, links the transfer safeguard request route, states 2-month GA4 retention and 180-day choice lifetime, lists all rights and the national supervisory authority, and states that withdrawal stops future measurement without affecting prior lawfulness. Banner links to it before any choice; footer links to it on every page.

**Failure action:** if the notice is missing required Arts 12–14 information, mismatches actual processing, or is not linked before collection, do not launch; correct and re-approve before enabling analytics or collecting enquiries.

**References:** GDPR Arts 12–14 and 13(2)(e) / 14(2)(f) safeguard-copy route (L1); Commission information obligations (L3); EDPB guidance (L2). Checked 2026-12-30.

## L03 Cookie notice and preference review

**Why and accountable role:** the product owner must make the technologies and the choices understandable and actually equivalent. A consent banner is only as good as the notice behind it and the choice mechanics.

**Owner:** product owner with privacy lead. **Review trigger:** any new cookie/storage item, vendor, expiry or UI change; quarterly preference review; annual legal review.

**Definition of done for an adopter:** an accurate necessary/optional table lists names or patterns, who sets/accesses them, purposes, third parties, lifespan and refresh, refusal effects and change/clearing instructions. Google disclosures and local rules are checked. Equal choice, easy withdrawal and no consent wall are verified on mobile and desktop.

### Procedure

1. Fill the cookie notice table ([download](../../templates/cookie-notice-table.md)) from the `P02` inventory: category (necessary/optional), name or pattern, setter/accessor, purpose, third parties, lifetime, renewal, data sent, and what happens on refusal.
2. State clearly what refusal changes: the site works normally; optional analytics cookies and requests do not occur; the choice cookie stays to remember the refusal. State how to change the choice (footer **Cookie settings** / **Withdraw analytics**) and how to clear cookies in the browser.
3. Check Google's own disclosures and local guidance for the specific tags and regions you use; add local-law wording where required and link the privacy notice.
4. Review the UI on mobile and desktop: **Reject optional** and **Allow analytics** have equal prominence and equal clicks; optional categories start off; locked necessary storage is explained; closing or ignoring the banner does not count as consent; there is no consent wall or repeated nagging; withdrawal is one action from the footer on every page.
5. Verify the rendered notice and preferences against the live network behavior in a clean profile; record the reviewer, date and devices tested.

**Blank evidence:** cookie notice table ([download](../../templates/cookie-notice-table.md)) with reviewer/date and a UI review note (mobile/desktop screenshots kept privately, never committed).

**Synthetic completed example:**

| Category | Name / pattern | Setter / access | Purpose | Third parties | Lifetime / refresh | On refusal |
| --- | --- | --- | --- | --- | --- | --- |
| Necessary | `example_consent` | First-party JS | Remember choice and notice version | None | 180 days fixed, no refresh | Stored to remember refusal; locked |
| Optional | `_ga`, `_ga_*` | Google tag via GTM | Distinguish visits for analytics | Google Ireland/Google LLC | GA4 default lifetime, set only after grant | Not set; existing visible owned cookies removed on withdrawal |
| Optional | GA4 collection request | Google tag via GTM | Send allowlisted `page_view` and `generate_lead` | Google | Per event | Not sent |

**Failure action:** if the table is inaccurate, a tag or cookie is missing from the notice, refusal is harder than acceptance, or withdrawal is not one action on mobile, block release until fixed and rechecked.

**References:** ePrivacy Art 5(3) as implemented nationally (L1); EDPB cookie banner task force report (L2); Google consent mode and GA cookies documentation (G1, G4). Checked 2026-12-30.

## L04 Consent proof and renewal protocol

**Why and accountable role:** the controller must be able to demonstrate consent under GDPR Art 7 while minimizing new identifiers. The privacy lead designs the protocol; engineering implements the adapter.

**Owner:** controller with privacy lead and engineering. **Review trigger:** notice version change, build or container release, expiry/renewal test failure, vendor or law change, quarterly review.

**Definition of done for an adopter:** a proportionate evidence method and its lawful basis are approved. Versioned banner, options, locale, policy, build and GTM release snapshots are kept, with a demonstrable link to the action where needed. A private receipt uses a random reference, UTC time, version, choice, method and revocation history. Integrity, access and deletion are protected. Raw IP, fingerprints, full URLs, form data and GA joins are avoided. Reconstruction, failure, expiry and renewed consent after material change are tested. An editable browser cookie alone is treated as weak proof.

### Procedure

1. Decide whether durable proof is necessary and proportionate for your risk. If yes, approve the evidence method, fields, retention, storage location, access, lawful basis and deletion schedule. Prefer a random reference and minimal metadata over identifiers.
2. Keep immutable snapshots of each approved notice version: banner text, options, locales, privacy/cookie policy versions, app build SHA, container version and date. A receipt references the version and random reference — never the full URL, raw IP, fingerprint, form data or GA client ID.
3. Define the adapter behavior: if durable recording is required, do not activate until the grant is recorded; if recording fails, stay off and show reset guidance. Withdrawal is recorded **after** stopping collection and never delayed for a failed receipt; retry and incident handling apply.
4. Define renewal: the fixed 180-day maximum lifetime from the action (no rolling refresh); a material change bumps `noticeVersion`, requires a new choice and revokes the old choice; document stale-session limitations for already open old clients.
5. Test and record: reconstruct a synthetic receipt from stored metadata; simulate storage failure on grant and withdrawal; test expiry; test a notice-version change requiring re-consent; test deletion of receipt records within the retention schedule.
6. Document why any remaining reliance on the browser cookie is acceptable as supporting evidence and not sole proof.

**Blank evidence:** consent evidence record and protocol ([download](../../templates/consent-evidence-record.md)): approval, fields, storage/access/deletion, snapshots, test results, reviewer and dates.

**Synthetic completed example:** adapter `no-op` for the demo (no receipts collected). A production design uses a private store with fields `{ref: "r-7f3a…", decidedAt: "2026-12-01T10:00:00Z", noticeVersion: "2026-12-30", choice: "analytics:true", method: "preferences-save", build: "abc1234", containerVersion: "7"}`; no IP, URL or GA ID; retention 12 months; tested grant failure (stayed off), withdrawal failure (collection stopped first; retry queued), expiry, and notice bump (banner shown, old choice ignored). All values synthetic.

**Failure action:** if you cannot demonstrate or reconstruct consent, if the proof store would require disproportionate identifiers, or if receipt failure could delay withdrawal, do not enable analytics with that method; revise the protocol or leave analytics off.

**References:** GDPR Art 7 (conditions for consent) and Art 5(2) accountability (L1); EDPB consent guidelines (L2); GTM consent APIs (G1). Checked 2026-12-30.

## L05 Vendor roles and contract register

**Why and accountable role:** procurement must establish responsibilities for each service before data flows. Google Analytics and Google Tag Manager are separate services with separate terms, and hosting adds more subprocessors.

**Owner:** procurement or legal with privacy lead. **Review trigger:** new vendor, plan, account, contracting entity, feature or region; annual contract review; vendor terms change.

**Definition of done for an adopter:** the actual Google contracting entity, Analytics processing terms and GTM terms are verified separately; hosting and other subprocessors, sharing settings and independent/joint controller use are documented. Applicable Art 28 agreements (instructions, security, rights assistance, incident, deletion, audit, subprocessor terms) or Art 26 arrangements are recorded, with applicability or acceptance noted privately.

### Procedure

1. List every vendor in the data flow (`P02`): Google Analytics (GA4), Google Tag Manager, web host, CDN/security, docs host (GitHub Pages), proof store, email/form provider, support tools.
2. For Google, verify the actual contracting entity for your account and region, and review the **Analytics** processing terms and the **GTM** terms separately (they are not the same document). Record links, version/date reviewed and acceptance status privately.
3. Classify roles: controller, processor, joint controller or independent controller for each service/feature; note sharing settings and any features that change the role (Ads linking, Signals, sharing). Our baseline disables those features.
4. Confirm Art 28 terms cover scope/instructions, confidentiality, security, subprocessors and changes, assistance with data subject rights, breach notification, deletion/return and audit; record any Art 26 arrangement if joint controllership applies (not assumed here).
5. Keep the register current; recheck after vendor notices, plan changes or new features, and at least annually.

**Blank evidence:** vendor and contract register ([download](../../templates/vendor-roles-register.md)): vendor, service, contracting entity, role, terms + date/version, Art 28/26 status, subprocessors, region, owner, next review.

**Synthetic completed example:** Google Ireland Limited — GA4 — processor terms accepted 2026-11-20 (reference kept privately); Google Ireland Limited — GTM — separate terms accepted 2026-11-20; GitHub, Inc. — Pages hosting — processor/DPA status recorded; regional collection configured; Ads/Signals/sharing disabled; next review 2027-02-20. No real contract numbers or account details are placed in the repository.

**Failure action:** if processing terms are not accepted, the contracting entity or role is unclear, or a subprocessor cannot be identified, suspend analytics for that service until contracts and role classification are documented.

**References:** GDPR Arts 26, 28, 32, 44–49 (L1); Google Analytics terms applicability and processing terms (G5). Checked 2026-12-30.

## L06 International transfer decision record

**Why and accountable role:** privacy counsel must assess EEA onward transfers under GDPR Chapter V when data reaches Google or other processors outside the EEA, including remote support access.

**Owner:** privacy counsel or controller with privacy lead. **Review trigger:** vendor, region or account change; adequacy decision, DPF certification or SCC change; data export change; quarterly check; annual review.

**Definition of done for an adopter:** importer, service, remote access and country are mapped. The current adequacy decision and active recipient certification and scope on the official Data Privacy Framework list are checked for covered US transfers. Otherwise an appropriate transfer tool (applicable SCC module), transfer impact assessment and effective supplementary measures are documented as required. Onward transfers and safeguard access are covered, dates are rechecked, and transfers are suspended if ineffective or no lawful route exists. EU collection servers alone do not settle this.

### Procedure

1. Map each transfer: exporter, importer and contracting entity, service, data categories, collection region, storage/processing region, remote access locations and onward recipients (including subprocessors and support).
2. Check whether an adequacy decision covers the destination for this specific transfer. For US recipients relying on the EU–US Data Privacy Framework, verify the **active** certification and the exact scope (covered services and data categories) on the official DPF list as of the check date. Keep a dated record; certification can lapse.
3. If no adequacy decision or active certification covers the transfer, select and document an appropriate transfer tool: the applicable SCC module (controller-to-processor, processor-to-processor, etc.), a documented transfer impact assessment considering local law and access, and effective supplementary measures where needed.
4. Cover onward transfers: verify the vendor's subprocessor list and transfer mechanism for onward transfers; confirm safeguard access (how to obtain a copy) matches the privacy notice (`L02`).
5. Record the decision, rationale, reviewer, date and next recheck. Recheck after any vendor, region, legal or certification change and at least quarterly; suspend the affected transfer immediately if effectiveness or lawful route fails.

**Blank evidence:** transfer decision record ([download](../../templates/transfer-decision-record.md)): flow, destination, adequacy/DPF check with date and scope, SCC module/TIA/supplementary measures where needed, onward transfers, safeguard access, reviewer, next recheck.

**Synthetic completed example:** Exporter Example GmbH (EU) → Google Ireland Limited → Google LLC (US) for GA4/GTM; collection region set to EU; US processing and support access documented; DPF certification checked on 2026-11-20 for the listed services, or in an alternative scenario SCC Module 2 + TIA with supplementary measures documented; onward transfers listed; safeguard copy route added to the privacy notice; next recheck 2027-02-20. Synthetic only, not a valid assessment.

**Failure action:** if no current adequacy decision or active certification covers the transfer and no effective SCC/TIA/supplementary-measure route exists, **suspend the transfer** — disable analytics or reconfigure to a lawful route — and record the decision; never rely on EU collection servers alone.

**References:** GDPR Arts 44–49 (L1); EU–US Data Privacy Framework and DPF list (L4); EDPB recommendations on supplementary measures (L4). Checked 2026-12-30.

## L07 Accountability and risk screening

**Why and accountable role:** the controller must identify conditional GDPR obligations and complete a DPIA before processing likely to result in high risk. This is the privacy lead and controller's screening duty.

**Owner:** controller with privacy lead and DPO if appointed. **Review trigger:** new processing, scale/audience change, profiling, children or sensitive context, new market, annual review.

**Definition of done for an adopter:** Article 30 applicability and processing inventory, privacy by design, DPO and representative decisions, local DPIA criteria, tracking scale, profiling, children and sensitive contexts are recorded. A DPIA is completed before likely high-risk processing and the supervisory authority is consulted if high residual risk remains. Rationale and approvals are recorded.

### Procedure

1. Record Article 30 applicability: main establishment, EU representative, whether the SME record-keeping exemption applies or you keep records voluntarily, and link the processing inventory (`P02`). Confirm Art 30 records are maintained where required.
2. Record the DPO (Art 37) decision with rationale; record the Art 27 representative decision for non-EU controllers.
3. Screen against your supervisory authority's DPIA list and EDPB criteria: scale and volume of tracking, systematic monitoring, profiling, vulnerable people (children, employees, patients), sensitive data or contexts, innovative technology, data matching or combinations, transfers, automated decisions. Check local law for additional criteria.
4. If the screening indicates likely high risk, complete a DPIA **before** launch: describe processing, necessity and proportionality, risks to rights and freedoms, mitigations and residual risk; obtain DPO/controller approval. If high residual risk remains after mitigations, consult the supervisory authority under Art 36 before processing.
5. Document privacy-by-design decisions: data minimization, default-off consent, 180-day choice lifetime, no PII in events, route allowlist, retention limits, access controls.
6. Record the screening outcome, rationale, approvers and next review; if in doubt, treat the risk as unresolved and keep analytics off.

**Blank evidence:** accountability and risk screen ([download](../../templates/accountability-risk-screen.md)): Art 30 decision, DPO/representative decisions, DPIA criteria checklist, screening outcome and rationale, DPIA reference or explanation why not required, approvals, next review.

**Synthetic completed example:** Example GmbH keeps Art 30 records voluntarily; no DPO or EU representative required (synthetic rationale); DPIA screening: low-volume, non-profiling, adult audience, no sensitive data, no ads, no transfers without safeguards; DPIA not required per national list, rationale recorded; privacy-by-design measures listed; approved by controller 2026-11-25; next review 2027-11-25. If the audience were children or the scale large-scale behavioural tracking, the example would require a DPIA before launch.

**Failure action:** if the screening is incomplete, a required DPIA is not approved before launch, or high residual risk remains without authority consultation, **do not launch**; keep analytics off until the controller approves or consults the authority.

**References:** GDPR Arts 24–39 and 35–36 (L1); national supervisory authority DPIA lists; EDPB guidance (L2). Checked 2026-12-30.
