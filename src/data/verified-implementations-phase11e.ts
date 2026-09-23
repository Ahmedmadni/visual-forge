import type { CodeSample, VerifiedPreviewKey } from "./types";

const sources: Record<string, () => Promise<{ default: string }>> = {
  "excavation-context-sheet": () =>
    import("../components/verified/phase11e/ExcavationContextSheet.tsx?raw"),
  "stratigraphy-matrix-builder": () =>
    import("../components/verified/phase11e/StratigraphyMatrixBuilder.tsx?raw"),
  "survey-grid-recorder": () =>
    import("../components/verified/phase11e/SurveyGridRecorder.tsx?raw"),
  "artifact-bag-register": () =>
    import("../components/verified/phase11e/ArtifactBagRegister.tsx?raw"),
  "conservation-triage-board": () =>
    import("../components/verified/phase11e/ConservationTriageBoard.tsx?raw"),
  "permit-zone-compliance": () =>
    import("../components/verified/phase11e/PermitZoneCompliance.tsx?raw"),
  "photo-scale-capture": () => import("../components/verified/phase11e/PhotoScaleCapture.tsx?raw"),
  "sample-chain-ledger": () => import("../components/verified/phase11e/SampleChainLedger.tsx?raw"),
  "finds-depot-intake": () => import("../components/verified/phase11e/FindsDepotIntake.tsx?raw"),
  "trench-safety-briefing": () =>
    import("../components/verified/phase11e/TrenchSafetyBriefing.tsx?raw"),
};

export async function getPhase11eImplementation(
  key: VerifiedPreviewKey,
): Promise<CodeSample | undefined> {
  if (!key.startsWith("verified:archaeology-field-operations:")) return undefined;
  const slug = key.split(":")[2];
  const load = slug ? sources[slug] : undefined;
  if (!load) return undefined;
  const { default: code } = await load();
  return { framework: "react", label: "React + Tailwind", language: "tsx", code };
}
