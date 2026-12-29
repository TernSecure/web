import {
  ArrowRightLeft,
  Grip,
  MicOff,
  Pause,
  Phone,
  PhoneOff,
  type LucideIcon,
} from "lucide-react";
import { ExamplePanel } from "@/components/service/example-panel";
import { Code } from "@/components/service/text";
import { Badge } from "@/components/ui/badge";

interface Control {
  label: string;
  /** The function of `useCall()` behind it */
  action: string;
  icon: LucideIcon;
}

const ringing: Control[] = [
  { label: "Answer", action: "answer()", icon: Phone },
  { label: "Reject", action: "reject()", icon: PhoneOff },
];

const talking: Control[] = [
  { label: "Mute", action: "mute()", icon: MicOff },
  { label: "Hold", action: "hold()", icon: Pause },
  { label: "Transfer", action: "transfer()", icon: ArrowRightLeft },
  { label: "Keypad", action: "sendDTMF()", icon: Grip },
  { label: "Hang Up", action: "hangUp()", icon: PhoneOff },
];

function Caller({
  name,
  number,
  state,
}: {
  name: string;
  number: string;
  state: string;
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div className="min-w-0">
        <p className="text-lg font-medium break-words">{name}</p>
        <p className="text-sm text-muted-foreground tabular-nums">{number}</p>
      </div>
      <Badge variant="secondary">{state}</Badge>
    </div>
  );
}

function Controls({ controls }: { controls: Control[] }) {
  return (
    <ul className="grid grid-cols-[repeat(auto-fit,minmax(7rem,1fr))] gap-2">
      {controls.map(({ label, action, icon: Icon }) => (
        <li
          key={label}
          className="flex flex-col items-center gap-1 rounded-md border bg-background px-2 py-3 text-center text-sm nth-5:col-span-full"
        >
          <Icon aria-hidden="true" className="mb-1 size-5" />
          <span className="font-medium">{label}</span>
          <Code>{action}</Code>
        </li>
      ))}
    </ul>
  );
}

/** A picture of a call panel, not a working one: nothing in it can be clicked. */
export function VoiceExample() {
  return (
    <div className="grid overflow-hidden rounded-lg border bg-card md:grid-cols-[2fr_3fr]">
      <ExamplePanel
        title="While It Rings"
        hook="useCall()"
        className="border-b md:border-r md:border-b-0"
      >
        <div className="flex flex-col gap-5 p-4">
          <Caller name="Sam Rivera" number="102" state="Ringing" />
          <Controls controls={ringing} />
        </div>
      </ExamplePanel>
      <ExamplePanel title="During the Call" hook="useCall()">
        <div className="flex flex-col gap-5 p-4">
          <Caller name="Sam Rivera" number="102" state="On Call" />
          <Controls controls={talking} />
        </div>
      </ExamplePanel>
      <p className="border-t px-4 py-3 text-sm text-muted-foreground md:col-span-2">
        Phone: registered <span className="sr-only">Data from </span>
        <span aria-hidden="true">· </span>
        <Code>useVoice()</Code>
      </p>
    </div>
  );
}
