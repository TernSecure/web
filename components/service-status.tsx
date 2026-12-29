import { Badge } from "@/components/ui/badge";

/** The status of a service, from `available` in `lib/products.ts`. */
export function ServiceStatus({ available }: { available: boolean }) {
  return available ? (
    <Badge>Beta</Badge>
  ) : (
    <Badge variant="secondary">Coming soon</Badge>
  );
}
