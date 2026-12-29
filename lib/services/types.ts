import type { ReactNode } from "react";

export interface CodeSample {
  /** The file name, or "Terminal" */
  title: string;
  lang: string;
  code: string;
}

export interface Step {
  title: string;
  text: ReactNode;
  code?: CodeSample[];
}

/**
 * What `/<slug>` shows about a service, in this order. The name, the sentence
 * and the status come from `lib/products.ts`. A section without content is left
 * out.
 */
export interface ServiceContent {
  overview?: {
    /** What it does, one paragraph each */
    text: ReactNode[];
    /** When to use it */
    useWhen: string[];
  };
  /** What it can look like, with sample data. Nothing in it works. */
  example?: { intro: ReactNode; content: ReactNode };
  /** Facts, not slogans */
  features?: { title: string; text: ReactNode }[];
  quickStart?: {
    /** What the reader needs before the first step */
    before: ReactNode;
    /**
     * Step 1. Until the package is on npm, a note replaces it, so it can be
     * `null` until then.
     */
    install: Step | null;
    /** Two to four more steps */
    steps: Step[];
  };
  howItWorks?: {
    /** The diagram, from the browser to the last server */
    parts: { title: string; items: string[] }[];
    /** The arrows: one less than `parts` */
    links: string[];
    /** The same in words, in order */
    steps: ReactNode[];
  };
  goodToKnow?: { title: string; text: ReactNode }[];
  /** Only shown when the service is available */
  npm?: string;
  github?: string;
}
