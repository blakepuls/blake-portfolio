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
    <section className="isolate relative border-[color:var(--line)] border-b min-h-[calc(100svh-4rem)] overflow-hidden">
      <div className="lg:right-0 bottom-[-6svh] lg:left-auto absolute inset-x-0 lg:inset-y-0 opacity-30 lg:opacity-100 lg:w-[52%] h-[62svh] sm:h-[64svh] lg:h-auto pointer-events-none [mask-image:linear-gradient(to_top,black_12%,rgba(0,0,0,0.82)_34%,rgba(0,0,0,0.42)_68%,transparent_100%)] lg:[mask-image:linear-gradient(to_right,transparent_0%,rgba(0,0,0,0.28)_14%,rgba(0,0,0,0.72)_34%,black_56%)]">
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
      <div className="bottom-0 absolute inset-x-0 bg-gradient-to-t from-[#09070d] via-[#09070d]/70 to-transparent h-64" />

      <div className="relative items-center gap-10 grid lg:grid-cols-[0.9fr_1.1fr] py-12 min-h-[calc(100svh-4rem)] section-shell">
        <div className="max-w-3xl">
          <p className="text-sm sm:text-base eyebrow">Blake Puls</p>
          <h1 className="mt-5 font-black text-[#f4f0ff] text-5xl sm:text-7xl lg:text-8xl leading-[0.95] tracking-normal">
            Software Engineer
          </h1>
          <p className="mt-6 max-w-2xl text-[#c9bed8] text-lg sm:text-xl leading-8">
            I've been building software since 2018, chasing hard problems from
            first sketch to working system. What began as curiosity became my
            profession, and the habit stuck: learn quickly, build carefully, and
            keep pushing until the thing works. Here I showcase the projects,
            writeups, and systems from the years I've spent building.
          </p>

          <div className="flex sm:flex-row flex-col gap-3 mt-8">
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

          <dl className="gap-3 grid grid-cols-2 sm:grid-cols-3 mt-10 max-w-2xl">
            {[
              ["Since 2018", "building software"],
              ["Full-stack", "systems shipped"],
              ["8k+", "players supported"],
            ].map(([value, label]) => (
              <div
                className="bg-[#09070d]/78 shadow-[0_16px_50px_-38px_rgba(132,35,217,0.9),inset_0_1px_0_rgba(183,119,255,0.08)] backdrop-blur-md p-3 border border-[color:var(--line)] rounded-md"
                key={label}
              >
                <dt className="font-black text-[#f4f0ff] text-xl sm:text-2xl">
                  {value}
                </dt>
                <dd className="font-semibold text-[#81758f] text-xs uppercase tracking-wide">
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
