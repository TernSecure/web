import type { ReactNode } from "react";
import { Code } from "@/components/service/text";
import { Badge } from "@/components/ui/badge";
import { Bubble, BubbleContent } from "@/components/ui/bubble";
import {
  Message,
  MessageContent,
  MessageFooter,
  MessageHeader,
} from "@/components/ui/message";
import { cn } from "@/lib/utils";

const rooms = [
  { name: "Launch Team", last: "You: I checked it. It looks good.", unread: 0 },
  { name: "Sam Rivera", last: "Can we talk tomorrow?", unread: 2 },
  { name: "Support", last: "You: Thank you!", unread: 0 },
];

// The first room is open. `mine` is a message of the signed-in user.
const messages = [
  { from: "Maya", body: "The page is ready. Can someone check it on a phone?" },
  { from: "Leo", body: "I can do it this afternoon." },
  { mine: true, body: "I checked it. It looks good.", state: "Read" },
  { mine: true, body: "I will publish it at noon.", state: "Sending…" },
];

function Panel({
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

/** A picture of a chat, not a working one: nothing in it can be clicked. */
export function ChatExample() {
  return (
    <div className="grid overflow-hidden rounded-lg border bg-card md:grid-cols-[2fr_3fr]">
      <Panel
        title="Rooms"
        hook="useRooms()"
        className="border-b md:border-r md:border-b-0"
      >
        <ul className="flex flex-col gap-1 p-2">
          {rooms.map(({ name, last, unread }, index) => (
            <li
              key={name}
              className={cn(
                "flex items-center gap-3 rounded-md px-3 py-2",
                index === 0 && "bg-muted"
              )}
            >
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">{name}</p>
                <p className="truncate text-sm text-muted-foreground">{last}</p>
              </div>
              {unread > 0 ? (
                <Badge className="tabular-nums">
                  {unread}
                  <span className="sr-only"> unread</span>
                </Badge>
              ) : null}
            </li>
          ))}
        </ul>
      </Panel>
      <Panel title={rooms[0].name} hook="useRoom()">
        <ol className="flex flex-col gap-5 p-4">
          {messages.map(({ from, mine, body, state }) => (
            <li key={body}>
              <Message align={mine ? "end" : "start"}>
                <MessageContent className="gap-1">
                  <MessageHeader className={mine ? "sr-only" : undefined}>
                    {from ?? "You"}
                  </MessageHeader>
                  <Bubble variant={mine ? "default" : "muted"}>
                    <BubbleContent>{body}</BubbleContent>
                  </Bubble>
                  {state ? <MessageFooter>{state}</MessageFooter> : null}
                </MessageContent>
              </Message>
            </li>
          ))}
        </ol>
        <p className="mt-auto px-7 pb-4 text-sm text-muted-foreground">
          Leo is typing…
        </p>
      </Panel>
    </div>
  );
}
