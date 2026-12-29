import { ServiceIcon } from "@/components/service-icon";
import { products, type ProductSlug } from "@/lib/products";
import { cn } from "@/lib/utils";

const unpublished = products
  .filter(({ available }) => !available)
  .map(({ fullName }) => fullName);

const facts = [
  {
    title: "Your Sign-In Decides Who the User Is",
    text: "Authentication tells your server who is signed in. Your server then decides who can open a live connection or make a call.",
  },
  {
    title: "Chat Is Built on Realtime",
    text: "Messages, read receipts, and typing use the connection that Realtime keeps open. Add Realtime alone if you only need to show who is online.",
  },
  {
    title: "Voice Uses Your Phone Server",
    text: "Voice connects the browser to your SIP server. Your server gives each signed-in user their own SIP account.",
  },
];

function Block({
  service,
  name,
  text,
  className,
}: {
  service: ProductSlug;
  name: string;
  text: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col justify-center gap-1 rounded-lg border bg-card p-4",
        className
      )}
    >
      <p className="flex items-center gap-2 font-medium">
        <ServiceIcon service={service} />
        {name}
      </p>
      <p className="text-sm text-muted-foreground">{text}</p>
    </div>
  );
}

export function TogetherSection() {
  return (
    <section
      aria-labelledby="together"
      className="border-t bg-muted/30 py-16 md:py-20"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <h2
            id="together"
            className="mb-4 text-3xl font-semibold tracking-tight text-balance sm:text-4xl"
          >
            How They Work Together
          </h2>
          <p className="mb-10 max-w-2xl text-lg leading-relaxed text-pretty text-muted-foreground">
            Use one service or combine them.
            {unpublished.length > 0
              ? ` Not on npm yet: ${new Intl.ListFormat("en").format(unpublished)}.`
              : null}
          </p>
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <figure>
              <div className="grid grid-cols-2 gap-2">
                <Block service="chat" name="Chat" text="Rooms and messages" />
                <Block
                  service="voice"
                  name="Voice"
                  text="Calls in the browser"
                  className="row-span-2"
                />
                <Block
                  service="realtime"
                  name="Realtime"
                  text="The live connection"
                />
                <Block
                  service="auth"
                  name="Authentication"
                  text="Who the user is"
                  className="col-span-2"
                />
              </div>
              <figcaption className="mt-3 text-sm text-muted-foreground">
                Each block stands on the one below it.
              </figcaption>
            </figure>
            <ul className="flex flex-col gap-6">
              {facts.map(({ title, text }) => (
                <li key={title}>
                  <h3 className="mb-1 font-semibold">{title}</h3>
                  <p className="leading-relaxed text-pretty text-muted-foreground">
                    {text}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
