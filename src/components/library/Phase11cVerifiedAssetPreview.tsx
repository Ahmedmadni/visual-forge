import type { ComponentType } from "react";
import type { VerifiedLibraryAsset } from "@/data/types";
import { SeedViabilityAssay } from "@/components/verified/phase11c/SeedViabilityAssay";
import { PhenologyObservationCalendar } from "@/components/verified/phase11c/PhenologyObservationCalendar";
import { PollinatorTransectCount } from "@/components/verified/phase11c/PollinatorTransectCount";
import { HerbariumSheetComposer } from "@/components/verified/phase11c/HerbariumSheetComposer";
import { PropagationBenchTracker } from "@/components/verified/phase11c/PropagationBenchTracker";
import { PlantHealthIsolationTriage } from "@/components/verified/phase11c/PlantHealthIsolationTriage";
import { CanopyShadeSurvey } from "@/components/verified/phase11c/CanopyShadeSurvey";
import { GardenTrailAccessibilityAudit } from "@/components/verified/phase11c/GardenTrailAccessibilityAudit";
import { InvasiveSpeciesRemovalLog } from "@/components/verified/phase11c/InvasiveSpeciesRemovalLog";
import { LivingCollectionLineage } from "@/components/verified/phase11c/LivingCollectionLineage";

const previews: Record<string, ComponentType> = {
  "seed-viability-assay": SeedViabilityAssay,
  "phenology-observation-calendar": PhenologyObservationCalendar,
  "pollinator-transect-count": PollinatorTransectCount,
  "herbarium-sheet-composer": HerbariumSheetComposer,
  "propagation-bench-tracker": PropagationBenchTracker,
  "plant-health-isolation-triage": PlantHealthIsolationTriage,
  "canopy-shade-survey": CanopyShadeSurvey,
  "garden-trail-accessibility-audit": GardenTrailAccessibilityAudit,
  "invasive-species-removal-log": InvasiveSpeciesRemovalLog,
  "living-collection-lineage": LivingCollectionLineage,
};

export function Phase11cVerifiedAssetPreview({
  asset,
  scale = 1,
}: {
  asset: VerifiedLibraryAsset;
  scale?: number;
}) {
  const Preview = previews[asset.slug];
  if (!Preview) return null;
  return (
    <div
      data-verified-preview={asset.preview}
      className="w-full overflow-auto p-3 motion-reduce:[&_*]:animate-none"
      style={{ transform: `scale(${scale})`, transformOrigin: "center" }}
    >
      <Preview />
    </div>
  );
}
