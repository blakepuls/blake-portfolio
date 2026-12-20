import Image from "next/image";
import { isValidElement } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import Highlight from "./highlight";
import { remarkSections } from "@/lib/markdown";
import { readImageSize } from "@/lib/content";

interface MarkdownProps {
  children: string;
}

const languageLabels: Record<string, string> = {
  bash: "Shell",
  c: "C",
  console: "Shell",
  cpp: "C++",
  csv: "CSV",
  html: "HTML",
  js: "JavaScript",
  json: "JSON",
  key: "Key",
  perl: "Perl",
  php: "PHP",
  powershell: "PowerShell",
  ps1: "PowerShell",
  python: "Python",
  sh: "Shell",
  shell: "Shell",
  terminal: "Shell",
  ts: "TypeScript",
  tsx: "TypeScript",
  zsh: "Shell",
};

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

export default function Markdown(props: MarkdownProps) {
  return (
    <div className="markdown">
      <ReactMarkdown
        remarkPlugins={[remarkGfm, remarkSections]}
        components={{
          img({ src, alt }) {
            // Local screenshots go through the image optimizer at the column's
            // width, which is much crisper than the browser shrinking a
            // full-size capture.
            const size =
              typeof src === "string" && src.startsWith("/")
                ? readImageSize(src)
                : undefined;

            if (!size) {
              // eslint-disable-next-line @next/next/no-img-element
              return <img src={src as string} alt={alt ?? ""} />;
            }

            return (
              <Image
                src={size.src}
                alt={alt ?? ""}
                width={size.width}
                height={size.height}
                sizes="(min-width: 1024px) 832px, 100vw"
                quality={100}
              />
            );
          },
          pre({ children }) {
            const className = isValidElement<{ className?: string }>(children)
              ? children.props.className
              : undefined;
            const language = /language-(\w+)/.exec(className || "")?.[1];

            return (
              <figure className="code-block">
                {language && (
                  <figcaption>{languageLabels[language] ?? language}</figcaption>
                )}
                {/* Focusable, so long lines can be scrolled by keyboard. */}
                <pre tabIndex={0}>{children}</pre>
              </figure>
            );
          },
          code({ className, children, ...codeProps }) {
            const language = /language-(\w+)/.exec(className || "")?.[1];

            if (language && !terminalLanguages.has(language)) {
              return (
                <Highlight
                  code={String(children).replace(/\n$/, "")}
                  language={language}
                />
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
