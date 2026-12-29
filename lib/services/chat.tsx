import { ChatExample } from "@/components/service/chat-example";
import { Code, TextLink } from "@/components/service/text";
import type { ServiceContent } from "./types";

// From `packages/chat` in kayp514/vogat and from TernSecure/realtime-server.
// Neither the package nor its docs are published: no install command, no links.
export const chat: ServiceContent = {
  overview: {
    text: [
      "TernSecure Chat adds one-to-one and group chat to your app: rooms, messages, read receipts, and typing. TernSecure hosts the service and stores the messages.",
      "It gives you React hooks and no UI, so the chat looks like the rest of your app.",
      <>
        Chat needs <TextLink href="/realtime">TernSecure Realtime</TextLink>.
        Realtime connects each signed-in user, and Chat uses that connection.
      </>,
    ],
    useWhen: [
      "Your users need to talk to each other inside your app.",
      "You want your own design, not a finished chat window.",
      "You use TernSecure Realtime, or plan to.",
    ],
  },
  example: {
    intro:
      "One way to design it, with sample data. Chat gives you the rooms, the messages, and who is typing. Everything you see is up to you.",
    content: <ChatExample />,
  },
  features: [
    {
      title: "Rooms",
      text: (
        <>
          <Code>useRooms()</Code> gives the rooms of the user, latest activity
          first, with the last message, the unread count, and favorites.
        </>
      ),
    },
    {
      title: "Messages",
      text: (
        <>
          <Code>useRoom()</Code> gives the messages of one room and keeps them up
          to date. Users can edit and delete their own messages.
        </>
      ),
    },
    {
      title: "One-to-One and Groups",
      text: (
        <>
          <Code>useCreateRoom()</Code> opens the room of two people, always the
          same one, or creates a group. The owner of a group adds and removes
          people.
        </>
      ),
    },
    {
      title: "Read Receipts",
      text: "Each member has the time up to which they have read and received messages. An open room is marked as read only while the page is visible.",
    },
    {
      title: "Typing",
      text: (
        <>
          Call <Code>setTyping()</Code> on every key press. The hook limits what
          it sends, and tells the other members who is typing.
        </>
      ),
    },
    {
      title: "Sending Offline",
      text: (
        <>
          A message written offline waits in <Code>pending</Code>. It is sent
          when the connection returns, and stored only once.
        </>
      ),
    },
  ],
  quickStart: {
    before: (
      <>
        A preview of the setup, for a Next.js app that already has the
        environment variables and the token route of{" "}
        <TextLink href="/realtime">TernSecure Realtime</TextLink>.
      </>
    ),
    install: null,
    steps: [
      {
        title: "Add the Two Providers",
        text: (
          <>
            <Code>RealtimeProvider</Code> opens the connection.{" "}
            <Code>ChatProvider</Code> goes inside it and uses that connection. It
            has no settings.
          </>
        ),
        code: [
          {
            title: "app/chat/page.tsx",
            lang: "tsx",
            code: `import { auth } from "@tern-secure/nextjs/server";
import { ChatProvider } from "@tern-secure/chat/nextjs";
import { RealtimeProvider } from "@tern-secure/realtime/nextjs";
import { Chat } from "@/components/chat";

export default async function ChatPage() {
  const { userId, redirectToSignIn } = await auth();

  if (!userId) return redirectToSignIn();

  return (
    <RealtimeProvider
      url={process.env.TERNSECURE_REALTIME_URL!}
      clientId={userId}
      fallback={<p>Connecting…</p>}
    >
      <ChatProvider>
        <Chat userId={userId} />
      </ChatProvider>
    </RealtimeProvider>
  );
}`,
          },
        ],
      },
      {
        title: "List the Rooms",
        text: (
          <>
            <Code>openDirect()</Code> starts a chat with another user of your
            app. The form asks for a user ID to keep the sample short. In your
            app, let people choose a name.
          </>
        ),
        code: [
          {
            title: "components/chat.tsx",
            lang: "tsx",
            code: `"use client";

import { useState } from "react";
import { useCreateRoom, useRooms, type MyRoom } from "@tern-secure/chat/nextjs";
import { Conversation } from "@/components/conversation";

export function Chat({ userId }: { userId: string }) {
  const { rooms } = useRooms();
  const { openDirect } = useCreateRoom();
  const [roomId, setRoomId] = useState<string | null>(null);
  const [error, setError] = useState("");

  async function startChat(formData: FormData) {
    try {
      const room = await openDirect(String(formData.get("userId")));
      setRoomId(room.id);
      setError("");
    } catch {
      setError("The chat did not open. Check the user ID and try again.");
    }
  }

  // A group can have a title. A one-to-one room has the name of the other person.
  function nameOf(room: MyRoom) {
    const others = room.members.filter((member) => member.userId !== userId);
    return room.title ?? others.map((member) => member.name ?? member.userId).join(", ");
  }

  return (
    <>
      <form action={startChat}>
        <label>
          User ID <input name="userId" autoComplete="off" required />
        </label>
        <button>Start Chat</button>
        <p role="alert">{error}</p>
      </form>
      <ul>
        {rooms.map((room) => (
          <li key={room.id}>
            <button onClick={() => setRoomId(room.id)}>
              {nameOf(room)} ({room.unreadCount} unread)
            </button>
          </li>
        ))}
      </ul>
      {roomId ? (
        <Conversation key={roomId} roomId={roomId} userId={userId} />
      ) : null}
    </>
  );
}`,
          },
        ],
      },
      {
        title: "Show One Conversation",
        text: (
          <>
            Show <Code>pending</Code> after <Code>messages</Code>: these are the
            messages that the server does not have yet.
          </>
        ),
        code: [
          {
            title: "components/conversation.tsx",
            lang: "tsx",
            code: `"use client";

import { useRoom } from "@tern-secure/chat/nextjs";

export function Conversation({ roomId, userId }: { roomId: string; userId: string }) {
  const { room, messages, pending, typingUserIds, send, retry, setTyping } = useRoom(roomId);

  const nameOf = (id: string | null) =>
    room?.members.find((member) => member.userId === id)?.name ?? id;

  const isRead = (createdAt: string) =>
    room?.members.some(
      (member) => member.userId !== userId && (member.lastReadAt ?? "") >= createdAt
    );

  function sendMessage(formData: FormData) {
    const body = String(formData.get("body")).trim();
    if (body) send(body);
  }

  return (
    <section aria-label="Conversation">
      <ol>
        {messages.map((message) => (
          <li key={message.id}>
            {nameOf(message.senderId)}: {message.body}
            {message.senderId === userId && isRead(message.createdAt) ? " (read)" : null}
          </li>
        ))}
        {pending.map((message) => (
          <li key={message.clientMessageId}>
            {message.body}{" "}
            {message.status === "failed" ? (
              <button onClick={() => retry(message.clientMessageId)}>Try Again</button>
            ) : (
              "(sending…)"
            )}
          </li>
        ))}
      </ol>
      <p aria-live="polite">
        {typingUserIds.length > 0 ? \`\${typingUserIds.map(nameOf).join(", ")}: typing…\` : null}
      </p>
      <form action={sendMessage}>
        <label>
          Message{" "}
          <input
            name="body"
            autoComplete="off"
            onChange={(event) => setTyping(event.target.value !== "")}
          />
        </label>
        <button>Send</button>
      </form>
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
      {
        title: "Your Components",
        items: ["useRooms()", "useRoom()", "useCreateRoom()"],
      },
      { title: "The Two Providers", items: ["ChatProvider", "RealtimeProvider"] },
      { title: "TernSecure Realtime", items: ["Rooms", "Stored messages"] },
    ],
    links: ["Read and send", "One connection"],
    steps: [
      "RealtimeProvider gets a token from your server and connects the signed-in user.",
      "ChatProvider loads the rooms and messages when a component first uses one of its hooks.",
      "A new message shows at once as pending. The server stores it and sends it to the other members who are connected.",
      "After a lost connection, Chat sends the waiting messages and loads the rooms and the open conversation again.",
    ],
  },
  goodToKnow: [
    {
      title: "A Reload Loses Unsent Messages",
      text: "Messages that wait for the connection are only in the memory of the page. They are lost if the user reloads or closes it first.",
    },
    {
      title: "Text Only",
      text: "Files and images cannot be sent yet. A message has up to 8,000 characters, and a group up to 100 people.",
    },
    {
      title: "Not End-to-End Encrypted",
      text: "Messages are encrypted between the browser and the server. The server can read them, and stores them in a form it can read.",
    },
    {
      title: "Anyone Can Write to Anyone",
      text: "Users can start a room with any user ID in their tenant, and Chat does not check that the user exists. Show only the people they should reach.",
    },
    {
      title: "Names Come From Your Server",
      text: (
        <>
          Chat shows the name from <Code>profile</Code> in the Realtime token
          route. Someone who has not connected yet has only a user ID.
        </>
      ),
    },
    {
      title: "Requirements",
      text: "React 19, and TernSecure Realtime with its token route.",
    },
  ],
};
