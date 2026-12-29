import { Code, TextLink } from "@/components/service/text";
import type { ServiceContent } from "./types";

// From `packages/realtime` in kayp514/vogat and from TernSecure/realtime-server.
// Neither the package nor its docs are published: no install command, no links.
export const realtime: ServiceContent = {
  overview: {
    text: [
      "TernSecure Realtime keeps a live connection open for each signed-in user of your app. It shows who is online, away, or busy, and tells your app when the connection drops and comes back.",
      "TernSecure hosts the server. Your app decides who can connect. TernSecure Chat uses the same connection.",
    ],
    useWhen: [
      "You want to show who is online in a team, a workspace, or a support tool.",
      "You already sign users in, and your server must decide who gets access.",
      "You plan to use TernSecure Chat, which needs Realtime.",
    ],
  },
  features: [
    {
      title: "Presence",
      text: (
        <>
          <Code>usePresence()</Code> gives the status of the other users, and
          sets your own: online, away, busy, or do not disturb, with an
          optional message.
        </>
      ),
    },
    {
      title: "One Provider",
      text: (
        <>
          <Code>RealtimeProvider</Code> gets a token, opens the connection, and
          connects again when the network drops. <Code>onEvent</Code> tells your
          app about both.
        </>
      ),
    },
    {
      title: "Access Status",
      text: (
        <>
          <Code>useRealtimeStatus()</Code> tells you while a user gets access, and
          why it failed, so you can show it in your own design.
        </>
      ),
    },
    {
      title: "Your Server Gives Access",
      text: (
        <>
          <Code>createRealtimeTokenHandler()</Code> runs on your server. It
          gives a token only to the users you allow. The app secret never
          reaches the browser.
        </>
      ),
    },
    {
      title: "Encrypted Messages",
      text: "Messages between the browser and the Realtime server have their own encryption, on top of the secure connection.",
    },
    {
      title: "Separate Data",
      text: "Data is separate for each app, and for each tenant of an app. Users see only the people in their own tenant.",
    },
  ],
  quickStart: {
    before: (
      <>
        A preview of the setup, for a Next.js app that signs users in with{" "}
        <TextLink href="/auth">TernSecure Authentication</TextLink>.
      </>
    ),
    install: null,
    steps: [
      {
        title: "Add the Environment Variables",
        text: "TernSecure gives you the address and the app secret. You cannot create them yourself yet. Keep the secret on your server.",
        code: [
          {
            title: ".env.local",
            lang: "bash",
            code: `TERNSECURE_REALTIME_URL=https://realtime.example.com
TERNSECURE_REALTIME_SECRET=your-app-secret`,
          },
        ],
      },
      {
        title: "Add the Token Route",
        text: "Your server decides who the user is, and if they can connect. The name is what other users see.",
        code: [
          {
            title: "app/api/ternsecure-realtime/token/route.ts",
            lang: "ts",
            code: `import { auth } from "@tern-secure/nextjs/server";
import { createRealtimeTokenHandler } from "@tern-secure/realtime/nextjs/server";

export const POST = createRealtimeTokenHandler({
  serverUrl: process.env.TERNSECURE_REALTIME_URL,
  appSecret: process.env.TERNSECURE_REALTIME_SECRET,
  getIdentity: async () => {
    const { userId, sessionClaims } = await auth();
    if (!userId) return { status: "signed_out" };

    return {
      status: "allowed",
      userId,
      profile: { name: sessionClaims.name },
    };
  },
});`,
          },
        ],
      },
      {
        title: "Show Who Is Online",
        text: (
          <>
            <Code>usePresence()</Code> updates the list when someone connects or
            changes their status.
          </>
        ),
        code: [
          {
            title: "components/online-users.tsx",
            lang: "tsx",
            code: `"use client";

import { usePresence } from "@tern-secure/realtime/nextjs";

export function OnlineUsers() {
  const { presenceUpdates, updatePresence } = usePresence();

  return (
    <>
      <ul>
        {presenceUpdates.map(({ clientId, presence }) => (
          <li key={clientId}>
            {clientId}: {presence.status ?? "offline"}
          </li>
        ))}
      </ul>
      <button onClick={() => updatePresence("away")}>Set as Away</button>
    </>
  );
}`,
          },
        ],
      },
      {
        title: "Add the Provider",
        text: (
          <>
            Put <Code>RealtimeProvider</Code> around the parts of your app that
            use the connection. The fallback shows until the first token
            arrives.
          </>
        ),
        code: [
          {
            title: "app/team/page.tsx",
            lang: "tsx",
            code: `import { auth } from "@tern-secure/nextjs/server";
import { RealtimeProvider } from "@tern-secure/realtime/nextjs";
import { OnlineUsers } from "@/components/online-users";

export default async function TeamPage() {
  const { userId, redirectToSignIn } = await auth();

  if (!userId) return redirectToSignIn();

  return (
    <RealtimeProvider
      url={process.env.TERNSECURE_REALTIME_URL!}
      clientId={userId}
      fallback={<p>Connecting…</p>}
    >
      <OnlineUsers />
    </RealtimeProvider>
  );
}`,
          },
        ],
      },
    ],
  },
  howItWorks: {
    parts: [
      { title: "Browser", items: ["RealtimeProvider", "Your components"] },
      { title: "Your App’s Server", items: ["Token route", "App secret"] },
      { title: "TernSecure Realtime", items: ["Tokens", "Presence"] },
    ],
    links: ["Asks for a token", "Gets a token"],
    steps: [
      "The provider asks the token route in your app for a token.",
      "Your server checks who is signed in. It asks TernSecure for a token with the app secret, and sends the token to the browser.",
      "The browser connects directly to TernSecure Realtime with the token. The encryption keys are new and stay in memory.",
      "Other connected users of the same app and tenant see the new user.",
    ],
  },
  goodToKnow: [
    {
      title: "Tokens Work for 15 Minutes",
      text: "The provider gets a new token when it connects again. An open connection stays open after its token expires.",
    },
    {
      title: "A Closed Tab Can Look Online",
      text: "Someone who closes the tab or loses the network can stay online in the list, sometimes for an hour or more.",
    },
    {
      title: "Not End-to-End Encrypted",
      text: "Messages are encrypted between the browser and the Realtime server. The server can read them.",
    },
    {
      title: "No Events of Your Own Yet",
      text: (
        <>
          You cannot send your own events between users.{" "}
          <Code>useRealtimeClient()</Code> gives low-level access to the
          connection, for packages such as TernSecure Chat.
        </>
      ),
    },
    {
      title: "Requirements",
      text: "React 19. The token route is a standard POST handler, as in the Next.js App Router. You can use any sign-in that gives your server a user ID.",
    },
  ],
};
