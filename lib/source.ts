import { type InferPageType, loader } from "fumadocs-core/source";
import { lucideIconsPlugin } from "fumadocs-core/source/lucide-icons";
import { metaSchema, pageSchema } from "fumadocs-core/source/schema";
import { applyMdxPreset } from "fumadocs-mdx/config";
import { defineDocs } from "fumadocs-mdx/macro";
import { z } from "zod";
import { codeThemes } from "@/lib/code-theme";

const docs = defineDocs({
  dir: "content",
  docs: {
    // `_partial` holds text shared by several pages, not pages
    files: ["**/*.mdx", "!_partial/**"],
    async: false,
    mdxOptions: applyMdxPreset({
      rehypeCodeOptions: { themes: codeThemes },
    }),
    schema: pageSchema.extend({
      title: z.string(),
      /** A shorter title for the sidebar */
      sidebarTitle: z.string().optional(),
    }),
  },
  meta: { schema: metaSchema },
});

export const source = loader({
  baseUrl: "/",
  source: docs.toFumadocsSource(),
  plugins: [lucideIconsPlugin()],
  pageTree: {
    transformers: [
      {
        file(node, filePath) {
          const file = filePath ? this.storage.read(filePath) : undefined;
          if (file?.format !== "page") return node;
          const { sidebarTitle } = file.data as { sidebarTitle?: string };
          return sidebarTitle ? { ...node, name: sidebarTitle } : node;
        },
      },
    ],
  },
});

export type DocsPage = InferPageType<typeof source>;

export async function getLLMText(page: DocsPage) {
  const processed = await page.data.getText("processed");

  return `# ${page.data.title}

${processed}`;
}
