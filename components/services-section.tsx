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
import { products } from "@/lib/products";

export function ServicesSection() {
  return (
    <section aria-labelledby="services" className="pb-16 md:pb-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h2 id="services" className="sr-only">
          Services
        </h2>
        <ul className="mx-auto grid max-w-5xl gap-4 sm:grid-cols-2">
          {products.map(({ slug, fullName, summary, available }) => (
            <li key={slug}>
              {/* The link covers the whole card */}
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
                  <CardDescription className="col-span-full">
                    {summary}
                  </CardDescription>
                </CardHeader>
              </Card>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
