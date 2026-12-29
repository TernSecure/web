import { MessageSquare, Phone, Radio, Shield } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * The icon and the color of each service, by its `slug` in `lib/products.ts`.
 * Keep the icons the same as `icon` in `content/<slug>/meta.json`.
 */
const services = {
  auth: { icon: Shield, color: "text-service-auth" },
  realtime: { icon: Radio, color: "text-service-realtime" },
  chat: { icon: MessageSquare, color: "text-service-chat" },
  voice: { icon: Phone, color: "text-service-voice" },
};

export type ServiceSlug = keyof typeof services;

export function isService(slug: string): slug is ServiceSlug {
  return Object.hasOwn(services, slug);
}

/** Always next to the name of the service, so screen readers skip it. */
export function ServiceIcon({
  service,
  className,
}: {
  service: ServiceSlug;
  className?: string;
}) {
  const { icon: Icon, color } = services[service];
  return <Icon aria-hidden="true" className={cn("size-5", color, className)} />;
}
