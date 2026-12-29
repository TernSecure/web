import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { CodeBlock } from "@/components/code-block";
import { Button } from "@/components/ui/button";

// The same sample as in content/auth/guides/auth-state.mdx
const code = `import { auth } from "@tern-secure/nextjs/server";

export default async function AccountPage() {
  const { userId, sessionClaims, redirectToSignIn } = await auth();

  if (!userId) return redirectToSignIn();

  return <h1>Welcome, {sessionClaims.email}</h1>;
}`;

export function CodeSection() {
  return (
    <section aria-labelledby="code" className="border-t py-16 md:py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-5xl items-center gap-10 lg:grid-cols-[2fr_3fr]">
          <div>
            <h2
              id="code"
              className="mb-4 text-3xl font-semibold tracking-tight text-balance sm:text-4xl"
            >
              Read the User on the Server
            </h2>
            <p className="mb-6 leading-relaxed text-pretty text-muted-foreground">
              One call in a Server Component tells you who is signed in, or
              sends the visitor to your sign-in page.
            </p>
            <Button variant="outline" asChild>
              <Link href="/auth/getting-started/installation">
                Set Up Authentication
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </div>
          <div className="min-w-0">
            <CodeBlock title="app/account/page.tsx" code={code} />
          </div>
        </div>
      </div>
    </section>
  );
}
