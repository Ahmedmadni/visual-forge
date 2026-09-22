import type { CodeSample, VerifiedPreviewKey } from "./types";

const sources: Record<string, () => Promise<{ default: string }>> = {
  "seed-viability-assay": () =>
    import("../components/verified/phase11c/SeedViabilityAssay.tsx?raw"),
  "phenology-observation-calendar": () =>
    import("../components/verified/phase11c/PhenologyObservationCalendar.tsx?raw"),
  "pollinator-transect-count": () =>
    import("../components/verified/phase11c/PollinatorTransectCount.tsx?raw"),
  "herbarium-sheet-composer": () =>
    import("../components/verified/phase11c/HerbariumSheetComposer.tsx?raw"),
  "propagation-bench-tracker": () =>
    import("../components/verified/phase11c/PropagationBenchTracker.tsx?raw"),
  "plant-health-isolation-triage": () =>
    import("../components/verified/phase11c/PlantHealthIsolationTriage.tsx?raw"),
  "canopy-shade-survey": () => import("../components/verified/phase11c/CanopyShadeSurvey.tsx?raw"),
  "garden-trail-accessibility-audit": () =>
    import("../components/verified/phase11c/GardenTrailAccessibilityAudit.tsx?raw"),
  "invasive-species-removal-log": () =>
    import("../components/verified/phase11c/InvasiveSpeciesRemovalLog.tsx?raw"),
  "living-collection-lineage": () =>
    import("../components/verified/phase11c/LivingCollectionLineage.tsx?raw"),
};

export async function getPhase11cImplementation(
  key: VerifiedPreviewKey,
): Promise<CodeSample | undefined> {
  if (!key.startsWith("verified:botanical-garden-operations:")) return undefined;
  const slug = key.split(":")[2];
  const load = slug ? sources[slug] : undefined;
  if (!load) return undefined;
  const { default: code } = await load();
  return { framework: "react", label: "React + Tailwind", language: "tsx", code };
}
