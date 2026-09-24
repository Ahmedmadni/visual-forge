import type { VerifiedLibraryAsset, VerifiedPreviewKey } from "./types";

type TheatreBlueprint = {
  slug: string;
  name: string;
  description: string;
  behavior: string;
  job: string;
};

export const theatreBlueprints: readonly TheatreBlueprint[] = [
  {
    slug: "rehearsal-conflict-resolver",
    name: "Rehearsal Conflict Resolver",
    description:
      "Resolves performer, room, scene, and music-call conflicts across a weekly rehearsal plan before calls are published.",
    behavior:
      "Selecting a conflict exposes the competing calls and moving one block recomputes only the affected local schedule.",
    job: "theatre-rehearsal-conflict-resolution",
  },
  {
    slug: "cue-stack-run-sheet",
    name: "Cue Stack Run Sheet",
    description:
      "Runs lighting, sound, automation, video, and performer cues in an ordered standby-and-go sequence.",
    behavior:
      "The operator can place the next cue on standby, fire it, or hold the stack while the announced state follows the real local sequence.",
    job: "show-control-cue-stack",
  },
  {
    slug: "script-revision-ledger",
    name: "Script Revision Ledger",
    description:
      "Controls page-and-line script revisions by version, originating department, approval state, distribution, and acknowledgement.",
    behavior:
      "Changing the working revision filters its entries while each department acknowledgement updates only the selected local distribution record.",
    job: "theatre-script-revision-control",
  },
  {
    slug: "prop-preset-checklist",
    name: "Prop Preset Checklist",
    description:
      "Checks hand props and scenic dressings against act, scene, preset position, responsible crew member, and reset note.",
    behavior:
      "Each physical preset is confirmed independently and the act remains blocked while a required prop is missing or misplaced.",
    job: "performance-prop-preset",
  },
  {
    slug: "costume-quick-change-track",
    name: "Costume Quick Change Track",
    description:
      "Coordinates a timed costume change through exit, booth, garment order, dresser assignments, and re-entry cue.",
    behavior:
      "Advancing a timed step reveals the next garment handoff and recalculates remaining seconds without pretending to track a performer.",
    job: "costume-quick-change-coordination",
  },
  {
    slug: "fly-rail-line-set-log",
    name: "Fly Rail Line Set Log",
    description:
      "Records line-set purpose, batten load, counterweight, spike, trim, lock, and inspection state for a performance shift.",
    behavior:
      "A line set can be inspected and locked only after its load and trim checks are complete, with unsafe rows remaining explicit.",
    job: "theatre-fly-rail-safety",
  },
  {
    slug: "orchestra-pit-seating-plan",
    name: "Orchestra Pit Seating Plan",
    description:
      "Places musicians, instruments, stands, shields, conductor sightlines, and access lanes within a constrained orchestra pit.",
    behavior:
      "Selecting a chair shows its clearances and swapping two chairs updates the local plan while protected access lanes remain fixed.",
    job: "orchestra-pit-layout",
  },
  {
    slug: "front-of-house-opening-check",
    name: "Front of House Opening Check",
    description:
      "Coordinates auditorium opening across ushers, doors, ticket scanning, accessibility positions, late seating, and patron notices.",
    behavior:
      "Zone confirmations roll up into a transparent doors-ready decision and any blocked accessible route prevents opening.",
    job: "front-of-house-opening",
  },
  {
    slug: "performance-incident-report",
    name: "Performance Incident Report",
    description:
      "Documents a live-performance incident with show time, location, people involved, immediate response, witness notes, and follow-up owner.",
    behavior:
      "Submitting a complete local report creates an immutable timeline entry while severity determines the visible follow-up checklist.",
    job: "live-performance-incident-reporting",
  },
  {
    slug: "understudy-readiness-matrix",
    name: "Understudy Readiness Matrix",
    description:
      "Assesses understudy coverage for each role across text, music, movement, costume, spacing, and performance approval.",
    behavior:
      "Selecting a role exposes its measured training tracks and permits local sign-off only when every required track meets its threshold.",
    job: "theatre-understudy-readiness",
  },
];

export const verifiedAssetsPhase11o: VerifiedLibraryAsset[] = theatreBlueprints.map(
  (item, index) => {
    const previewKey = `verified:live-theatre-operations:${item.slug}` as VerifiedPreviewKey;
    return {
      id: `verified-${item.slug}`,
      slug: item.slug,
      name: item.name,
      type: "template",
      categorySlug: "live-theatre-operations",
      categoryName: "Live Theatre Operations",
      description: item.description,
      tags: ["live-theatre", item.job, "verified", "react-tailwind", "phase-11o", "copy-ready"],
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
          "Operational layouts reflow or scroll within their own region, while primary controls retain a 44px minimum target.",
        evidence: [
          {
            validator: "verify-verified-assets",
            assertion:
              "Theatre jobs, behaviors, descriptions, and keys are unique across the full Verified catalog.",
          },
          {
            validator: "verify-implementation-samples",
            assertion:
              "Every preview and copy action use the exact same independently parsed TSX source.",
          },
          {
            validator: "phase-11o-browser-a11y",
            assertion:
              "Interaction, lazy source, copy, mobile layout, and icon sizing are checked in headless Chrome.",
          },
        ],
      },
    };
  },
);
