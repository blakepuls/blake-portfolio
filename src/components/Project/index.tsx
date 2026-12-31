import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { LuArrowUpRight } from "react-icons/lu";
import type { Project, Tech } from "@/lib/content";
import CubeArt from "../CubeArt";

/**
 * Text beside a large visual. The lead project is a size up from the rest.
 * Small screens put the visual below the text.
 */
export function FeaturedProject({
  project,
  visual,
  lead,
}: {
  project: Project;
  visual: ReactNode;
  lead?: boolean;
}) {
  return (
    <article className="grid items-start gap-x-14 gap-y-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)]">
      <div className="flex flex-col items-start gap-[18px]">
        <div className="flex flex-col gap-2.5">
          {/* Pulled up by the space above the capitals, to meet the visual's top. */}
          <h3
            className={`font-black leading-[1.05] tracking-[-0.03em] lg:-mt-[0.2em] ${lead ? "text-5xl xl:text-[68px]" : "text-[38px] xl:text-5xl"}`}
          >
            {project.title}
          </h3>
          <p className="text-lg font-bold text-[color:var(--primary-bright)]">
            {project.ongoing ? `Since ${project.year}` : project.year}
          </p>
        </div>
        <div
          className={`flex flex-col gap-[18px] leading-[1.7] text-[color:var(--muted)] ${lead ? "text-lg" : "text-[17px]"}`}
        >
          <p>{project.summary}</p>
          {project.role && <p>{project.role}</p>}
        </div>
        <TechList tech={project.tech} />
        <Link
          href={`/projects/${project.id}`}
          prefetch={false}
          className="btn-primary"
        >
          Read about {project.title}
          <span className="btn-icon">
            <LuArrowUpRight aria-hidden="true" />
          </span>
        </Link>
      </div>
      <div>{visual}</div>
    </article>
  );
}

/**
 * The smaller projects as photo-led cells in one glass panel: two large cells,
 * then rows of three. Goes inside a RevealGroup.
 */
export function ProjectPanel({ projects }: { projects: Project[] }) {
  return (
    <div className="glass overflow-hidden rounded-[5px]">
      <div className="grid overflow-hidden sm:grid-cols-2 lg:grid-cols-6">
        {projects.map((project, index) => {
          const large = index < 2;
          // On tablets the first of an odd number fills its row, so no cell is empty.
          const wide = index === 0 && projects.length % 2 === 1;
          return (
            // The negative margin tucks the outermost lines under the panel edge.
            <Link
              key={project.id}
              href={`/projects/${project.id}`}
              prefetch={false}
              className={`reveal reveal-cell project-cell -ml-px -mt-px flex flex-col border-l border-t border-[color:var(--line)] transition-colors duration-200 hover:bg-[color:var(--hover-wash)] focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-[color:var(--focus)] ${large ? "lg:col-span-3" : "lg:col-span-2"} ${wide ? "sm:max-lg:col-span-2" : ""}`}
            >
              <div
                className={`project-media relative aspect-video overflow-hidden ${large ? "lg:aspect-[1.91]" : ""}`}
              >
                {project.thumbnail ? (
                  <>
                    <Image
                      src={project.thumbnail.src}
                      alt={`${project.title} screenshot`}
                      quality={100}
                      fill
                      sizes={`(min-width: 1280px) ${large ? 608 : 406}px, (min-width: 1024px) ${large ? 50 : 34}vw, (min-width: 640px) 50vw, 100vw`}
                      className={`card-media object-cover object-left-top ${project.thumbnailLight ? "thumb-dark" : ""}`}
                    />
                    {project.thumbnailLight && (
                      <Image
                        src={project.thumbnailLight.src}
                        alt={`${project.title} screenshot`}
                        quality={100}
                        fill
                        sizes={`(min-width: 1280px) ${large ? 608 : 406}px, (min-width: 1024px) ${large ? 50 : 34}vw, (min-width: 640px) 50vw, 100vw`}
                        className="thumb-light card-media object-cover object-left-top"
                      />
                    )}
                  </>
                ) : (
                  <CubeArt className="h-full w-full bg-[color:var(--cube-art)]" />
                )}
              </div>
              <div className="flex flex-col gap-2 px-[22px] pb-[22px] pt-[18px]">
                <div className="flex items-baseline justify-between gap-4">
                  <h4 className="project-title text-xl font-extrabold leading-snug tracking-tight">
                    {project.title}
                  </h4>
                  <span className="text-[15px] font-semibold text-[color:var(--dim)]">
                    {project.year === "Current" ? "Now" : project.year}
                  </span>
                </div>
                <p className="mb-2 text-[15.5px] leading-normal text-[color:var(--muted)]">
                  {project.summary}
                </p>
                <TechList tech={project.tech} />
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

/** Logos that need help on the dark chip: two are black, one has wide margins. */
const ICON_FIXES: Record<string, string> = {
  "Next.js": "invert",
  Postgres: "scale-[1.9]",
  "three.js": "invert",
};

/** Chips split like the buttons: a lighter block for the logo, then the name. */
export function TechList({ tech }: { tech: Tech[] }) {
  return (
    <ul className="flex flex-wrap gap-[7px]">
      {tech.map(({ name, icon }) => (
        <li
          key={name}
          className="inline-flex h-[30px] items-center overflow-hidden whitespace-nowrap rounded-[5px] bg-[color:var(--chip)] text-[13.5px] font-semibold text-[color:var(--chip-text)]"
        >
          {icon && (
            <span className="flex h-full w-[30px] items-center justify-center bg-[color:var(--chip-icon)]">
              <Image
                src={icon}
                alt=""
                width={17}
                height={17}
                data-tech={name}
                className={`tech-icon h-[17px] w-[17px] object-contain ${ICON_FIXES[name] ?? ""}`}
              />
            </span>
          )}
          <span className="px-2.5">{name}</span>
        </li>
      ))}
    </ul>
  );
}
