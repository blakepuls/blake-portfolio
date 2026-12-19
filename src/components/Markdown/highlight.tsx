import {
  type BundledLanguage,
  type ThemeRegistration,
  bundledLanguages,
  createHighlighter,
} from "shiki";

/**
 * Colors come from the --syn-* variables in globals.css, so one theme serves
 * light and dark. Scopes are TextMate's, as VS Code uses them.
 */
const theme: ThemeRegistration = {
  name: "portfolio",
  type: "dark",
  fg: "var(--md-emph)",
  bg: "transparent",
  settings: [
    {
      scope: ["comment", "punctuation.definition.comment"],
      settings: { foreground: "var(--syn-comment)", fontStyle: "italic" },
    },
    {
      scope: ["punctuation", "meta.brace", "meta.delimiter"],
      settings: { foreground: "var(--syn-punctuation)" },
    },
    {
      scope: [
        "keyword",
        "storage.type",
        "storage.modifier",
        "keyword.control",
        "variable.language.this",
        "variable.language.super",
      ],
      settings: { foreground: "var(--syn-keyword)" },
    },
    {
      scope: ["keyword.operator", "storage.type.function.arrow"],
      settings: { foreground: "var(--syn-operator)" },
    },
    {
      scope: ["string", "punctuation.definition.string", "markup.inserted"],
      settings: { foreground: "var(--syn-string)" },
    },
    {
      scope: ["string.regexp", "constant.character.escape"],
      settings: { foreground: "var(--syn-regex)" },
    },
    {
      scope: [
        "constant.numeric",
        "constant.other",
        "variable.other.enummember",
      ],
      settings: { foreground: "var(--syn-number)" },
    },
    {
      scope: ["constant.language"],
      settings: { foreground: "var(--syn-purple)" },
    },
    {
      scope: [
        "entity.name.function",
        "support.function",
        "meta.function-call.generic",
      ],
      settings: { foreground: "var(--syn-purple)" },
    },
    {
      scope: [
        "entity.name.type",
        "entity.name.class",
        "entity.other.inherited-class",
        "support.class",
        "support.type",
        "storage.type.cs",
        "storage.type.c",
        "storage.type.built-in",
      ],
      settings: { foreground: "var(--syn-number)" },
    },
    {
      scope: ["support.type.primitive", "support.type.builtin"],
      settings: { foreground: "var(--syn-string)" },
    },
    {
      scope: [
        "variable.other.property",
        "variable.other.object.property",
        "meta.object-literal.key",
        "support.type.property-name",
        "entity.name.tag.yaml",
      ],
      settings: { foreground: "var(--syn-property)" },
    },
    {
      scope: ["variable.parameter", "meta.parameters variable"],
      settings: { foreground: "var(--syn-parameter)" },
    },
    {
      scope: ["entity.name.tag", "markup.deleted"],
      settings: { foreground: "var(--syn-tag)" },
    },
    {
      scope: ["entity.other.attribute-name"],
      settings: { foreground: "var(--syn-number)" },
    },
    {
      scope: ["support.variable", "variable.other.constant"],
      settings: { foreground: "var(--syn-variable)" },
    },
  ],
};

/** `FontStyle.Italic`. Shiki exports that enum as a type only. */
const ITALIC = 1;

let highlighter: ReturnType<typeof createHighlighter> | undefined;

/** Grammars load on first use, then stay. */
async function load(lang: BundledLanguage) {
  highlighter ??= createHighlighter({ themes: [theme], langs: [] });
  const ready = await highlighter;
  if (!ready.getLoadedLanguages().includes(lang)) {
    await ready.loadLanguage(lang);
  }
  return ready;
}

const isBundled = (lang: string): lang is BundledLanguage =>
  lang in bundledLanguages;

/** Highlights code at render time. Unknown languages come out plain. */
export default async function Highlight({
  code,
  language,
}: {
  code: string;
  language: string;
}) {
  if (!isBundled(language)) return <code>{code}</code>;

  const { tokens } = (await load(language)).codeToTokens(code, {
    lang: language,
    theme: theme.name!,
  });

  return (
    <code>
      {tokens.map((line, index) => (
        <span key={index}>
          {line.map((token, offset) => {
            const style = {
              color: token.color === theme.fg ? undefined : token.color,
              fontStyle:
                token.fontStyle && token.fontStyle & ITALIC
                  ? "italic"
                  : undefined,
            };
            return style.color || style.fontStyle ? (
              <span key={offset} style={style}>
                {token.content}
              </span>
            ) : (
              token.content
            );
          })}
          {index < tokens.length - 1 && "\n"}
        </span>
      ))}
    </code>
  );
}
