import type { CodeSample, VerifiedPreviewKey } from "./types";

const sources: Record<string, () => Promise<{ default: string }>> = {
  "variety-trial-fieldbook": () =>
    import("../components/verified/phase11n/VarietyTrialFieldbook.tsx?raw"),
  "isolation-pollination-plan": () =>
    import("../components/verified/phase11n/IsolationPollinationPlan.tsx?raw"),
  "germination-test-tray": () =>
    import("../components/verified/phase11n/GerminationTestTray.tsx?raw"),
  "seed-purity-workbench": () =>
    import("../components/verified/phase11n/SeedPurityWorkbench.tsx?raw"),
  "breeder-generation-advance": () =>
    import("../components/verified/phase11n/BreederGenerationAdvance.tsx?raw"),
  "seed-treatment-batch": () =>
    import("../components/verified/phase11n/SeedTreatmentBatch.tsx?raw"),
  "conditioning-line-balance": () =>
    import("../components/verified/phase11n/ConditioningLineBalance.tsx?raw"),
  "certification-field-inspection": () =>
    import("../components/verified/phase11n/CertificationFieldInspection.tsx?raw"),
  "bag-label-reconciliation": () =>
    import("../components/verified/phase11n/BagLabelReconciliation.tsx?raw"),
  "genebank-accession-release": () =>
    import("../components/verified/phase11n/GenebankAccessionRelease.tsx?raw"),
};

export async function getPhase11nImplementation(
  key: VerifiedPreviewKey,
): Promise<CodeSample | undefined> {
  const slug = key.split(":")[2];
  const load = slug ? sources[slug] : undefined;
  if (!load || !key.startsWith("verified:seed-breeding-production:")) return undefined;
  const { default: code } = await load();
  return { framework: "react", label: "React + Tailwind", language: "tsx", code };
}
