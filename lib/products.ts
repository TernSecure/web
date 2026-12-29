/**
 * The products that have documentation. Each `slug` is a folder in `content/`
 * and the first part of the product's address: `docs.ternsecure.com/<slug>`.
 */
export const products = [
  {
    slug: "auth",
    name: "Auth",
    /** The name on the site, where there is room for the long form */
    fullName: "Authentication",
    description: "Firebase authentication for Next.js applications.",
    /** What it does, for the home page */
    summary:
      "Sign-in, sign-up, and sessions for Next.js, on your own Firebase project.",
    available: true,
  },
  {
    slug: "realtime",
    name: "Realtime",
    fullName: "Realtime",
    description: "Documentation for TernSecure Realtime.",
    summary:
      "A live, encrypted connection for your users, with presence and events.",
    available: false,
  },
  {
    slug: "chat",
    name: "Chat",
    fullName: "Chat",
    description: "Documentation for TernSecure Chat.",
    summary:
      "Hooks for one-to-one and group chat, with read receipts and typing.",
    available: false,
  },
  {
    slug: "voice",
    name: "Voice",
    fullName: "Voice",
    description: "Documentation for TernSecure Voice.",
    summary: "Hooks to make and take calls in the browser with your SIP server.",
    available: false,
  },
] as const;
