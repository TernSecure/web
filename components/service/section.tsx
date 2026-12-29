import type { ReactNode } from "react";

/**
 * One section of a service page. `id` is also the address of the section.
 * Without a title, its content follows the name of the service.
 */
export function Section({
  id,
  title,
  intro,
  children,
}: {
  id: string;
  title?: string;
  intro?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section
      id={title ? undefined : id}
      aria-labelledby={title ? id : undefined}
      className="scroll-mt-14 border-t py-16 even:bg-muted/30 md:py-20"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          {title ? (
            <h2
              id={id}
              className="scroll-mt-20 text-3xl font-semibold tracking-tight text-balance sm:text-4xl"
            >
              {title}
            </h2>
          ) : null}
          {intro ? (
            <p className="mt-4 max-w-2xl leading-relaxed text-pretty text-muted-foreground">
              {intro}
            </p>
          ) : null}
          <div className={title ? "mt-10" : undefined}>{children}</div>
        </div>
      </div>
    </section>
  );
}

/** Short facts in columns, for the features and the limits. */
export function FactList({
  facts,
}: {
  facts: { title: string; text: ReactNode }[];
}) {
  return (
    <ul className="grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
      {facts.map(({ title, text }) => (
        <li key={title}>
          <h3 className="mb-1 font-semibold">{title}</h3>
          <p className="leading-relaxed text-pretty text-muted-foreground">
            {text}
          </p>
        </li>
      ))}
    </ul>
  );
}
