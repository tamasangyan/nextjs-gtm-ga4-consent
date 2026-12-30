# Security policy

## Reporting a vulnerability or privacy problem

Do not open a public issue for a security or privacy problem. Use GitHub's private vulnerability reporting for this repository:

1. Open the repository's **Security** tab.
2. Choose **Report a vulnerability** to start a private GitHub Security Advisory draft.

[Open a private report](https://github.com/tamasangyan/nextjs-gtm-ga4-consent/security/advisories/new) while signed in. If the form is unavailable, keep details private until the channel is available.

Include only what is needed to reproduce and understand the problem: affected version or commit, the relevant guide or component, impact, and minimal steps. Do not include real consent records, cookies, personal data, live analytics or GTM identifiers, account screenshots, full request captures or credentials. Replace identifiers with placeholders.

## Scope

This policy covers the code and documentation in this repository, including the documentation site and workflows. It does not cover third-party services such as GitHub Pages, Google Tag Manager, Google Analytics or any deployment built by an adopting controller. Report issues in those services to the relevant provider.

## What to expect

- Please give us a reasonable opportunity to investigate and fix the issue before public disclosure.
- We may ask for a sanitized reproduction or a synthetic test case.
- Confirmed issues affecting adopters will be described in the repository without exposing personal data or live identifiers.

## Adopting controllers

This repository is not a hosted service and does not collect consent records or analytics data. If you deploy an example or adapt the guides, your deployment needs its own incident response, processor escalation and breach-assessment procedure; see the operations guides in `apps/docs/src/content/docs/operations/` and the `O03` issue.
