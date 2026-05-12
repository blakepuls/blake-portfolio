import ReactMarkdown from "react-markdown";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import remarkGfm from "remark-gfm";

interface MarkdownProps {
  children: string;
  className?: string;
}

const terminalLanguages = new Set([
  "bash",
  "console",
  "csv",
  "key",
  "powershell",
  "ps1",
  "sh",
  "shell",
  "terminal",
  "zsh",
]);

const syntaxTheme = {
  'code[class*="language-"]': {
    color: "#e9e1f8",
    background: "transparent",
    fontFamily:
      'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
    fontSize: "0.875rem",
    lineHeight: "1.65",
    textShadow: "none",
    whiteSpace: "pre-wrap",
    overflowWrap: "anywhere",
    wordBreak: "break-word",
  },
  'pre[class*="language-"]': {
    color: "#e9e1f8",
    background: "transparent",
    fontFamily:
      'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
    fontSize: "0.875rem",
    lineHeight: "1.65",
    margin: 0,
    padding: 0,
    textShadow: "none",
    whiteSpace: "pre-wrap",
    overflowWrap: "anywhere",
    wordBreak: "break-word",
  },
  comment: { color: "#8f82a1", fontStyle: "italic" },
  prolog: { color: "#8f82a1" },
  doctype: { color: "#8f82a1" },
  cdata: { color: "#8f82a1" },
  punctuation: { color: "#b7abc9" },
  namespace: { opacity: 0.78 },
  property: { color: "#89dceb" },
  tag: { color: "#ff9b8c" },
  boolean: { color: "#d8b6ff" },
  number: { color: "#f4c982" },
  constant: { color: "#f4c982" },
  symbol: { color: "#f4c982" },
  deleted: { color: "#ff7d6e" },
  selector: { color: "#8fe0a0" },
  "attr-name": { color: "#f4c982" },
  string: { color: "#8fe0a0" },
  char: { color: "#8fe0a0" },
  builtin: { color: "#8fe0a0" },
  inserted: { color: "#8fe0a0" },
  operator: { color: "#86d8e7" },
  entity: { color: "#86d8e7" },
  url: { color: "#86d8e7" },
  variable: { color: "#f1e9ff" },
  atrule: { color: "#c58aff" },
  "attr-value": { color: "#8fe0a0" },
  function: { color: "#d8b6ff" },
  "class-name": { color: "#f4c982" },
  keyword: { color: "#c58aff" },
  regex: { color: "#ffb08a" },
  important: { color: "#ffb08a", fontWeight: "700" },
} as const;

export default function Markdown(props: MarkdownProps) {
  return (
    <div
      className={`markdown overflow-y-auto rounded-md overflow-x-hidden flex flex-col ${props.className}`}
    >
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          code({ className, children, ...codeProps }) {
            const language = /language-(\w+)/.exec(className || "")?.[1];

            if (language && !terminalLanguages.has(language)) {
              return (
                <SyntaxHighlighter
                  style={syntaxTheme}
                  language={language}
                  PreTag="div"
                  wrapLongLines
                  customStyle={{
                    background: "transparent",
                    margin: 0,
                    padding: 0,
                  }}
                >
                  {String(children).replace(/\n$/, "")}
                </SyntaxHighlighter>
              );
            }

            return (
              <code className={className} {...codeProps}>
                {children}
              </code>
            );
          },
        }}
      >
        {props.children}
      </ReactMarkdown>
    </div>
  );
}
