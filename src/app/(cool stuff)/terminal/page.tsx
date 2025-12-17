import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Терминал",
  description: `Интерактивный терминал ${site.name}.`,
};

export default function TerminalPage() {
  return (
    <main className="p-8 max-w-4xl mx-auto flex flex-col flex-1">
      <h1 className="text-2xl font-bold text-accent mb-6">Терминал</h1>
      <p className="text-muted flex-1">Скоро добавлю интерактивный режим.</p>
    </main>
  );
}
