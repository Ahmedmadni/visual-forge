import type { ComponentType } from "react";
import type { VerifiedLibraryAsset } from "@/data/types";
import { StratigraphicSectionLogger } from "@/components/verified/phase11f/StratigraphicSectionLogger";
import { RockSampleCustody } from "@/components/verified/phase11f/RockSampleCustody";
import { StructuralMeasurementPlot } from "@/components/verified/phase11f/StructuralMeasurementPlot";
import { DrillCoreIntervalLog } from "@/components/verified/phase11f/DrillCoreIntervalLog";
import { ThinSectionRequestBatch } from "@/components/verified/phase11f/ThinSectionRequestBatch";
import { FossilLocalityPermitLog } from "@/components/verified/phase11f/FossilLocalityPermitLog";
import { OutcropHazardObservation } from "@/components/verified/phase11f/OutcropHazardObservation";
import { GeochemicalAssayQc } from "@/components/verified/phase11f/GeochemicalAssayQc";
import { FieldTraverseNotebook } from "@/components/verified/phase11f/FieldTraverseNotebook";
import { MapUnitCorrelationBoard } from "@/components/verified/phase11f/MapUnitCorrelationBoard";

const previews: Record<string, ComponentType> = {
  "stratigraphic-section-logger": StratigraphicSectionLogger,
  "rock-sample-custody": RockSampleCustody,
  "structural-measurement-plot": StructuralMeasurementPlot,
  "drill-core-interval-log": DrillCoreIntervalLog,
  "thin-section-request-batch": ThinSectionRequestBatch,
  "fossil-locality-permit-log": FossilLocalityPermitLog,
  "outcrop-hazard-observation": OutcropHazardObservation,
  "geochemical-assay-qc": GeochemicalAssayQc,
  "field-traverse-notebook": FieldTraverseNotebook,
  "map-unit-correlation-board": MapUnitCorrelationBoard,
};

export function Phase11fVerifiedAssetPreview({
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
