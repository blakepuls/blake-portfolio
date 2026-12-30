"use client";

import FloatingCubes from "@/components/FloatingCubes";
import Link from "next/link";
import { useRef } from "react";
import { LuArrowDown, LuFileText } from "react-icons/lu";
import HeaderGlow from "./HeaderGlow";

export default function Intro() {
  const cubesRef = useRef<HTMLDivElement>(null);

  function scrollToWork() {
    document.getElementById("work")?.scrollIntoView({
      behavior: "smooth",
    });
  }

  return (
    <section className="isolate relative lg:min-h-[calc(100svh-4rem)]">
      {/* Reaches up behind the translucent header. */}
      <div ref={cubesRef} className="absolute inset-x-0 top-[calc(-1*var(--header-height,4rem))] bottom-0 lg:left-auto opacity-40 lg:opacity-100 lg:w-[52%] pointer-events-none hero-cubes">
        <FloatingCubes
          background="transparent"
          camera={[0, 0, 20]}
          config={{
            amount: 22,
            range: 18,
            xRange: 11,
            yRange: 17,
            zRange: [-18, 7],
            minScale: 1.25,
            maxScale: 2.35,
            rotation: 1.2,
            speed: 0.24,
            color: "#8423d9",
          }}
        />
      </div>
      <HeaderGlow cubes={cubesRef} />

      <div className="relative items-center gap-10 grid lg:grid-cols-[0.9fr_1.1fr] py-14 sm:py-20 lg:py-12 lg:min-h-[calc(100svh-4rem)] section-shell">
        <div className="max-w-3xl">
          <h1 className="font-black text-[color:var(--text)] text-5xl sm:text-7xl lg:text-8xl leading-[0.98] tracking-[-0.02em]">
            Software Engineer
          </h1>
          <p className="mt-8 max-w-2xl text-[color:var(--lead)] text-lg sm:text-xl leading-8">
            I learned to code by building whatever sounded interesting, usually
            before I knew how, and banging my head against the wall until the
            thing worked. Each project taught me enough to try a harder one.
            What started as a passion is now my profession.
          </p>

          <div className="flex flex-wrap gap-3 mt-8">
            <Link href="/resume" className="btn-primary">
              View resume
              <span className="btn-icon">
                <LuFileText aria-hidden="true" />
              </span>
            </Link>

            <button className="btn-secondary" onClick={scrollToWork}>
              View work
              <span className="btn-icon">
                <LuArrowDown aria-hidden="true" />
              </span>
            </button>
          </div>

          <dl className="grid grid-cols-3 mt-10 max-w-xl">
            {[
              ["SportsIQ", "Software engineer"],
              ["Since 2018", "Building software"],
              ["Pro Hacker", "HackTheBox rank"],
            ].map(([value, label]) => (
              <div
                key={label}
                className="px-3 sm:px-[22px] first:pl-0 border-[color:var(--line)] border-l first:border-l-0"
              >
                <dt className="font-extrabold text-base sm:text-[21px] whitespace-nowrap">
                  {value}
                </dt>
                <dd className="mt-0.5 text-[color:var(--dim)] text-[13px] sm:text-[14.5px]">{label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
