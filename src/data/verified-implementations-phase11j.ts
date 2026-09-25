import type { CodeSample, VerifiedPreviewKey } from "./types";

const sources: Record<string, () => Promise<{ default: string }>> = {
  "incoming-crate-acclimation": () =>
    import("../components/verified/phase11j/IncomingCrateAcclimation.tsx?raw"),
  "gallery-tool-check-in": () =>
    import("../components/verified/phase11j/GalleryToolCheckIn.tsx?raw"),
  "display-case-seal-test": () =>
    import("../components/verified/phase11j/DisplayCaseSealTest.tsx?raw"),
  "ipm-trap-inspection-map": () =>
    import("../components/verified/phase11j/IpmTrapInspectionMap.tsx?raw"),
  "lender-credit-line-proof": () =>
    import("../components/verified/phase11j/LenderCreditLineProof.tsx?raw"),
  "object-movement-escort": () =>
    import("../components/verified/phase11j/ObjectMovementEscort.tsx?raw"),
  "exhibit-cleaning-boundary": () =>
    import("../components/verified/phase11j/ExhibitCleaningBoundary.tsx?raw"),
  "emergency-salvage-priority-map": () =>
    import("../components/verified/phase11j/EmergencySalvagePriorityMap.tsx?raw"),
  "courier-travel-pack": () => import("../components/verified/phase11j/CourierTravelPack.tsx?raw"),
  "outgoing-crate-packout": () =>
    import("../components/verified/phase11j/OutgoingCratePackout.tsx?raw"),
};

export async function getPhase11jImplementation(
  key: VerifiedPreviewKey,
): Promise<CodeSample | undefined> {
  const slug = key.split(":")[2];
  const load = slug ? sources[slug] : undefined;
  if (!load || !key.startsWith("verified:museum-exhibition-logistics:")) return undefined;
  const { default: code } = await load();
  return { framework: "react", label: "React + Tailwind", language: "tsx", code };
}
