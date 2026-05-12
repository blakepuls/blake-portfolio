"use client";

import Image from "next/image";
import Modal from "@/components/Modal";
import { useState } from "react";
import Markdown from "../Markdown";
import { FaLock, FaUnlock } from "react-icons/fa";

export type HTBData = {
  id: string;
  name: string;
  difficulty: string;
  thumbnail: string;
  writeup: string;
  os: string;
  active: boolean;
};

export function HTB({
  name,
  difficulty,
  thumbnail,
  os,
  writeup,
  active,
}: HTBData) {
  const [writeupModalOpen, setWriteupModalOpen] = useState(false);
  const [showPrivate, setShowPrivate] = useState(false);

  if (!name) return null;

  function handleClick() {
    if (!active) {
      setWriteupModalOpen(true);
      return;
    }

    setShowPrivate(true);
    setTimeout(() => setShowPrivate(false), 2600);
  }

  return (
    <article className="surface-panel relative overflow-hidden rounded-md text-white transition hover:-translate-y-0.5 hover:border-[color:var(--line-strong)] hover:bg-[#211130]">
      <WriteupModal
        thumbnail={thumbnail}
        name={name}
        difficulty={difficulty}
        os={os}
        isOpen={writeupModalOpen}
        writeup={writeup}
        onClose={() => setWriteupModalOpen(false)}
      />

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

function Difficulty(props: DifficultyProps) {
  let className = "font-semibold ";
  if (props.difficulty === "Easy") className += "text-[#77d28a]";
  if (props.difficulty === "Medium") className += "text-[#d8b6ff]";
  if (props.difficulty === "Hard") className += "text-[#ff7d6e]";
  if (props.difficulty === "Insane") className += "text-[#b777ff]";
  return <span className={className}>{props.difficulty}</span>;
}

interface WriteupPasswordProps {
  isOpen: boolean;
  writeup: string;
  thumbnail: string;
  name: string;
  difficulty: string;
  os: string;
  onClose: () => void;
}

function WriteupModal(props: WriteupPasswordProps) {
  return (
    <Modal onClose={props.onClose} isOpen={props.isOpen}>
      <section className="surface-panel max-h-[88svh] w-[min(92vw,72rem)] overflow-hidden rounded-md text-[#f4f0ff]">
        <section className="flex items-center gap-4 border-b border-[color:var(--line)] p-4">
          <Image
            src={props.thumbnail}
            alt={`${props.name} machine`}
            width={72}
            height={72}
            className="h-16 w-16 rounded-md border border-[color:var(--line)] bg-[#09070d] object-contain p-2"
          />
          <div className="min-w-0">
            <h1 className="truncate text-2xl font-black">{props.name}</h1>
            <div className="mt-1 flex gap-5 text-sm text-[#b7abc9]">
              <span>{props.os}</span>
              <Difficulty difficulty={props.difficulty} />
            </div>
          </div>
        </section>
        <Markdown className="max-h-[72svh] p-4 sm:p-6">
          {props.writeup}
        </Markdown>
      </section>
    </Modal>
  );
}
