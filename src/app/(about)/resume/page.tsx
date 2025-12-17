"use client";

import { useState, useEffect } from "react";
import { site } from "@/lib/site";

// Note: Metadata must be in a separate file for client components
// See src/app/(about)/resume/layout.tsx for SEO metadata

const resumeData = {
  name: site.name,
  title: "DevOps инженер / Python разработчик",
  location: site.location.full,
  email: site.email,
  github: site.links.github.username,
  telegram: site.links.telegram.url,
  summary:
    "Автоматизирую деплой и эксплуатацию небольших сервисов (Docker, CI/CD, Nginx, мониторинг), пишу API на FastAPI и Telegram‑ботов. Делаю фронтенд на React/Vue/TypeScript.",
  achievements: [
    "2 место — MTC Engineer Hack",
    "2 место — HackChange (трек от МТС)",
    "1 место — Хакатон T1, трек Self‑Deploy (CI/CD без DevOps)",
    "Top‑30 — Школа аналитиков МТС Банка",
    "Финалист True Tech Champ (алгоритмический трек)",
    "Участник хакатонов: More.Tech, Alfa Hack, VTB API Hack (2024–2025)",
  ],
  skills: [
    "Linux",
    "Bash",
    "Git",
    "Docker",
    "Docker Compose",
    "Nginx",
    "GitHub Actions",
    "Kubernetes (k3s/kind) — базово",
    "Terraform/Ansible — базово",
    "Prometheus + Grafana",
    "Python (FastAPI, aiogram)",
    "PostgreSQL / Redis",
    "React / Vue / TypeScript",
  ],
  experience: [
    {
      role: "DevOps инженер",
      company: "Проектная практика / pet‑проекты",
      period: "10.2024 — настоящее время",
      highlights: [
        "Настроил docker-compose для нескольких сервисов (боты, API, Nginx), разделил сети и volume-хранилища.",
        "Собрал пайплайн GitHub Actions: билд образа и деплой на VPS по SSH с перезапуском сервисов без простоя.",
        "Включил HTTPS через Nginx + Let's Encrypt, настроил автообновление сертификатов и ротацию логов.",
        "Сделал базовый мониторинг (Prometheus exporters + Grafana) и оповещения в Telegram при недоступности.",
        "Автоматизировал бэкапы БД/медиа в S3/MinIO и проверил восстановление.",
        "Освоил основы Kubernetes на локальном стенде (k3s): Deployment, Service, readiness/liveness probes.",
      ],
    },
    {
      role: "Python разработчик",
      company: "Telegram‑боты",
      period: "10.2024 — настоящее время",
      highlights: [
        "Создал комплексный бот для бренда Mahi Home с реферальной системой и конкурсами.",
        "Реализовал проверку подписок на каналы через Telegram Bot API.",
        "Автоматическая отправка PDF‑файлов и медиаконтента.",
        "Админ‑панель с экспортом статистики и резервным копированием SQLite.",
        "Упаковка в Docker и простой CI/CD (GitHub Actions) с автодеплоем на VPS.",
      ],
    },
    {
      role: "Frontend разработчик",
      company: "Веб‑разработка",
      period: "10.2024 — настоящее время",
      highlights: [
        "Создание лендингов и веб‑интерфейсов для брендов с маркетплейсов.",
        "Адаптивные сайты на React и Vue.js, верстка промо‑страниц для товаров.",
        "Оптимизация производительности и скорости загрузки.",
        "Интеграция аналитики и настройка конверсионных элементов.",
      ],
    },
    {
      role: "Менеджер маркетплейсов",
      company: "E‑commerce",
      period: "08.2024 — 04.2025",
      highlights: [
        "Управление кабинетом бренда Mahi Home на Wildberries.",
        "SEO‑оптимизация карточек товаров, работа с ключевыми словами.",
        "Анализ конкурентов и мониторинг позиций товаров.",
        "Выявление потребности клиентов в автоматизации через телеграм‑боты.",
      ],
    },
  ],
  education: [
    {
      degree: "Информатика и вычислительная техника",
      institution: "НИУ ВШЭ",
      period: "09.2023 — 06.2025",
      details: "Обучение по направлению ИВТ.",
    },
    {
      degree: "Технологическое предпринимательство",
      institution: "РАНХиГС",
      period: "09.2025 — 06.2029",
      details: "Фокус на продукте и запуске стартапов.",
    },
  ],
};

const commands = [
  { cmd: "cat resume.txt", section: "header" },
  { cmd: "cat skills.txt", section: "skills" },
  { cmd: "cat achievements.txt", section: "achievements" },
  { cmd: "cat experience.txt", section: "experience" },
  { cmd: "cat education.txt", section: "education" },
];

