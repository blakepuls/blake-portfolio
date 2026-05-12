import ReactMarkdown from "react-markdown";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { atomDark } from "react-syntax-highlighter/dist/cjs/styles/prism";

interface MarkdownProps {
  children: string;
  className?: string;
}

export default function Markdown(props: MarkdownProps) {
  return (
    <div
      className={`markdown overflow-y-auto rounded-md overflow-x-hidden flex flex-col ${props.className}`}
    >
      <ReactMarkdown
        components={{
          code({ className, children, ...codeProps }) {
            const match = /language-(\w+)/.exec(className || "");

            return match ? (
              <SyntaxHighlighter
                style={atomDark}
                PreTag="div"
                language={match[1]}
                customStyle={{
                  background: "#0F0F13",
                  boxShadow: "0 0 10px rgba(0, 0, 0, 0.5)",
                }}
              >
                {String(children).replace(/\n$/, "")}
              </SyntaxHighlighter>
            ) : (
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
