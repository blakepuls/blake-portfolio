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
  const hasThumbnail = Boolean(project.thumbnail && project.thumbnail !== "N/A");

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
      text.replace(/\s+/g, " ").trim().split(" ").slice(0, wordCount).join(" ") +
      "..."
    );
  }

  return (
    <article
      className="surface-panel group flex min-h-full cursor-pointer flex-col overflow-hidden rounded-md transition hover:-translate-y-1 hover:border-[color:var(--line-strong)] hover:bg-[#171121]"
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
      <div className="relative aspect-[16/9] overflow-hidden bg-[#1d1428]">
        {hasThumbnail ? (
          <Image
            src={project.thumbnail}
            alt={`${project.title} screenshot`}
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover transition duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full items-center justify-center bg-[#100b18] p-8 text-center text-2xl font-black text-[#f4f0ff]">
            {project.title}
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#09070d]/54 via-transparent to-transparent opacity-75 transition group-hover:opacity-45" />
        <div className="project-date-badge absolute left-4 top-4">
          {project.year}
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-4 p-4 sm:p-5">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <h3 className="text-2xl font-black leading-tight text-[#f4f0ff]">
              {project.title}
            </h3>
            {showPrivate && (
              <p className="mt-1 text-sm font-semibold text-[#d8b6ff]">
                Source is private for this project.
              </p>
            )}
          </div>
          <button
            type="button"
            aria-label={`Open ${project.title} source`}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-[color:var(--line)] bg-[#181321] text-xl text-[#f4f0ff] transition hover:border-[color:var(--line-strong)] hover:bg-[#241532]"
            onClick={(event) => repoClick(event, project.sourceCodeLink)}
          >
            {project.private ? <LuLock /> : <AiFillGithub />}
          </button>
        </div>

        <p className="text-sm leading-6 text-[#b7abc9]">
          {ellipsisText(project.description, 34)}
        </p>

        <div className="flex flex-wrap gap-2">
          {project.techUsed.map((tech) => (
            <Tech key={tech} tech={tech} />
          ))}
        </div>

        <button
          type="button"
          className="mt-auto inline-flex w-full items-center justify-between rounded-md border border-[color:var(--line)] bg-[#1b1028] px-3 py-2 text-sm font-bold text-[#f4f0ff] transition hover:-translate-y-0.5 hover:border-[color:var(--line-strong)] hover:bg-[#2a1240]"
          onClick={(event) => {
            event.stopPropagation();
            onOpen();
          }}
        >
          Open project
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
  const hasThumbnail = Boolean(project.thumbnail && project.thumbnail !== "N/A");

  function openSource() {
    if (project.private) {
      setShowPrivate(true);
      setTimeout(() => setShowPrivate(false), 2400);
      return;
    }

    window.open(project.sourceCodeLink, "_blank", "noopener,noreferrer");
  }

  return (
    <section className="surface-panel animate-[spotlight-in_320ms_ease-out] overflow-hidden rounded-md text-[#f4f0ff]">
      <div className="border-b border-[color:var(--line)] p-5 sm:p-7">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-3xl">
            <div className="project-date-badge mb-3">
              {project.year}
            </div>
            <h3 className="text-4xl font-black leading-none sm:text-5xl">
              {project.title}
            </h3>
            {showPrivate && (
              <p className="mt-3 max-w-md rounded-md border border-[color:var(--line)] bg-[#09070d]/78 px-3 py-2 text-sm font-semibold text-[#d8b6ff]">
                Source is private for this project.
              </p>
            )}
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              className="btn-secondary"
              onClick={onBack}
            >
              <LuArrowLeft />
              Back
            </button>
            <button
              type="button"
              className="btn-primary"
              onClick={openSource}
            >
              {project.private ? "Private source" : "View source"}
              {project.private ? <LuLock /> : <AiFillGithub />}
            </button>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.techUsed.map((tech) => (
            <Tech key={tech} tech={tech} />
          ))}
        </div>
      </div>

      <div>
        <div className="min-w-0">
          <div className="relative bg-[#09070d]/60 p-4 sm:p-6">
            <div className="relative mx-auto aspect-[16/9] max-h-[30rem] overflow-hidden rounded-md border border-[color:var(--line)] bg-[#0d0a12]">
              {hasThumbnail ? (
                <Image
                  src={project.thumbnail}
                  alt={`${project.title} screenshot`}
                  fill
                  sizes="(min-width: 1024px) 72vw, 92vw"
                  className="object-contain"
                />
              ) : (
                <div className="flex h-full items-center justify-center p-8 text-center text-4xl font-black">
                  {project.title}
                </div>
              )}
            </div>
          </div>

          <Markdown className="max-h-[44rem] rounded-none border-t border-[color:var(--line)] px-5 py-5 sm:px-7 lg:max-h-[48rem]">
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
    <div className="flex h-8 items-center justify-center gap-1 rounded-md border border-[color:var(--line)] bg-[#181321] px-2">
      {showImage && (
        <Image
          src={`/images/technology/${imgSrc}.svg`}
          alt=""
          width={20}
          height={20}
          onError={() => setShowImage(false)}
          className="h-5 w-5 rounded-sm"
        />
      )}
      <span className="text-xs font-semibold text-[#c9bed8]">{tech}</span>
    </div>
  );
}
