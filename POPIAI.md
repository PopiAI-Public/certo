# PopiAI fork of Certo

This is the source of the Certo instance that PopiAI runs at
https://certificados.popiai.es, published under the AGPL-3.0 like the
original project: https://github.com/Schroedinger-Hat/certo.

The `popiai` branch is upstream's release tag plus these changes:

- **Website URL from runtime config.** `NUXT_PUBLIC_WEBSITE_URL` now reaches
  the browser through `runtimeConfig.public.websiteUrl`, so shareable links,
  QR codes and canonical/OG URLs use the deployment's own domain instead of
  certo.schroedinger-hat.org.
- **LinkedIn organization.** `NUXT_PUBLIC_LINKEDIN_ORGANIZATION_ID` sets the
  company page for "Add to profile"; when empty the issuer name is sent.
- **Support address in emails.** `SUPPORT_EMAIL` (backend) replaces the
  upstream contact address, and the LinkedIn guide link uses `FRONTEND_URL`.
- **CI.** Images are published to `ghcr.io/popiai-public/certo-backend` and
  `certo-frontend` from tags named `v<upstream version>-popiai.<n>`.
