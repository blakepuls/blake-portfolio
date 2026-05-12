"use client";

import FloatingCubes from "@/components/FloatingCubes";
import { BsArrowDown, BsFileEarmarkText } from "react-icons/bs";

export default function Intro() {
  function scrollToWork() {
    document.getElementById("work")?.scrollIntoView({
      behavior: "smooth",
    });
  }

  return (
    <section className="relative isolate min-h-[calc(100svh-4rem)] overflow-hidden border-b border-[color:var(--line)]">
      <div className="pointer-events-none absolute inset-x-0 bottom-[-6svh] h-[62svh] opacity-30 [mask-image:linear-gradient(to_top,black_12%,rgba(0,0,0,0.82)_34%,rgba(0,0,0,0.42)_68%,transparent_100%)] sm:h-[64svh] lg:inset-y-0 lg:left-auto lg:right-0 lg:h-auto lg:w-[52%] lg:opacity-100 lg:[mask-image:linear-gradient(to_right,transparent_0%,rgba(0,0,0,0.28)_14%,rgba(0,0,0,0.72)_34%,black_56%)]">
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
      <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-[#09070d] via-[#09070d]/70 to-transparent" />

      <div className="section-shell relative grid min-h-[calc(100svh-4rem)] items-center gap-10 py-12 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="max-w-3xl">
          <p className="eyebrow">Blake Puls</p>
          <h1 className="mt-5 text-5xl font-black leading-[0.95] tracking-normal text-[#f4f0ff] sm:text-7xl lg:text-8xl">
            Software engineer. Builder. Still curious.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-[#c9bed8] sm:text-xl">
            I started coding in 2018 and kept following the problems that made
            me want to learn more. This is a portfolio: projects, writeups, and
            systems from the years I have spent learning by building.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="https://docs.google.com/document/d/1qraTguTjcw2sCoa9v0ebkUv0iGFVW3HRQYVhmkbmNcQ/export?format=pdf"
              className="btn-primary"
            >
              View resume
              <BsFileEarmarkText />
            </a>

            <button className="btn-secondary" onClick={scrollToWork}>
              View work
              <BsArrowDown />
            </button>
          </div>

          <dl className="mt-10 grid max-w-2xl grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              ["2018", "started coding"],
              ["2 yrs", "professional"],
              ["8k+", "players supported"],
              ["Always", "building forward"],
            ].map(([value, label]) => (
              <div
                className="rounded-md border border-[color:var(--line)] bg-[#09070d]/78 p-3 shadow-[0_16px_50px_-38px_rgba(132,35,217,0.9),inset_0_1px_0_rgba(183,119,255,0.08)] backdrop-blur-md"
                key={label}
              >
                <dt className="text-2xl font-black text-[#f4f0ff]">{value}</dt>
                <dd className="text-xs font-semibold uppercase tracking-wide text-[#81758f]">
                  {label}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
