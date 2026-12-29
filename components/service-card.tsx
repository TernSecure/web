import Link from "next/link";
import { ServiceIcon } from "@/components/service-icon";
import { ServiceStatus } from "@/components/service-status";
import {
  Card,
  CardAction,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { Product } from "@/lib/products";

/** The link covers the whole card. */
export function ServiceCard({
  product: { slug, fullName, summary, available },
}: {
  product: Product;
}) {
  return (
    <Card className="relative h-full transition-colors focus-within:border-ring hover:bg-accent">
      <CardHeader>
        <CardTitle className="flex items-center gap-2.5 text-lg">
          <ServiceIcon service={slug} />
          <h3>
            <Link
              href={`/${slug}`}
              className="outline-none after:absolute after:inset-0 after:rounded-lg focus-visible:after:ring-2 focus-visible:after:ring-ring"
            >
              {fullName}
            </Link>
          </h3>
        </CardTitle>
        <CardAction>
          <ServiceStatus available={available} />
        </CardAction>
        <CardDescription className="col-span-full">{summary}</CardDescription>
      </CardHeader>
    </Card>
  );
}
