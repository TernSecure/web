import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  DocsBody,
  DocsDescription,
  DocsPage,
  DocsTitle,
  PageLastUpdate,
} from "fumadocs-ui/layouts/docs/page";
import { createRelativeLink } from "fumadocs-ui/mdx";
import { DOCS_URL } from "@/lib/hosts";
import { getLastEdit } from "@/lib/last-edit";
import { source } from "@/lib/source";
import { getMDXComponents } from "@/mdx-components";

// This route matches every address that no other route does. The pages are all
// known at build time, so anything else is a 404.
export const dynamicParams = false;

export default async function Page(props: PageProps<"/[...slug]">) {
  const { slug } = await props.params;
  const page = source.getPage(slug);
  if (!page) notFound();

  const lastEdit = await getLastEdit(page.path);
  const MDX = page.data.body;

  return (
    <DocsPage
      breadcrumb={{ enabled: false }}
      toc={page.data.toc}
      full={page.data.full}
      footer={{ enabled: false }}
    >
      <DocsTitle>{page.data.title}</DocsTitle>
      <DocsDescription>{page.data.description}</DocsDescription>
      <DocsBody>
        <MDX
          components={getMDXComponents({
            // this allows you to link to other pages with relative file paths
            a: createRelativeLink(source, page),
          })}
        />
      </DocsBody>
      {lastEdit && <PageLastUpdate date={lastEdit} />}
    </DocsPage>
  );
}

export function generateStaticParams() {
  return source.generateParams();
}

export async function generateMetadata(
  props: PageProps<"/[...slug]">
): Promise<Metadata> {
  const { slug } = await props.params;
  const page = source.getPage(slug);
  if (!page) notFound();

  return {
    title: page.data.title,
    description: page.data.description,
    alternates: { canonical: `${DOCS_URL}${page.url}` },
  };
}
