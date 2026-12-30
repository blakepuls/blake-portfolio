import { Fragment, type CSSProperties, type ReactNode } from "react";
import Image from "next/image";

/** Each variable keeps its colour from the command to the player's answer. */
const VARIABLES = [
  { name: "player", label: "Minecraft username", answer: "MrAwesome0024", color: "var(--var-1)" },
  { name: "item", label: "Which item?", answer: "golden_apple", color: "var(--var-2)" },
  { name: "amount", label: "How many?", answer: "64", color: "var(--var-3)" },
];

/**
 * Two staggered windows. On desktop the front one sticks out to the left, into
 * the column gap. Smaller screens mirror that: the back window lines up with
 * the text on the left and the front one sticks out to the right.
 */
const BACK_WINDOW = "mr-[7%] rounded-md lg:mr-0";
const FRONT_WINDOW =
  "overflow-hidden rounded-md shadow-[var(--window-shadow)] lg:-left-9";

/** The admin calendar with the player's phone in front, each in both themes. */
function SportsIQShots() {
  return (
    <div className="relative pb-[12%] lg:pb-[10%]">
      <div className={`relative aspect-[16/10] overflow-hidden ${BACK_WINDOW}`}>
        {(["dark", "light"] as const).map((theme) => (
          <Image
            key={theme}
            src={`/images/projects/sportsiq/calendar-${theme}.png`}
            alt="SportsIQ admin calendar, a full Saturday across six courts and turf fields"
            fill
            quality={100}
            sizes="(min-width: 1280px) 730px, (min-width: 1024px) 60vw, 100vw"
            className={`thumb-${theme} object-cover object-left-top`}
          />
        ))}
      </div>
      <div className={`reveal-front absolute bottom-0 right-0 aspect-[558/1258] w-[27%] lg:right-auto lg:w-[26%] ${FRONT_WINDOW}`}>
        {(["dark", "light"] as const).map((theme) => (
          <Image
            key={theme}
            src={`/images/projects/sportsiq/book-a-court-phone-${theme}.png`}
            alt="SportsIQ player portal on a phone, picking a time and booking a court"
            fill
            quality={100}
            sizes="(min-width: 1024px) 190px, 27vw"
            className={`thumb-${theme} object-cover`}
          />
        ))}
      </div>
    </div>
  );
}

function CommandLine({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex flex-1 flex-col justify-center gap-1 px-3 sm:flex-row sm:items-center sm:justify-start sm:gap-[18px] sm:px-4">
      <p className="text-xs text-[color:var(--dim)] sm:w-[86px] sm:text-sm">{label}</p>
      <code className="whitespace-nowrap text-[clamp(9px,2.95vw,11.5px)] leading-[1.55] sm:flex-1 sm:text-[15px]">
        give {children}
      </code>
    </div>
  );
}

/**
 * Drawn rather than photographed: each variable in an owner's command becomes a
 * question, and the player's answers in Discord fill the command in.
 *
 * Every question has to sit level with its Discord field, so the rows are placed
 * from shared offsets (--rows, --pad) instead of flowing inside either window.
 */
