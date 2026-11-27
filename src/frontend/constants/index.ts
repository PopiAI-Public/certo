/**
 * Default public URL of the Certo website.
 *
 * Only a fallback: components must use `useWebsiteUrl()`, which reads the
 * runtime value from NUXT_PUBLIC_WEBSITE_URL (runtimeConfig.public.websiteUrl).
 */
export const WEBSITE_URL = 'https://certo.schroedinger-hat.org'

export const HEADER_NAV_LINKS = [
  { name: 'Home',         href: '/',          i18nKey: 'home' },
  { name: 'About',        href: '/about',      i18nKey: 'about' },
  { name: 'Dashboard',    href: '/dashboard',  i18nKey: 'dashboard' },
  { name: 'Issue Badges', href: '/issue',      i18nKey: 'issue' },
  { name: 'Verify',       href: '/verify',     i18nKey: 'verify' },
]
export const HELLO_SH_MAIL = 'mailto:hello@schroedinger-hat.org'
