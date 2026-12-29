import { MoveHorizontal } from "lucide-react";
import { Fragment } from "react";
import { Section } from "@/components/service/section";
import type { ServiceContent } from "@/lib/services/types";

export function HowItWorks({
  parts,
  links,
  steps,
}: NonNullable<ServiceContent["howItWorks"]>) {
  return (
    <Section id="how-it-works" title="How It Works">
      <div className="mb-10 flex flex-col gap-3 md:flex-row md:items-stretch">
        {parts.map(({ title, items }, index) => (
          <Fragment key={title}>
            {index > 0 ? (
              <p className="flex items-center justify-center gap-2 text-center text-sm text-muted-foreground md:w-28 md:flex-col">
                <MoveHorizontal
                  aria-hidden="true"
                  className="size-5 shrink-0 max-md:rotate-90"
                />
                {links[index - 1]}
              </p>
            ) : null}
            <div className="flex-1 rounded-lg border bg-card p-4">
              <h3 className="mb-3 font-medium">{title}</h3>
              <ul className="flex flex-col gap-2 text-sm">
                {items.map((item) => (
                  <li
                    key={item}
                    className="rounded-md border bg-background px-3 py-2"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Fragment>
        ))}
      </div>
      <ol className="grid list-decimal gap-x-10 gap-y-4 pl-5 leading-relaxed text-muted-foreground marker:font-medium marker:text-foreground md:grid-cols-2">
        {steps.map((step, index) => (
          <li key={index} className="pl-1 text-pretty">
            {step}
          </li>
        ))}
      </ol>
    </Section>
  );
}
