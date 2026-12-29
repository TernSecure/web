import {
  CodeBlock as FumadocsCodeBlock,
  Pre,
  type CodeBlockProps,
} from "fumadocs-ui/components/codeblock";
import { highlight } from "fumadocs-core/highlight";
import { codeThemes } from "@/lib/code-theme";
import { cn } from "@/lib/utils";

/**
 * The code block of the whole site: Fumadocs' own, with a copy button and a
 * file name (`title`). MDX uses it through `mdx-components.tsx`.
 */
export function CodeFrame({ className, children, ...props }: CodeBlockProps) {
  return (
    <FumadocsCodeBlock
      {...props}
      keepBackground
      className={cn("[&_figcaption]:font-mono", className)}
    >
      <Pre>{children}</Pre>
    </FumadocsCodeBlock>
  );
}

/** For pages that are not MDX. The code is highlighted on the server. */
export async function CodeBlock({
  code,
  lang = "tsx",
  title,
}: {
  code: string;
  lang?: string;
  /** The file name */
  title: string;
}) {
  return highlight(code, {
    lang,
    themes: codeThemes,
    components: {
      pre: (props) => (
        <CodeFrame {...props} title={title} className="my-0" />
      ),
    },
  });
}
