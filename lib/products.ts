import { MessageSquare, Phone, Radio, Shield } from "lucide-react";

/**
 * The one list of TernSecure services. The menu, the footer, the home page, the
 * service pages and the docs all read it, so change a status or a name here.
 *
 * Each `slug` is an address on both hosts: `ternsecure.com/<slug>` is the page
 * about the service, and `docs.ternsecure.com/<slug>` is its documentation, from
 * the folder with the same name in `content/`.
 */
export const products = [
  {
    slug: "auth",
    /** Short name, for the docs */
    name: "Auth",
    /** Name on the site */
    fullName: "Authentication",
    /** In the docs */
    description: "Firebase authentication for Next.js applications.",
    /** What it does, on the site */
    summary:
      "Sign-in, sign-up, and sessions for Next.js, on your own Firebase project.",
    /** `false` until the package is on npm: shows it as coming soon */
    available: true,
    /** The address of the docs, or `null` while there is nothing to read */
    docs: "/docs/auth",
    /** The same as `icon` in `content/<slug>/meta.json` */
    icon: Shield,
    color: "text-service-auth",
  },
  {
    slug: "realtime",
    name: "Realtime",
    fullName: "Realtime",
    description: "Documentation for TernSecure Realtime.",
    summary:
      "A live, encrypted connection for your users, with presence and events.",
    available: false,
    docs: null,
    icon: Radio,
    color: "text-service-realtime",
  },
  {
    slug: "chat",
    name: "Chat",
    fullName: "Chat",
    description: "Documentation for TernSecure Chat.",
    summary:
      "Hooks for one-to-one and group chat, with read receipts and typing.",
    available: false,
    docs: null,
    icon: MessageSquare,
    color: "text-service-chat",
  },
  {
    slug: "voice",
    name: "Voice",
    fullName: "Voice",
    description: "Documentation for TernSecure Voice.",
    summary: "Hooks to make and take calls in the browser with your SIP server.",
    available: false,
    docs: null,
    icon: Phone,
    color: "text-service-voice",
  },
] as const;

export type Product = (typeof products)[number];
export type ProductSlug = Product["slug"];

export function getProduct(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}
