import type { VerifiedLibraryAsset, VerifiedPreviewKey } from "./types";

type LiveEventBlueprint = {
  slug: string;
  name: string;
  description: string;
  behavior: string;
  job: string;
};

export const liveEventBlueprints: readonly LiveEventBlueprint[] = [
  {
    slug: "venue-load-in-slots",
    name: "Venue Load-in Slots",
    description:
      "Coordinates production trucks, dock windows, unload crews, staging lanes, and access constraints before venue doors open.",
    behavior:
      "Advancing a truck moves only its local dock state and exposes the next dependency without claiming GPS or gate integration.",
    job: "venue-load-in-slot-coordination",
  },
  {
    slug: "stage-plot-patch-map",
    name: "Stage Plot Patch Map",
    description:
      "Maps stage positions to performers, backline, audio inputs, power drops, cable paths, and clear emergency lanes.",
    behavior:
      "Selecting a stage element reveals its patch and allows reassignment to a documented power drop while preserving the visual position.",
    job: "stage-plot-and-patch-planning",
  },
  {
    slug: "credential-zone-matrix",
    name: "Credential Zone Matrix",
    description:
      "Defines which production roles may enter front-of-house, backstage, loading, broadcast, artist, and control zones.",
    behavior:
      "Toggling one role-zone grant updates the local access matrix and counts exceptions without simulating badge printing or door control.",
    job: "event-credential-zone-governance",
  },
  {
    slug: "artist-rider-fulfillment",
    name: "Artist Rider Fulfillment",
    description:
      "Tracks hospitality, dressing-room, catering, transport, security, backline, and accessibility rider commitments with owners and evidence.",
    behavior:
      "Marking a requirement ready recalculates department completion while substitutions remain explicitly flagged for artist approval.",
    job: "artist-rider-fulfillment",
  },
  {
    slug: "temporary-power-planner",
    name: "Temporary Power Planner",
    description:
      "Plans temporary event circuits by source, phase, protection, cable route, connected load, diversity allowance, and responsible electrician.",
    behavior:
      "Adding a circuit calculates planned utilization and blocks the ready state when a source limit is exceeded without presenting live metering.",
    job: "temporary-event-power-planning",
  },
  {
    slug: "radio-channel-assignment",
    name: "Radio Channel Assignment",
    description:
      "Assigns event departments to radio channels, call signs, talk groups, escalation paths, spare units, and quiet-channel rules.",
    behavior:
      "Moving a department between channels detects local call-sign collisions and updates the printed briefing summary only after review.",
    job: "event-radio-channel-coordination",
  },
  {
    slug: "backstage-changeover-clock",
    name: "Backstage Changeover Clock",
    description:
      "Runs a bounded stage changeover across backline removal, riser moves, line checks, performer access, and show-call handoff.",
    behavior:
      "Completing tasks and stepping the rehearsal clock updates the remaining buffer without claiming a synchronized production timer.",
    job: "backstage-changeover-control",
  },
  {
    slug: "merchandise-settlement-sheet",
    name: "Merchandise Settlement Sheet",
    description:
      "Reconciles merchandise opening stock, sold units, complimentary items, returns, cash, cards, venue commission, tax, and artist net.",
    behavior:
      "Editing counted totals recalculates the local settlement variance and keeps sign-off unavailable until units and tender reconcile.",
    job: "event-merchandise-settlement",
  },
  {
    slug: "sponsor-activation-inspection",
    name: "Sponsor Activation Inspection",
    description:
      "Inspects sponsor activations for approved artwork, footprint, power, accessibility, fire lanes, staffing, sampling, and removal plans.",
    behavior:
      "Measured checks open or close the activation gate while failed evidence stays visible with its corrective owner.",
    job: "sponsor-activation-readiness",
  },
  {
    slug: "strike-asset-return",
    name: "Strike Asset Return",
    description:
      "Controls post-event strike by crate, asset identity, rental owner, return route, condition, missing accessories, damage, and handoff receipt.",
    behavior:
      "Scanning a local return advances its custody state and isolates damage review without inventing a warehouse or carrier update.",
    job: "event-strike-asset-return",
  },
];

export const verifiedAssetsPhase11h: VerifiedLibraryAsset[] = liveEventBlueprints.map(
  (item, index) => {
    const previewKey =
      `verified:live-event-production-operations:${item.slug}` as VerifiedPreviewKey;
    return {
      id: `verified-${item.slug}`,
      slug: item.slug,
      name: item.name,
      type: "template",
      categorySlug: "live-event-production-operations",
      categoryName: "Live Event Production Operations",
      description: item.description,
      tags: ["live-events", item.job, "verified", "react-tailwind", "phase-11h", "copy-ready"],
      frameworks: ["react", "tailwind"],
      style: (["bold", "minimal", "editorial", "glass", "neo", "playful"] as const)[index % 6]!,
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
          "Arabic/RTL labels, semantic controls, visible focus, touch-sized actions, and polite state announcements are implemented in the actual component.",
        reducedMotion:
          "State remains understandable without animation and the component includes reduced-motion overrides.",
        mobileTouch:
          "Dense production records reflow or scroll inside their own region while actions retain a 44px minimum target.",
        evidence: [
          {
            validator: "verify-verified-assets",
            assertion:
              "Live-event jobs, behaviors, descriptions, and keys remain unique across the complete Verified catalog.",
          },
          {
            validator: "verify-implementation-samples",
            assertion:
              "Every preview and copy action expose the same independently parsed TSX source.",
          },
          {
            validator: "phase-11h-browser-a11y",
            assertion:
              "Interaction, lazy source, clipboard copy, mobile layout, and icon sizing are exercised in Chrome.",
          },
        ],
      },
    };
  },
);
