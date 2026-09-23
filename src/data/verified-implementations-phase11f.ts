import type { CodeSample, VerifiedPreviewKey } from "./types";

const sources: Record<string, () => Promise<{ default: string }>> = {
  "stratigraphic-section-logger": () =>
    import("../components/verified/phase11f/StratigraphicSectionLogger.tsx?raw"),
  "rock-sample-custody": () => import("../components/verified/phase11f/RockSampleCustody.tsx?raw"),
  "structural-measurement-plot": () =>
    import("../components/verified/phase11f/StructuralMeasurementPlot.tsx?raw"),
  "drill-core-interval-log": () =>
    import("../components/verified/phase11f/DrillCoreIntervalLog.tsx?raw"),
  "thin-section-request-batch": () =>
    import("../components/verified/phase11f/ThinSectionRequestBatch.tsx?raw"),
  "fossil-locality-permit-log": () =>
    import("../components/verified/phase11f/FossilLocalityPermitLog.tsx?raw"),
  "outcrop-hazard-observation": () =>
    import("../components/verified/phase11f/OutcropHazardObservation.tsx?raw"),
  "geochemical-assay-qc": () =>
    import("../components/verified/phase11f/GeochemicalAssayQc.tsx?raw"),
  "field-traverse-notebook": () =>
    import("../components/verified/phase11f/FieldTraverseNotebook.tsx?raw"),
  "map-unit-correlation-board": () =>
    import("../components/verified/phase11f/MapUnitCorrelationBoard.tsx?raw"),
};

export async function getPhase11fImplementation(
  key: VerifiedPreviewKey,
): Promise<CodeSample | undefined> {
  const slug = key.split(":")[2];
  const load = slug ? sources[slug] : undefined;
  if (!load || !key.startsWith("verified:geology-field-operations:")) return undefined;
  const { default: code } = await load();
  return { framework: "react", label: "React + Tailwind", language: "tsx", code };
}
