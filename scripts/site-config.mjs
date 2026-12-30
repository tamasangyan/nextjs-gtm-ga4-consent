/**
 * Shared site/base resolution for the Astro build and the repository checks.
 *
 * GitHub Pages project sites live at https://<owner>.github.io/<repo>.
 * CI can override both values (for a custom domain or a root site) with
 * SITE_ORIGIN and BASE_PATH. Local defaults match the public repository.
 */
export function resolveSiteConfig(env = process.env) {
  const repository = env.GITHUB_REPOSITORY || '';
  const [repoOwner, repoName] = repository.split('/');
  const owner = env.GITHUB_REPOSITORY_OWNER || repoOwner || 'tamasangyan';
  const repo = repoName || 'nextjs-gtm-ga4-consent';
  const origin = (env.SITE_ORIGIN || `https://${owner}.github.io`).replace(/\/+$/, '');

  let base;
  if (env.BASE_PATH !== undefined) {
    base = env.BASE_PATH;
  } else {
    base = `/${repo}`;
  }
  if (!base.startsWith('/')) base = `/${base}`;
  if (base !== '/') base = base.replace(/\/+$/, '');
  if (base === '') base = '/';

  return { owner, repo, origin, base };
}
