# Contributing

Thanks for helping improve this example and its guides. Keep changes original, reproducible and safe for public review.

## Ground rules

- **Use synthetic data only.** Fixtures must use fake names, fake choices, fake tokens and example IDs (`GTM-XXXXXXX`, `G-XXXXXXXXXX`). Never commit real consent receipts, personal data, production IDs, account screenshots, contracts, network captures, HAR files, traces or private evidence.
- **Never open a public issue with identifying data.** Issue forms remind you not to paste account details, live IDs, cookies, request logs or screenshots of real properties. Report security or privacy problems privately as described in [SECURITY.md](SECURITY.md).
- **Keep the legal boundary visible.** Do not describe the repository or guides as legal advice, certification or a guaranteed compliance solution. Changes to compliance guidance must keep the EU/EEA baseline and the local-review caveat.
- **Feature or guide changes start with an issue.** Reuse the existing stable ID (`A01`–`A09`, `D01`–`D05`, `C01`–`C02`, `P01`–`P03`, `L01`–`L07`, `T01`–`T04`, `O01`–`O04`, `R01`) when one exists.

## Review requirements

- Changes to GTM triggers, tags, consent types, event names, data-layer fields, cookies or storage format require review by a second person with tag or privacy responsibility. Keep app, template, docs and fixtures in sync in the same change.
- Changes to consent UI require an accessibility check: keyboard-only operation, visible focus, equal prominence of refusal and acceptance, focus restoration, zoom, mobile layout, reduced motion and screen-reader labels.
- Do not add third-party scripts, fonts, analytics, embeds or remote assets to the docs app. The docs build must stay static and free of tracking.

## Local workflow

Prerequisites are Node.js 24 LTS and pnpm `12.30.1`. Install with the frozen lockfile:

```sh
pnpm install --frozen-lockfile
```

Run the docs checks before opening a pull request:

```sh
pnpm check:docs
```

This builds `apps/docs`, verifies internal links and assets under the Pages base path, checks required guide IDs and templates, and scans tracked files for forbidden private content. `pnpm dev:docs` starts the local docs site at <http://localhost:4321/nextjs-gtm-ga4-consent/>.

When the example app lands, run the workspace checks documented in the issue tracking that work (`A08`, `A09`, `C01`) in addition to the docs checks. Never test against a live analytics property; use controlled responses or a disposable sandbox destination.

## Pull requests

- Keep the diff focused and explain the user outcome, tests run and any privacy or tag impact.
- Update the affected docs page and its `Last reviewed` date when behavior, fields, events or legal guidance changes.
- For placeholder values in examples, use obvious tokens such as `[CONTROLLER LEGAL NAME]`; do not replace them with real organization details.
- Confirm `pnpm check:docs` passes and that no private content is staged (`git diff --cached` and the public-content check).

## License

By contributing, you agree that your contributions are licensed under the [MIT License](LICENSE), copyright 2026 Tamás Ángyán.
