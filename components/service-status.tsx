import { Badge } from "@/components/ui/badge";

/** The status of a service, from `available` in `lib/products.ts`. */
export function ServiceStatus({ available }: { available: boolean }) {
  return available ? (
    <Badge>Beta</Badge>
  ) : (
    <Badge variant="secondary">Coming soon</Badge>
  );
}

/** For the menu and the footer: only marks what is not available yet. */
export function SoonBadge({
  available,
  className,
}: {
  available: boolean;
  className?: string;
}) {
  return available ? null : (
    <Badge variant="secondary" className={className}>
      Soon
    </Badge>
  );
}
