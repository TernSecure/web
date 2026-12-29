import { ArrowDown, Check } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ServiceCard } from "@/components/service-card";
import { ServiceIcon } from "@/components/service-icon";
import { ServiceStatus } from "@/components/service-status";
import { HowItWorks } from "@/components/service/how-it-works";
import { QuickStart } from "@/components/service/quick-start";
import { FactList, Section } from "@/components/service/section";
import { SiteLayout } from "@/components/site-layout";
import { Button } from "@/components/ui/button";
import { SITE_URL } from "@/lib/hosts";
import { getProduct, products } from "@/lib/products";
import { serviceContent } from "@/lib/services";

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
  const {
    overview,
    example,
    features,
    quickStart,
    howItWorks,
    goodToKnow,
    npm,
    github,
  } = serviceContent[slug] ?? {};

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
          {quickStart || docs ? (
            <div className="flex flex-wrap gap-3">
              {quickStart ? (
                <Button size="lg" asChild>
                  <a href="#quick-start">
                    {available ? "Get Started" : "See the Preview"}
                    <ArrowDown aria-hidden="true" />
                  </a>
                </Button>
              ) : null}
              {docs ? (
                <Button size="lg" variant="outline" asChild>
                  <Link href={docs}>Read the Docs</Link>
                </Button>
              ) : null}
            </div>
          ) : null}
        </div>
      </div>

      {overview ? (
        <Section id="overview" title="Overview">
          <div className="grid gap-10 lg:grid-cols-2">
            <div className="flex flex-col gap-4 text-lg leading-relaxed text-pretty text-muted-foreground">
              {overview.text.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
            <div>
              <h3 className="mb-3 font-semibold">Use It When</h3>
              <ul className="flex flex-col gap-3">
                {overview.useWhen.map((reason) => (
                  <li key={reason} className="flex gap-3">
                    <Check aria-hidden="true" className="mt-1 size-4 shrink-0" />
                    <span className="leading-relaxed text-muted-foreground">
                      {reason}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Section>
      ) : null}

      {example ? (
        <Section id="example" title="Example" intro={example.intro}>
          {example.content}
        </Section>
      ) : null}

      {features ? (
        <Section id="features" title="Features">
          <FactList facts={features} />
        </Section>
      ) : null}

      {quickStart ? (
        <QuickStart available={available} quickStart={quickStart} />
      ) : null}

      {howItWorks ? <HowItWorks {...howItWorks} /> : null}

      {goodToKnow ? (
        <Section id="good-to-know" title="Good to Know">
          <FactList facts={goodToKnow} />
        </Section>
      ) : null}

      <Section id="related" title="Related Services">
        <ul className="grid gap-4 md:grid-cols-3">
          {products
            .filter((other) => other.slug !== slug)
            .map((other) => (
              <li key={other.slug}>
                <ServiceCard product={other} />
              </li>
            ))}
        </ul>
        {docs || github || (available && npm) ? (
          <div className="mt-8 flex flex-wrap gap-3">
            {docs ? (
              <Button variant="outline" asChild>
                <Link href={docs}>{fullName} Docs</Link>
              </Button>
            ) : null}
            {available && npm ? (
              <Button variant="outline" asChild>
                <a href={npm}>npm</a>
              </Button>
            ) : null}
            {github ? (
              <Button variant="outline" asChild>
                <a href={github}>GitHub</a>
              </Button>
            ) : null}
          </div>
        ) : null}
      </Section>
    </SiteLayout>
  );
}
