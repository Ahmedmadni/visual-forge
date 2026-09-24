import type { VerifiedLibraryAsset, VerifiedPreviewKey } from "./types";

type FilmBlueprint = {
  slug: string;
  name: string;
  description: string;
  behavior: string;
  job: string;
};

export const filmBlueprints: readonly FilmBlueprint[] = [
  {
    slug: "scene-breakdown-board",
    name: "Scene Breakdown Board",
    description:
      "Breaks a screenplay scene into cast, props, wardrobe, vehicles, effects, and production notes without altering the source scene.",
    behavior:
      "Department tags can be added or cleared for the selected scene, and the completion meter derives only from locally reviewed categories.",
    job: "screenplay-scene-breakdown",
  },
  {
    slug: "call-sheet-assembler",
    name: "Call Sheet Assembler",
    description:
      "Assembles a filming day from crew calls, cast arrivals, meal timing, locations, and ordered shooting blocks.",
    behavior:
      "Moving a block recalculates its displayed order while acknowledgements remain explicit local checkboxes rather than fabricated messages.",
    job: "film-call-sheet-assembly",
  },
  {
    slug: "shot-list-sequencer",
    name: "Shot List Sequencer",
    description:
      "Sequences planned camera setups by scene, framing, movement, lens, estimated duration, and coverage purpose.",
    behavior:
      "A shot can move within the plan or change readiness state, updating coverage counts without claiming camera integration.",
    job: "cinematography-shot-sequencing",
  },
  {
    slug: "continuity-take-log",
    name: "Continuity Take Log",
    description:
      "Records take-specific continuity for performance, wardrobe, props, screen direction, and reset notes during a scene.",
    behavior:
      "Selecting the preferred take pins its continuity snapshot and exposes differences from the next take for a local handoff.",
    job: "script-continuity-take-logging",
  },
  {
    slug: "slate-camera-report",
    name: "Slate Camera Report",
    description:
      "Logs slate identifiers, camera rolls, media cards, lenses, frame rates, filters, and take outcomes for one camera unit.",
    behavior:
      "Submitting a take validates its identifiers, appends the report row, and advances the take number without simulating camera metadata.",
    job: "camera-slate-reporting",
  },
  {
    slug: "location-readiness-check",
    name: "Location Readiness Check",
    description:
      "Reviews a filming location against permit scope, access windows, power, parking, noise, safety, and restoration commitments.",
    behavior:
      "Each readiness item stores evidence and status locally; the shoot-ready gate stays closed while a required item is unresolved.",
    job: "film-location-readiness",
  },
  {
    slug: "talent-release-register",
    name: "Talent Release Register",
    description:
      "Tracks performer release scope, territory, media, term, guardian requirement, and signature status without storing a real signature.",
    behavior:
      "Changing scope recomputes missing conditions and allows a clearly labeled local signature-status confirmation only when requirements are met.",
    job: "performer-release-clearance",
  },
  {
    slug: "equipment-checkout-manifest",
    name: "Equipment Checkout Manifest",
    description:
      "Builds a department equipment manifest with serial identity, accessories, outgoing condition, custodian, and expected return.",
    behavior:
      "Checking an item out records local custody and locks its outgoing condition; return review can flag damage without inventing inventory sync.",
    job: "film-equipment-custody",
  },
  {
    slug: "dailies-review-session",
    name: "Dailies Review Session",
    description:
      "Organizes selected takes for a dailies review with department notes, circle status, technical flags, and follow-up ownership.",
    behavior:
      "Reviewers can filter takes, circle one, and add a categorized note; the interface explicitly represents local review data, not video playback.",
    job: "film-dailies-review",
  },
  {
    slug: "delivery-package-qc",
    name: "Delivery Package QC",
    description:
      "Checks picture masters, audio layouts, captions, artwork, metadata, checksums, and naming rules before a delivery package is released.",
    behavior:
      "Toggling measured checks recalculates the release gate, while failed or unreviewed deliverables remain visible with corrective ownership.",
    job: "film-delivery-package-quality-control",
  },
];

export const verifiedAssetsPhase11g: VerifiedLibraryAsset[] = filmBlueprints.map((item, index) => {
  const previewKey = `verified:film-production-operations:${item.slug}` as VerifiedPreviewKey;
  return {
    id: `verified-${item.slug}`,
    slug: item.slug,
    name: item.name,
    type: "template",
    categorySlug: "film-production-operations",
    categoryName: "Film Production Operations",
    description: item.description,
    tags: ["film-production", item.job, "verified", "react-tailwind", "phase-11g", "copy-ready"],
    frameworks: ["react", "tailwind"],
    style: (["editorial", "bold", "minimal", "neo", "glass", "playful"] as const)[index % 6]!,
    preview: previewKey,
    animated: false,
    origin: "fabrik-original",
    maturity: "verified",
    saves: 0,
    addedAt: "2026-09-24",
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
        "The workflow communicates state without depending on motion and includes reduced-motion overrides.",
      mobileTouch:
        "Production records reflow or scroll within their own region, while primary controls retain a 44px minimum target.",
      evidence: [
        {
          validator: "verify-verified-assets",
          assertion:
            "Film-production jobs, behaviors, descriptions, and keys are unique across the full Verified catalog.",
        },
        {
          validator: "verify-implementation-samples",
          assertion:
            "Every preview and copy action use the exact same independently parsed TSX source.",
        },
        {
          validator: "phase-11g-browser-a11y",
          assertion:
            "Interaction, lazy source, copy, mobile layout, and icon sizing are checked in headless Chrome.",
        },
      ],
    },
  };
});
