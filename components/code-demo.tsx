import { CodeBlock } from "@/components/code-block";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const examples = [
  {
    value: "proxy",
    label: "Proxy",
    title: "proxy.ts",
    lang: "ts",
    code: `import { ternSecureProxy, createRouteMatcher } from '@tern-secure/nextjs/server'

const publicPaths = createRouteMatcher([
  '/sign-in',
  '/sign-up',
  '/unauthorized',
  '/api/auth/(.*)',
  '/__/auth/(.*)',
  '/__/firebase/(.*)'
])

export const config = {
  matcher: [
    '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
    '/(api|trpc)(.*)',
  ],
}

export default ternSecureProxy()`,
  },
  {
    value: "provider",
    label: "Provider",
    title: "app/layout.tsx",
    lang: "tsx",
    code: `import { TernSecureProvider } from '@tern-secure/nextjs'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <TernSecureProvider>
      {children}
    </TernSecureProvider>
  )
}`,
  },
  {
    value: "client",
    label: "Client side",
    title: "app/page.tsx",
    lang: "tsx",
    code: `'use client'

import { useAuth } from '@tern-secure/nextjs'

export default function HomePage() {
  const { userId, user, isAuthenticated } = useAuth()

  if (!userId) return <div> loading... </div>

  if (!isAuthenticated) return <div> please verify your email </div>

  return (
    <div>
      <h1>Client page</h1>
      <p>Welcome, {user?.email}!</p>
    </div>
  )
}`,
  },
  {
    value: "server",
    label: "Server side",
    title: "app/protected/page.tsx",
    lang: "tsx",
    code: `import { auth } from '@tern-secure/nextjs/server'

export default async function ProtectedPage() {
  const { user, require, redirectToSignIn } = await auth()

  if (!require({ role: 'admin' })) return <div> access denied </div>

  if (!user) return redirectToSignIn()

  return (
    <div>
      <h1>Protected Page</h1>
      <p>Welcome, {user.email}!</p>
    </div>
  )
}`,
  },
];

export function CodeDemo() {
  return (
    <section className="py-16 md:py-20 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <div className="mb-10 text-center">
            <h2 className="mb-4 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
              See It In Action
            </h2>
            <p className="text-lg leading-relaxed text-pretty text-muted-foreground">
              Watch how easy it is to integrate TernSecure authentication into
              your Next.js app
            </p>
          </div>

          <Tabs defaultValue="proxy" className="gap-4">
            <TabsList aria-label="Code examples">
              {examples.map(({ value, label }) => (
                <TabsTrigger key={value} value={value}>
                  {label}
                </TabsTrigger>
              ))}
            </TabsList>
            {examples.map(({ value, title, lang, code }) => (
              <TabsContent key={value} value={value}>
                <CodeBlock title={title} lang={lang} code={code} />
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </div>
    </section>
  );
}
