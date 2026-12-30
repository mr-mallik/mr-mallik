import { listFeaturedFirst, type ArticleSummary, type RankedArticle } from "@/lib/cms";
import { PROJECT_NOTES, type ProjectNote } from "@/lib/content";
import testimonials from "@/data/testimonials.json";

export type Project = RankedArticle & { note: ProjectNote };

function fallbackNote(project: ArticleSummary): ProjectNote {
  return { eyebrow: project.tags.slice(0, 3).map((t) => t.name), groups: [] };
}

/** CMS One projects with their notes: those featured in CMS One first, then the newest. */
export async function getProjects(): Promise<Project[]> {
  const projects = await listFeaturedFirst("project");
  return projects.map((project) => ({ ...project, note: PROJECT_NOTES[project.slug] ?? fallbackNote(project) }));
}

export type Testimonial = (typeof testimonials)[number];

export const TESTIMONIALS: Testimonial[] = testimonials;

export function findTestimonial(name?: string): Testimonial | undefined {
  return name ? TESTIMONIALS.find((t) => t.name === name) : undefined;
}
