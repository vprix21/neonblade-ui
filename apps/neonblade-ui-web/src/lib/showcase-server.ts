import { getAdminDb } from "@/lib/firebase-admin";
import { projectNameFromUrl, type ShowcaseProject } from "@/lib/showcase";

function readString(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

function readStringArray(value: unknown): string[] {
  if (!Array.isArray(value)) return [];

  return value
    .filter((item): item is string => typeof item === "string")
    .map((item) => item.trim())
    .filter(Boolean);
}

function readHttpUrl(value: unknown): string | null {
  const raw = readString(value);
  if (!raw) return null;

  try {
    const url = new URL(raw);
    return url.protocol === "https:" || url.protocol === "http:"
      ? url.toString()
      : null;
  } catch {
    return null;
  }
}

function readMillis(value: unknown): number | null {
  if (typeof value === "number") return value;
  if (!value || typeof value !== "object") return null;

  const candidate = value as { toMillis?: () => number; seconds?: number };
  if (typeof candidate.toMillis === "function") {
    const millis = candidate.toMillis();
    if (Number.isFinite(millis)) return millis;
  }
  if (typeof candidate.seconds === "number") {
    return candidate.seconds * 1000;
  }

  return null;
}

/** Loads approved showcase submissions. Returns an empty list if Firestore is unavailable. */
export async function getApprovedShowcaseProjects(): Promise<ShowcaseProject[]> {
  try {
    const snapshot = await getAdminDb()
      .collection("showcase-submissions")
      .where("status", "==", "approved")
      .get();

    return snapshot.docs
      .flatMap((doc): ShowcaseProject[] => {
        const data = doc.data();
        const projectLink = readHttpUrl(data.projectLink);
        if (!projectLink) return [];

        return [
          {
            id: doc.id,
            displayName: readString(data.displayName),
            projectLink,
            projectName: projectNameFromUrl(projectLink),
            description: readString(data.description),
            components: readStringArray(data.components),
            coverImage: readHttpUrl(data.coverImage),
            createdAt: readMillis(data.createdAt),
          },
        ];
      })
      .sort((a, b) => (b.createdAt ?? 0) - (a.createdAt ?? 0));
  } catch (error) {
    console.error("[showcase] Failed to load approved projects:", error);
    return [];
  }
}
