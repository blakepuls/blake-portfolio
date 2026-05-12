"use client";

import Image from "next/image";
import { useState } from "react";
import { AiFillGithub } from "react-icons/ai";
import { LuArrowLeft, LuArrowUpRight, LuLock } from "react-icons/lu";
import Markdown from "../Markdown";

export type ProjectData = {
  id: string;
  title: string;
  thumbnail: string;
  sourceCodeLink: string;
  year: string;
  techUsed: string[];
  private: boolean;
  description: string;
  order: number;
};

interface ProjectProps {
  project: ProjectData;
  onOpen: () => void;
}

export function Project({ project, onOpen }: ProjectProps) {
  const [showPrivate, setShowPrivate] = useState(false);
  const hasThumbnail = Boolean(
    project.thumbnail && project.thumbnail !== "N/A",
  );

  function repoClick(event: React.MouseEvent<HTMLButtonElement>, url: string) {
    event.stopPropagation();

    if (project.private) {
      setShowPrivate(true);
      setTimeout(() => setShowPrivate(false), 2400);
      return;
    }

    window.open(url, "_blank", "noopener,noreferrer");
  }

  function ellipsisText(text: string, wordCount: number) {
    return (
      text
        .replace(/\s+/g, " ")
        .trim()
        .split(" ")
        .slice(0, wordCount)
        .join(" ") + "..."
    );
  }

  return (
    <article
      className="group flex min-h-full cursor-pointer flex-col overflow-hidden rounded-md transition duration-300 ease-out hover:-translate-y-1 hover:border-[color:var(--line-strong)] hover:bg-[#171121] surface-panel"
      role="button"
      tabIndex={0}
      onClick={onOpen}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onOpen();
        }
      }}
      aria-label={`Open ${project.title} project notes`}
    >
      <div className="relative bg-[#1d1428] aspect-[16/9] overflow-hidden">
        {hasThumbnail ? (
          <Image
            src={project.thumbnail}
            alt={`${project.title} screenshot`}
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover group-hover:scale-[1.03] transition duration-500"
          />
        ) : (
          <div className="flex justify-center items-center bg-[#100b18] p-8 h-full font-black text-[#f4f0ff] text-2xl text-center">
            {project.title}
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#09070d]/54 via-transparent to-transparent opacity-75 group-hover:opacity-45 transition" />
        <div className="top-4 left-4 absolute project-date-badge">
          {project.year}
        </div>
      </div>

      <div className="flex flex-col flex-1 gap-4 p-4 sm:p-5">
        <div className="flex justify-between items-start gap-4">
          <div className="min-w-0">
            <h3 className="font-black text-[#f4f0ff] text-2xl leading-tight">
              {project.title}
            </h3>
            {showPrivate && (
              <p className="mt-1 font-semibold text-[#d8b6ff] text-sm">
                Source is private for this project.
              </p>
            )}
          </div>
          <button
            type="button"
            aria-label={`Open ${project.title} source`}
            className="inline-flex justify-center items-center bg-[#181321] hover:bg-[#241532] border border-[color:var(--line)] hover:border-[color:var(--line-strong)] rounded-md w-10 h-10 text-[#f4f0ff] text-xl transition shrink-0"
            onClick={(event) => repoClick(event, project.sourceCodeLink)}
          >
            {project.private ? <LuLock /> : <AiFillGithub />}
          </button>
        </div>

        <p className="text-[#b7abc9] text-sm leading-6">
          {ellipsisText(project.description, 34)}
        </p>

        <div className="flex flex-wrap gap-2">
          {project.techUsed.map((tech) => (
            <Tech key={tech} tech={tech} />
          ))}
        </div>

        <button
          type="button"
          className="inline-flex justify-between items-center bg-[#1b1028] hover:bg-[#2a1240] mt-auto px-3 py-2 border border-[color:var(--line)] hover:border-[color:var(--line-strong)] rounded-md w-full font-bold text-[#f4f0ff] text-sm transition hover:-translate-y-0.5"
          onClick={(event) => {
            event.stopPropagation();
            onOpen();
          }}
        >
          Read more
          <LuArrowUpRight />
        </button>
      </div>
    </article>
  );
}

