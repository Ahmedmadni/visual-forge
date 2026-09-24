import type { CodeSample, VerifiedPreviewKey } from "./types";

const sources: Record<string, () => Promise<{ default: string }>> = {
  "scene-breakdown-board": () =>
    import("../components/verified/phase11g/SceneBreakdownBoard.tsx?raw"),
  "call-sheet-assembler": () =>
    import("../components/verified/phase11g/CallSheetAssembler.tsx?raw"),
  "shot-list-sequencer": () => import("../components/verified/phase11g/ShotListSequencer.tsx?raw"),
  "continuity-take-log": () => import("../components/verified/phase11g/ContinuityTakeLog.tsx?raw"),
  "slate-camera-report": () => import("../components/verified/phase11g/SlateCameraReport.tsx?raw"),
  "location-readiness-check": () =>
    import("../components/verified/phase11g/LocationReadinessCheck.tsx?raw"),
  "talent-release-register": () =>
    import("../components/verified/phase11g/TalentReleaseRegister.tsx?raw"),
  "equipment-checkout-manifest": () =>
    import("../components/verified/phase11g/EquipmentCheckoutManifest.tsx?raw"),
  "dailies-review-session": () =>
    import("../components/verified/phase11g/DailiesReviewSession.tsx?raw"),
  "delivery-package-qc": () => import("../components/verified/phase11g/DeliveryPackageQc.tsx?raw"),
};

export async function getPhase11gImplementation(
  key: VerifiedPreviewKey,
): Promise<CodeSample | undefined> {
  const slug = key.split(":")[2];
  const load = slug ? sources[slug] : undefined;
  if (!load || !key.startsWith("verified:film-production-operations:")) return undefined;
  const { default: code } = await load();
  return { framework: "react", label: "React + Tailwind", language: "tsx", code };
}
