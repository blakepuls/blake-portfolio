"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { HTB, HTBData, HTBWriteupSpotlight } from "@/components/HTB";
import { LuArrowUpRight } from "react-icons/lu";

const HTB_PROFILE_URL =
  "https://profile.hackthebox.com/profile/019e1ab1-d81b-7265-9251-30c18979c57e";

export default function HTBShowcase({ writeups }: { writeups: HTBData[] }) {
  const visibleWriteups = writeups.filter((writeup) => Boolean(writeup.name));
  const [activeWriteupId, setActiveWriteupId] = useState<string | null>(null);
  const activeWriteup = visibleWriteups.find(
    (writeup) => writeup.id === activeWriteupId
  );
  const activePanelRef = useRef<HTMLDivElement>(null);
  const activeTrayRef = useRef<HTMLDivElement>(null);

  const scrollToShowcase = useCallback(() => {
    document.getElementById("htb-showcase")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }, []);

  const openWriteup = useCallback(
    (writeupId: string) => {
      setActiveWriteupId(writeupId);
      requestAnimationFrame(scrollToShowcase);
    },
    [scrollToShowcase]
  );

  const showGrid = useCallback((shouldScroll = true) => {
    setActiveWriteupId(null);
    if (shouldScroll) {
      requestAnimationFrame(scrollToShowcase);
    }
  }, [scrollToShowcase]);

  useEffect(() => {
    if (!activeWriteup) return;

    function handleOutsideClick(event: MouseEvent) {
      const target = event.target as Node;

      if (
        activePanelRef.current?.contains(target) ||
        activeTrayRef.current?.contains(target)
      ) {
        return;
      }

      showGrid(false);
    }

    document.addEventListener("click", handleOutsideClick);
    return () => document.removeEventListener("click", handleOutsideClick);
  }, [activeWriteup, showGrid]);

  if (activeWriteup) {
    return (
      <div
        id="htb-showcase"
        className="scroll-mt-20 space-y-5"
      >
        <div ref={activePanelRef}>
          <HTBWriteupSpotlight writeup={activeWriteup} onBack={showGrid} />
        </div>

        <div
          ref={activeTrayRef}
          className="animate-[tray-in_260ms_ease-out]"
        >
          <div className="mb-3 flex items-center justify-between gap-3">
            <h3 className="text-sm font-bold uppercase tracking-[0.18em] text-[#81758f]">
              Other machines
            </h3>
            <button
              type="button"
              className="text-sm font-bold text-[#d8b6ff] transition hover:text-[#f4f0ff]"
              onClick={() => showGrid()}
            >
              Show grid
            </button>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {visibleWriteups
              .filter((writeup) => writeup.id !== activeWriteup.id)
              .map((writeup) => (
                <HTB
                  key={writeup.id}
                  {...writeup}
                  onOpen={() => openWriteup(writeup.id)}
                />
              ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div id="htb-showcase" className="scroll-mt-20 space-y-4">
      <div className="flex flex-wrap items-center gap-3 text-sm">
        <span className="font-semibold text-[#81758f]">HTB rank</span>
        <span className="rounded-md bg-[#8423d9]/18 px-2.5 py-1 font-black text-[#f4f0ff] shadow-[0_0_18px_-10px_rgba(132,35,217,1)]">
          Pro Hacker
        </span>
        <a
          href={HTB_PROFILE_URL}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1 font-bold text-[#d8b6ff] transition hover:text-[#f4f0ff]"
        >
          Profile
          <LuArrowUpRight />
        </a>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {visibleWriteups.map((writeup, index) => (
          <div
            key={writeup.id}
            className="opacity-0 animate-[project-card-return_260ms_ease-out_forwards]"
            style={{ animationDelay: `${Math.min(index * 24, 180)}ms` }}
          >
            <HTB {...writeup} onOpen={() => openWriteup(writeup.id)} />
          </div>
        ))}
      </div>
    </div>
  );
}
