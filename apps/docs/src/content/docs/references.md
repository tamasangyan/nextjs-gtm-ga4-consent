---
title: Authoritative references
description: Primary legal, regulatory, Google and GitHub sources used by the guides, with links and the date each was checked.
---

Last reviewed: 2026-12-30.

All references below were checked on **2026-12-30**. Guidance, example settings and national law have different force: primary legislation and supervisory-authority decisions prevail; vendor documentation describes how a product works, not whether using it is lawful. Recheck at each implementation and material change, and at the annual legal review. National statutes, authority guidance and local language versions apply in addition to the EU-level sources.

## Legal and regulatory (EU/EEA baseline)

### L1 — GDPR and ePrivacy

- **GDPR (Regulation (EU) 2016/679)** — especially Arts 5–8, 11–22, 24–30, 32–39 and 44–49: <https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng/> — checked 2026-12-30.
- **ePrivacy Directive (2002/58/EC) as amended** — Art 2(5) replacing Art 5(3) (terminal storage and access): <https://eur-lex.europa.eu/legal-content/EN/ALL/?uri=celex%3A32009L0136> — checked 2026-12-30.
- **National implementation:** add the applicable national ePrivacy/cookie statute, national GDPR law and supervisory-authority guidance for each market in your controller worksheet (`P01`). This site does not reproduce national law.

### L2 — EDPB guidance on consent, cookies and dark patterns

- **EDPB Guidelines 05/2020 on consent under Regulation 2016/679:** <https://www.edpb.europa.eu/our-work-tools/our-documents/guidelines/guidelines-052020-consent-under-regulation-2016679_en> — checked 2026-12-30.
- **EDPB Cookie Banner Taskforce report (January 2023):** <https://www.edpb.europa.eu/system/files/documents/2023-01/edpb_20230118_report_cookie_banner_taskforce_en.pdf> — checked 2026-12-30.

### L3 — European Commission information

- **Obligations of organisations (information duties):** <https://commission.europa.eu/law/law-topic/data-protection/information-business-and-organisations/obligations_en> — checked 2026-12-30.
- **Rights of individuals:** <https://commission.europa.eu/law/law-topic/data-protection/information-individuals_en> — checked 2026-12-30.

### L4 — International transfers

- **EU–US Data Privacy Framework (adequacy) and framework information:** <https://commission.europa.eu/law/law-topic/data-protection/international-dimension-data-protection/eu-us-data-transfers_en> — checked 2026-12-30.
- **Official Data Privacy Framework List:** <https://www.dataprivacyframework.gov/list> — checked 2026-12-30. Always verify active certification and scope on the list for the specific recipient; certification lapses.
- **EDPB Recommendations 01/2020 on measures that supplement transfer tools:** <https://www.edpb.europa.eu/documents/recommendation/recommendations-012020-on-measures-that-supplement-transfer-tools-to_en> — checked 2026-12-30.

## Google Tag Manager and Google Analytics

### G1 — Consent mode and GTM template consent APIs

- **Google consent mode overview:** <https://developers.google.com/tag-platform/security/concepts/consent-mode> — checked 2026-12-30.
- **Consent mode web implementation:** <https://developers.google.com/tag-platform/security/guides/consent> — checked 2026-12-30.
- **GTM template consent APIs (setDefaultConsentState, updateConsentState, callInWindow patterns):** <https://developers.google.com/tag-platform/tag-manager/templates/consent-apis> — checked 2026-12-30. Use these APIs instead of `gtag('consent', ...)` in templates; confirm current UI names and API behavior in the editor.

### G2 — GTM consent checks and manual page views

- **GTM consent checks / tag firing with consent:** <https://support.google.com/tagmanager/answer/10718549?hl=en> — checked 2026-12-30.
- **Manual page views in GA4:** <https://developers.google.com/analytics/devguides/collection/ga4/views> — checked 2026-12-30.

### G3 — GA4 configuration, PII and IP handling

- **GA4 configuration fields (including `send_page_view`, `page_location`, `page_title`, referrer):** <https://developers.google.com/analytics/devguides/collection/ga4/reference/config> — checked 2026-12-30.
- **PII precautions in Google Analytics:** <https://support.google.com/analytics/answer/6366371?hl=en> — checked 2026-12-30.
- **Regional IP processing in GA4:** <https://support.google.com/analytics/answer/12017362?hl=en> — checked 2026-12-30. Regional IP handling does not anonymize users.

### G4 — GA4 cookies and retention

- **Google Analytics cookies:** <https://support.google.com/analytics/answer/11397207> — checked 2026-12-30.
- **GA4 data retention limits and reset-on-activity:** <https://support.google.com/analytics/answer/7667196?hl=en> — checked 2026-12-30.

### G5 — Google Analytics terms and processor terms

- **Analytics terms applicability (which terms apply to your account):** <https://support.google.com/analytics/answer/3379636?hl=en> — checked 2026-12-30.
- **Google Ads Data Processing Terms / processor terms:** <https://business.safety.google/adsprocessorterms/> — checked 2026-12-30. Verify the current Analytics processing terms and GTM terms separately for your contracting entity; record acceptance privately.

### G6 — GA4 user deletion API

- **GA4 Admin API `properties.submitUserDeletion` (alpha at time of check):** <https://developers.google.com/analytics/devguides/config/admin/v1/rest/v1alpha/properties/submitUserDeletion> — checked 2026-12-30. Confirm current availability, version, required permissions and identifier requirements before relying on it in a rights workflow.

## Documentation platform and hosting

### D1 — Astro Starlight and GitHub Pages hosting

- **Starlight getting started (content collections, configuration):** <https://starlight.astro.build/getting-started/> — checked 2026-12-30.
- **Astro GitHub Pages deployment guide:** <https://docs.astro.build/en/guides/deploy/github/> — checked 2026-12-30.

### D2 — GitHub Pages custom workflows and API

- **Using custom workflows with GitHub Pages:** <https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages> — checked 2026-12-30.
- **GitHub Pages REST API:** <https://docs.github.com/en/rest/pages/pages> — checked 2026-12-30.

### D3 — GitHub Pages data collection

- **What is GitHub Pages? (data collection and hosting logging):** <https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages> — checked 2026-12-30. Document host logging separately in `P02` and the privacy notice.

## How to recheck

1. Open each source and confirm the link, title and content are still current; update the checked date on this page and in affected guides.
2. For DPF or adequacy changes, update the transfer decision record and any affected deployment (`L06`).
3. For Google UI, API or terms changes, update the runbook and template docs (`D03`), and retest the container in sandbox.
4. For legal changes, reopen `L01`–`L07` and the annual legal review. Record the reviewer and date privately.
5. If a primary source moved and cannot be found, do not guess a replacement from a secondary blog; mark the reference unresolved and pause reliance on the affected guidance until verified.
