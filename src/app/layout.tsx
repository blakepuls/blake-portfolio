import "./globals.css";
import { AiFillLinkedin, AiFillGithub } from "react-icons/ai";
import Link from "next/link";

export const metadata = {
  title: "Blake Puls | Software Engineer",
  description:
    "Portfolio for Blake Puls: full-stack projects, community tools, infrastructure, and security writeups.",
  openGraph: {
    title: "Blake Puls | Software Engineer",
    description:
      "Full-stack projects, community tools, infrastructure, and security writeups by Blake Puls.",
    url: "https://blakepuls.dev",
    siteName: "Blake Puls",
    locale: "en-US",
    type: "website",
    images: ["https://blakepuls.dev/images/profile.gif"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">
        <header className="sticky top-0 z-40 w-full border-b border-[color:var(--line)] bg-[#09070d]/82 backdrop-blur-xl">
          <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
            <Link
              href="/"
              className="group inline-flex items-center gap-2 text-base font-semibold tracking-wide sm:text-lg"
            >
              <span className="h-2 w-2 rounded-full bg-[#8423d9] shadow-[0_0_18px_rgba(183,119,255,0.9)]" />
              Blake Puls
            </Link>
            <nav
              aria-label="Primary navigation"
              className="flex items-center gap-2 sm:gap-4"
            >
              <a className="nav-link hidden sm:inline-flex" href="#work">
                Projects
              </a>
              <a className="nav-link hidden sm:inline-flex" href="#security">
                HTB
              </a>
              <a className="nav-link hidden sm:inline-flex" href="#contact">
                Contact
              </a>
              <a
                href="https://www.linkedin.com/in/blake-puls-752a37272/"
                target="_blank"
                rel="noreferrer"
                aria-label="Blake Puls on LinkedIn"
                className="icon-link"
              >
                <AiFillLinkedin />
              </a>
              <a
                href="https://github.com/blakepuls"
                target="_blank"
                rel="noreferrer"
                aria-label="Blake Puls on GitHub"
                className="icon-link"
              >
                <AiFillGithub />
              </a>
            </nav>
          </div>
        </header>
        {children}
      </body>
    </html>
  );
}
