import { HTBBoard } from "@/components/HTB";
import Intro from "@/components/Intro";
import { FeaturedProject, ProjectPanel } from "@/components/Project";
import { FEATURED } from "@/components/Project/mocks";
import ProjectDetail from "@/components/ProjectDetail";
import ResumeDetail from "@/components/ResumeDetail";
import RevealGroup from "@/components/RevealGroup";
import Showcase from "@/components/Showcase";
import WriteupDetail from "@/components/WriteupDetail";
import { getProjects, getPublishedWriteups, getWriteups } from "@/lib/content";

export default function Home() {
  const projects = getProjects();
  const published = getPublishedWriteups();
  const featured = FEATURED.flatMap(({ id, visual }) => {
    const project = projects.find((item) => item.id === id);
    return project ? [{ project, visual }] : [];
  });
  const others = projects.filter(
    ({ id }) => !FEATURED.some((item) => item.id === id),
  );

  return (
    <main className="w-full">
      <Showcase bare details={{ "/resume": <ResumeDetail /> }}>
        <Intro />
      </Showcase>

      <Showcase
        id="work"
        details={Object.fromEntries(
          projects.map((project) => [
            `/projects/${project.id}`,
            <ProjectDetail
              key={project.id}
              project={project}
              projects={projects}
            />,
          ]),
        )}
      >
        <div className="section-shell">
          <div className="section-heading mb-11">
            <h2>Projects</h2>
          </div>

          <RevealGroup className="flex flex-col gap-10 sm:gap-12 lg:gap-14">
            {featured.map(({ project, visual }, index) => (
              <div
                key={project.id}
                className="reveal reveal-card border-[color:var(--line)] [&:not(:first-child)]:border-t [&:not(:first-child)]:pt-10 sm:[&:not(:first-child)]:pt-12 lg:[&:not(:first-child)]:pt-14"
              >
                <FeaturedProject
                  project={project}
                  visual={visual}
                  lead={index === 0}
                />
              </div>
            ))}
          </RevealGroup>

          <h3 className="mb-[18px] mt-14 text-[22px] font-extrabold lg:mt-[72px]">
            More projects
          </h3>
          <RevealGroup threshold={0.1}>
            <ProjectPanel projects={others} />
          </RevealGroup>
        </div>
      </Showcase>

      <Showcase
        id="security"
        details={Object.fromEntries(
          published.map((writeup) => [
            `/htb/${writeup.id}`,
            <WriteupDetail
              key={writeup.id}
              writeup={writeup}
              published={published}
            />,
          ]),
        )}
      >
        <div className="section-shell">
          <div className="section-heading mb-8">
            <h2>HackTheBox</h2>
            <p>
              A collection of writeups for HTB, a platform for practicing
              penetration testing and cybersecurity skills
            </p>
          </div>

          <RevealGroup>
            <HTBBoard writeups={getWriteups()} />
          </RevealGroup>
        </div>
      </Showcase>
    </main>
  );
}
