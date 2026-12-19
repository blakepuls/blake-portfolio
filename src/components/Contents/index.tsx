"use client";

import { useEffect, useRef, useState } from "react";
import { LuChevronDown } from "react-icons/lu";
import BackLink, { type Back } from "@/components/BackLink";
import type { Section } from "@/lib/markdown";

/** A section counts as current once its heading is this close to the top. */
const READING_LINE = 200;
/** The height of the site header, which covers the top of the page. */
const HEADER = 65;

/**
 * The index of the section being read, or -1 above the first one, and whether
 * the back link above the title has scrolled out of view.
 */
function useReadingPosition(sections: Section[]) {
  const [current, setCurrent] = useState(-1);
  const [pastTitle, setPastTitle] = useState(false);

  useEffect(() => {
    let frame = 0;
    const measure = () => {
      frame = 0;
      const page = document.documentElement;
      const atEnd = window.scrollY + window.innerHeight >= page.scrollHeight - 2;
      const next = sections.findIndex(({ id }) => {
        const heading = document.getElementById(id);
        return heading && heading.getBoundingClientRect().top > READING_LINE;
      });
      const titleLink = document.querySelector("main header [data-back]");
      setPastTitle((titleLink?.getBoundingClientRect().bottom ?? 0) < HEADER);
      setCurrent(atEnd || next === -1 ? sections.length - 1 : next - 1);
    };
    const schedule = () => {
      frame ||= requestAnimationFrame(measure);
    };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [sections]);

  return { current, pastTitle };
}

/** The line beside the titles fills in for every section already read. */
function SectionLinks({
  sections,
  current,
}: {
  sections: Section[];
  current: number;
}) {
  return sections.map((section, index) => (
    <a
      key={section.id}
      href={`#${section.id}`}
      aria-current={index === current ? "true" : undefined}
      className={`flex gap-4 leading-snug transition-colors hover:text-[color:var(--text)] ${index === current ? "font-bold text-[color:var(--text)]" : "text-[color:var(--muted)]"}`}
    >
      <span
        aria-hidden="true"
        className={`w-0.5 shrink-0 transition-colors ${index === current ? "bg-[color:var(--accent-strong)]" : index < current ? "bg-[color:var(--primary)]" : "bg-[color:var(--line-strong)]"}`}
      />
      <span className="py-3 lg:py-[9px]">{section.title}</span>
    </a>
  ));
}

/**
 * The way back and the list of sections, in view the whole way down: a rail on
 * large screens, a bar with a dropdown on small ones.
 */
export default function Contents({
  sections,
  back,
}: {
  sections: Section[];
  back: Back;
}) {
  const { current, pastTitle } = useReadingPosition(sections);
  const dropdownRef = useRef<HTMLDetailsElement>(null);
  const closeDropdown = () => dropdownRef.current?.removeAttribute("open");

  return (
    <>
      <div className="sticky top-[89px] z-30 -mx-4 flex min-h-[3rem] items-center justify-between border-y border-[color:var(--line)] bg-[color:var(--bar)] px-4 sm:top-16 sm:-mx-6 sm:px-6 lg:hidden">
        <BackLink back={back} />
        {sections.length > 0 && (
          <details
            ref={dropdownRef}
            className="group"
            onKeyDown={(event) => {
              if (event.key !== "Escape" || !dropdownRef.current?.open) return;
              // Esc also leaves the whole page, so keep this one here.
              event.stopPropagation();
              closeDropdown();
            }}
          >
            <summary className="flex min-h-[2.75rem] cursor-pointer list-none items-center gap-2 text-[15px] font-semibold [&::-webkit-details-marker]:hidden">
              On this page
              <LuChevronDown
                aria-hidden="true"
                className="transition-transform group-open:rotate-180"
              />
            </summary>
            <nav
              aria-label="On this page"
              onClick={closeDropdown}
              className="absolute inset-x-0 top-full flex max-h-[65svh] flex-col overflow-y-auto border-b border-[color:var(--line)] bg-[color:var(--menu)] px-4 py-3 sm:px-6"
            >
              <SectionLinks sections={sections} current={current} />
            </nav>
          </details>
        )}
      </div>

      <div className="sticky top-24 hidden max-h-[calc(100svh-8rem)] flex-col items-start overflow-y-auto text-[15px] lg:flex">
        {sections.length > 0 && (
          <nav aria-label="On this page" className="mb-4 flex flex-col">
            <p className="pb-3 font-semibold text-[color:var(--dim)]">
              On this page
            </p>
            <SectionLinks sections={sections} current={current} />
          </nav>
        )}
        {/* Takes over once the same link above the title is gone. */}
        <div className={pastTitle ? undefined : "invisible"}>
          <BackLink back={back} />
        </div>
      </div>
    </>
  );
}