export function ProjectSpotlight({
  project,
  onBack,
}: {
  project: ProjectData;
  onBack: () => void;
}) {
  const [showPrivate, setShowPrivate] = useState(false);
  const hasThumbnail = Boolean(
    project.thumbnail && project.thumbnail !== "N/A",
  );

  function openSource() {
    if (project.private) {
      setShowPrivate(true);
      setTimeout(() => setShowPrivate(false), 2400);
      return;
    }

    window.open(project.sourceCodeLink, "_blank", "noopener,noreferrer");
  }

  return (
    <section className="rounded-md overflow-hidden text-[#f4f0ff] animate-[spotlight-in_320ms_ease-out] surface-panel">
      <div className="p-5 sm:p-7 border-[color:var(--line)] border-b">
        <div className="flex lg:flex-row flex-col lg:justify-between lg:items-start gap-5">
          <div className="max-w-3xl">
            <div className="mb-3 project-date-badge">{project.year}</div>
            <h3 className="font-black text-4xl sm:text-5xl leading-none">
              {project.title}
            </h3>
            {showPrivate && (
              <p className="bg-[#09070d]/78 mt-3 px-3 py-2 border border-[color:var(--line)] rounded-md max-w-md font-semibold text-[#d8b6ff] text-sm">
                Source is private for this project.
              </p>
            )}
          </div>

          <div className="flex sm:flex-row flex-col gap-3">
            <button type="button" className="btn-secondary" onClick={onBack}>
              <LuArrowLeft />
              Back
            </button>
            <button type="button" className="btn-primary" onClick={openSource}>
              {project.private ? "Private source" : "View source"}
              {project.private ? <LuLock /> : <AiFillGithub />}
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mt-5">
          {project.techUsed.map((tech) => (
            <Tech key={tech} tech={tech} />
          ))}
        </div>
      </div>

      <div>
        <div className="min-w-0">
          <div className="relative bg-[#09070d]/60 p-4 sm:p-6">
            <div className="relative bg-[#0d0a12] mx-auto border border-[color:var(--line)] rounded-md max-h-[30rem] aspect-[16/9] overflow-hidden">
              {hasThumbnail ? (
                <Image
                  src={project.thumbnail}
                  alt={`${project.title} screenshot`}
                  fill
                  sizes="(min-width: 1024px) 72vw, 92vw"
                  className="object-contain"
                />
              ) : (
                <div className="flex justify-center items-center p-8 h-full font-black text-4xl text-center">
                  {project.title}
                </div>
              )}
            </div>
          </div>

          <Markdown className="px-5 sm:px-7 py-5 border-[color:var(--line)] border-t rounded-none max-h-[44rem] lg:max-h-[48rem]">
            {project.description}
          </Markdown>
        </div>
      </div>
    </section>
  );
}

interface TechProps {
  tech: string;
}

export function Tech({ tech }: TechProps) {
  const [showImage, setShowImage] = useState(true);

  let imgSrc = tech;

  switch (tech) {
    case "C#":
      imgSrc = "csharp";
      break;
    case ".NET":
      imgSrc = "dotnet";
      break;
  }

  return (
    <div className="flex justify-center items-center gap-1 bg-[#181321] px-2 border border-[color:var(--line)] rounded-md h-8">
      {showImage && (
        <Image
          src={`/images/technology/${imgSrc}.svg`}
          alt=""
          width={20}
          height={20}
          onError={() => setShowImage(false)}
          className="rounded-sm w-5 h-5"
        />
      )}
      <span className="font-semibold text-[#c9bed8] text-xs">{tech}</span>
    </div>
  );
}
