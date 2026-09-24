import type { CodeSample, VerifiedPreviewKey } from "./types";

const sources: Record<string, () => Promise<{ default: string }>> = {
  "venue-load-in-slots": () => import("../components/verified/phase11h/VenueLoadInSlots.tsx?raw"),
  "stage-plot-patch-map": () => import("../components/verified/phase11h/StagePlotPatchMap.tsx?raw"),
  "credential-zone-matrix": () =>
    import("../components/verified/phase11h/CredentialZoneMatrix.tsx?raw"),
  "artist-rider-fulfillment": () =>
    import("../components/verified/phase11h/ArtistRiderFulfillment.tsx?raw"),
  "temporary-power-planner": () =>
    import("../components/verified/phase11h/TemporaryPowerPlanner.tsx?raw"),
  "radio-channel-assignment": () =>
    import("../components/verified/phase11h/RadioChannelAssignment.tsx?raw"),
  "backstage-changeover-clock": () =>
    import("../components/verified/phase11h/BackstageChangeoverClock.tsx?raw"),
  "merchandise-settlement-sheet": () =>
    import("../components/verified/phase11h/MerchandiseSettlementSheet.tsx?raw"),
  "sponsor-activation-inspection": () =>
    import("../components/verified/phase11h/SponsorActivationInspection.tsx?raw"),
  "strike-asset-return": () => import("../components/verified/phase11h/StrikeAssetReturn.tsx?raw"),
};

export async function getPhase11hImplementation(
  key: VerifiedPreviewKey,
): Promise<CodeSample | undefined> {
  const slug = key.split(":")[2];
  const load = slug ? sources[slug] : undefined;
  if (!load || !key.startsWith("verified:live-event-production-operations:")) return undefined;
  const { default: code } = await load();
  return { framework: "react", label: "React + Tailwind", language: "tsx", code };
}
