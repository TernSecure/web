import type { ReactNode } from "react";
import { Code } from "@/components/service/text";
import { cn } from "@/lib/utils";

/** One part of the example of a service, with the hook that gives its data. */
export function ExamplePanel({
  title,
  hook,
  className,
  children,
}: {
  title: string;
  hook: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={cn("flex min-w-0 flex-col", className)}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b px-4 py-3">
        <h3 className="font-semibold">{title}</h3>
        <p className="text-sm text-muted-foreground">
          <span className="sr-only">Data from </span>
          <Code>{hook}</Code>
        </p>
      </div>
      {children}
    </div>
  );
}
