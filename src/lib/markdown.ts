import type { Nodes, Root } from "mdast";
import { remark } from "remark";
import remarkGfm from "remark-gfm";

export type Section = { id: string; title: string };

const SUMMARY_LENGTH = 240;

function textOf(node: Nodes): string {
  if ("value" in node) return node.value;
  if ("children" in node) return node.children.map(textOf).join("");
  return "";
}

/**
 * Gives every section heading an id and drops blank headings (a lone "#").
 * The page title is the only h1, so "#" sections render as h2.
 * Shared by the renderer and the contents list so their ids always match.
 */
export function remarkSections() {
  return (tree: Root) => {
    const used = new Map<string, number>();

    tree.children = tree.children.filter(
      (node) => node.type !== "heading" || textOf(node).trim(),
    );

    for (const node of tree.children) {
      if (node.type !== "heading" || node.depth > 2) continue;

      const slug =
        textOf(node)
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-|-$/g, "") || "section";
      const count = used.get(slug) ?? 0;
      used.set(slug, count + 1);

      node.depth = 2;
      node.data = {
        ...node.data,
        hProperties: { id: count ? `${slug}-${count + 1}` : slug },
      };
    }
  };
}

function parse(markdown: string): Root {
  const tree = remark().use(remarkGfm).parse(markdown);
  remarkSections()(tree);
  return tree;
}

export function getSections(markdown: string): Section[] {
  return parse(markdown).children.flatMap((node) =>
    node.type === "heading" && node.depth === 2
      ? [{ id: String(node.data?.hProperties?.id), title: textOf(node) }]
      : [],
  );
}

/** The opening paragraph as plain text, cut at a sentence end. */
export function getSummary(markdown: string): string {
  const intro = parse(markdown).children.find(
    (node) => node.type === "paragraph",
  );
  if (!intro) return "";

  // Needs whitespace and a capital after the stop, so "three.js" survives.
  const [first, ...rest] = textOf(intro)
    .replace(/\s+/g, " ")
    .trim()
    .split(/(?<=[.!?])\s+(?=[A-Z])/);

  let summary = first;
  for (const sentence of rest) {
    if (summary.length + sentence.length > SUMMARY_LENGTH) break;
    summary += ` ${sentence}`;
  }
  return summary;
}
