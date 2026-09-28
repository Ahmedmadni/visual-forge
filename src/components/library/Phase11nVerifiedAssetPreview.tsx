import type { ComponentType } from "react";
import type { VerifiedLibraryAsset } from "@/data/types";
import { VarietyTrialFieldbook } from "@/components/verified/phase11n/VarietyTrialFieldbook";
import { IsolationPollinationPlan } from "@/components/verified/phase11n/IsolationPollinationPlan";
import { GerminationTestTray } from "@/components/verified/phase11n/GerminationTestTray";
import { SeedPurityWorkbench } from "@/components/verified/phase11n/SeedPurityWorkbench";
import { BreederGenerationAdvance } from "@/components/verified/phase11n/BreederGenerationAdvance";
import { SeedTreatmentBatch } from "@/components/verified/phase11n/SeedTreatmentBatch";
import { ConditioningLineBalance } from "@/components/verified/phase11n/ConditioningLineBalance";
import { CertificationFieldInspection } from "@/components/verified/phase11n/CertificationFieldInspection";
import { BagLabelReconciliation } from "@/components/verified/phase11n/BagLabelReconciliation";
import { GenebankAccessionRelease } from "@/components/verified/phase11n/GenebankAccessionRelease";

const previews: Record<string, ComponentType> = {
  "variety-trial-fieldbook": VarietyTrialFieldbook,
  "isolation-pollination-plan": IsolationPollinationPlan,
  "germination-test-tray": GerminationTestTray,
  "seed-purity-workbench": SeedPurityWorkbench,
  "breeder-generation-advance": BreederGenerationAdvance,
  "seed-treatment-batch": SeedTreatmentBatch,
  "conditioning-line-balance": ConditioningLineBalance,
  "certification-field-inspection": CertificationFieldInspection,
  "bag-label-reconciliation": BagLabelReconciliation,
  "genebank-accession-release": GenebankAccessionRelease,
};

export function Phase11nVerifiedAssetPreview({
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
