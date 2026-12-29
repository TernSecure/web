import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardAction,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const frameworks = [
  {
    name: "Next.js",
    description: "Versions 15 and 16, with the App Router.",
    ready: true,
  },
  {
    name: "React",
    description: "Version 19.",
    ready: true,
  },
  {
    name: "TanStack Start",
    description: "Not available yet.",
    ready: false,
  },
];

export function FrameworkSupport() {
  return (
    <section
      aria-labelledby="frameworks"
      className="border-t bg-muted/30 py-16 md:py-20"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <h2
            id="frameworks"
            className="mb-10 text-3xl font-semibold tracking-tight text-balance sm:text-4xl"
          >
            Supported Frameworks
          </h2>
          <ul className="grid gap-4 md:grid-cols-3">
            {frameworks.map(({ name, description, ready }) => (
              <li key={name}>
                <Card className="h-full">
                  <CardHeader>
                    <CardTitle className="text-lg">
                      <h3>{name}</h3>
                    </CardTitle>
                    {ready ? null : (
                      <CardAction>
                        <Badge variant="secondary">Coming soon</Badge>
                      </CardAction>
                    )}
                    <CardDescription>{description}</CardDescription>
                  </CardHeader>
                </Card>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
