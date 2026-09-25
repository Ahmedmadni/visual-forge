import type { CodeSample, VerifiedPreviewKey } from "./types";

const sources: Record<string, () => Promise<{ default: string }>> = {
  "tech-pack-measurement-review": () =>
    import("../components/verified/phase11l/TechPackMeasurementReview.tsx?raw"),
  "fabric-roll-inspection-map": () =>
    import("../components/verified/phase11l/FabricRollInspectionMap.tsx?raw"),
  "marker-nesting-yield-planner": () =>
    import("../components/verified/phase11l/MarkerNestingYieldPlanner.tsx?raw"),
  "cutting-bundle-tracker": () =>
    import("../components/verified/phase11l/CuttingBundleTracker.tsx?raw"),
  "sewing-line-balance-board": () =>
    import("../components/verified/phase11l/SewingLineBalanceBoard.tsx?raw"),
  "inline-quality-defect-map": () =>
    import("../components/verified/phase11l/InlineQualityDefectMap.tsx?raw"),
  "trim-color-approval-desk": () =>
    import("../components/verified/phase11l/TrimColorApprovalDesk.tsx?raw"),
  "fit-session-comment-sheet": () =>
    import("../components/verified/phase11l/FitSessionCommentSheet.tsx?raw"),
  "wash-test-shrinkage-log": () =>
    import("../components/verified/phase11l/WashTestShrinkageLog.tsx?raw"),
  "shipment-aql-release": () =>
    import("../components/verified/phase11l/ShipmentAqlRelease.tsx?raw"),
};

export async function getPhase11lImplementation(
  key: VerifiedPreviewKey,
): Promise<CodeSample | undefined> {
  const slug = key.split(":")[2];
  const load = slug ? sources[slug] : undefined;
  if (!load || !key.startsWith("verified:fashion-garment-production:")) return undefined;
  const { default: code } = await load();
  return { framework: "react", label: "React + Tailwind", language: "tsx", code };
}
