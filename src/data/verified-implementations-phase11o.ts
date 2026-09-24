import type { CodeSample, VerifiedPreviewKey } from "./types";

const sources: Record<string, () => Promise<{ default: string }>> = {
  "rehearsal-conflict-resolver": () =>
    import("../components/verified/phase11o/RehearsalConflictResolver.tsx?raw"),
  "cue-stack-run-sheet": () => import("../components/verified/phase11o/CueStackRunSheet.tsx?raw"),
  "script-revision-ledger": () =>
    import("../components/verified/phase11o/ScriptRevisionLedger.tsx?raw"),
  "prop-preset-checklist": () =>
    import("../components/verified/phase11o/PropPresetChecklist.tsx?raw"),
  "costume-quick-change-track": () =>
    import("../components/verified/phase11o/CostumeQuickChangeTrack.tsx?raw"),
  "fly-rail-line-set-log": () =>
    import("../components/verified/phase11o/FlyRailLineSetLog.tsx?raw"),
  "orchestra-pit-seating-plan": () =>
    import("../components/verified/phase11o/OrchestraPitSeatingPlan.tsx?raw"),
  "front-of-house-opening-check": () =>
    import("../components/verified/phase11o/FrontOfHouseOpeningCheck.tsx?raw"),
  "performance-incident-report": () =>
    import("../components/verified/phase11o/PerformanceIncidentReport.tsx?raw"),
  "understudy-readiness-matrix": () =>
    import("../components/verified/phase11o/UnderstudyReadinessMatrix.tsx?raw"),
};

export async function getPhase11oImplementation(
  key: VerifiedPreviewKey,
): Promise<CodeSample | undefined> {
  const slug = key.split(":")[2];
  const load = slug ? sources[slug] : undefined;
  if (!load || !key.startsWith("verified:live-theatre-operations:")) return undefined;
  const { default: code } = await load();
  return { framework: "react", label: "React + Tailwind", language: "tsx", code };
}
