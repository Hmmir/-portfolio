import type { TagColor } from "@/components/ProjectCard";

export interface Note {
  slug: string;
  title: string;
  summary: string;
  date: string;
  tags?: { name: string; color: TagColor }[];
  content: string[];
}

export const notes: Note[] = [
  // Пока без заметок.
];

export function getNoteBySlug(slug: string): Note | undefined {
  return notes.find((n) => n.slug === slug);
}
