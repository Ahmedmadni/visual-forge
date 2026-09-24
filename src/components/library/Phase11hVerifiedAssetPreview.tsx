import type { ComponentType } from "react";
import type { VerifiedLibraryAsset } from "@/data/types";
import { VenueLoadInSlots } from "@/components/verified/phase11h/VenueLoadInSlots";
import { StagePlotPatchMap } from "@/components/verified/phase11h/StagePlotPatchMap";
import { CredentialZoneMatrix } from "@/components/verified/phase11h/CredentialZoneMatrix";
import { ArtistRiderFulfillment } from "@/components/verified/phase11h/ArtistRiderFulfillment";
import { TemporaryPowerPlanner } from "@/components/verified/phase11h/TemporaryPowerPlanner";
import { RadioChannelAssignment } from "@/components/verified/phase11h/RadioChannelAssignment";
import { BackstageChangeoverClock } from "@/components/verified/phase11h/BackstageChangeoverClock";
import { MerchandiseSettlementSheet } from "@/components/verified/phase11h/MerchandiseSettlementSheet";
import { SponsorActivationInspection } from "@/components/verified/phase11h/SponsorActivationInspection";
import { StrikeAssetReturn } from "@/components/verified/phase11h/StrikeAssetReturn";

const previews: Record<string, ComponentType> = {
  "venue-load-in-slots": VenueLoadInSlots,
  "stage-plot-patch-map": StagePlotPatchMap,
  "credential-zone-matrix": CredentialZoneMatrix,
  "artist-rider-fulfillment": ArtistRiderFulfillment,
  "temporary-power-planner": TemporaryPowerPlanner,
  "radio-channel-assignment": RadioChannelAssignment,
  "backstage-changeover-clock": BackstageChangeoverClock,
  "merchandise-settlement-sheet": MerchandiseSettlementSheet,
  "sponsor-activation-inspection": SponsorActivationInspection,
  "strike-asset-return": StrikeAssetReturn,
};

export function Phase11hVerifiedAssetPreview({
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
