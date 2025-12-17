import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/context/ThemeContext";
import BackgroundEffect from "@/components/BackgroundEffect";
import Nav from "@/components/Nav";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import Footer from "@/components/Footer";
import { site, siteUrl } from "@/lib/site";

const JetBrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin", "cyrillic"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${site.name} — ${site.role}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  keywords: [
    site.name,
    "DevOps",
    "Python",
    "FastAPI",
    "aiogram",
    "Docker",
    "Docker Compose",
    "GitHub Actions",
    "Nginx",
    "Kubernetes",
    "Prometheus",
    "Grafana",
    "PostgreSQL",
    "React",
    "Vue",
    "TypeScript",
    site.links.startup.name,
  ],
  authors: [{ name: site.name }],
  creator: site.name,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "ru_RU",
    url: siteUrl,
    siteName: site.name,
    title: `${site.name} — ${site.role}`,
    description: site.description,
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: `${site.name} — ${site.role}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — ${site.role}`,
    description: site.description,
    images: ["/opengraph-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body
        className={`${JetBrainsMono.variable} antialiased`}
      >
        <ThemeProvider>
          <BackgroundEffect />
          <div className="min-h-screen flex flex-col relative z-10">
            <div className="p-4 max-w-6xl mx-auto w-full">
              <Nav />
            </div>
            {children}
            <Analytics />
            <SpeedInsights />
            <div className="mt-auto p-4 max-w-6xl mx-auto w-full">
              <Footer />
            </div>
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
