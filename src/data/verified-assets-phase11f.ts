import type { VerifiedLibraryAsset, VerifiedPreviewKey } from "./types";

type GeologyBlueprint = {
  slug: string;
  name: string;
  description: string;
  behavior: string;
  job: string;
};

export const geologyBlueprints: readonly GeologyBlueprint[] = [
  {
    slug: "stratigraphic-section-logger",
    name: "Stratigraphic Section Logger",
    description:
      "Builds a measured sedimentary section from ordered beds with thickness, lithology, contact type, and a derived cumulative height.",
    behavior:
      "Adding or removing a bed recalculates the cumulative section while preserving the field-entered order and contact notes.",
    job: "measured-stratigraphic-section",
  },
  {
    slug: "rock-sample-custody",
    name: "Rock Sample Custody",
    description:
      "Documents custody transfers for a labeled rock specimen from field collector through transport and laboratory receipt.",
    behavior:
      "A named recipient can accept the next handoff, producing an immutable local sequence while the specimen identity remains unchanged.",
    job: "rock-specimen-chain-of-custody",
  },
  {
    slug: "structural-measurement-plot",
    name: "Structural Measurement Plot",
    description:
      "Records strike and dip measurements with feature type and plots their orientations on a simplified field summary.",
    behavior:
      "Submitting valid angular values adds a measurement to the local plot and updates the feature counts; invalid ranges are rejected.",
    job: "structural-orientation-recording",
  },
  {
    slug: "drill-core-interval-log",
    name: "Drill Core Interval Log",
    description:
      "Logs contiguous drill-core intervals by depth, lithology, recovery, and alteration while identifying gaps or overlaps.",
    behavior:
      "Adding an interval validates depth order and continuity against the prior interval, then extends the visual core column locally.",
    job: "drill-core-interval-logging",
  },
  {
    slug: "thin-section-request-batch",
    name: "Thin Section Request Batch",
    description:
      "Groups selected rock samples into a preparation request with thickness, impregnation, staining, and orientation requirements.",
    behavior:
      "Sample selection and preparation options update the review card; submission creates a local batch only when at least one sample is selected.",
    job: "petrographic-thin-section-request",
  },
  {
    slug: "fossil-locality-permit-log",
    name: "Fossil Locality Permit Log",
    description:
      "Checks a planned fossil locality visit against a sample permit boundary, validity period, collecting method, and daily specimen allowance.",
    behavior:
      "Changing visit details recalculates local compliance and blocks the field-log entry when the example permit conditions are not met.",
    job: "paleontology-permit-compliance",
  },
  {
    slug: "outcrop-hazard-observation",
    name: "Outcrop Hazard Observation",
    description:
      "Captures an outcrop-specific hazard observation with exposure, trigger, affected zone, evidence, and a proportionate access response.",
    behavior:
      "Selecting severity and response updates the local access state while explicitly keeping the observation separate from an engineering determination.",
    job: "geological-outcrop-hazard-observation",
  },
  {
    slug: "geochemical-assay-qc",
    name: "Geochemical Assay QC",
    description:
      "Reviews a sample assay run against reference standards, blanks, and field duplicates before marking the batch for investigation or release.",
    behavior:
      "Toggling control results recalculates the local quality gate; release stays disabled until every required control passes.",
    job: "geochemical-assay-quality-control",
  },
  {
    slug: "field-traverse-notebook",
    name: "Field Traverse Notebook",
    description:
      "Organizes ordered traverse stations with waypoint, terrain, observation, sample link, and completion status for a field day.",
    behavior:
      "Completing a station advances the next-stop marker without fabricating GPS tracking; notes remain editable in local state.",
    job: "geological-field-traverse",
  },
  {
    slug: "map-unit-correlation-board",
    name: "Map Unit Correlation Board",
    description:
      "Compares mapped units from two field sections and records evidence-backed correlations without merging the original observations.",
    behavior:
      "Selecting one unit from each section enables a correlation statement with evidence strength; saved links remain reviewable and removable.",
    job: "geological-map-unit-correlation",
  },
];

export const verifiedAssetsPhase11f: VerifiedLibraryAsset[] = geologyBlueprints.map(
  (item, index) => {
    const previewKey = `verified:geology-field-operations:${item.slug}` as VerifiedPreviewKey;
    return {
      id: `verified-${item.slug}`,
      slug: item.slug,
      name: item.name,
      type: "template",
      categorySlug: "geology-field-operations",
      categoryName: "Geology Field Operations",
      description: item.description,
      tags: ["geology", item.job, "verified", "react-tailwind", "phase-11f", "copy-ready"],
      frameworks: ["react", "tailwind"],
      style: (["editorial", "bold", "minimal", "neo", "glass", "playful"] as const)[index % 6]!,
      preview: previewKey,
      animated: false,
      origin: "fabrik-original",
      maturity: "verified",
      saves: 0,
      addedAt: "2026-09-23",
      trendScore: 0,
      popularity: 0,
      metricsVerified: false,
      verification: {
        status: "verified",
        functionalFamily: item.job,
        functionalSpec: item.description,
        origin: "fabrik-original",
        license: {
          kind: "project-original",
          spdx: "LicenseRef-FABRIK-Original",
          name: "FABRIK original implementation",
        },
        previewKey,
        implementationKey: previewKey,
        previewBehavior: item.behavior,
        accessibility:
          "Arabic/RTL labels, semantic controls, visible focus, touch-sized actions, and polite status announcements are implemented in the actual component.",
        reducedMotion:
          "The workflow communicates state without motion and includes reduced-motion overrides.",
        mobileTouch:
          "Dense field records reflow or scroll within their own region, while primary controls retain a 44px minimum target.",
        evidence: [
          {
            validator: "verify-verified-assets",
            assertion:
              "Geology jobs, behaviors, descriptions, and keys are unique across the full Verified catalog.",
          },
          {
            validator: "verify-implementation-samples",
            assertion:
              "Every preview and copy action use the exact same independently parsed TSX source.",
          },
          {
            validator: "phase-11f-browser-a11y",
            assertion:
              "Interaction, lazy source, copy, mobile layout, and icon sizing are checked in headless Chrome.",
          },
        ],
      },
    };
  },
);
