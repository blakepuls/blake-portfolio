/**
 * The /resume page's copy of public/Blake_Puls_Resume.pdf. The PDF is the
 * source of truth: when it changes, replace it and update this to match.
 */
export const RESUME_PDF = "/Blake_Puls_Resume.pdf";

type Entry = {
  title: string;
  detail: string;
  dates: string;
  note?: string;
  points: string[];
};

export const headline =
  "Software Engineer | Full-Stack • .NET • React/Next.js • Azure";

// No phone number here or in the public PDF, to keep it from scrapers.
export const links = [
  { label: "blake.puls@outlook.com", href: "mailto:blake.puls@outlook.com" },
  { label: "github.com/blakepuls", href: "https://github.com/blakepuls" },
  {
    label: "linkedin.com/in/blake-puls-752a37272",
    href: "https://linkedin.com/in/blake-puls-752a37272",
  },
];

export const summary =
  "Full-stack software engineer with 2+ years of professional experience building production B2B SaaS applications, backed by 4 years of independent programming experience. Partner with customers to translate business needs into full-stack software solutions using C#/.NET, React/Next.js, SQL Server, and Azure.";

export const experience: Entry[] = [
  {
    title: "SportsIQ",
    detail: "Lead Software Engineer",
    dates: "Jun 2024 – Present",
    note: "B2B sports management SaaS for clubs, facilities, tournament directors, and their communities",
    points: [
      "Work as a hands-on technical peer on a small engineering team, planning features, writing design documents, making architectural decisions, and delivering .NET and Next.js applications.",
      "Work directly with customers to understand business needs, define requirements, and deliver solutions such as waiver and contract-signing workflows addressing liability across registrations, bookings, and rentals.",
      "Built custom AI coding-agent harnesses and efficient development workflows; developed a Claude Code plugin to track architectural decisions, assess downstream impacts, and coordinate automated testing across complex features.",
      "Modernized the frontend from ASP.NET Razor Pages to Next.js/React, delivering league and facility management apps and public portals for registrations, bookings, scheduling, invoicing, and messaging.",
      "Reduced complex tournament schedule generation from 50–55 seconds to 7.9 seconds by reworking a CP-SAT solver, enforcing rest periods, and optimizing coach transitions.",
      "Built and maintained Azure DevOps CI/CD pipelines to automate builds, Docker containerization, and deployments for Next.js applications and .NET services.",
      "Owned a multi-tenant website platform with Entra SSO, Azure Container Apps, and automated deployments; proposed Duda and drove adoption, saving ~6 months in-house; worked directly with Duda’s team to integrate it.",
      "Integrated NMI payment processing for in-app payments and revenue sharing; built point-of-sale, invoice management, and customer financial analytics.",
      "Implemented backend distributed tracing with OpenTelemetry and Application Insights, alongside frontend error monitoring; traced a production double-charge to payment retries inside a database transaction and planned reconciliation.",
    ],
  },
  {
    title: "Perdue Farms",
    detail: "IT Intern",
    dates: "Mar 2022 – Sep 2022",
    note: "St. Clair Shores, MI",
    points: [
      "Built a C# utility to recover records from a legacy Microsoft database and export them into formats supported by current tools.",
      "Automated recurring accounting and kitchen workflows using Excel/VBA; supported Active Directory, PowerShell, networking, and endpoint hardware.",
    ],
  },
];

export const projects: Entry[] = [
  {
    title: "Axishop",
    detail: "TypeScript, Node.js, Next.js, PostgreSQL, Redis, Stripe",
    dates: "Jun 2022 – Jun 2024",
    points: [
      "Built and ran a shared Discord bot and admin dashboard with custom caching/state management, Discord SSO, and Stripe; Redis caching improved response times by 80% across three private community deployments.",
    ],
  },
  {
    title: "LotusVPN",
    detail: "Freelance, C#, WPF, SoftEther VPN",
    dates: "2020",
    points: [
      "Built a desktop VPN client for a paying customer with a custom headless SoftEther client and an API-managed server list.",
    ],
  },
];

export const skills = [
  { label: "Languages", items: "C#, TypeScript, JavaScript, SQL, Python" },
  {
    label: "Frameworks & Data",
    items:
      "ASP.NET Core, EF Core, React, Next.js, Tailwind CSS, SQL Server, PostgreSQL, Redis",
  },
  {
    label: "Cloud & DevOps",
    items:
      "Azure, Container Apps, Entra ID, Key Vault, Docker, Bicep, Azure DevOps, CI/CD",
  },
  {
    label: "Observability",
    items: "OpenTelemetry, Application Insights, Grafana, Loki",
  },
];
