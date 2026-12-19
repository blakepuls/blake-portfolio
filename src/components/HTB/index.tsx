import type { CSSProperties } from "react";
import Link from "next/link";
import { LuArrowUpRight, LuLock } from "react-icons/lu";
import { DIFFICULTIES, type Writeup } from "@/lib/content";

const HTB_PROFILE_URL =
  "https://profile.hackthebox.com/profile/019e1ab1-d81b-7265-9251-30c18979c57e";

type CubeStyle = {
  text: string;
  /** Top, left and right face colours. */
  faces: [string, string, string];
  /** One cube per difficulty step, back to front. */
  cubes: [number, number][];
};

const DIFFICULTY_STYLES: Record<string, CubeStyle> = {
  Easy: {
    text: "text-[color:var(--easy)]",
    faces: ["#77d28a", "#2f7a42", "#4fa864"],
    cubes: [[18, 16]],
  },
  Medium: {
    text: "text-[color:var(--medium)]",
    faces: ["#d8b6ff", "#7d56ab", "#a983d6"],
    cubes: [[5, 16], [31, 16]],
  },
  Hard: {
    text: "text-[color:var(--hard)]",
    faces: ["#ff9a8e", "#a33c31", "#d95f51"],
    cubes: [[18, 5], [5, 27], [31, 27]],
  },
  Insane: {
    text: "text-[color:var(--insane)]",
    faces: ["#b777ff", "#4b1283", "#8423d9"],
    cubes: [[18, 8], [4, 16], [32, 16], [18, 24]],
  },
};

export function Difficulty({ difficulty }: { difficulty: string }) {
  return (
    <span
      className={`font-semibold ${DIFFICULTY_STYLES[difficulty]?.text ?? ""}`}
    >
      {difficulty}
    </span>
  );
}

/** One cube for Easy up to four for Insane. Decorative: pair with the text. */
export function DifficultyCubes({
  difficulty,
  className,
}: {
  difficulty: string;
  className?: string;
}) {
  const style = DIFFICULTY_STYLES[difficulty];
  if (!style) return null;
  const [top, left, right] = style.faces;

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 60 60"
      className={`shrink-0 overflow-visible ${className}`}
    >
      {style.cubes.map(([x, y], index) => (
        <g key={`${x}-${y}`} transform={`translate(${x} ${y})`}>
          {/* CSS transforms replace the attribute above, so they go here. */}
          <g className="cube" style={{ "--cube": index } as CSSProperties}>
            <path d="M12 0 24 7 12 14 0 7Z" fill={top} />
            <path d="M0 7 12 14V28L0 21Z" fill={left} />
            <path d="M24 7 12 14V28L24 21Z" fill={right} />
          </g>
        </g>
      ))}
    </svg>
  );
}

/** Writeups as cells split by hairlines. Goes inside a glass panel. */
export function WriteupGrid({ writeups }: { writeups: Writeup[] }) {
  return (
    <div className="grid overflow-hidden sm:grid-cols-2 lg:grid-cols-4">
      {writeups.map((writeup) => (
        // The negative margin tucks the outermost lines under the panel edge.
        <Link
          key={writeup.id}
          href={`/htb/${writeup.id}`}
          prefetch={false}
          className="reveal reveal-cell -ml-px -mt-px flex flex-col gap-2.5 border-l border-t border-[color:var(--line)] px-[22px] pb-5 pt-[18px] transition-colors duration-200 hover:bg-[color:var(--hover-wash)] focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-[color:var(--focus)]"
        >
          <div className="flex items-center gap-3.5">
            <DifficultyCubes
              difficulty={writeup.difficulty}
              className="h-[54px] w-[54px]"
            />
            <div className="min-w-0">
              <h3 className="text-[18.5px] font-bold leading-tight">
                {writeup.name}
              </h3>
              <p className="text-[14.5px] text-[color:var(--muted)]">
                {writeup.os}, <Difficulty difficulty={writeup.difficulty} />
              </p>
            </div>
          </div>
          {writeup.sections.length > 0 && (
            <p className="text-[14.5px] leading-snug text-[color:var(--dim)]">
              {writeup.sections.map((section) => section.title).join(", ")}
            </p>
          )}
        </Link>
      ))}
    </div>
  );
}

/** Rank, what has been written up at each difficulty, and the profile link. */
function Profile({ writeups }: { writeups: Writeup[] }) {
  const tally = DIFFICULTIES.map((difficulty) => ({
    difficulty,
    count: writeups.filter((writeup) => writeup.difficulty === difficulty)
      .length,
  }))
    .filter(({ count }) => count > 0)
    .reverse();

  return (
    <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-[18px] px-6 py-5">
      <div>
        <p className="text-[14.5px] text-[color:var(--dim)]">HackTheBox rank</p>
        <p className="text-[26px] font-extrabold leading-snug tracking-tight">
          Pro Hacker
        </p>
      </div>

      <ul
        aria-label="Writeups by difficulty"
        className="flex flex-wrap gap-x-8 gap-y-3 text-[15px]"
      >
        {tally.map(({ difficulty, count }) => (
          <li key={difficulty} className="reveal reveal-item flex items-center gap-2.5">
            <DifficultyCubes difficulty={difficulty} className="h-10 w-10" />
            <span>
              <strong className="mr-2 text-lg">{count}</strong>
              <Difficulty difficulty={difficulty} />
            </span>
          </li>
        ))}
      </ul>

      <a
        href={HTB_PROFILE_URL}
        target="_blank"
        rel="noreferrer"
        className="btn-secondary"
      >
        View profile
        <span className="btn-icon">
          <LuArrowUpRight aria-hidden="true" />
        </span>
      </a>
    </div>
  );
}

function ActiveMachines({ writeups }: { writeups: Writeup[] }) {
  return (
    <div className="flex flex-col gap-x-10 gap-y-4 border-t border-[color:var(--line)] px-6 pb-[22px] pt-5 lg:flex-row">
      <div className="lg:flex-1">
        <h3 className="flex items-center gap-2 text-[18.5px] font-bold">
          <LuLock
            aria-hidden="true"
            className="text-base text-[color:var(--dim)]"
          />
          Active machines
        </h3>
        <p className="mt-1 text-[14.5px] text-[color:var(--dim)]">
          Notes stay private while a machine is still active.
        </p>
      </div>
      <ul className="grid grid-cols-2 gap-x-5 gap-y-2.5 text-[15px] text-[color:var(--list)] sm:grid-cols-4 lg:w-[700px]">
        {writeups.map((writeup) => (
          <li key={writeup.id} className="reveal reveal-item flex items-center gap-2">
            <DifficultyCubes
              difficulty={writeup.difficulty}
              className="h-[30px] w-[30px]"
            />
            {writeup.name}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Everything about HackTheBox in a single panel. */
export function HTBBoard({ writeups }: { writeups: Writeup[] }) {
  const published = writeups.filter((writeup) => !writeup.active);
  const active = writeups.filter((writeup) => writeup.active);

  return (
    <div className="glass overflow-hidden rounded-[5px]">
      <Profile writeups={published} />
      <div className="border-t border-[color:var(--line)]">
        <WriteupGrid writeups={published} />
      </div>
      {active.length > 0 && <ActiveMachines writeups={active} />}
    </div>
  );
}
