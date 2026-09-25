import type { VerifiedLibraryAsset, VerifiedPreviewKey } from "./types";

export const garmentBlueprints = [
  {
    slug: "tech-pack-measurement-review",
    name: "Tech Pack Measurement Review",
    job: "garment-tech-pack-measurement",
    description:
      "Reconciles sample measurements against a style tech pack by point of measure, tolerance, sample round, size, construction note, diagram reference, owner, and disposition.",
    behavior:
      "Selecting a point exposes its local variance and tolerance context without implying that the source tech pack was changed.",
  },
  {
    slug: "fabric-roll-inspection-map",
    name: "Fabric Roll Inspection Map",
    job: "garment-fabric-roll-inspection",
    description:
      "Maps fabric defects along a roll by meter range, defect class, four-point score, shade band, usable width, lot, inspection table, and cutting restriction.",
    behavior:
      "Marking a roll segment recalculates the local four-point score and updates the conditional cutting decision.",
  },
  {
    slug: "marker-nesting-yield-planner",
    name: "Marker Nesting Yield Planner",
    job: "garment-marker-yield-planning",
    description:
      "Compares marker layouts by fabric width, grain direction, nap constraint, size ratio, piece rotation, splice allowance, length, utilization, and waste.",
    behavior:
      "Choosing a nesting strategy updates local yield and keeps direction-sensitive pieces visibly constrained.",
  },
  {
    slug: "cutting-bundle-tracker",
    name: "Cutting Bundle Tracker",
    job: "garment-cutting-bundle-tracking",
    description:
      "Tracks cut bundles across spreading, cutting, numbering, shade grouping, ticketing, piece count, handoff, missing parts, and sewing-line receipt.",
    behavior:
      "Advancing the local bundle route announces its current handoff stage while retaining bundle and layer identity.",
  },
  {
    slug: "sewing-line-balance-board",
    name: "Sewing Line Balance Board",
    job: "garment-sewing-line-balancing",
    description:
      "Balances sewing operations by standard minute value, operator skill, machine type, hourly target, work in progress, bottleneck load, absentee coverage, and reassignment.",
    behavior:
      "Cycling an operator allocation recalculates local station load and highlights the remaining bottleneck.",
  },
  {
    slug: "inline-quality-defect-map",
    name: "Inline Quality Defect Map",
    job: "garment-inline-quality-control",
    description:
      "Locates in-line sewing defects by garment zone, operation, machine, piece, defect type, severity, operator, rework route, recurrence, and closure evidence.",
    behavior:
      "Selecting a garment zone resets the local defect review and confirming rework closes only that visible finding.",
  },
  {
    slug: "trim-color-approval-desk",
    name: "Trim Color Approval Desk",
    job: "garment-trim-color-approval",
    description:
      "Approves buttons, zippers, labels, thread, and elastic against a color standard using lot, light source, delta E, metamerism, material, supplier, and comment history.",
    behavior:
      "Approving a trim lot updates the local comparison set while leaving unreviewed materials explicitly pending.",
  },
  {
    slug: "fit-session-comment-sheet",
    name: "Fit Session Comment Sheet",
    job: "garment-fit-session-comments",
    description:
      "Routes fit-session observations by sample round, model size, garment area, pin location, balance issue, measurement change, pattern revision, owner, and due date.",
    behavior:
      "Selecting and routing a comment records the local pattern instruction and its exact sample context.",
  },
  {
    slug: "wash-test-shrinkage-log",
    name: "Wash Test Shrinkage Log",
    job: "garment-wash-shrinkage-testing",
    description:
      "Records garment and fabric dimensional stability across wash cycle, temperature, detergent, drying method, marked length, marked width, skew, appearance, and tolerance.",
    behavior:
      "Changing the cycle recalculates local length and width shrinkage from the original marked dimensions.",
  },
  {
    slug: "shipment-aql-release",
    name: "Shipment AQL Release",
    job: "garment-shipment-aql-release",
    description:
      "Controls shipment release using purchase order quantity, inspection level, sample size, acceptance number, defects, measurements, workmanship, packing, labeling, and carton evidence.",
    behavior:
      "Completing each local inspection group updates readiness while release remains blocked until all required evidence passes.",
  },
] as const;

export const verifiedAssetsPhase11l: VerifiedLibraryAsset[] = garmentBlueprints.map(
  (item, index) => {
    const previewKey = `verified:fashion-garment-production:${item.slug}` as VerifiedPreviewKey;
    return {
      id: `verified-${item.slug}`,
      slug: item.slug,
      name: item.name,
      type: "template",
      categorySlug: "fashion-garment-production",
      categoryName: "Fashion & Garment Production",
      description: item.description,
      tags: [
        "garment-production",
        item.job,
        "verified",
        "react-tailwind",
        "phase-11l",
        "copy-ready",
      ],
      frameworks: ["react", "tailwind"],
      style: (["editorial", "minimal", "bold", "glass", "neo", "playful"] as const)[index % 6]!,
      preview: previewKey,
      animated: false,
      origin: "fabrik-original",
      maturity: "verified",
      saves: 0,
      addedAt: "2026-09-25",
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
          "Arabic/RTL labels, semantic controls, visible focus, touch-sized actions, and polite state announcements are implemented in the actual component.",
        reducedMotion:
          "State remains legible without animation and every preview includes a reduced-motion override.",
        mobileTouch:
          "Operational grids reflow or remain inside bounded regions while interactive targets retain a 44px minimum.",
        evidence: [
          {
            validator: "verify-verified-assets",
            assertion:
              "Garment production jobs, descriptions, behaviors, previews, and keys remain distinct across the Verified catalog.",
          },
          {
            validator: "verify-implementation-samples",
            assertion:
              "Every preview and copy action expose the same independently parsed TSX source.",
          },
          {
            validator: "phase-11l-browser-a11y",
            assertion:
              "Interaction, lazy source, clipboard copy, mobile layout, and icon sizing are exercised in Chrome.",
          },
        ],
      },
    };
  },
);
