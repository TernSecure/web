import Link from "next/link";

/** For the text in `lib/services/`: a name from the code. */
export function Code({ children }: { children: string }) {
  return (
    <code
      translate="no"
      className="font-mono text-[0.9em] break-words text-foreground"
    >
      {children}
    </code>
  );
}

/** For the text in `lib/services/`: a link inside a sentence. */
export function TextLink({
  href,
  children,
}: {
  href: string;
  children: string;
}) {
  return (
    <Link
      href={href}
      className="rounded-sm font-medium text-foreground underline underline-offset-4 outline-none hover:decoration-2 focus-visible:ring-2 focus-visible:ring-ring"
    >
      {children}
    </Link>
  );
}
