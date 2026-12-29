import { DocsLayout } from "fumadocs-ui/layouts/docs";
import { isService, ServiceIcon } from "@/components/service-icon";
import { DOCS_HOME } from "@/lib/hosts";
import { baseOptions } from "@/lib/layout.shared";
import { source } from "@/lib/source";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <DocsLayout
      {...baseOptions({ title: "TernSecure Docs", url: DOCS_HOME })}
      tree={source.pageTree}
      tabs={{
        // The product menu, with the color of each product
        transform(tab) {
          const slug = tab.url.split("/")[1];
          return isService(slug)
            ? { ...tab, icon: <ServiceIcon service={slug} className="size-full" /> }
            : tab;
        },
      }}
    >
      {children}
    </DocsLayout>
  );
}
