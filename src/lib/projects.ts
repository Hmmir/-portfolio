import type { TagColor } from "@/components/ProjectCard";

export interface Contributor {
  login: string;
  avatar_url: string;
  html_url: string;
  contributions: number;
}

export interface Project {
  username: string;
  repo: string;
  description: string;
  demoVideo?: string;
  stars?: number;
  forks?: number;
  contributors?: number;
  tags?: { name: string; color: TagColor }[];
  slug: string;
  date: string;
  fullDescription: string[];
}

export async function getContributors(
  username: string,
  repo: string
): Promise<Contributor[]> {
  try {
    const res = await fetch(
      `https://api.github.com/repos/${username}/${repo}/contributors?per_page=10`,
      {
        headers: process.env.GITHUB_TOKEN
          ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` }
          : {},
        next: { revalidate: 3600 }, // Cache for 1 hour
      }
    );

    if (!res.ok) return [];
    return res.json();
  } catch {
    return [];
  }
}

export const projects: Project[] = [
  {
    username: "Hmmir",
    repo: "Selfdeploy-T1",
    description:
      "Хакатон‑проект (1 место, T1): генератор production‑ready CI/CD пайплайнов без DevOps.",
    tags: [
      { name: "Python", color: "blue" },
      { name: "CI/CD", color: "cyan" },
      { name: "Docker", color: "blue" },
    ],
    slug: "selfdeploy-t1",
    date: "2025",
    contributors: 1,
    fullDescription: [
      "Проект‑победитель хакатона T1 (трек Self‑Deploy).",
      "Идея: по репозиторию определить стек и сгенерировать production‑ready пайплайн CI/CD (GitHub Actions / GitLab CI / Jenkins), включая этапы сборки/тестов/деплоя и Docker‑упаковку.",
      "Фокус — воспроизводимость и удобный запуск: переменные окружения, базовые проверки и понятные шаблоны деплоя.",
    ],
  },
  {
    username: "Hmmir",
    repo: "VTB_API_HACK",
    description: "Хакатон‑проект: интеграция с внешними API + демо‑видео.",
    demoVideo: "/demos/vtb-api-hack-demo.mp4",
    tags: [
      { name: "Python", color: "blue" },
      { name: "API", color: "cyan" },
      { name: "Hackathon", color: "yellow" },
    ],
    slug: "vtb-api-hack",
    date: "2024–2025",
    contributors: 1,
    fullDescription: [
      "Проект создан в рамках VTB API Hack.",
      "Реализована интеграция с внешними API, обработка данных и демонстрационный сценарий.",
      "На странице проекта доступно короткое демо‑видео.",
    ],
  },
  {
    username: "Hmmir",
    repo: "coursework",
    description:
      "Курсовая: формирование реляционной БД результатов торгов на Московской Бирже.",
    tags: [
      { name: "PostgreSQL", color: "blue" },
      { name: "Data", color: "cyan" },
    ],
    slug: "coursework-moex",
    date: "2024",
    contributors: 1,
    fullDescription: [
      "Курсовая работа по построению реляционной базы данных для результатов торгов на Московской Бирже.",
      "Сбор, нормализация и загрузка данных; проектирование схемы и запросов для аналитики.",
    ],
  },
  {
    username: "Hmmir",
    repo: "project-from-Yandex-Lyceum",
    description: "Яндекс Лицей: проекты по анализу данных.",
    tags: [
      { name: "Python", color: "blue" },
      { name: "Pandas", color: "cyan" },
    ],
    slug: "yandex-lyceum-data",
    date: "2023–2024",
    contributors: 1,
    fullDescription: [
      "Подборка учебных проектов по анализу данных.",
      "Фокус: обработка данных, визуализация и практические задачи.",
    ],
  },
  {
    username: "Hmmir",
    repo: "project-from-Yandex-Lyceum-ml-",
    description: "Яндекс Лицей: проекты по машинному обучению.",
    tags: [
      { name: "ML", color: "purple" },
      { name: "Python", color: "blue" },
    ],
    slug: "yandex-lyceum-ml",
    date: "2023–2024",
    contributors: 1,
    fullDescription: [
      "Учебные проекты по машинному обучению.",
      "Фокус: базовые модели, метрики и анализ результатов.",
    ],
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

