import type { ComponentType } from "react";
import type { VerifiedLibraryAsset } from "@/data/types";
import { ExcavationContextSheet } from "@/components/verified/phase11e/ExcavationContextSheet";
import { StratigraphyMatrixBuilder } from "@/components/verified/phase11e/StratigraphyMatrixBuilder";
import { SurveyGridRecorder } from "@/components/verified/phase11e/SurveyGridRecorder";
import { ArtifactBagRegister } from "@/components/verified/phase11e/ArtifactBagRegister";
import { ConservationTriageBoard } from "@/components/verified/phase11e/ConservationTriageBoard";
import { PermitZoneCompliance } from "@/components/verified/phase11e/PermitZoneCompliance";
import { PhotoScaleCapture } from "@/components/verified/phase11e/PhotoScaleCapture";
import { SampleChainLedger } from "@/components/verified/phase11e/SampleChainLedger";
import { FindsDepotIntake } from "@/components/verified/phase11e/FindsDepotIntake";
import { TrenchSafetyBriefing } from "@/components/verified/phase11e/TrenchSafetyBriefing";

const previews: Record<string, ComponentType> = {
  "excavation-context-sheet": ExcavationContextSheet,
  "stratigraphy-matrix-builder": StratigraphyMatrixBuilder,
  "survey-grid-recorder": SurveyGridRecorder,
  "artifact-bag-register": ArtifactBagRegister,
  "conservation-triage-board": ConservationTriageBoard,
  "permit-zone-compliance": PermitZoneCompliance,
  "photo-scale-capture": PhotoScaleCapture,
  "sample-chain-ledger": SampleChainLedger,
  "finds-depot-intake": FindsDepotIntake,
  "trench-safety-briefing": TrenchSafetyBriefing,
};

export function Phase11eVerifiedAssetPreview({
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
