import type { VerifiedLibraryAsset, VerifiedPreviewKey } from "./types";

export const publishingBlueprints = [
  {
    slug: "manuscript-copyedit-query-board",
    name: "Manuscript Copyedit Query Board",
    job: "publishing-copyedit-query-management",
    description:
      "Manages manuscript copyediting queries by chapter, line reference, house style, issue type, proposed change, author response, editor disposition, and revision round.",
    behavior:
      "Resolving a query updates the local editorial ledger while preserving its line-level context.",
  },
  {
    slug: "book-pagination-proof",
    name: "Book Pagination Proof",
    job: "publishing-pagination-proofing",
    description:
      "Proofs facing book pages for recto starts, running heads, folios, widows, orphans, footnotes, cross-references, margins, and chapter openings.",
    behavior:
      "Moving between spreads updates the local paired-page proof without losing recto and verso context.",
  },
  {
    slug: "cover-spine-calculator",
    name: "Cover Spine Calculator",
    job: "publishing-cover-spine-calculation",
    description:
      "Calculates a print cover flat from trim size, page count, paper caliper, binding method, bleed, hinge, flap, board thickness, and printer tolerance.",
    behavior: "Changing page count recalculates the local spine width and cover-flat preview.",
  },
  {
    slug: "image-rights-caption-ledger",
    name: "Image Rights Caption Ledger",
    job: "publishing-image-rights-captions",
    description:
      "Tracks publication images through figure number, caption, credit line, rights holder, territory, edition, license term, resolution, source file, and clearance evidence.",
    behavior:
      "Toggling clearance updates the local image ledger while keeping caption and credit bound to the same figure.",
  },
  {
    slug: "prepress-color-separation-check",
    name: "Prepress Color Separation Check",
    job: "publishing-prepress-color-separation",
    description:
      "Inspects print separations by CMYK plate, spot color, overprint, knockout, ink limit, rich black, trapping, output intent, transparency, and proof profile.",
    behavior:
      "Showing or hiding a plate updates the local composite inspection and announces the active separations.",
  },
  {
    slug: "print-signature-imposition-map",
    name: "Print Signature Imposition Map",
    job: "publishing-signature-imposition",
    description:
      "Maps page imposition across press sheet, signature size, work style, gripper, folding scheme, creep, trim, marks, page orientation, and binding sequence.",
    behavior:
      "Switching to fold simulation reorganizes the local sheet into its reading-order signature view.",
  },
  {
    slug: "paper-stock-press-sheet",
    name: "Paper Stock Press Sheet",
    job: "publishing-paper-stock-selection",
    description:
      "Compares paper stocks by grade, finish, basis weight, caliper, opacity, brightness, grain, recycled content, availability, press behavior, and unit weight.",
    behavior:
      "Selecting a stock updates the local copy-weight estimate and preserves its physical print properties.",
  },
  {
    slug: "press-proof-approval",
    name: "Press Proof Approval",
    job: "publishing-press-proof-approval",
    description:
      "Records on-press proof approval across density, gray balance, brand color, shadows, highlights, registration, substrate, speed, ink sequence, sheet sample, and approver.",
    behavior:
      "Passing a proof criterion updates local readiness while unresolved checks keep approval incomplete.",
  },
  {
    slug: "bindery-finishing-route",
    name: "Bindery Finishing Route",
    job: "publishing-bindery-finishing",
    description:
      "Routes a print batch through folding, gathering, sewing, perfect binding, cover application, trimming, foil, embossing, quality sampling, packing, and exception handling.",
    behavior:
      "Selecting a station advances the local bindery route and announces the active quality checkpoint.",
  },
  {
    slug: "edition-release-manifest",
    name: "Edition Release Manifest",
    job: "publishing-edition-release",
    description:
      "Releases a print edition by ISBN, edition statement, quantity, warehouse allocation, bookseller shipment, direct-store stock, author copies, publication date, archive files, and delivery manifest.",
    behavior:
      "Releasing a channel updates only its local allocation and leaves every pending destination visible.",
  },
] as const;

export const verifiedAssetsPhase11m: VerifiedLibraryAsset[] = publishingBlueprints.map(
  (item, index) => {
    const previewKey = `verified:publishing-print-production:${item.slug}` as VerifiedPreviewKey;
    return {
      id: `verified-${item.slug}`,
      slug: item.slug,
      name: item.name,
      type: "template",
      categorySlug: "publishing-print-production",
      categoryName: "Publishing & Print Production",
      description: item.description,
      tags: [
        "publishing-production",
        item.job,
        "verified",
        "react-tailwind",
        "phase-11m",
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
          "State remains understandable without animation and reduced-motion overrides are included.",
        mobileTouch:
          "Publishing grids reflow or scroll inside bounded regions while controls retain a 44px minimum target.",
        evidence: [
          {
            validator: "verify-verified-assets",
            assertion:
              "Publishing jobs, behaviors, descriptions, previews, and keys remain distinct across the Verified catalog.",
          },
          {
            validator: "verify-implementation-samples",
            assertion:
              "Every preview and copy action expose the same independently parsed TSX source.",
          },
          {
            validator: "phase-11m-browser-a11y",
            assertion:
              "Interaction, lazy source, clipboard copy, mobile layout, and icon sizing are exercised in Chrome.",
          },
        ],
      },
    };
  },
);
