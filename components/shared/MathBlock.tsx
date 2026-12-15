import katex from "katex";

export default function MathBlock({ tex, inline = false, label }: { tex: string; inline?: boolean; label?: string }) {
  const html = katex.renderToString(tex, { displayMode: !inline, throwOnError: false, output: "htmlAndMathml" });
  const Tag = inline ? "span" : "div";
  return <Tag role="math" aria-label={label ?? tex} dangerouslySetInnerHTML={{ __html: html }} />;
}
