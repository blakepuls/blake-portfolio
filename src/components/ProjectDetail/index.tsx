import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { LuArrowUpRight, LuLock } from "react-icons/lu";
import BackLink from "@/components/BackLink";
import NotesBody from "@/components/NotesBody";
import { TechList } from "@/components/Project";
import type { Project } from "@/lib/content";

const BACK = { href: "/#work", label: "All projects" };

function builtIn({ year, ongoing }: Project) {
  if (ongoing) return `Since ${year}`;
  return year === "Current" ? "Now" : year;
}

function Fact({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid grid-cols-[4.5rem_minmax(0,1fr)] items-start gap-4 border-t border-[color:var(--line)] py-2.5">
      <dt className="leading-[30px] text-[color:var(--dim)]">{label}</dt>
      <dd className="font-semibold leading-[30px]">{children}</dd>
    </div>
  );
}

/** Everything about one project, for both its page and the homepage. */
export default function ProjectDetail({
  project,
  projects,
}: {
  project: Project;
  projects: Project[];
}) {
  return (
    <>
      <header className="grid items-start gap-x-14 gap-y-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)]">
        <div className="flex flex-col items-start">
          <BackLink back={BACK} />
          <h1 className="detail-title mt-3">{project.title}</h1>
          <div className="mt-5 flex flex-col gap-3 text-[17px] leading-[1.7] text-[color:var(--muted)]">
            <p>{project.summary}</p>
            {project.role && <p>{project.role}</p>}
          </div>
          <dl className="mt-6 w-full border-b border-[color:var(--line)] text-[15px]">
            <Fact label="Built">
              {project.year === "Current" ? "In progress" : builtIn(project)}
            </Fact>
            <Fact label="Source">
              {project.sourceUrl ? (
                <a
                  href={project.sourceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex w-fit items-center gap-1.5 text-[color:var(--accent)] transition hover:text-[color:var(--accent-hover)]"
                >
                  View on GitHub
                  <LuArrowUpRight aria-hidden="true" />
                </a>
              ) : (
                <span className="flex items-center gap-2">
                  <LuLock aria-hidden="true" />
                  Private
                </span>
              )}
            </Fact>
            <Fact label="Stack">
              <TechList tech={project.tech} />
            </Fact>
          </dl>
        </div>

        {project.thumbnail && (
          <Image
            src={project.thumbnail.src}
            alt={`${project.title} screenshot`}
            quality={100}
            width={project.thumbnail.width}
            height={project.thumbnail.height}
            sizes="(min-width: 1280px) 716px, (min-width: 1024px) 60vw, 100vw"
            preload
            className={`h-auto w-full rounded-[5px] lg:mt-3 ${project.thumbnailLight ? "thumb-dark" : ""}`}
          />
        )}
        {project.thumbnailLight && (
          <Image
            src={project.thumbnailLight.src}
            alt={`${project.title} screenshot`}
            quality={100}
            width={project.thumbnailLight.width}
            height={project.thumbnailLight.height}
            sizes="(min-width: 1280px) 716px, (min-width: 1024px) 60vw, 100vw"
            className="thumb-light h-auto w-full rounded-[5px] lg:mt-3"
          />
        )}
      </header>

      <NotesBody sections={project.sections} back={BACK}>
        {project.body}
      </NotesBody>

      <section className="pt-6">
        <h2 className="text-xl font-extrabold">Other projects</h2>
        <div className="glass mt-5 overflow-hidden rounded-[5px]">
          <div className="grid overflow-hidden sm:grid-cols-2 lg:grid-cols-3">
            {projects
              .filter((item) => item.id !== project.id)
              .map((item) => (
                // The negative margin tucks the outermost lines under the panel edge.
                <Link
                  key={item.id}
                  href={`/projects/${item.id}`}
                  prefetch={false}
                  className="-ml-px -mt-px border-l border-t border-[color:var(--line)] px-[22px] pb-[22px] pt-5 transition-colors duration-200 hover:bg-[color:var(--hover-wash)] focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-[color:var(--focus)]"
                >
                  <span className="flex items-baseline justify-between gap-4">
                    <span className="text-[18.5px] font-bold leading-tight">
                      {item.title}
                    </span>
                    <span className="whitespace-nowrap text-[15px] font-semibold text-[color:var(--dim)]">
                      {builtIn(item)}
                    </span>
                  </span>
                  <span className="mt-2 block text-[15.5px] leading-normal text-[color:var(--muted)]">
                    {item.summary}
                  </span>
                </Link>
              ))}
          </div>
        </div>
      </section>
    </>
  );
}
