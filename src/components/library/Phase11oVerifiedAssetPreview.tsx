import type { ComponentType } from "react";
import type { VerifiedLibraryAsset } from "@/data/types";
import { RehearsalConflictResolver } from "@/components/verified/phase11o/RehearsalConflictResolver";
import { CueStackRunSheet } from "@/components/verified/phase11o/CueStackRunSheet";
import { ScriptRevisionLedger } from "@/components/verified/phase11o/ScriptRevisionLedger";
import { PropPresetChecklist } from "@/components/verified/phase11o/PropPresetChecklist";
import { CostumeQuickChangeTrack } from "@/components/verified/phase11o/CostumeQuickChangeTrack";
import { FlyRailLineSetLog } from "@/components/verified/phase11o/FlyRailLineSetLog";
import { OrchestraPitSeatingPlan } from "@/components/verified/phase11o/OrchestraPitSeatingPlan";
import { FrontOfHouseOpeningCheck } from "@/components/verified/phase11o/FrontOfHouseOpeningCheck";
import { PerformanceIncidentReport } from "@/components/verified/phase11o/PerformanceIncidentReport";
import { UnderstudyReadinessMatrix } from "@/components/verified/phase11o/UnderstudyReadinessMatrix";

const previews: Record<string, ComponentType> = {
  "rehearsal-conflict-resolver": RehearsalConflictResolver,
  "cue-stack-run-sheet": CueStackRunSheet,
  "script-revision-ledger": ScriptRevisionLedger,
  "prop-preset-checklist": PropPresetChecklist,
  "costume-quick-change-track": CostumeQuickChangeTrack,
  "fly-rail-line-set-log": FlyRailLineSetLog,
  "orchestra-pit-seating-plan": OrchestraPitSeatingPlan,
  "front-of-house-opening-check": FrontOfHouseOpeningCheck,
  "performance-incident-report": PerformanceIncidentReport,
  "understudy-readiness-matrix": UnderstudyReadinessMatrix,
};

export function Phase11oVerifiedAssetPreview({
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
