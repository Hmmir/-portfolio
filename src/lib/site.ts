function normalizeUrl(url: string): string {
  if (url.startsWith("http://") || url.startsWith("https://")) return url;
  return `https://${url}`;
}

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL
    ? normalizeUrl(process.env.NEXT_PUBLIC_SITE_URL)
    : process.env.VERCEL_URL
      ? normalizeUrl(process.env.VERCEL_URL)
      : "http://localhost:3000";

export const site = {
  name: "Хасанов Мухаммаджон",
  role: "DevOps / Python / Frontend",
  description:
    "DevOps инженер и Python разработчик: Docker/CI/CD, FastAPI и Telegram‑боты, мониторинг и инфраструктура. Сейчас строю стартап Flowbind AI.",
  location: {
    city: "Москва",
    country: "Россия",
    full: "Москва, Россия",
  },
  email: "alien001predator@gmail.com",
  phone: "+7 969 037 10 76",
  links: {
    github: {
      username: "Hmmir",
      url: "https://github.com/Hmmir",
    },
    telegram: {
      url: "https://t.me/Hmmmir",
      label: "t.me/Hmmmir",
    },
    startup: {
      name: "Flowbind AI",
      url: "https://flowbind-ai.com/",
    },
  },
} as const;
