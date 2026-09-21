import type { VerifiedLibraryAsset, VerifiedPreviewKey } from "./types";

type LibraryBlueprint = {
  slug: string;
  name: string;
  description: string;
  behavior: string;
  job: string;
};

/** Ten different library jobs. Each preview renders the very TSX file offered for copying. */
export const libraryBlueprints: readonly LibraryBlueprint[] = [
  {
    slug: "collection-accession-intake",
    name: "Collection Accession Intake",
    description:
      "Registers a newly received physical work with format, source, condition, local accession number, and a reviewable intake shelf before cataloging.",
    behavior:
      "Submitting a title creates a local accession record and displays it on the intake shelf; empty titles are rejected by the form.",
    job: "accession-intake",
  },
  {
    slug: "catalog-authority-merge",
    name: "Catalog Authority Merge",
    description:
      "Resolves two competing author headings by selecting a preferred form while retaining the alternative as a searchable cross-reference.",
    behavior:
      "Selecting a preferred heading updates the canonical card and retains the other form as a visible alias in local state.",
    job: "authority-resolution",
  },
  {
    slug: "circulation-checkout-desk",
    name: "Circulation Checkout Desk",
    description:
      "Processes sample item barcodes into a patron loan, blocks duplicate checkout, and returns an issued item through a separate action.",
    behavior:
      "A recognized barcode moves between available and on-loan states, with an announced due date or return confirmation.",
    job: "loan-circulation",
  },
  {
    slug: "holds-picklist-routing",
    name: "Holds Picklist Routing",
    description:
      "Turns an ordered patron-hold queue into a shelf picklist, showing request order, pickup branch, and fulfillment progress.",
    behavior:
      "Marking a request found moves only that hold to the ready lane and preserves queue order for the rest.",
    job: "hold-fulfillment",
  },
  {
    slug: "interlibrary-loan-exchange",
    name: "Interlibrary Loan Exchange",
    description:
      "Prepares a borrowing request with work title, preferred partner library, and request status before an external exchange is connected.",
    behavior:
      "The request form validates its title and records a local outgoing request without pretending to transmit it to another library.",
    job: "interlibrary-request",
  },
  {
    slug: "reading-room-seat-booking",
    name: "Reading Room Seat Booking",
    description:
      "Reserves a reading-room seat for a selected session, preventing a second booking of the same seat in that session.",
    behavior:
      "Changing sessions shows different availability; booking marks one seat occupied and announces the exact seat and session.",
    job: "reading-room-booking",
  },
  {
    slug: "library-program-registration",
    name: "Library Program Registration",
    description:
      "Registers attendees for a sample library event with a fixed capacity and a distinct waitlist when seats are exhausted.",
    behavior:
      "Registration fills remaining capacity, then adds later names to the waitlist; cancellation frees a place and promotes the next person.",
    job: "program-registration",
  },
  {
    slug: "digital-collection-rights",
    name: "Digital Collection Rights Review",
    description:
      "Reviews a digitized item's access tier, license note, and optional embargo date before recording its local publication decision.",
    behavior:
      "Choosing open access requires a rights note, while an embargo requires a date; valid decisions appear in an announced summary.",
    job: "digital-rights-decision",
  },
  {
    slug: "conservation-condition-survey",
    name: "Conservation Condition Survey",
    description:
      "Documents distinct physical damage indicators and assigns a conservation priority without silently changing the source item record.",
    behavior:
      "Toggling damage indicators recalculates priority; saving freezes a local survey snapshot and keeps observations visible.",
    job: "conservation-survey",
  },
  {
    slug: "acquisitions-fund-allocation",
    name: "Acquisitions Fund Allocation",
    description:
      "Allocates a fixed example acquisitions budget among print, audio, and digital orders, rejecting amounts above the available balance.",
    behavior:
      "Submitting a valid allocation decreases the selected fund and adds an auditable local ledger row; overspend remains blocked.",
    job: "acquisitions-allocation",
  },
];

export const verifiedAssetsPhase11: VerifiedLibraryAsset[] = libraryBlueprints.map((item) => {
  const previewKey = `verified:public-library-operations:${item.slug}` as VerifiedPreviewKey;
  return {
    id: `verified-${item.slug}`,
    slug: item.slug,
    name: item.name,
    type: "template",
    categorySlug: "public-library-operations",
    categoryName: "Public Library Operations",
    description: item.description,
    tags: ["library", item.job, "verified", "react-tailwind", "phase-11", "copy-ready"],
    frameworks: ["react", "tailwind"],
    style: "editorial",
    preview: previewKey,
    animated: false,
    origin: "fabrik-original",
    maturity: "verified",
    saves: 0,
    addedAt: "2026-09-21",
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
        "Semantic form controls and buttons expose keyboard focus, touch-sized targets, named states, and a polite result announcement.",
      reducedMotion:
        "State is conveyed in text without reliance on animation, with reduced-motion overrides on the page container.",
      mobileTouch:
        "The page collapses to a single reading order on narrow screens, and every primary action remains at least 44px tall.",
      evidence: [
        {
          validator: "verify-verified-assets",
          assertion:
            "Identity, job, description, and behavior are distinct from all prior Verified records.",
        },
        {
          validator: "verify-implementation-samples",
          assertion:
            "The preview component source is itself the copy-ready React + Tailwind implementation.",
        },
        {
          validator: "phase-11-browser-a11y",
          assertion:
            "The live preview, local interaction, lazy code display, and copy action are browser-tested.",
        },
      ],
    },
  };
});
