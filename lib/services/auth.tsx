import Link from "next/link";
import type { ServiceContent } from "./types";

const link =
  "rounded-sm font-medium text-foreground underline underline-offset-4 outline-none focus-visible:ring-2 focus-visible:ring-ring";

const code = "font-mono text-[0.9em] text-foreground";

// The samples are the ones of content/auth/getting-started/installation.mdx and
// content/_partial. Change them together.
export const auth: ServiceContent = {
  overview: {
    text: [
      "TernSecure Authentication adds sign-in, sign-up, and server-side sessions to a Next.js app. It uses your own Firebase project: your users stay in your Firebase account, and Firebase checks their passwords.",
      "The SDK runs inside your app. There is no TernSecure account to create.",
    ],
    useWhen: [
      "You use Firebase Authentication, or want to, and need the user in Server Components.",
      "You want finished sign-in and sign-up pages instead of building the forms.",
      "You want to protect routes before a page renders.",
    ],
  },
  features: [
    {
      title: "Sign-In and Sign-Up Forms",
      text: (
        <>
          <code className={code}>SignIn</code> and{" "}
          <code className={code}>SignUp</code> are complete forms with email and
          password, email verification, password reset, and social providers.
        </>
      ),
    },
    {
      title: "User Button",
      text: (
        <>
          <code className={code}>UserButton</code> shows the photo or the
          initial of the user and signs them out. For a visitor, it opens your
          sign-in page.
        </>
      ),
    },
    {
      title: "Session Cookies",
      text: (
        <>
          The session is in <code className={code}>httpOnly</code> cookies. The
          proxy renews an expired ID token, so the user stays signed in.
        </>
      ),
    },
    {
      title: "Organizations",
      text: "Give each organization its own users with Firebase tenants. Set one tenant for the whole app, or choose it for each request in the proxy.",
    },
    {
      title: "Light and Dark Theme",
      text: (
        <>
          The forms are light or dark, or follow the system setting.{" "}
          <Link className={link} href="/auth/guides/theme">
            Change the theme
          </Link>
          .
        </>
      ),
    },
    {
      title: "Next.js App Router",
      text: (
        <>
          <code className={code}>auth()</code> reads the user in Server
          Components, Server Actions, and Route Handlers.
        </>
      ),
    },
  ],
  quickStart: {
    before: (
      <>
        You need a Next.js 16 app with the App Router and TypeScript, and a
        Firebase project with a web app, a service account, and the
        Email/Password provider turned on.{" "}
        <Link className={link} href="/auth/firebase/initialize">
          Set up Firebase
        </Link>
        .
      </>
    ),
    install: {
      title: "Install the Beta",
      text: (
        <>
          Use the <code className={code}>canary</code> version. The{" "}
          <code className={code}>latest</code> version on npm, 5.1.9, is older
          and does not have the code on this page.
        </>
      ),
      code: [
        {
          title: "Terminal",
          lang: "bash",
          code: "npm i @tern-secure/nextjs@canary firebase firebase-admin@12",
        },
      ],
    },
    steps: [
      {
        title: "Add the Environment Variables",
        text: "Copy the values from your Firebase project. The service account is secret: do not commit this file.",
        code: [
          {
            title: ".env.local",
            lang: "bash",
            code: `# Firebase web app
NEXT_PUBLIC_FIREBASE_API_KEY=your-api-key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-auth-domain
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your-storage-bucket
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your-messaging-sender-id
NEXT_PUBLIC_FIREBASE_APP_ID=your-app-id

# Firebase service account
FIREBASE_PROJECT_ID=your-project-id
FIREBASE_CLIENT_EMAIL=your-service-account-email
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\\n...\\n-----END PRIVATE KEY-----\\n"

# Your app: its host without https://, and its sign-in pages
TERNSECURE_API_URL=localhost:3000
NEXT_PUBLIC_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_SIGN_UP_URL=/sign-up`,
          },
        ],
      },
      {
        title: "Add the Proxy and the API Route",
        text: "The proxy sends visitors who are not signed in to your sign-in page. The API route creates, renews, and ends sessions.",
        code: [
          {
            title: "proxy.ts",
            lang: "ts",
            code: `import { createRouteMatcher, ternSecureProxy } from "@tern-secure/nextjs/server";

// Everyone can open these. The auth API route must stay public.
const isPublicRoute = createRouteMatcher([
  "/sign-in(.*)",
  "/sign-up(.*)",
  "/api/auth/(.*)",
]);

export default ternSecureProxy(async (auth, request) => {
  if (!isPublicRoute(request)) {
    await auth.protect();
  }
});

export const config = {
  matcher: [
    "/((?!_next|[^?]*\\\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    "/(api|trpc)(.*)",
  ],
};`,
          },
          {
            title: "app/api/auth/[[...auth]]/route.ts",
            lang: "ts",
            code: `import { createTernSecureNextJsHandler } from "@tern-secure/nextjs/admin";

export const { GET, POST } = createTernSecureNextJsHandler();`,
          },
        ],
      },
      {
        title: "Add the Provider and the Pages",
        text: (
          <>
            The provider keeps the session in cookies, so the server can read
            it. <code className={code}>ternUIUrl</code> is the script that draws
            the forms.
          </>
        ),
        code: [
          {
            title: "app/layout.tsx",
            lang: "tsx",
            code: `import { Suspense } from "react";
import { TernSecureProvider } from "@tern-secure/nextjs";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Suspense>
          <TernSecureProvider
            persistence="browserCookie"
            ternUIUrl="https://cdn.jsdelivr.net/npm/@tern-secure/auth@canary/dist/ternsecure.browser.js"
          >
            {children}
          </TernSecureProvider>
        </Suspense>
      </body>
    </html>
  );
}`,
          },
          {
            title: "app/sign-in/[[...sign-in]]/page.tsx",
            lang: "tsx",
            code: `import { SignIn } from "@tern-secure/nextjs";

export default function Page() {
  return <SignIn />;
}`,
          },
          {
            title: "app/sign-up/[[...sign-up]]/page.tsx",
            lang: "tsx",
            code: `import { SignUp } from "@tern-secure/nextjs";

export default function Page() {
  return <SignUp />;
}`,
          },
        ],
      },
      {
        title: "Read the User on the Server",
        text: (
          <>
            Add a user in the Firebase console, under Authentication. Then run{" "}
            <code className={code}>npm run dev</code>, open{" "}
            <code className={code}>http://localhost:3000</code>, and sign in.
            TernSecure asks a new user to verify their email address first.
          </>
        ),
        code: [
          {
            title: "app/page.tsx",
            lang: "tsx",
            code: `import { auth } from "@tern-secure/nextjs/server";

export default async function Page() {
  const { sessionClaims } = await auth();

  return <h1>Welcome, {sessionClaims?.email}</h1>;
}`,
          },
        ],
      },
    ],
  },
  howItWorks: {
    parts: [
      { title: "Browser", items: ["Sign-in form", "Session cookies"] },
      {
        title: "Your App, with TernSecure",
        items: ["Proxy", "Auth API route", "Your pages"],
      },
      {
        title: "Your Firebase Project",
        items: ["Users and passwords", "Tenants"],
      },
    ],
    links: ["Cookies on each request", "Checks the user"],
    steps: [
      "The user signs in with the form. Firebase checks the password and returns an ID token to the browser.",
      "The browser sends the token to the API route in your app. The route verifies it and sets the session cookies.",
      "On each request, the proxy checks the cookies before the page renders. Without a session, it opens your sign-in page.",
      <>
        Your page calls <code className={code}>auth()</code> and gets the user.
      </>,
    ],
  },
  goodToKnow: [
    {
      title: "It Is a Beta",
      text: "The canary version can change between releases. Pin the exact version in your package.json.",
    },
    {
      title: "Frameworks",
      text: "Next.js 15 and 16 with the App Router, and React 19. On Next.js 15, name the proxy file middleware.ts.",
    },
    {
      title: "Requirements",
      text: "Node.js 20 or later, and a Firebase project with a service account. The price and the limits of Firebase apply to your project.",
    },
    {
      title: "Organizations Need an Upgrade",
      text: "Firebase tenants are part of Google Cloud Identity Platform. Upgrade your Firebase project before you use them.",
    },
    {
      title: "Content Security Policy",
      text: "The sign-in and sign-up forms load from cdn.jsdelivr.net. If your app has a policy, allow this host.",
    },
    {
      title: "User Button After a Reload",
      text: (
        <>
          With cookie sessions, <code className={code}>UserButton</code> shows
          “Sign In” after the page reloads, even for a signed-in user. Until a
          fix is out, use <code className={code}>useAuth</code> and{" "}
          <Link className={link} href="/auth/guides/auth-state#sign-out">
            your own button
          </Link>
          .
        </>
      ),
    },
    {
      title: "Subdomains",
      text: (
        <>
          A session belongs to one host by default.{" "}
          <Link className={link} href="/auth/guides/cookies">
            Share it across subdomains
          </Link>
          .
        </>
      ),
    },
  ],
  npm: "https://www.npmjs.com/package/@tern-secure/nextjs",
  github: "https://github.com/TernSecure/auth",
};
