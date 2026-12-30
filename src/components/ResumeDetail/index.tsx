import type { ReactNode } from "react";
import { LuDownload } from "react-icons/lu";
import BackLink from "@/components/BackLink";
import {
  RESUME_PDF,
  experience,
  headline,
  links,
  projects,
  skills,
  summary,
} from "@/lib/resume";

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-8">
      <h2 className="border-b border-[color:var(--line-strong)] pb-1.5 text-[17px] font-extrabold uppercase tracking-wide text-[color:var(--accent)]">
        {title}
      </h2>
      {children}
    </section>
  );
}

function Entry({ entry }: { entry: (typeof experience)[number] }) {
  return (
    <article className="mt-5">
      <div className="flex flex-col gap-x-6 sm:flex-row sm:items-baseline sm:justify-between">
        <h3 className="text-[17px] font-bold leading-snug">
          {entry.title}
          <span className="px-2 font-normal text-[color:var(--dim)]">|</span>
          {entry.detail}
        </h3>
        <p className="shrink-0 text-[15px] text-[color:var(--muted)]">
          {entry.dates}
        </p>
      </div>
      {entry.note && (
        <p className="mt-0.5 text-[15px] text-[color:var(--dim)]">
          {entry.note}
        </p>
      )}
      <ul className="mt-2 flex list-disc flex-col gap-1.5 pl-5 text-[color:var(--list)] marker:text-[color:var(--accent)]">
        {entry.points.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
    </article>
  );
}

/** The resume laid out like its PDF, for both its page and the homepage. */
export default function ResumeDetail() {
  return (
    <div className="mx-auto w-full max-w-4xl leading-relaxed">
      <header>
        <div className="flex items-center justify-between gap-4">
          <BackLink back={{ href: "/", label: "Home" }} />
          <a href={RESUME_PDF} download className="btn-primary">
            Download PDF
            <span className="btn-icon">
              <LuDownload aria-hidden="true" />
            </span>
          </a>
        </div>

        <div className="mt-8 text-center">
          <h1 data-title="Resume" className="detail-title">
            Blake Puls
          </h1>
          <p className="mt-4 text-[17px] text-[color:var(--lead)]">{headline}</p>
          <ul className="mt-1 flex flex-wrap justify-center gap-x-6">
            {links.map(({ label, href }) => (
              <li key={href}>
                <a href={href} className="text-link">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-5 text-[color:var(--list)]">{summary}</p>
      </header>

      <Section title="Experience">
        {experience.map((entry) => (
          <Entry key={entry.title} entry={entry} />
        ))}
      </Section>

      <Section title="Projects">
        {projects.map((entry) => (
          <Entry key={entry.title} entry={entry} />
        ))}
      </Section>

      <Section title="Technical Skills">
        <dl className="mt-4 flex flex-col gap-1.5">
          {skills.map(({ label, items }) => (
            <div key={label}>
              <dt className="inline font-bold">{label}: </dt>
              <dd className="inline text-[color:var(--list)]">{items}</dd>
            </div>
          ))}
        </dl>
      </Section>
    </div>
  );
}
