import type { ComponentType } from "react";
import type { VerifiedLibraryAsset } from "@/data/types";
import { TechPackMeasurementReview } from "@/components/verified/phase11l/TechPackMeasurementReview";
import { FabricRollInspectionMap } from "@/components/verified/phase11l/FabricRollInspectionMap";
import { MarkerNestingYieldPlanner } from "@/components/verified/phase11l/MarkerNestingYieldPlanner";
import { CuttingBundleTracker } from "@/components/verified/phase11l/CuttingBundleTracker";
import { SewingLineBalanceBoard } from "@/components/verified/phase11l/SewingLineBalanceBoard";
import { InlineQualityDefectMap } from "@/components/verified/phase11l/InlineQualityDefectMap";
import { TrimColorApprovalDesk } from "@/components/verified/phase11l/TrimColorApprovalDesk";
import { FitSessionCommentSheet } from "@/components/verified/phase11l/FitSessionCommentSheet";
import { WashTestShrinkageLog } from "@/components/verified/phase11l/WashTestShrinkageLog";
import { ShipmentAqlRelease } from "@/components/verified/phase11l/ShipmentAqlRelease";

const previews: Record<string, ComponentType> = {
  "tech-pack-measurement-review": TechPackMeasurementReview,
  "fabric-roll-inspection-map": FabricRollInspectionMap,
  "marker-nesting-yield-planner": MarkerNestingYieldPlanner,
  "cutting-bundle-tracker": CuttingBundleTracker,
  "sewing-line-balance-board": SewingLineBalanceBoard,
  "inline-quality-defect-map": InlineQualityDefectMap,
  "trim-color-approval-desk": TrimColorApprovalDesk,
  "fit-session-comment-sheet": FitSessionCommentSheet,
  "wash-test-shrinkage-log": WashTestShrinkageLog,
  "shipment-aql-release": ShipmentAqlRelease,
};

export function Phase11lVerifiedAssetPreview({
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
