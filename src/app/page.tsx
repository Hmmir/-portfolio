import ProjectCard from "@/components/ProjectCard";
import RecentCommits from "@/components/RecentCommits";
import ClickMe from "@/components/ClickMe";
import ThemeCard from "@/components/ThemeCard";
import Link from "next/link";
import Image from "next/image";
import { projects, getContributors } from "@/lib/projects";
import { site } from "@/lib/site";

export default async function Home() {
  // Fetch contributors for featured projects
  const projectsWithContributors = await Promise.all(
    projects.slice(0, 2).map(async (project) => ({
      ...project,
      contributors: await getContributors(project.username, project.repo),
    }))
  );
  return (
    <div className="p-4 max-w-6xl mx-auto flex flex-col flex-1 w-full overflow-x-hidden">

      {/* Hero Section */}
      <section id="about" className="mb-4">
        <div className="flex items-start gap-4">
          <Image
            src="/me.png"
            alt={site.name}
            width={80}
            height={80}
            className="rounded-full object-cover shrink-0 w-16 h-16 sm:w-20 sm:h-20 animate-float"
          />
          <div>
            <h1 className="text-lg sm:text-2xl font-bold mb-2 animate-fade-slide-right">
              Привет! Я <span className="text-accent">{site.name}</span>
            </h1>
            <p className="text-muted leading-relaxed mb-3 max-w-2xl text-xs sm:text-sm animate-fade-slide-up delay-100">
              DevOps инженер и Python разработчик: Docker/CI/CD, FastAPI и Telegram-боты, мониторинг и инфраструктура.
              Сейчас строю стартап{" "}
              <a
                href={site.links.startup.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent hover:underline"
              >
                {site.links.startup.name}
              </a>
              .
            </p>
            <div className="flex flex-wrap gap-2 sm:gap-4 text-xs sm:text-sm animate-fade-slide-up delay-200">
              <a href={site.links.github.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 sm:gap-2 text-muted hover:text-hover transition-colors">
                <GithubIcon /> <span className="hidden sm:inline">GitHub</span>
              </a>
              <a href={site.links.telegram.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 sm:gap-2 text-muted hover:text-hover transition-colors">
                <TelegramIcon /> <span className="hidden sm:inline">Telegram</span>
              </a>
              <a href={`mailto:${site.email}`} className="flex items-center gap-1 sm:gap-2 text-muted hover:text-hover transition-colors">
                <MailIcon /> <span className="hidden sm:inline">{site.email}</span>
              </a>
              <a href="/about" className="text-muted hover:text-hover transition-colors">
                <span className="hidden sm:inline">Подробнее обо мне →</span>
                <span className="sm:hidden">Обо мне →</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section id="projects" className="mb-8 pb-6 border-b border-card-border animate-fade-slide-up delay-300">
        <div className="flex justify-between items-center mb-3">
          <h2 className="text-lg font-bold flex items-center gap-2">
            <span className="text-accent">★</span> Избранные проекты
          </h2>
          <Link href="/projects" className="text-accent text-sm hover:underline">Все проекты →</Link>
        </div>
        {projectsWithContributors.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 min-w-0">
            {projectsWithContributors.map((project, index) => (
              <div key={project.slug} className={`animate-pop-in delay-${(index + 4) * 100}`}>
                <ProjectCard {...project} from="home" />
              </div>
            ))}
          </div>
        ) : (
          <p className="text-muted text-center py-6">Пока нет проектов.</p>
        )}
      </section>


      {/* Bento Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-4">
        {/* Let's Connect */}
        <div className="card p-3! shadow-lg shadow-accent/10 animate-pop-in delay-500 hover:scale-[1.02] transition-transform h-full flex flex-col">
          <h3 className="font-bold mb-1 flex items-center gap-2 text-sm">
            <span>💬</span> Связаться
          </h3>
          <p className="text-xs text-muted mb-2 hidden sm:block flex-1">
            Быстрее всего отвечаю в Telegram.
          </p>
          <a href={site.links.telegram.url} target="_blank" rel="noopener noreferrer" className="block w-full bg-card-border hover:bg-muted text-white text-center py-1.5 rounded-lg text-xs transition-colors mt-auto">
            Написать в Telegram →
          </a>
        </div>

        {/* Location */}
        <div className="card p-3! shadow-lg shadow-accent/10 animate-pop-in delay-600 hover:scale-[1.02] transition-transform h-full flex flex-col">
          <h3 className="font-bold mb-1 flex items-center gap-2 text-sm">
            <span>📍</span> Локация
          </h3>
          <p className="text-xs text-muted hidden sm:block">
            Сейчас в
          </p>
          <p className="text-accent font-bold text-xl text-center flex-1 flex items-center justify-center">{site.location.city}</p>
        </div>

        {/* Counter Widget */}
        <div className="animate-pop-in delay-700">
          <ClickMe />
        </div>

        {/* Theme Switcher */}
        <div className="animate-pop-in delay-800">
          <ThemeCard />
        </div>
      </div>

      {/* Recent Commits */}
      <div className="card p-3! shadow-lg shadow-accent/10 flex flex-col flex-1 min-h-[200px] md:min-h-0 animate-fade-slide-up delay-800">
        <div className="flex justify-between items-center mb-2">
          <h3 className="font-bold flex items-center gap-2 text-sm">
            <span>✨</span> Последние коммиты
          </h3>
          <span className="text-xs text-muted hidden sm:inline">[info]</span>
        </div>
        <div className="flex-1 overflow-auto">
          <RecentCommits />
        </div>
        <a href={site.links.github.url} target="_blank" rel="noopener noreferrer" className="text-foreground text-xs mt-2 inline-block hover:underline">
          Открыть на GitHub →
        </a>
      </div>

    </div>
  );
}


function GithubIcon() {
  return (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
    </svg>
  );
}

function TelegramIcon() {
  return (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
      <path d="M9.993 15.674 9.8 19.5c.278 0 .398-.12.542-.264l1.3-1.24 2.694 1.97c.494.273.846.13.972-.458l1.763-8.25.001-.001c.148-.688-.249-.957-.73-.777L3.64 9.88c-.66.257-.65.626-.113.792l3.82 1.19 8.874-5.6c.418-.277.8-.124.486.154z" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M3 8l9 6 9-6M5 6h14a2 2 0 012 2v10a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2z"
      />
    </svg>
  );
}
