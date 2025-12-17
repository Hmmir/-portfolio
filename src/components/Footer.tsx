import { site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="flex flex-col sm:flex-row gap-4 sm:gap-0 justify-between items-center text-xs text-muted border-t border-card-border pt-4 mt-auto">
      <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4">
        <span>© 2025 {site.name}</span>
        <span className="flex items-center gap-1">
          <span className="w-2 h-2 bg-green-500 rounded-full"></span>
          Online
        </span>
      </div>
      <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`https://komarev.com/ghpvc/?username=${site.links.github.username}&style=flat-square&color=38bdf8`} alt="Profile views" className="h-5" />
        <div className="flex gap-3">
          <a href={site.links.github.url} target="_blank" rel="noopener noreferrer" className="hover:text-hover transition-colors"><GithubIcon /></a>
          <a href={site.links.telegram.url} target="_blank" rel="noopener noreferrer" className="hover:text-hover transition-colors"><TelegramIcon /></a>
        </div>
      </div>
    </footer>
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
