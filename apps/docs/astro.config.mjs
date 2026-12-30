// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import { resolveSiteConfig } from '../../scripts/site-config.mjs';

const { owner, repo, origin, base } = resolveSiteConfig();

export default defineConfig({
  site: origin,
  base,
  trailingSlash: 'always',
  integrations: [
    starlight({
      title: 'Consent-gated GA4 with Next.js and GTM',
      description:
        'Implementation contract, setup runbook, verification steps and EU/EEA privacy operations guides for consent-gated GA4 through Google Tag Manager in a Next.js example.',
      customCss: ['./src/styles/custom.css'],
      social: [
        {
          icon: 'github',
          label: 'GitHub',
          href: `https://github.com/${owner}/${repo}`,
        },
      ],
      editLink: {
        baseUrl: `https://github.com/${owner}/${repo}/edit/main/apps/docs/`,
      },
      sidebar: [
        {
          label: 'Start',
          items: [{ label: 'Quickstart', slug: 'start/quickstart' }],
        },
        {
          label: 'Implementation',
          items: [
            { label: 'Consent contract', slug: 'implementation/consent' },
            { label: 'Tracking lifecycle', slug: 'implementation/tracking' },
            { label: 'Routes, events and leads', slug: 'implementation/events' },
          ],
        },
        {
          label: 'Setup',
          items: [
            { label: 'GA4 property setup', slug: 'setup/ga4' },
            { label: 'GTM container runbook', slug: 'setup/gtm' },
            { label: 'Build, deploy and disable', slug: 'setup/deploy' },
          ],
        },
        {
          label: 'Verification',
          items: [
            { label: 'Browser and network checks', slug: 'verify/browser' },
            { label: 'Tag Assistant and DebugView', slug: 'verify/tag-assistant' },
            { label: 'Troubleshooting and recovery', slug: 'verify/troubleshooting' },
          ],
        },
        {
          label: 'Compliance',
          items: [
            { label: 'Personalization (P01–P03)', slug: 'compliance/personalize' },
            { label: 'Legal and policy (L01–L07)', slug: 'compliance/legal' },
            { label: 'Technical controls (T01–T04)', slug: 'compliance/technical' },
            { label: 'Operations (O01–O04)', slug: 'compliance/operations' },
          ],
        },
        {
          label: 'Templates',
          items: [
            { label: 'Privacy notice', slug: 'templates/privacy' },
            { label: 'Cookie notice and inventory', slug: 'templates/cookies' },
            { label: 'Evidence and governance records', slug: 'templates/evidence' },
            { label: 'Rights, incidents and changes', slug: 'templates/rights' },
          ],
        },
        {
          label: 'Operations',
          items: [
            { label: 'Launch sign-off', slug: 'operations/launch' },
            { label: 'Recurring review', slug: 'operations/review' },
            { label: 'Rollback and emergency stop', slug: 'operations/rollback' },
          ],
        },
        {
          label: 'References',
          items: [{ label: 'Authoritative references', slug: 'references' }],
        },
      ],
    }),
  ],
});
