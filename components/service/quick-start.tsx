import { CodeBlock } from "@/components/code-block";
import { Section } from "@/components/service/section";
import type { ServiceContent, Step } from "@/lib/services/types";

const notPublished: Step = {
  title: "Wait for the Package",
  text: "It is not on npm yet, so you cannot install it. The steps below show how it will work, and can still change.",
};

export function QuickStart({
  available,
  quickStart: { before, install, steps },
}: {
  available: boolean;
  quickStart: NonNullable<ServiceContent["quickStart"]>;
}) {
  const first = available && install ? install : notPublished;

  return (
    <Section id="quick-start" title="Quick Start" intro={before}>
      <ol className="flex flex-col gap-12">
        {[first, ...steps].map((step, index) => (
          <li key={step.title} className="grid gap-5 lg:grid-cols-[2fr_3fr] lg:gap-10">
            <div className="flex gap-4">
              {/* The list already gives the number to screen readers */}
              <span
                aria-hidden="true"
                className="flex size-8 shrink-0 items-center justify-center rounded-full border bg-card text-sm font-medium tabular-nums"
              >
                {index + 1}
              </span>
              <div>
                <h3 className="mb-1 text-lg leading-8 font-semibold">
                  {step.title}
                </h3>
                <p className="leading-relaxed text-pretty text-muted-foreground">
                  {step.text}
                </p>
              </div>
            </div>
            {step.code ? (
              <div className="flex min-w-0 flex-col gap-4">
                {step.code.map((sample) => (
                  <CodeBlock key={sample.title} {...sample} />
                ))}
              </div>
            ) : null}
          </li>
        ))}
      </ol>
    </Section>
  );
}
