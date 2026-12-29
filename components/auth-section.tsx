import { ServiceIcon } from "@/components/service-icon"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Shield, Zap, Code2, Lock, RefreshCw, Users } from "lucide-react"

const features = [
  {
    icon: Shield,
    title: "Secure by Default",
    description: "Built on Firebase Authentication with enterprise-grade security and token management.",
  },
  {
    icon: Zap,
    title: "Lightning Fast",
    description: "Optimized for performance with automatic token refresh and session management.",
  },
  {
    icon: Code2,
    title: "Developer Friendly",
    description: "Simple hooks and utilities that integrate seamlessly with your existing codebase.",
  },
  {
    icon: Lock,
    title: "Custom Claims",
    description: "Manage user roles and permissions with built-in custom claims support.",
  },
  {
    icon: RefreshCw,
    title: "Auto Token Refresh",
    description: "Automatic token refresh handling keeps your users authenticated seamlessly.",
  },
  {
    icon: Users,
    title: "User Management",
    description: "Complete user session and authentication state management out of the box.",
  },
]

export function AuthenticationSection() {
  return (
    <section id="authentication" className="py-16 md:py-20 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center mb-12 md:mb-16">
          <ServiceIcon service="auth" className="mx-auto mb-4 size-8" />
          <h2 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl mb-4">Authentication Available Now</h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Everything you need to add secure authentication to your Next.js and React applications. Realtime and PubSub
            services in development.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
          {features.map(({ icon: Icon, title, description }) => (
            <Card key={title}>
              <CardContent>
                <Icon aria-hidden="true" className="size-5" />
              </CardContent>
              <CardHeader>
                <CardTitle className="text-lg">
                  <h3>{title}</h3>
                </CardTitle>
                <CardDescription>{description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
