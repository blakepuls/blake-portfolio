"use client";

import Image from "next/image";
import { useState } from "react";
import Markdown from "../Markdown";
import { FaLock, FaUnlock } from "react-icons/fa";
import { LuArrowLeft } from "react-icons/lu";

export type HTBData = {
  id: string;
  name: string;
  difficulty: string;
  thumbnail: string;
  writeup: string;
  os: string;
  active: boolean;
};

interface HTBProps extends HTBData {
  onOpen?: () => void;
}

export function HTB({ name, difficulty, thumbnail, os, active, onOpen }: HTBProps) {
  const [showPrivate, setShowPrivate] = useState(false);

  if (!name) return null;

  function handleClick() {
    if (!active) {
      onOpen?.();
      return;
    }

    setShowPrivate(true);
    setTimeout(() => setShowPrivate(false), 2600);
  }

  return (
    <article className="surface-panel relative overflow-hidden rounded-md text-white transition duration-300 ease-out hover:-translate-y-0.5 hover:border-[color:var(--line-strong)] hover:bg-[#211130]">
      {showPrivate && (
        <div className="absolute inset-x-0 top-0 z-10 bg-[#8423d9] px-3 py-2 text-center text-sm font-bold text-white">
          Still active, notes stay private for now.
        </div>
      )}

      <button
        type="button"
        className="flex h-full w-full items-center gap-4 p-4 text-left"
        onClick={handleClick}
      >
        <Image
          src={thumbnail}
          alt={`${name} machine`}
          width={76}
          height={76}
          className="h-16 w-16 shrink-0 rounded-md border border-[color:var(--line)] bg-[#09070d]/70 object-contain p-2 sm:h-20 sm:w-20"
        />
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-3">
            <h3 className="truncate text-lg font-bold">{name}</h3>
            {active ? (
              <FaLock className="mt-1 shrink-0 text-[#b777ff]" />
            ) : (
              <FaUnlock className="mt-1 shrink-0 text-[#77d28a]" />
            )}
          </div>
          <div className="mt-3 grid grid-cols-2 gap-3 text-sm">
            <div>
              <span className="block text-[#81758f]">OS</span>
              <span className="font-semibold">{os}</span>
            </div>
            <div>
              <span className="block text-[#81758f]">Difficulty</span>
              <Difficulty difficulty={difficulty} />
            </div>
          </div>
        </div>
      </button>
    </article>
  );
}

interface DifficultyProps {
  difficulty: "Easy" | "Medium" | "Hard" | "Insane" | string;
}

export function Difficulty(props: DifficultyProps) {
  let className = "font-semibold ";
  if (props.difficulty === "Easy") className += "text-[#77d28a]";
  if (props.difficulty === "Medium") className += "text-[#d8b6ff]";
  if (props.difficulty === "Hard") className += "text-[#ff7d6e]";
  if (props.difficulty === "Insane") className += "text-[#b777ff]";
  return <span className={className}>{props.difficulty}</span>;
}

export function HTBWriteupSpotlight({
  writeup,
  onBack,
}: {
  writeup: HTBData;
  onBack: () => void;
}) {
  return (
    <article className="surface-panel flex h-[calc(100svh-5.5rem)] animate-[spotlight-in_320ms_ease-out] flex-col overflow-hidden rounded-md text-[#f4f0ff]">
      <header className="shrink-0 border-b border-[color:var(--line)] bg-[#09070d]/35 p-4 sm:p-6">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
          <div className="flex min-w-0 items-center gap-4">
            <Image
              src={writeup.thumbnail}
              alt={`${writeup.name} machine`}
              width={92}
              height={92}
              className="h-16 w-16 shrink-0 rounded-md border border-[color:var(--line)] bg-[#09070d]/70 object-contain p-2 sm:h-20 sm:w-20"
            />
            <div className="min-w-0">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#81758f]">
                HackTheBox writeup
              </p>
              <h3 className="mt-2 truncate text-3xl font-black leading-none sm:text-5xl">
                {writeup.name}
              </h3>
              <div className="mt-3 flex flex-wrap gap-3 text-sm">
                <span className="rounded-md bg-[#181321] px-2.5 py-1 font-bold text-[#f4f0ff]">
                  {writeup.os}
                </span>
                <span className="rounded-md bg-[#181321] px-2.5 py-1">
                  <Difficulty difficulty={writeup.difficulty} />
                </span>
              </div>
            </div>
          </div>

          <button type="button" className="btn-secondary" onClick={onBack}>
            <LuArrowLeft />
            All machines
          </button>
        </div>
      </header>

      <div className="min-h-0 flex-1">
        <Markdown className="h-full min-h-0 rounded-none px-5 py-5 sm:px-7 lg:px-10">
          {writeup.writeup}
        </Markdown>
      </div>
    </article>
  );
}
