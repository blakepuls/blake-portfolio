"use client";

import { useState } from "react";
import {
  Project,
  ProjectData,
  ProjectSpotlight,
} from "@/components/Project";

export default function ProjectsShowcase({
  projects,
}: {
  projects: ProjectData[];
}) {
  const [activeProjectId, setActiveProjectId] = useState<string | null>(null);
  const activeProject = projects.find((project) => project.id === activeProjectId);

  function scrollToProjects() {
    document.getElementById("projects-showcase")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }

  function openProject(projectId: string) {
    setActiveProjectId(projectId);
    requestAnimationFrame(scrollToProjects);
  }

  function showGrid() {
    setActiveProjectId(null);
    requestAnimationFrame(scrollToProjects);
  }

  if (activeProject) {
    return (
      <div id="projects-showcase" className="scroll-mt-20 space-y-5">
        <ProjectSpotlight
          project={activeProject}
          onBack={showGrid}
        />

        <div className="animate-[tray-in_260ms_ease-out]">
          <div className="mb-3 flex items-center justify-between gap-3">
            <h3 className="text-sm font-bold uppercase tracking-[0.18em] text-[#81758f]">
              Other projects
            </h3>
            <button
              type="button"
              className="text-sm font-bold text-[#d8b6ff] transition hover:text-[#f4f0ff]"
              onClick={showGrid}
            >
              Show grid
            </button>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {projects
              .filter((project) => project.id !== activeProject.id)
              .map((project) => (
                <button
                  key={project.id}
                  type="button"
                  className="surface-panel flex items-center gap-3 rounded-md p-3 text-left transition hover:-translate-y-0.5 hover:border-[color:var(--line-strong)] hover:bg-[#171121]"
                  onClick={() => openProject(project.id)}
                >
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-base font-black text-[#f4f0ff]">
                      {project.title}
                    </span>
                    <span className="project-date-badge mt-2 px-2 py-1 text-sm sm:text-sm">
                      {project.year}
                    </span>
                  </span>
                </button>
              ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div id="projects-showcase" className="grid scroll-mt-20 gap-5 lg:grid-cols-2">
      {projects.map((project, index) => (
        <div
          key={project.id}
          className="opacity-0 animate-[project-card-return_380ms_ease-out_forwards]"
          style={{ animationDelay: `${Math.min(index * 55, 330)}ms` }}
        >
          <Project project={project} onOpen={() => openProject(project.id)} />
        </div>
      ))}
    </div>
  );
}
