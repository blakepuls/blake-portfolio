import { ProjectData } from "@/components/Project";
import matter from "gray-matter";
import path from "path";
import fs from "fs";
import Intro from "@/components/Intro";
import { HTB, HTBData } from "@/components/HTB";
import ProjectsShowcase from "@/components/ProjectsShowcase";

async function getSortedProjectsData(): Promise<ProjectData[]> {
  const projectsDirectory = path.join(process.cwd(), "src/projects");
  const fileNames = fs.readdirSync(projectsDirectory);
  const allProjectsData = await Promise.all(
    fileNames.map(async (fileName) => {
      const id = fileName.replace(/\.md$/, "");
      const fullPath = path.join(projectsDirectory, fileName);
      const fileContents = fs.readFileSync(fullPath, "utf8");
      const matterResult = matter(fileContents);
      const order = matterResult.data.order ?? 999;

      return {
        id,
        title: matterResult.data.title,
        thumbnail: matterResult.data.thumbnail,
        sourceCodeLink: matterResult.data.sourceCodeLink,
        year: matterResult.data.year,
        techUsed: matterResult.data.techUsed,
        private: matterResult.data.private,
        description: matterResult.content,
        order,
      } as ProjectData;
    })
  );

  // Sort by year, if it's "Current" then it's at the top, then by order. So current - 2024 - 2023 - 2022 - 2021
  return allProjectsData.sort((a, b) => {
    if (a.year === "Current" && b.year !== "Current") {
      return -1;
    } else if (a.year !== "Current" && b.year === "Current") {
      return 1;
    }

    if (a.year < b.year) {
      return 1;
    } else if (a.year > b.year) {
      return -1;
    }

    return a.order - b.order;
  });
}

async function getSortedHTBData(): Promise<HTBData[]> {
  const projectsDirectory = path.join(process.cwd(), "src/writeups");
  const fileNames = fs.readdirSync(projectsDirectory);
  const allProjectsData = await Promise.all(
    fileNames.map(async (fileName) => {
      const id = fileName.replace(/\.md$/, "");
      const fullPath = path.join(projectsDirectory, fileName);
      const fileContents = fs.readFileSync(fullPath, "utf8");
      const matterResult = matter(fileContents);

      return {
        id,
        writeup: matterResult.data.active ? undefined : matterResult.content,
        ...matterResult.data,
      } as HTBData;
    })
  );

  // Sort by non active, then by difficulty
  // Insane -> Hard -> Medium -> Easy
  return allProjectsData.sort((a, b) => {
    if (a.active && !b.active) {
      return 1;
    } else if (!a.active && b.active) {
      return -1;
    }

    if (a.difficulty === "Insane" && b.difficulty !== "Insane") {
      return -1;
    } else if (a.difficulty !== "Insane" && b.difficulty === "Insane") {
      return 1;
    }

    if (a.difficulty === "Hard" && b.difficulty !== "Hard") {
      return -1;
    } else if (a.difficulty !== "Hard" && b.difficulty === "Hard") {
      return 1;
    }

    if (a.difficulty === "Medium" && b.difficulty !== "Medium") {
      return -1;
    } else if (a.difficulty !== "Medium" && b.difficulty === "Medium") {
      return 1;
    }

    if (a.difficulty === "Easy" && b.difficulty !== "Easy") {
      return -1;
    } else if (a.difficulty !== "Easy" && b.difficulty === "Easy") {
      return 1;
    }

    return 0;
  });
}

export default async function Home() {
  const posts = await getSortedProjectsData();
  const writeups = await getSortedHTBData();

  return (
    <main className="w-full">
      <Intro />

      <section id="work" className="section-band">
        <div className="section-shell pt-12 sm:pt-16">
          <div className="section-heading">
            <h2>Projects</h2>
            <p>
              Selected builds across web apps, community tools, infrastructure,
              and automation.
            </p>
          </div>

          <ProjectsShowcase projects={posts} />
        </div>
      </section>

      <section id="security" className="section-band-muted text-white">
        <div className="section-shell">
          <div className="section-heading">
            <h2>HackTheBox</h2>
            <p>
              Retired machine notes from security practice, kept public when the
              path is worth documenting.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {writeups.map((writeup) => {
              return (
                <HTB
                  key={writeup.id}
                  os={writeup.os}
                  difficulty={writeup.difficulty}
                  id={writeup.id}
                  name={writeup.name}
                  thumbnail={writeup.thumbnail}
                  writeup={writeup.writeup}
                  active={writeup.active}
                />
              );
            })}
          </div>
        </div>
      </section>

      <section id="contact" className="section-band">
        <div className="section-shell">
          <div className="surface-panel grid gap-6 rounded-md p-6 sm:p-8 lg:grid-cols-[1fr_auto] lg:items-center">
            <div className="section-heading mb-0">
              <h2>Contact</h2>
              <p className="max-w-2xl">
                If one of these projects is close to what you need, or you want
                to hear how I approach the work, reach out.
              </p>
            </div>
            <a
              className="btn-primary w-full sm:w-auto"
              href="mailto:blake.puls@outlook.com"
            >
              blake.puls@outlook.com
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
