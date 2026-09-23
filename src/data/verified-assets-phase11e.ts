import type { VerifiedLibraryAsset, VerifiedPreviewKey } from "./types";

type ArchaeologyBlueprint = {
  slug: string;
  name: string;
  description: string;
  behavior: string;
  job: string;
  mobile: string;
};

export const archaeologyBlueprints: readonly ArchaeologyBlueprint[] = [
  {
    slug: "excavation-context-sheet",
    name: "Excavation Context Sheet",
    description:
      "Records a single excavation context through deposit type, soil texture, inclusions, and interpretation before sealing the field sheet.",
    behavior:
      "Changing any field reopens the sheet; the recorder can seal only a sufficiently described context and receives an exact local status announcement.",
    job: "excavation-context-field-recording",
    mobile:
      "The context fields collapse into a linear form with full-width choices and the sealing decision directly below the evidence summary.",
  },
  {
    slug: "stratigraphy-matrix-builder",
    name: "Stratigraphy Matrix Builder",
    description:
      "Builds a Harris-style relationship between named contexts and renders the current earlier-than sequence as a compact field matrix.",
    behavior:
      "Selecting two distinct contexts and their relationship adds a unique directed link, while duplicate or self-referential links are rejected locally.",
    job: "stratigraphic-relationship-matrix-authoring",
    mobile:
      "Context selectors stack above a vertically readable relationship chain whose controls remain large enough for gloved touch use.",
  },
  {
    slug: "survey-grid-recorder",
    name: "Survey Grid Recorder",
    description:
      "Logs finds into a four-cell survey grid with material-specific counts and a spatial summary for the active collection square.",
    behavior:
      "Choosing a grid cell and material then incrementing updates only that cell-material intersection and announces its revised field count.",
    job: "archaeological-survey-grid-find-counting",
    mobile:
      "The grid remains a two-by-two touch map while the material selector and count action stack beneath the active-cell summary.",
  },
  {
    slug: "artifact-bag-register",
    name: "Artifact Bag Register",
    description:
      "Composes a field bag record from trench, context, material, and bag sequence while exposing the resulting durable label before registration.",
    behavior:
      "Editing label inputs invalidates the prior registration; submitting a complete combination records one local bag identity and prevents empty labels.",
    job: "excavated-artifact-bag-registration",
    mobile:
      "Label inputs form one vertical column and the generated high-contrast bag ticket remains readable without horizontal scrolling.",
  },
  {
    slug: "conservation-triage-board",
    name: "Conservation Triage Board",
    description:
      "Sorts freshly excavated objects by material sensitivity and observed condition into immediate, sheltered, or routine conservation lanes.",
    behavior:
      "Selecting an object and a condition recomputes its recommended lane; confirming moves only that object and reports the triage rationale.",
    job: "field-conservation-object-triage",
    mobile:
      "Object and condition controls precede three clearly labeled triage lanes that stack without shrinking their decision text.",
  },
  {
    slug: "permit-zone-compliance",
    name: "Permit Zone Compliance",
    description:
      "Checks a proposed field activity against three permit zones, allowed methods, and depth limits before a trench task begins.",
    behavior:
      "Zone, method, and depth changes clear the decision; running the check explains the exact allowed or conflicting permit clause locally.",
    job: "archaeological-permit-zone-compliance-checking",
    mobile:
      "The site plan remains a compact selectable strip above vertically stacked method and depth controls with a full-width check action.",
  },
  {
    slug: "photo-scale-capture",
    name: "Photo Scale Capture",
    description:
      "Stages an archaeological record photograph by requiring scale orientation, north-arrow direction, and shot identification around a simulated frame.",
    behavior:
      "Adjusting framing metadata marks the shot unrecorded; capturing locks the current scale, direction, and frame identity into a local slate.",
    job: "archaeological-record-photograph-staging",
    mobile:
      "The simulated camera frame scales to the viewport and its three framing controls become a single touch-friendly column.",
  },
  {
    slug: "sample-chain-ledger",
    name: "Sample Chain Ledger",
    description:
      "Maintains custody for an environmental sample through collection, field storage, transport, and laboratory receipt checkpoints.",
    behavior:
      "Each checkpoint is dependency-gated and appends its named custodian only after the preceding handoff has been recorded.",
    job: "archaeological-sample-chain-of-custody",
    mobile:
      "Custody checkpoints stack as a chronological ledger with each action beside its current responsible party and status.",
  },
  {
    slug: "finds-depot-intake",
    name: "Finds Depot Intake",
    description:
      "Reconciles an incoming finds crate against its manifest, shelf capacity, and quarantine requirement before assigning depot storage.",
    behavior:
      "Crate and condition selections recompute the destination; intake records only when the manifest matches and a compatible shelf is available.",
    job: "archaeological-finds-depot-intake",
    mobile:
      "Crate details, reconciliation checks, and destination shelves become three sequential panels with no dense intake table.",
  },
  {
    slug: "trench-safety-briefing",
    name: "Trench Safety Briefing",
    description:
      "Runs a pre-entry trench briefing across edge protection, access ladder, spoil setback, and weather condition acknowledgements.",
    behavior:
      "Individual hazards can be acknowledged in any order, but entry clearance remains locked until every visible field control is confirmed.",
    job: "excavation-trench-entry-safety-briefing",
    mobile:
      "Safety checks form a single high-contrast list with forty-four-pixel actions and the entry clearance fixed after the final check.",
  },
];

export const verifiedAssetsPhase11e: VerifiedLibraryAsset[] = archaeologyBlueprints.map(
  (item, index) => {
    const previewKey = `verified:archaeology-field-operations:${item.slug}` as VerifiedPreviewKey;
    return {
      id: `verified-${item.slug}`,
      slug: item.slug,
      name: item.name,
      type: "template",
      categorySlug: "archaeology-field-operations",
      categoryName: "Archaeology Field Operations",
      description: item.description,
      tags: [
        "archaeology-field",
        item.job,
        "verified",
        "react-tailwind",
        "phase-11e",
        "copy-ready",
      ],
      frameworks: ["react", "tailwind"],
      style: (["editorial", "minimal", "bold", "neo", "glass", "playful"] as const)[index % 6]!,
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
          "Named native controls, visible focus, semantic state, touch-sized actions, and live result announcements are present in the standalone source.",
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
            validator: "phase-11e-browser-a11y",
            assertion:
              "Interaction, source loading, copy, responsive behavior, touch targets, and icon sizing are exercised in a headless browser.",
          },
        ],
      },
    };
  },
);
