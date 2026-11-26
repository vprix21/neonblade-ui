import { categories } from "@/lib/docs/data";

export interface ShowcaseProject {
  id: string;
  displayName: string;
  projectLink: string;
  projectName: string;
  description: string;
  components: string[];
  coverImage: string | null;
  createdAt: number | null;
}

const COMPONENT_NAMES = Object.fromEntries(
  categories.flatMap((category) =>
    category.components.map((component) => [component.slug, component.name]),
  ),
) as Record<string, string>;

/** Resolves a stored component slug to its display name ("progress-bar" → "Progress Bar"). */
export function componentLabel(slug: string): string {
  const known = COMPONENT_NAMES[slug];
  if (known) return known;

  return slug
    .split("-")
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

/** Derives the project name from its URL, e.g. https://firstimpressions.quest/playtest → firstimpressions.quest */
export function projectNameFromUrl(projectLink: string): string {
  try {
    const url = new URL(projectLink);
    return url.hostname.replace(/^www\./i, "") || projectLink;
  } catch {
    return projectLink;
  }
}
