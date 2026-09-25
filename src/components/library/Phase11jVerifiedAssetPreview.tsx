import type { ComponentType } from "react";
import type { VerifiedLibraryAsset } from "@/data/types";
import { IncomingCrateAcclimation } from "@/components/verified/phase11j/IncomingCrateAcclimation";
import { GalleryToolCheckIn } from "@/components/verified/phase11j/GalleryToolCheckIn";
import { DisplayCaseSealTest } from "@/components/verified/phase11j/DisplayCaseSealTest";
import { IpmTrapInspectionMap } from "@/components/verified/phase11j/IpmTrapInspectionMap";
import { LenderCreditLineProof } from "@/components/verified/phase11j/LenderCreditLineProof";
import { ObjectMovementEscort } from "@/components/verified/phase11j/ObjectMovementEscort";
import { ExhibitCleaningBoundary } from "@/components/verified/phase11j/ExhibitCleaningBoundary";
import { EmergencySalvagePriorityMap } from "@/components/verified/phase11j/EmergencySalvagePriorityMap";
import { CourierTravelPack } from "@/components/verified/phase11j/CourierTravelPack";
import { OutgoingCratePackout } from "@/components/verified/phase11j/OutgoingCratePackout";

const previews: Record<string, ComponentType> = {
  "incoming-crate-acclimation": IncomingCrateAcclimation,
  "gallery-tool-check-in": GalleryToolCheckIn,
  "display-case-seal-test": DisplayCaseSealTest,
  "ipm-trap-inspection-map": IpmTrapInspectionMap,
  "lender-credit-line-proof": LenderCreditLineProof,
  "object-movement-escort": ObjectMovementEscort,
  "exhibit-cleaning-boundary": ExhibitCleaningBoundary,
  "emergency-salvage-priority-map": EmergencySalvagePriorityMap,
  "courier-travel-pack": CourierTravelPack,
  "outgoing-crate-packout": OutgoingCratePackout,
};

export function Phase11jVerifiedAssetPreview({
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
