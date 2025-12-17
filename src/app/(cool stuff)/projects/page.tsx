import ProjectCard from "@/components/ProjectCard";
import HorizontalCarousel from "@/components/HorizontalCarousel";
import { projects, getContributors } from "@/lib/projects";
import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Проекты",
  description: `Проекты и pet‑проекты ${site.name}: DevOps, Python, API и веб-разработка.`,
};

export default async function Projects() {
  // Fetch contributors for all projects
  const projectsWithContributors = await Promise.all(
    projects.map(async (project) => ({
      ...project,
      contributors: await getContributors(project.username, project.repo),
    }))
  );
  return (
    <div className="p-6 max-w-6xl mx-auto flex-1">

      {/* Projects Section */}
      <section className="mb-12">
        <div className="flex justify-between items-center mb-8 animate-fade-slide-up">
          <h1 className="text-3xl font-bold flex items-center gap-2">
            <span className="text-accent">★</span> Проекты
          </h1>
        </div>

        {projectsWithContributors.length > 0 ? (
          <HorizontalCarousel>
            {projectsWithContributors.map((project, index) => (
              <div
                key={project.slug}
                className="flex-none snap-start basis-[85%] sm:basis-[70%] md:basis-[52%] lg:basis-[42%] xl:basis-[38%]"
              >
                <div
                  className="animate-pop-in hover:scale-[1.02] transition-transform"
                  style={{ animationDelay: `${(index + 1) * 100}ms` }}
                >
                  <ProjectCard {...project} from="projects" />
                </div>
              </div>
            ))}
          </HorizontalCarousel>
        ) : (
          <p className="text-muted text-center py-12">Пока нет проектов.</p>
        )}
      </section>
    </div>
  );
}
