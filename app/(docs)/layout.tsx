import { DocsLayout } from "fumadocs-ui/layouts/docs";
import { ServiceIcon } from "@/components/service-icon";
import { DOCS_HOME } from "@/lib/hosts";
import { baseOptions } from "@/lib/layout.shared";
import { getProduct } from "@/lib/products";
import { source } from "@/lib/source";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <DocsLayout
      {...baseOptions({ title: "TernSecure Docs", url: DOCS_HOME })}
      tree={source.pageTree}
      tabs={{
        // The product menu, with the color and the status of each product
        transform(tab) {
          const product = getProduct(tab.url.split("/")[1]);
          if (!product) return tab;
          return {
            ...tab,
            icon: <ServiceIcon service={product.slug} className="size-full" />,
            description: product.available ? tab.description : "Coming soon",
          };
        },
      }}
    >
      {children}
    </DocsLayout>
  );
}
