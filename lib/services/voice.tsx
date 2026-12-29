import { Code, TextLink } from "@/components/service/text";
import { VoiceExample } from "@/components/service/voice-example";
import type { ServiceContent } from "./types";

// From `packages/voice` in kayp514/vogat. Neither the package nor its docs are
// published: no install command, no links.
export const voice: ServiceContent = {
  overview: {
    text: [
      "TernSecure Voice is a softphone for your web app. It registers with a SIP server, the system that connects the calls, and makes and receives calls in the browser.",
      "You bring the SIP server, and an account on it for each user. It must accept secure WebSocket connections and WebRTC sound. TernSecure does not provide phone numbers or a phone server.",
      "Voice gives you React hooks and no UI, so the phone looks like the rest of your app.",
    ],
    useWhen: [
      "You already have a SIP server, or a phone system that includes one.",
      "Your users need to call from your app, without a separate phone app.",
      "You want your own design, not a finished phone.",
    ],
  },
  example: {
    intro:
      "One way to design a call, with sample data. Voice gives you the number, the state of the call, and the functions behind each control. The name and the design are up to you.",
    content: <VoiceExample />,
  },
  features: [
    {
      title: "One Provider",
      text: (
        <>
          <Code>VoiceProvider</Code> connects to your SIP server and registers
          the user. <Code>onError</Code> gives your app each error to show.
        </>
      ),
    },
    {
      title: "Phone Status",
      text: (
        <>
          <Code>useVoice()</Code> tells you if the phone is connecting,
          registered, or disconnected.
        </>
      ),
    },
    {
      title: "Make and Receive Calls",
      text: (
        <>
          <Code>useCall()</Code> gives the number and the state of the current
          call, with <Code>makeCall()</Code>, <Code>answer()</Code>,{" "}
          <Code>reject()</Code>, and <Code>hangUp()</Code>.
        </>
      ),
    },
    {
      title: "Mute and Hold",
      text: (
        <>
          <Code>mute()</Code> stops your microphone. <Code>hold()</Code> puts the
          call on hold. <Code>unmute()</Code> and <Code>resume()</Code> undo
          them.
        </>
      ),
    },
    {
      title: "Transfer",
      text: (
        <>
          <Code>transfer()</Code> sends the other person to another SIP address,
          such as <Code>sip:103@sip.example.com</Code>, without asking first.
        </>
      ),
    },
    {
      title: "Keypad Tones",
      text: (
        <>
          <Code>sendDTMF()</Code> sends a key, for menus such as “press 1”. It
          uses SIP INFO messages, which your server must support.
        </>
      ),
    },
  ],
  quickStart: {
    before: (
      <>
        A preview of the setup, for a Next.js app that signs users in with{" "}
        <TextLink href="/auth">TernSecure Authentication</TextLink>. You also need
        a SIP server that accepts secure WebSocket connections, and an account on
        it for each user.
      </>
    ),
    install: null,
    steps: [
      {
        title: "Send the Credentials From Your Server",
        text: (
          <>
            Never write a SIP password in your code. This route gives the
            signed-in user their own account. <Code>getSipAccount()</Code> is a
            function you write: it reads the account from where you keep it.
          </>
        ),
        code: [
          {
            title: "app/api/voice/credentials/route.ts",
            lang: "ts",
            code: `import { auth } from "@tern-secure/nextjs/server";
import type { SIPConfig } from "@tern-secure/voice/nextjs";
import { getSipAccount } from "@/lib/sip-accounts";

export async function GET() {
  const { userId } = await auth();
  if (!userId) return new Response("Signed out", { status: 401 });

  const account = await getSipAccount(userId);
  if (!account) return new Response("No SIP account", { status: 404 });

  // The browser connects to wss://sip.example.com:7443/ws
  const config: SIPConfig = {
    username: account.username,
    password: account.password,
    server: "sip.example.com",
    port: 7443,
    protocol: "tls",
    socket: "wss",
  };

  return Response.json(config, { headers: { "Cache-Control": "no-store" } });
}`,
          },
        ],
      },
      {
        title: "Add the Provider",
        text: (
          <>
            <Code>VoiceProvider</Code> asks for the credentials, connects, and
            registers when it first shows. The browser also asks for the microphone
            then. If there are no credentials, return <Code>null</Code>.
          </>
        ),
        code: [
          {
            title: "components/phone.tsx",
            lang: "tsx",
            code: `"use client";

import { useState } from "react";
import { VoiceProvider } from "@tern-secure/voice/nextjs";
import { CallPanel } from "@/components/call-panel";

async function getCredentials() {
  const response = await fetch("/api/voice/credentials");
  return response.ok ? response.json() : null;
}

export function Phone() {
  const [error, setError] = useState("");

  return (
    <VoiceProvider
      getCredentials={getCredentials}
      onError={({ title, description }) => setError(\`\${title}: \${description}\`)}
    >
      <CallPanel />
      <p role="alert">{error}</p>
    </VoiceProvider>
  );
}`,
          },
        ],
      },
      {
        title: "Show the Status and Call",
        text: (
          <>
            An incoming call is <Code>establishing</Code> until someone answers.
            Show <Code>{"<Phone />"}</Code> on any page for signed-in users.
          </>
        ),
        code: [
          {
            title: "components/call-panel.tsx",
            lang: "tsx",
            code: `"use client";

import { useCall, useVoice } from "@tern-secure/voice/nextjs";

export function CallPanel() {
  const { sipStatus, isRegistered } = useVoice();
  const { isCallActive, activeNumber, callType, callState, makeCall, answer, reject, hangUp } =
    useCall();

  const isRinging = callType === "incoming" && callState === "establishing";

  function call(formData: FormData) {
    makeCall(String(formData.get("number")).trim());
  }

  return (
    <section aria-label="Phone">
      <p role="status">
        {isCallActive ? \`\${activeNumber}: \${callState}\` : \`Phone: \${sipStatus}\`}
      </p>
      {!isCallActive ? (
        <form action={call}>
          <label>
            Number <input name="number" type="tel" autoComplete="off" required />
          </label>
          <button disabled={!isRegistered}>Call</button>
        </form>
      ) : isRinging ? (
        <>
          <button onClick={answer}>Answer</button>
          <button onClick={reject}>Reject</button>
        </>
      ) : (
        <button onClick={hangUp}>Hang Up</button>
      )}
    </section>
  );
}`,
          },
        ],
      },
    ],
  },
  howItWorks: {
    parts: [
      { title: "Your Components", items: ["useVoice()", "useCall()"] },
      { title: "VoiceProvider", items: ["SIP credentials", "Microphone"] },
      { title: "Your SIP Server", items: ["Registration", "Calls"] },
    ],
    links: ["Status and calls", "Secure WebSocket"],
    steps: [
      "The provider calls your function, which gets the SIP credentials of the signed-in user from your server.",
      "The browser connects directly to your SIP server and registers. Now the server can send calls to it.",
      "makeCall() asks your SIP server to call a number. Your server decides which numbers work.",
      "The sound of the call uses WebRTC. Voice plays it, and your components show the state of the call.",
    ],
  },
  goodToKnow: [
    {
      title: "The Browser Has the Password",
      text: "Signed-in users can find their own SIP password in the browser. Give each user their own account, and limit on your server what it can call.",
    },
    {
      title: "Reload After a Lost Connection",
      text: "Voice does not connect again by itself yet. Reload the page after the connection drops. Reload it after sign-out too, or the phone stays registered.",
    },
    {
      title: "A Wrong Password Can Look Registered",
      text: (
        <>
          <Code>useVoice()</Code> can say that the phone is registered when your
          server refused the password. Check a new account with a test call.
        </>
      ),
    },
    {
      title: "One Call at a Time",
      text: "A second caller gets a busy signal. When a call you make is refused, it ends without a reason.",
    },
    {
      title: "Outside Services",
      text: "To set up calls, the browser asks api.ipify.org for its public IP address, and uses a Google STUN server. You cannot change them yet.",
    },
    {
      title: "Details in the Console",
      text: "Voice writes its SIP messages to the browser console, with the numbers of the calls. You cannot turn this off yet.",
    },
    {
      title: "Requirements",
      text: (
        <>
          React 19, a page on HTTPS, and permission to use the microphone. The
          address of your SIP server must end in <Code>/ws</Code>.
        </>
      ),
    },
  ],
};
