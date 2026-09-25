import type { VerifiedLibraryAsset, VerifiedPreviewKey } from "./types";

type MuseumLogisticsBlueprint = {
  slug: string;
  name: string;
  description: string;
  behavior: string;
  job: string;
};

export const museumLogisticsBlueprints: readonly MuseumLogisticsBlueprint[] = [
  {
    slug: "incoming-crate-acclimation",
    name: "Incoming Crate Acclimation",
    description:
      "Stages arriving art crates by seal status, transit readings, gallery climate delta, prescribed acclimation duration, opening witness, and lender restriction.",
    behavior:
      "Recording a room reading recalculates the local opening window and leaves the crate blocked while any lender or climate condition remains unmet.",
    job: "museum-incoming-crate-acclimation",
  },
  {
    slug: "gallery-tool-check-in",
    name: "Gallery Tool Check-in",
    description:
      "Controls installation tools and consumables by technician, gallery zone, padded work surface, quantity, condition, issue time, and end-of-shift return.",
    behavior:
      "Checking a tool back in updates its local custody record and keeps damaged or incomplete kits isolated from available stock.",
    job: "museum-gallery-tool-custody",
  },
  {
    slug: "display-case-seal-test",
    name: "Display Case Seal Test",
    description:
      "Documents display-case gasket continuity, lock engagement, silica compartment, pressure-decay observation, leak location, retest, and sign-off.",
    behavior:
      "Marking one edge leak-free advances the local seal diagram while a failed edge continues to block case closure approval.",
    job: "museum-display-case-seal-assurance",
  },
  {
    slug: "ipm-trap-inspection-map",
    name: "IPM Trap Inspection Map",
    description:
      "Maps integrated-pest-management traps by gallery microzone, inspection due date, species evidence, count, housekeeping context, isolation trigger, and replacement.",
    behavior:
      "Logging a finding updates the selected trap locally and highlights threshold escalation without claiming a facilities work order was created.",
    job: "museum-pest-trap-inspection",
  },
  {
    slug: "lender-credit-line-proof",
    name: "Lender Credit Line Proof",
    description:
      "Proofs lender credit lines against the signed agreement, preferred institution name, donor wording, punctuation, language versions, placement, and production file.",
    behavior:
      "Accepting a correction creates a local proof revision and preserves the prior wording for comparison until final lender approval.",
    job: "museum-lender-credit-proofing",
  },
  {
    slug: "object-movement-escort",
    name: "Object Movement Escort",
    description:
      "Sequences an internal object move through source location, route clearance, lift availability, handlers, security escort, destination readiness, and movement witness.",
    behavior:
      "Advancing a checkpoint reveals the next local route dependency and never represents live tracking or a collections-location update.",
    job: "museum-object-movement-escort",
  },
  {
    slug: "exhibit-cleaning-boundary",
    name: "Exhibit Cleaning Boundary",
    description:
      "Defines cleaning permissions around open display, plinth, floor, glazing, interactive hardware, approved materials, standoff distance, and conservator-only zones.",
    behavior:
      "Selecting a surface shows its bounded local method and blocks completion when the chosen material is outside the approved list.",
    job: "museum-exhibit-cleaning-boundary",
  },
  {
    slug: "emergency-salvage-priority-map",
    name: "Emergency Salvage Priority Map",
    description:
      "Ranks exhibition objects for incident salvage by life-safety boundary, material vulnerability, handling equipment, safe egress, stabilization need, and documentation packet.",
    behavior:
      "Changing the incident type reorders only the local salvage sequence and keeps inaccessible zones explicitly excluded from action.",
    job: "museum-exhibition-salvage-priority",
  },
  {
    slug: "courier-travel-pack",
    name: "Courier Travel Pack",
    description:
      "Assembles a lender courier pack with itinerary, contacts, crate identifiers, customs papers, handling authority, condition-check windows, expenses, and disruption plan.",
    behavior:
      "Acknowledging each document enables local pack release only when the courier authority and contingency contacts are present.",
    job: "museum-loan-courier-travel-pack",
  },
  {
    slug: "outgoing-crate-packout",
    name: "Outgoing Crate Packout",
    description:
      "Controls deinstallation packout by object orientation, cavity, interleaf, fastener torque, accessory inventory, condition image, seal number, and carrier handoff.",
    behavior:
      "Completing a packing layer advances the local cutaway diagram while missing accessories or condition evidence continue to block sealing.",
    job: "museum-outgoing-crate-packout",
  },
];

export const verifiedAssetsPhase11j: VerifiedLibraryAsset[] = museumLogisticsBlueprints.map(
  (item, index) => {
    const previewKey = `verified:museum-exhibition-logistics:${item.slug}` as VerifiedPreviewKey;
    return {
      id: `verified-${item.slug}`,
      slug: item.slug,
      name: item.name,
      type: "template",
      categorySlug: "museum-exhibition-logistics",
      categoryName: "Museum Exhibition Logistics",
      description: item.description,
      tags: ["museum-logistics", item.job, "verified", "react-tailwind", "phase-11j", "copy-ready"],
      frameworks: ["react", "tailwind"],
      style: (["minimal", "editorial", "bold", "glass", "neo", "playful"] as const)[index % 6]!,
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
          "All state changes remain understandable without animation and reduced-motion overrides are included.",
        mobileTouch:
          "Dense logistics records reflow or scroll inside their own region while controls retain a 44px minimum target.",
        evidence: [
          {
            validator: "verify-verified-assets",
            assertion:
              "Museum logistics jobs, behaviors, descriptions, and keys remain unique across the complete Verified catalog.",
          },
          {
            validator: "verify-implementation-samples",
            assertion:
              "Every preview and copy action expose the same independently parsed TSX source.",
          },
          {
            validator: "phase-11j-browser-a11y",
            assertion:
              "Interaction, lazy source, clipboard copy, mobile layout, and icon sizing are exercised in Chrome.",
          },
        ],
      },
    };
  },
);
