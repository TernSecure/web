import { Badge } from "@/components/ui/badge"
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Check, Clock } from "lucide-react"

const frameworks = [
  {
    name: "Next.js",
    versions: "13, 14, 15, 16",
    status: "ready",
    description: "Full support for App Router",
  },
  {
    name: "React",
    versions: "19+",
    status: "ready",
    description: "Works with any React application",
  },
  {
    name: "TanStack Start",
    versions: "Coming Soon",
    status: "development",
    description: "Support in active development",
  },
]

export function FrameworkSupport() {
  return (
    <section className="py-16 md:py-20 lg:py-24 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center mb-12 md:mb-16">
          <h2 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl mb-4">Framework Support</h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Built for Next.js and React, with more frameworks on the way.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 max-w-4xl mx-auto">
          {frameworks.map(({ name, versions, status, description }) => (
            <Card key={name}>
              <CardHeader>
                <CardTitle className="text-lg">
                  <h3>{name}</h3>
                </CardTitle>
                <CardDescription>{versions}</CardDescription>
                <CardAction>
                  {status === "ready" ? (
                    <Badge>
                      <Check aria-hidden="true" />
                      Ready
                    </Badge>
                  ) : (
                    <Badge variant="secondary">
                      <Clock aria-hidden="true" />
                      In Dev
                    </Badge>
                  )}
                </CardAction>
              </CardHeader>
              <CardContent className="text-sm leading-relaxed text-muted-foreground">
                {description}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
