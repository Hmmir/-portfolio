import Image from "next/image";
import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Обо мне",
  description: `Подробнее о ${site.name}: DevOps, Python, Telegram-боты и веб-разработка.`,
};

export default function About() {
  return (
    <div className="p-6 max-w-6xl mx-auto flex-1">

      {/* About Me Section */}
      <section className="mb-12">
        <h1 className="text-3xl font-bold mb-4 text-center animate-fade-slide-up">
          <span className="text-accent">{site.name}</span>
        </h1>

        <div className="card p-4 mb-6 shadow-lg shadow-accent/10 animate-pop-in delay-100">
          <div className="flex flex-row gap-4 md:gap-6">
            {/* Profile Image */}
            <div className="shrink-0 w-24 md:w-48 aspect-3/4 relative overflow-hidden rounded-lg animate-float">
              <Image
                src="/me.png"
                alt={site.name}
                fill
                className="object-cover"
              />
            </div>

            <p className="text-muted flex-1 text-sm animate-fade-slide-right delay-200">
              DevOps инженер и Python разработчик. Автоматизирую деплой и эксплуатацию небольших сервисов, пишу API на FastAPI и Telegram-ботов.
              <br />
              Делаю фронтенд на React/Vue/TypeScript и сейчас строю стартап{" "}
              <a
                href={site.links.startup.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent font-medium hover:underline"
              >
                {site.links.startup.name}
              </a>
              .
            </p>
          </div>
        </div>

        {/* About Me */}
        <div className="card p-4 shadow-lg shadow-accent/10 animate-pop-in delay-300 hover:scale-[1.01] transition-transform">
          <h2 className="font-bold mb-3 flex items-center gap-2">
            Коротко
          </h2>
          <ul className="space-y-2 text-muted text-sm">
            <li className="animate-fade-slide-up delay-400">• DevOps: Docker, docker-compose, GitHub Actions, Nginx, Prometheus + Grafana</li>
            <li className="animate-fade-slide-up delay-500">• Backend: Python (FastAPI, aiogram), PostgreSQL, Redis</li>
            <li className="animate-fade-slide-up delay-600">• Frontend: React, Vue.js, TypeScript</li>
            <li className="animate-fade-slide-up delay-700">• Локация: <span className="text-accent">{site.location.full}</span></li>
          </ul>
        </div>
      </section>

    </div>
  );
}
