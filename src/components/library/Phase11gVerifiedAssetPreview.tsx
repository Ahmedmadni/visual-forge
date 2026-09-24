import type { ComponentType } from "react";
import type { VerifiedLibraryAsset } from "@/data/types";
import { SceneBreakdownBoard } from "@/components/verified/phase11g/SceneBreakdownBoard";
import { CallSheetAssembler } from "@/components/verified/phase11g/CallSheetAssembler";
import { ShotListSequencer } from "@/components/verified/phase11g/ShotListSequencer";
import { ContinuityTakeLog } from "@/components/verified/phase11g/ContinuityTakeLog";
import { SlateCameraReport } from "@/components/verified/phase11g/SlateCameraReport";
import { LocationReadinessCheck } from "@/components/verified/phase11g/LocationReadinessCheck";
import { TalentReleaseRegister } from "@/components/verified/phase11g/TalentReleaseRegister";
import { EquipmentCheckoutManifest } from "@/components/verified/phase11g/EquipmentCheckoutManifest";
import { DailiesReviewSession } from "@/components/verified/phase11g/DailiesReviewSession";
import { DeliveryPackageQc } from "@/components/verified/phase11g/DeliveryPackageQc";

const previews: Record<string, ComponentType> = {
  "scene-breakdown-board": SceneBreakdownBoard,
  "call-sheet-assembler": CallSheetAssembler,
  "shot-list-sequencer": ShotListSequencer,
  "continuity-take-log": ContinuityTakeLog,
  "slate-camera-report": SlateCameraReport,
  "location-readiness-check": LocationReadinessCheck,
  "talent-release-register": TalentReleaseRegister,
  "equipment-checkout-manifest": EquipmentCheckoutManifest,
  "dailies-review-session": DailiesReviewSession,
  "delivery-package-qc": DeliveryPackageQc,
};

export function Phase11gVerifiedAssetPreview({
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
