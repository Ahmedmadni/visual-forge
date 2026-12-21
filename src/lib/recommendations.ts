import { z } from "zod";
import { componentAssets } from "@/data/components";
import { animationAssets } from "@/data/animations";
import { fontPairings } from "@/data/typography";

export type RecommendationKind = "component" | "typography" | "animation";
export interface RecommendationCandidate {
  id: string;
  kind: RecommendationKind;
  name: string;
  description: string;
  tags: string[];
}
export interface Recommendation extends RecommendationCandidate {
  reason: string;
}

export const projectDescriptionSchema = z.object({
  description: z.string().trim().min(10).max(2000),
  locale: z.enum(["ar", "en"]),
});

export const recommendationOutputSchema = z.object({
  summary: z.string().max(800),
  items: z
    .array(
      z.object({
        id: z.string(),
        kind: z.enum(["component", "typography", "animation"]),
        reason: z.string().min(1).max(500),
      }),
    )
    .max(12),
});

export function recommendationCatalog(): RecommendationCandidate[] {
  return [
    ...componentAssets
      .filter((asset) => asset.type === "component")
      .map((asset) => ({
        id: asset.id,
        kind: "component" as const,
        name: asset.name,
        description: `${asset.categoryName}: ${asset.description}`,
        tags: asset.tags,
      })),
    ...fontPairings.map((font) => ({
      id: font.id,
      kind: "typography" as const,
      name: font.name,
      description: `${font.displayFont} + ${font.bodyFont}. ${font.mood}. ${font.direction === "rtl" ? "Arabic RTL" : "Latin"}`,
      tags: font.tags,
    })),
    ...animationAssets.map((animation) => ({
      id: animation.id,
      kind: "animation" as const,
      name: animation.name,
      description: `${animation.category}: ${animation.description}`,
      tags: animation.tags,
    })),
  ];
}

// Bound the model input while retaining all fonts, motions, and a diverse component shortlist.
export function recommendationCandidates(description: string): RecommendationCandidate[] {
  const words = description
    .toLowerCase()
    .split(/[^\p{L}\p{N}-]+/u)
    .filter((word) => word.length > 2);
  const catalog = recommendationCatalog();
  const score = (item: RecommendationCandidate) => {
    const text = `${item.name} ${item.description} ${item.tags.join(" ")}`.toLowerCase();
    return words.reduce((total, word) => total + (text.includes(word) ? 1 : 0), 0);
  };
  const components = catalog
    .filter((item) => item.kind === "component")
    .sort((a, b) => score(b) - score(a));
  const chosen = components.slice(0, 60);
  const categories = new Set<string>();
  for (const item of components) {
    const category = item.description.split(":")[0] ?? "";
    if (categories.has(category)) continue;
    categories.add(category);
    if (!chosen.some((selected) => selected.id === item.id)) chosen.push(item);
    if (chosen.length >= 120) break;
  }
  return [...chosen, ...catalog.filter((item) => item.kind !== "component")];
}

export function resolveRecommendations(output: unknown, candidates: RecommendationCandidate[]) {
  const parsed = recommendationOutputSchema.parse(output);
  const seen = new Set<string>();
  const items = parsed.items.flatMap((item) => {
    const candidate = candidates.find((entry) => entry.id === item.id && entry.kind === item.kind);
    if (!candidate || seen.has(candidate.id)) return [];
    seen.add(candidate.id);
    return [{ ...candidate, reason: item.reason }];
  });
  return { summary: parsed.summary, items };
}
