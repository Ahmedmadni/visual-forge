import type { VerifiedLibraryAsset, VerifiedPreviewKey } from "./types";

type BotanicalBlueprint = {
  slug: string;
  name: string;
  description: string;
  behavior: string;
  job: string;
  mobile: string;
};

export const botanicalBlueprints: readonly BotanicalBlueprint[] = [
  {
    slug: "seed-viability-assay",
    name: "Seed Viability Assay",
    description:
      "Compares germinated counts for three seed lots in a selectable assay table, with a twenty-cell specimen chart and a calculated propagation recommendation.",
    behavior:
      "Selecting a lot changes the active specimen; its range control updates only that lot's germination rate, and recording pins the current local result.",
    job: "seed-germination-assay",
    mobile:
      "The assay table scrolls within its own panel while the specimen chart and action panel stack below it with touch-sized controls.",
  },
  {
    slug: "phenology-observation-calendar",
    name: "Phenology Observation Calendar",
    description:
      "Organizes plant budding, flowering, fruiting, and dormancy notes by month in a horizontal year navigator, observation timeline, and stage summary.",
    behavior:
      "Changing month filters observations; adding or deleting a note updates that month's chronology and stage counts without changing other months.",
    job: "seasonal-phenology-observation",
    mobile:
      "The twelve-month rail scrolls horizontally, with the observation timeline above a stacked entry form on narrow screens.",
  },
  {
    slug: "pollinator-transect-count",
    name: "Pollinator Transect Count",
    description:
      "Counts four pollinator groups independently at four garden stations, combining a station route, increment/decrement controls, and a route-wide matrix.",
    behavior:
      "Switching station preserves earlier tallies; each increment or correction changes one station/species cell and recomputes route totals and diversity.",
    job: "pollinator-transect-counting",
    mobile:
      "The station route becomes a two-column touch grid, and the route matrix scrolls locally without widening the viewport.",
  },
  {
    slug: "herbarium-sheet-composer",
    name: "Herbarium Sheet Composer",
    description:
      "Composes a specimen sheet with an original branch illustration, optional mounting markers, and a printable-style taxon and collection label.",
    behavior:
      "Editing fields leaves the mounted sheet unchanged until local approval; the marker toggle independently changes the illustration overlay.",
    job: "herbarium-specimen-sheet-mounting",
    mobile:
      "Collection fields stack above the portrait specimen sheet, whose illustration and label scale inside the available width.",
  },
  {
    slug: "propagation-bench-tracker",
    name: "Propagation Bench Tracker",
    description:
      "Maps four cutting trays to physical bench positions and opens a tray-specific inspection panel for medium moisture, rooting stage, and local inspection history.",
    behavior:
      "Selecting a tray changes the inspection target; moisture and stage update only that tray, while recording adds a bounded local inspection entry.",
    job: "nursery-propagation-inspection",
    mobile:
      "The bench remains a two-column tray map, while its detailed inspection panel moves below the map and retains large radio targets.",
  },
  {
    slug: "plant-health-isolation-triage",
    name: "Plant Health Isolation Triage",
    description:
      "Routes a living collection plant from visible field signals to routine check, monitoring, or precautionary isolation in a clearly non-diagnostic decision panel.",
    behavior:
      "Symptom toggles recompute the routing score; sample custody is tracked separately, and recording captures only the current local recommendation.",
    job: "plant-health-isolation-routing",
    mobile:
      "Signal cards collapse to one column and the recommendation panel follows the observation form without horizontal overflow.",
  },
  {
    slug: "canopy-shade-survey",
    name: "Canopy Shade Survey",
    description:
      "Paints estimated shade coverage onto a four-by-four garden grid, with row means, exposed-cell count, and an overall sector average.",
    behavior:
      "Choosing a coverage brush and pressing one grid cell changes only that location, then recalculates the spatial summaries.",
    job: "canopy-shade-grid-estimation",
    mobile:
      "The sixteen-cell map stays four columns with touch-sized squares; brush and row summaries stack underneath it.",
  },
  {
    slug: "garden-trail-accessibility-audit",
    name: "Garden Trail Accessibility Audit",
    description:
      "Reviews three visitor trail segments using width, slope, surface firmness, rest-point status, and a segment-specific finding list.",
    behavior:
      "Selecting a segment opens its measurements; changing one field recomputes only its example findings and clears its previous local review mark.",
    job: "visitor-trail-accessibility-survey",
    mobile:
      "Trail segments collapse from a three-stop strip to stacked cards, with measurement fields and findings below the active stop.",
  },
  {
    slug: "invasive-species-removal-log",
    name: "Invasive Species Removal Log",
    description:
      "Tracks local removal area, non-chemical method, follow-up date, and remaining work separately for three example habitat zones.",
    behavior:
      "Submitting a valid zone entry reduces only that zone's remaining area and appends a dated follow-up row; over-allocation is capped.",
    job: "invasive-species-removal-tracking",
    mobile:
      "Zone cards stack ahead of the local work log, while the entry form follows in a separate touch-friendly panel.",
  },
  {
    slug: "living-collection-lineage",
    name: "Living Collection Lineage",
    description:
      "Documents recorded mother-to-offspring propagation links for four living plants, showing selected ancestry alongside an editable link ledger.",
    behavior:
      "Adding a relationship rejects self-links, duplicate links, and cycles; removing a link immediately recomputes the selected plant's ancestry.",
    job: "living-collection-lineage-recording",
    mobile:
      "Plant record cards form a two-column selector, with ancestry and the relationship editor stacked below the selected record.",
  },
];

export const verifiedAssetsPhase11c: VerifiedLibraryAsset[] = botanicalBlueprints.map(
  (item, index) => {
    const previewKey = `verified:botanical-garden-operations:${item.slug}` as VerifiedPreviewKey;
    return {
      id: `verified-${item.slug}`,
      slug: item.slug,
      name: item.name,
      type: "template",
      categorySlug: "botanical-garden-operations",
      categoryName: "Botanical Garden Operations",
      description: item.description,
      tags: ["botanical-garden", item.job, "verified", "react-tailwind", "phase-11c", "copy-ready"],
      frameworks: ["react", "tailwind"],
      style: (["editorial", "minimal", "bold", "neo", "glass", "playful"] as const)[index % 6]!,
      preview: previewKey,
      animated: false,
      origin: "fabrik-original",
      maturity: "verified",
      saves: 0,
      addedAt: "2026-09-22",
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
          "Named native controls, visible focus, semantic state, touch-sized actions, and polite result announcements are present in the standalone source.",
        reducedMotion:
          "Information and feedback remain available without animation; the component applies reduced-motion overrides.",
        mobileTouch: item.mobile,
        evidence: [
          {
            validator: "verify-verified-assets",
            assertion:
              "Distinct jobs, descriptions, behaviors, and preview keys are audited against all earlier Verified assets.",
          },
          {
            validator: "verify-implementation-samples",
            assertion:
              "The downloadable single-file TSX is the exact component rendered by the dedicated preview and parses independently.",
          },
          {
            validator: "phase-11c-browser-a11y",
            assertion:
              "Interaction, source loading, copy, and mobile behavior are exercised in a headless browser.",
          },
        ],
      },
    };
  },
);
