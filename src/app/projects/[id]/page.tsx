import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProjectDetail from "@/components/ProjectDetail";
import { getProjects } from "@/lib/content";

type Props = { params: Promise<{ id: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getProjects().map(({ id }) => ({ id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const project = getProjects().find((item) => item.id === id);
  if (!project) return {};
  return {
    title: `${project.title} | Blake Puls`,
    description: project.summary,
    openGraph: {
      title: `${project.title} | Blake Puls`,
      description: project.summary,
      url: `https://blakepuls.dev/projects/${id}`,
      images: project.thumbnail
        ? [`https://blakepuls.dev${project.thumbnail.src}`]
        : undefined,
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { id } = await params;
  const projects = getProjects();
  const project = projects.find((item) => item.id === id);
  if (!project) notFound();

  return (
    <main className="tint flex-1">
      <div className="detail-shell">
        <ProjectDetail project={project} projects={projects} />
      </div>
    </main>
  );
}
