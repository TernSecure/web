import type { Metadata } from "next";
import { Card, Cards } from "fumadocs-ui/components/card";
import { HomeLayout } from "fumadocs-ui/layouts/home";
import { ServiceIcon } from "@/components/service-icon";
import { DOCS_HOME, DOCS_URL } from "@/lib/hosts";
import { baseOptions } from "@/lib/layout.shared";
import { products } from "@/lib/products";

export const metadata: Metadata = {
  title: "TernSecure Docs",
  description: "Documentation for every TernSecure product.",
  alternates: { canonical: DOCS_URL },
};

export default function DocsHomePage() {
  return (
    <HomeLayout {...baseOptions({ title: "TernSecure Docs", url: DOCS_HOME })}>
      <div className="container mx-auto max-w-4xl flex-1 px-4 py-16">
        <h1 className="mb-3 text-3xl font-semibold tracking-tight sm:text-4xl">
          TernSecure Docs
        </h1>
        <p className="mb-10 text-lg text-muted-foreground">
          Choose a product to read its documentation.
        </p>
        {/* The cards have h3 titles */}
        <h2 className="sr-only">Products</h2>
        <Cards>
          {products.map(({ slug, name, description, available }) => (
            <Card
              key={slug}
              href={`/${slug}`}
              icon={<ServiceIcon service={slug} />}
              title={available ? name : `${name} (coming soon)`}
              description={description}
            />
          ))}
        </Cards>
      </div>
    </HomeLayout>
  );
}
