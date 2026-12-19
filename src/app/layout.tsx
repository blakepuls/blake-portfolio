import "./globals.css";
import { Noto_Sans } from "next/font/google";
import Link from "next/link";
import { AiFillGithub, AiFillLinkedin } from "react-icons/ai";
import Contact from "@/components/Contact";
import InPageLinks from "@/components/InPageLinks";
import ThemeToggle, { THEME_SCRIPT } from "@/components/ThemeToggle";

const notoSans = Noto_Sans({ subsets: ["latin"] });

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
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body className={`${notoSans.className} min-h-screen antialiased`}>
        <InPageLinks />
        <div className="backdrop">
          <header className="site-header sticky top-0 z-40 w-full border-b border-[color:var(--line)] bg-[color:var(--header-bg)] backdrop-blur-xl">
            <div className="mx-auto flex min-h-[4rem] w-full max-w-7xl flex-wrap items-center gap-x-6 px-4 sm:px-6 lg:px-8">
              <Link
                href="/"
                className="inline-flex min-h-[2.75rem] items-center text-lg font-semibold"
              >
                Blake Puls
              </Link>
              <div className="ml-auto flex items-center sm:order-last sm:ml-0 sm:border-l sm:border-[color:var(--line)] sm:pl-3">
                <ThemeToggle />
              </div>
              <nav
                aria-label="Primary navigation"
                className="flex w-full items-center justify-between gap-x-3 sm:ml-auto sm:w-auto sm:gap-x-6"
              >
                <Link className="nav-link" href="/#work">
                  Projects
                </Link>
                <Link className="nav-link" href="/#security">
                  HackTheBox
                </Link>
                <a className="nav-link" href="#contact">
                  Contact
                </a>
                <div className="-mx-2.5 flex items-center">
                  <a
                    className="nav-icon"
                    href="https://www.linkedin.com/in/blake-puls-752a37272/"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="LinkedIn"
                    title="LinkedIn"
                  >
                    <AiFillLinkedin aria-hidden="true" />
                  </a>
                  <a
                    className="nav-icon"
                    href="https://github.com/blakepuls"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="GitHub"
                    title="GitHub"
                  >
                    <AiFillGithub aria-hidden="true" />
                  </a>
                </div>
              </nav>
            </div>
          </header>
          {children}
          <Contact />
        </div>
      </body>
    </html>
  );
}
