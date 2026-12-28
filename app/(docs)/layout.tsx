import { DocsLayout } from "fumadocs-ui/layouts/docs";
import { DOCS_HOME } from "@/lib/hosts";
import { baseOptions } from "@/lib/layout.shared";
import { source } from "@/lib/source";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <DocsLayout
      {...baseOptions({ title: "TernSecure Docs", url: DOCS_HOME })}
      tree={source.pageTree}
    >
      {children}
    </DocsLayout>
  );
}
