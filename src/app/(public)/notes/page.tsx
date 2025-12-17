import NoteCard from "@/components/NoteCard";
import { notes } from "@/lib/notes";
import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Заметки",
  description: `Заметки и короткие записи ${site.name}.`,
};

export default function NotesPage() {
  return (
    <main className="p-8 max-w-4xl mx-auto flex flex-col flex-1">
      <h1 className="text-2xl font-bold text-accent mb-6">Заметки</h1>

      {notes.length === 0 ? (
        <p className="text-muted flex-1">Пока нет заметок.</p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2">
          {notes.map((note) => (
            <NoteCard
              key={note.slug}
              slug={note.slug}
              title={note.title}
              summary={note.summary}
              date={note.date}
              tags={note.tags}
            />
          ))}
        </div>
      )}
    </main>
  );
}
