import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ServiceIcon } from "@/components/service-icon";
import { ServiceStatus } from "@/components/service-status";
import { SiteLayout } from "@/components/site-layout";
import { Button } from "@/components/ui/button";
import { SITE_URL } from "@/lib/hosts";
import { getProduct, products } from "@/lib/products";

// `proxy.ts` serves this page at `/<slug>`
export const dynamicParams = false;

export function generateStaticParams() {
  return products.map(({ slug }) => ({ slug }));
}

export async function generateMetadata(
  props: PageProps<"/services/[slug]">
): Promise<Metadata> {
  const product = getProduct((await props.params).slug);
  if (!product) notFound();

  return {
    title: `TernSecure ${product.fullName}`,
    description: product.summary,
    alternates: { canonical: `${SITE_URL}/${product.slug}` },
  };
}

export default async function ServicePage(
  props: PageProps<"/services/[slug]">
) {
  const product = getProduct((await props.params).slug);
  if (!product) notFound();
  const { slug, fullName, summary, available, docs } = product;

  return (
    <SiteLayout current={slug}>
      <div className="container mx-auto px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <div className="mx-auto flex max-w-5xl flex-col items-start gap-6">
          <ServiceIcon service={slug} className="size-8" />
          <div className="flex flex-wrap items-center gap-4">
            <h1 className="text-4xl font-semibold tracking-tighter sm:text-5xl">
              {fullName}
            </h1>
            <ServiceStatus available={available} />
          </div>
          <p className="max-w-2xl text-lg leading-relaxed text-pretty text-muted-foreground">
            {summary}
            {available ? null : " It is not on npm yet."}
          </p>
          {docs ? (
            <Button size="lg" asChild>
              <Link href={docs}>Read the Docs</Link>
            </Button>
          ) : (
            <Button size="lg" variant="outline" asChild>
              <Link href="/">See All Services</Link>
            </Button>
          )}
        </div>
      </div>
    </SiteLayout>
  );
}
