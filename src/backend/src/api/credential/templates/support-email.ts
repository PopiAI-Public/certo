// Contact address shown in credential emails. Self-hosted deployments set
// SUPPORT_EMAIL; the default is the upstream Certo team's address.
export const getSupportEmail = (): string =>
  process.env.SUPPORT_EMAIL?.trim() || 'hello@schroedinger-hat.org'
