import ReactMarkdown from "react-markdown";
import rehypeKatex from "rehype-katex";
import rehypeSlug from "rehype-slug";
import remarkDirective from "remark-directive";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";

import { MarkdownDocAside } from "@/components/doc/MarkdownDocAside";
import remarkDocDirectives from "@/lib/remark-doc-directives";

/** Markdown renderer for /daily/ reports: same look as blog posts, plus LaTeX math. */
export function DailyReportBody({ content }: { content: string }) {
  return (
    <div className="beguru-docs prose prose-zinc dark:prose-invert max-w-none [&_.katex-display]:overflow-x-auto [&_.katex-display]:overflow-y-hidden [&_.katex-display]:py-1">
      <ReactMarkdown
        remarkPlugins={[remarkGfm, remarkMath, remarkDirective, remarkDocDirectives]}
        rehypePlugins={[rehypeSlug, rehypeKatex]}
        components={{ aside: (props) => <MarkdownDocAside {...props} /> }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
