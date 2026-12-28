/**
 * The products that have documentation. Each `slug` is a folder in `content/`
 * and the first part of the product's address: `docs.ternsecure.com/<slug>`.
 */
export const products = [
  {
    slug: "auth",
    name: "Auth",
    description: "Firebase authentication for Next.js applications.",
    available: true,
  },
  {
    slug: "realtime",
    name: "Realtime",
    description: "Documentation for TernSecure Realtime.",
    available: false,
  },
  {
    slug: "chat",
    name: "Chat",
    description: "Documentation for TernSecure Chat.",
    available: false,
  },
  {
    slug: "voice",
    name: "Voice",
    description: "Documentation for TernSecure Voice.",
    available: false,
  },
] as const;
