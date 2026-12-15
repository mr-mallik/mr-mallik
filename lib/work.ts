import { listArticles, type ArticleSummary } from "@/lib/cms";
import { PROJECT_NOTES, type ProjectNote } from "@/lib/content";
import testimonials from "@/data/testimonials.json";

export type Project = ArticleSummary & { note: ProjectNote };

const NOTE_ORDER = Object.keys(PROJECT_NOTES);

function fallbackNote(project: ArticleSummary): ProjectNote {
  return { eyebrow: project.tags.slice(0, 3).map((t) => t.name).join(" · "), groups: [] };
}

/** CMS One projects in the order set by PROJECT_NOTES, then any others newest first. */
export async function getProjects(): Promise<Project[]> {
  const projects = await listArticles("project");
  return projects
    .map((project) => ({ ...project, note: PROJECT_NOTES[project.slug] ?? fallbackNote(project) }))
    .sort((a, b) => {
      const ia = NOTE_ORDER.indexOf(a.slug);
      const ib = NOTE_ORDER.indexOf(b.slug);
      if (ia === -1 && ib === -1) return 0; // listArticles is already newest first
      if (ia === -1) return 1; // projects without a note follow the curated ones
      if (ib === -1) return -1;
      return ia - ib;
    });
}

export type Testimonial = (typeof testimonials)[number];

export const TESTIMONIALS: Testimonial[] = testimonials;

export function findTestimonial(name?: string): Testimonial | undefined {
  return name ? TESTIMONIALS.find((t) => t.name === name) : undefined;
}
