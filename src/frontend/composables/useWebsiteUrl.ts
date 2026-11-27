/**
 * Public URL of this Certo deployment (canonical links, OG tags, shareable
 * credential URLs and their QR codes).
 *
 * Read from runtimeConfig.public.websiteUrl, which Nuxt overrides at runtime
 * from the NUXT_PUBLIC_WEBSITE_URL env var, so the same image works for any
 * domain. The WEBSITE_URL constant can't do that: in the browser bundle
 * `process.env` is an empty shim and `import.meta.env` only carries VITE_*
 * variables, so it always fell back to the default domain client-side.
 */
export function useWebsiteUrl(): string {
  return useRuntimeConfig().public.websiteUrl || WEBSITE_URL
}