function AxishopMock() {
  return (
    <div
      role="img"
      aria-label="Axishop: each variable in the owner's command becomes a question, and the player's answers in Discord fill in the command the server runs"
      className="relative h-[530px] [--pad:14px] [--rows:238px] sm:h-[472px] sm:[--pad:20px] sm:[--rows:212px]"
    >
      <div
        className={`glass flex h-[446px] flex-col gap-3.5 px-3.5 pt-[18px] sm:h-[430px] sm:px-6 sm:pt-5 ${BACK_WINDOW}`}
      >
        <div className="flex items-baseline justify-between gap-3">
          <p className="text-[17px] font-bold sm:text-[18.5px]">Edit item</p>
          <p className="text-[13px] text-[color:var(--dim)] sm:text-[14.5px]">Owner&apos;s dashboard</p>
        </div>
        <div className="flex h-[108px] flex-col divide-y divide-[color:var(--line)] rounded border border-[color:var(--line)] bg-[color:var(--well)] sm:h-[82px]">
          <CommandLine label="You write">
            {VARIABLES.map(({ name, color }, index) => (
              <Fragment key={name}>
                {index > 0 && " "}
                <span
                  className="inline-block rounded px-[0.9vw] sm:px-[5px]"
                  style={{ color, backgroundColor: `color-mix(in srgb, ${color} 14%, transparent)` }}
                >
                  {`{{${name}}}`}
                </span>
              </Fragment>
            ))}
          </CommandLine>
          <CommandLine label="Server runs">
            {VARIABLES.map(({ name, answer, color }, index) => (
              <Fragment key={name}>
                {index > 0 && " "}
                <span className="font-bold" style={{ color }}>
                  {answer}
                </span>
              </Fragment>
            ))}
          </CommandLine>
        </div>
      </div>

      <p className="absolute left-3.5 top-[calc(var(--rows)-34px)] text-[13px] text-[color:var(--dim)] sm:left-6 sm:text-[14.5px] lg:left-[calc(48%-12px)]">
        <span className="sm:hidden">Asks the player</span>
        <span className="max-sm:hidden">Each variable asks the player</span>
      </p>

      <div
        className={`absolute bottom-0 right-0 flex h-[352px] w-[48%] flex-col justify-between border border-[color:var(--line-strong)] bg-[image:var(--window)] px-[var(--pad)] pb-[18px] pt-3.5 sm:h-80 lg:right-auto ${FRONT_WINDOW}`}
      >
        <div className="flex h-8 items-center gap-[7px] sm:gap-[9px]">
          <svg aria-hidden="true" viewBox="-2 -1 28 30" className="h-5 w-5 shrink-0 sm:h-7 sm:w-7">
            <path d="M12 0 24 7 12 14 0 7Z" fill="#b777ff" />
            <path d="M0 7 12 14V28L0 21Z" fill="#4b1283" />
            <path d="M24 7 12 14V28L24 21Z" fill="#8423d9" />
          </svg>
          <p className="text-[15.5px] font-bold">Axishop</p>
          <p className="text-[13px] text-[color:var(--dim)] sm:text-sm max-[379px]:hidden">
            <span className="max-sm:hidden">in </span>Discord
          </p>
        </div>
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[17px] font-extrabold leading-[1.3] sm:text-[18.5px]">
            640 <span className="text-sm font-normal text-[color:var(--muted)] sm:text-[14.5px]">Credits</span>
          </p>
          <p className="rounded bg-[#8423d9] text-white px-4 py-2 text-center text-sm font-semibold leading-5">
            Purchase
          </p>
        </div>
      </div>

      {VARIABLES.map(({ name, label, answer, color }, index) => (
        <div
          key={name}
          className="absolute inset-x-0 h-[58px] whitespace-nowrap"
          style={{ top: `calc(var(--rows) + ${index * 68}px)` }}
        >
          <div className="absolute inset-y-0 left-3.5 right-[calc(48%+24px)] flex flex-col justify-center gap-1 rounded border border-[color:var(--line)] bg-[color:var(--field)] px-1.5 min-[380px]:px-2.5 sm:bottom-auto sm:left-6 sm:top-[22px] sm:h-9 sm:flex-row sm:items-center sm:justify-start sm:gap-3.5 sm:px-3.5 lg:left-[calc(48%-12px)] lg:right-6">
            <p className="font-mono text-xs leading-[1.3] sm:w-[52px] sm:shrink-0 sm:text-[13px]" style={{ color }}>
              {name}
            </p>
            <p className="text-[clamp(10px,3.2vw,12.5px)] leading-[1.35] sm:truncate sm:text-[14.5px]">{label}</p>
          </div>
          <div className="absolute right-[var(--pad)] w-[calc(48%-2*var(--pad))] lg:left-[calc(var(--pad)-36px)] lg:right-auto">
            <p className="text-[clamp(10px,3.2vw,12.5px)] leading-[18px] text-[color:var(--muted)] sm:text-[13.5px]">
              {label}
            </p>
            <p
              className="mt-1 flex h-9 items-center rounded border bg-[color:var(--well-strong)] px-2 text-[clamp(10.5px,3.45vw,13.5px)] font-semibold min-[380px]:px-[11px] sm:text-sm"
              style={{ color, borderColor: `color-mix(in srgb, ${color} 60%, transparent)` }}
            >
              {answer}
            </p>
            {/* Spans the gap between the two boxes, with a dot on each edge. */}
            <span
              className="absolute right-full top-[39px] h-0.5 w-[calc(var(--pad)+24px)] before:absolute before:-left-[3px] before:-top-0.5 before:h-1.5 before:w-1.5 before:rounded-full before:bg-[color:var(--dot)] after:absolute after:-right-[3px] after:-top-0.5 after:h-1.5 after:w-1.5 after:rounded-full after:bg-[color:var(--dot)] lg:left-full lg:right-auto"
              style={{ backgroundColor: `color-mix(in srgb, ${color} 70%, transparent)`, "--dot": color } as CSSProperties}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

/** Projects with a visual here lead the section, in this order. */
export const FEATURED: { id: string; visual: ReactNode }[] = [
  { id: "sportsiq", visual: <SportsIQShots /> },
  { id: "axishop", visual: <AxishopMock /> },
];
