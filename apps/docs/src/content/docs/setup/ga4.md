---
title: GA4 property setup
description: Create a dedicated sandbox GA4 property and web stream, disable Enhanced Measurement and minimize collection before connecting GTM.
---

Last reviewed: 2026-12-30.

Use a **dedicated sandbox property** for setup and verification. Never reuse a live property, an onboarding duplicate stream or production reporting. The sensitive identifiers — account and property IDs, stream IDs, real measurement IDs, screenshots and exports — stay in private notes. Public docs and commits use placeholders such as `G-XXXXXXXXXX`.

## Before you start

- [ ] Named Google account with least-privilege access and MFA enabled (no shared logins).
- [ ] A sandbox site origin you control, separate from production.
- [ ] Approval to create a sandbox property; creating accounts or changing live tracking is outside this repository's automation.
- [ ] The [legal-basis and necessity matrix](../../compliance/legal/) started, so you know whether IP handling, Signals or sharing settings are acceptable for your context.

## 1. Create the property and web stream

1. In GA4 Admin, create a new property for the sandbox. Choose a time zone and currency that match the test context. Keep the EU/EEA baseline in mind when deciding collection region and data settings; EU collection servers alone do not settle international transfer rules (`L06`).
2. Add a **Web** data stream with the sandbox URL (for example `https://example.test` or your isolated test origin). Do not reuse an automatically suggested onboarding stream.
3. Record the property and stream names only in private notes where needed.

## 2. Disable automatic collection

In the web stream's **Enhanced measurement** settings:

- [ ] Turn **Enhanced Measurement off** completely — including page views, scrolls, outbound clicks, site search, video engagement, file downloads and **form interactions**.
- [ ] Confirm **page changes based on browser history events** is off. Do not leave it enabled for single-page navigation.
- [ ] Leave **page views** off: the container sends one explicit `page_view` per approved transition through the custom event mapping.

The app emits two custom events (`agency_page_view`, `agency_lead`); GA4's automatic events must not duplicate them.

If Enhanced Measurement cannot be disabled for the stream in your account, stop: do not launch, because automatic page views and form events would bypass the reviewed event contract.

## 3. Minimize data collection

Review Admin settings against `T02` and record each decision privately:

| Setting | Baseline guidance |
| --- | --- |
| Data retention | Choose event and user retention deliberately (for example two months if suitable) and decide whether reset-on-activity is on. Never assume a universal 180-day legal rule; document the reason (`T03`). |
| Google signals | Off unless a documented need and lawful basis exist. |
| Ads linking / Google Ads links | Off; this example has no advertising purpose. |
| Remarketing / audiences for ads | Off. |
| User-provided data collection | Off. Never send hashed or plain PII. |
| User-ID | Off. This example does not collect a user identity. |
| Optional data sharing | Off (no Google products sharing, benchmarking, technical support or account specialists unless explicitly approved). |
| Granular location and device data | Turn off where available and not needed. |
| BigQuery / exports | Off unless a separately reviewed retention and access process exists. |
| Data filters / internal traffic | Decide and document; avoid using filters as a substitute for minimizing collection. |
| Cross-domain and URL passthrough | Do not configure in GA4/GTM; URL passthrough is an ads-oriented feature and is out of scope. |

### IP handling

GA4's regional IP handling (for example collection in the EU) does not make visitors anonymous. Document the IP transit path, Google's regional handling and whether IP addresses are logged or masked in your configuration. Avoid obsolete Universal Analytics IP-anonymization flags; they do not apply to GA4. If IP processing cannot be justified for your deployment, do not collect.

## 4. Prepare the placeholder destination

- [ ] Decide on one GTM web container for this sandbox (`setup/gtm`).
- [ ] Inside GTM only, configure the Google tag destination with the sandbox stream's measurement ID (`G-…` placeholder in any public documentation).
- [ ] Do not put a measurement ID in app environment variables. The app only knows a `GTM-…` container ID.

## 5. Record the sandbox baseline

Keep this private record alongside the deployment notes:

| Field | Value |
| --- | --- |
| Property name and ID | `[PRIVATE]` |
| Stream name, URL and ID | `[PRIVATE]` |
| Measurement ID placeholder used in public docs | `G-XXXXXXXXXX` |
| Enhanced Measurement disabled on | `[DATE]` |
| Signals / Ads / sharing / User-ID off on | `[DATE]` |
| Retention setting and rationale | `[RETENTION]` — `[RATIONALE]` |
| Reviewer and next review date | `[NAME]` — `[DATE]` |

## Definition of done

- [ ] The sandbox property and web stream exist and are separate from production.
- [ ] Enhanced Measurement is fully off, including history changes and forms.
- [ ] Signals, Ads linking, remarketing, user-provided data, User-ID, optional sharing and unnecessary granular collection are off or documented as not applicable.
- [ ] Retention and IP handling are documented with rationale.
- [ ] No live measurement ID appears in the repository, docs, issues or public artifacts.

## Failure action

If any minimization setting cannot be applied as required, or the property is shared with live data, stop before connecting GTM. Create a clean sandbox property or leave analytics off; record the unresolved risk and do not mark `T02` or `T03` done.

## References

See [Authoritative references](../../references/) for G3 (GA4 configuration fields, PII precautions, regional IP processing) and G4 (GA4 cookies and retention). Checked 2026-12-30.
