/** The public address of the site, without a slash at the end. Set SITE_URL when you deploy. */
export function siteUrl(): string {
  const url =
    process.env.SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`) ||
    process.env.URL ||
    'http://localhost:3001';
  return url.replace(/\/$/, '');
}