export default function ResumePage() {
  const [visibleSections, setVisibleSections] = useState<number>(0);
  const typing = visibleSections < commands.length;

  useEffect(() => {
    if (visibleSections < commands.length) {
      // After typing animation, show the content
      const typingTimer = setTimeout(() => {
        setVisibleSections((prev) => prev + 1);
      }, 1200);

      return () => clearTimeout(typingTimer);
    }
  }, [visibleSections]);

  return (
    <main className="p-4 md:p-8 max-w-4xl mx-auto flex flex-col flex-1">
      <div className="card overflow-hidden">
        {/* Terminal Header */}
        <div className="flex items-center gap-2 px-4 py-3 bg-mantle border-b border-card-border">
          <span className="w-3 h-3 rounded-full bg-red-500"></span>
          <span className="w-3 h-3 rounded-full bg-yellow-500"></span>
          <span className="w-3 h-3 rounded-full bg-green-500"></span>
          <span className="text-muted text-sm ml-2">~/resume</span>
        </div>

        {/* Terminal Content */}
        <div className="p-4 font-mono text-sm space-y-4 bg-crust">
          {/* Header Section */}
          {visibleSections >= 0 && (
            <div>
              <p className="text-muted mb-2">
                <span className="text-accent">$</span>{" "}
                <span className="typewriter-cmd inline-block">{commands[0].cmd}</span>
              </p>
              {visibleSections >= 1 && (
                <div className="pl-4 border-l-2 border-accent/30 animate-border-glow space-y-1">
                  <p className="text-accent text-lg font-bold animate-slide-left">{resumeData.name}</p>
                  <p className="text-foreground animate-slide-left stagger-1 opacity-0">{resumeData.title}</p>
                  <p className="text-muted animate-slide-left stagger-2 opacity-0">{resumeData.location}</p>
                  <div className="flex flex-wrap gap-4 mt-2 text-xs">
                    <a
                      href={`https://github.com/${resumeData.github}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted hover:text-accent transition-colors animate-slide-up stagger-3 opacity-0"
                    >
                      github/{resumeData.github}
                    </a>
                    <a
                      href={resumeData.telegram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted hover:text-accent transition-colors animate-slide-up stagger-4 opacity-0"
                    >
                      {site.links.telegram.label}
                    </a>
                  </div>
                  <p className="text-muted mt-3 text-xs leading-relaxed max-w-xl animate-fade-in stagger-5 opacity-0">
                    {resumeData.summary}
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Skills Section */}
          {visibleSections >= 1 && (
            <div>
              <p className="text-muted mb-2">
                <span className="text-accent">$</span>{" "}
                <span className="typewriter-cmd inline-block">{commands[1].cmd}</span>
              </p>
              {visibleSections >= 2 && (
                <div className="pl-4 border-l-2 border-accent/30 animate-border-glow">
                  <div className="flex flex-wrap gap-2">
                    {resumeData.skills.map((skill, i) => (
                      <span
                        key={skill}
                        className={`px-2 py-1 text-xs bg-surface text-accent rounded border border-accent/30
                          animate-scale-in opacity-0 hover:animate-glow transition-all duration-300
                          stagger-${i + 1}`}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Achievements Section */}
          {visibleSections >= 2 && (
            <div>
              <p className="text-muted mb-2">
                <span className="text-accent">$</span>{" "}
                <span className="typewriter-cmd inline-block">{commands[2].cmd}</span>
              </p>
              {visibleSections >= 3 && (
                <div className="pl-4 border-l-2 border-accent/30 animate-border-glow space-y-1">
                  {resumeData.achievements.map((item, i) => (
                    <p
                      key={i}
                      className={`text-muted text-xs animate-slide-left opacity-0 stagger-${i + 1}`}
                    >
                      <span className="text-accent mr-2">›</span>
                      {item}
                    </p>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Experience Section */}
          {visibleSections >= 3 && (
            <div>
              <p className="text-muted mb-2">
                <span className="text-accent">$</span>{" "}
                <span className="typewriter-cmd inline-block">{commands[3].cmd}</span>
              </p>
              {visibleSections >= 4 && (
                <div className="pl-4 border-l-2 border-accent/30 animate-border-glow space-y-4">
                  {resumeData.experience.map((exp, i) => (
                    <div key={i} className="animate-slide-up">
                      <p className="text-foreground font-medium animate-slide-left">{exp.role}</p>
                      <p className="text-accent text-xs animate-slide-left stagger-1 opacity-0">{exp.company}</p>
                      <p className="text-muted text-xs mb-2 animate-slide-left stagger-2 opacity-0">{exp.period}</p>
                      <ul className="space-y-1">
                        {exp.highlights.map((h, j) => (
                          <li
                            key={j}
                            className={`text-muted text-xs animate-slide-left opacity-0 stagger-${j + 3}`}
                          >
                            <span className="text-accent mr-2">›</span>
                            {h}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Education Section */}
          {visibleSections >= 4 && (
            <div>
              <p className="text-muted mb-2">
                <span className="text-accent">$</span>{" "}
                <span className="typewriter-cmd inline-block">{commands[4].cmd}</span>
              </p>
              {visibleSections >= 5 && (
                <div className="pl-4 border-l-2 border-accent/30 animate-border-glow space-y-3">
                  {resumeData.education.map((edu, i) => (
                    <div key={i} className="animate-slide-up">
                      <p className="text-foreground font-medium animate-slide-left">{edu.degree}</p>
                      <p className="text-accent text-xs animate-slide-left stagger-1 opacity-0">{edu.institution}</p>
                      <p className="text-muted text-xs animate-slide-left stagger-2 opacity-0">{edu.period}</p>
                      <p className="text-muted text-xs mt-1 animate-fade-in stagger-3 opacity-0">{edu.details}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Cursor */}
          <p className="text-muted">
            <span className="text-accent">$</span>{" "}
            {typing ? (
              <span className="cursor-blink">|</span>
            ) : (
              <span className="text-muted">
                exit <span className="cursor-blink">|</span>
              </span>
            )}
          </p>
        </div>
      </div>
    </main>
  );
}
