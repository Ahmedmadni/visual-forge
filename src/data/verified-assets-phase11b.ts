import type { VerifiedLibraryAsset, VerifiedPreviewKey } from "./types";

type AudioBlueprint = {
  slug: string;
  name: string;
  description: string;
  behavior: string;
  job: string;
};

export const audioBlueprints: readonly AudioBlueprint[] = [
  {
    slug: "multitrack-session-timeline",
    name: "Multitrack Session Timeline",
    description:
      "Arranges vocal, percussion, and ambience clips on a measure grid with a movable playhead and track-specific mute state.",
    behavior:
      "Choosing a measure moves the playhead, and muting a track changes only that track's monitoring state in the local session.",
    job: "multitrack-arrangement",
  },
  {
    slug: "stem-mix-console",
    name: "Stem Mix Console",
    description:
      "Balances four example audio stems with independent level faders, mute controls, and a calculated stereo bus reading.",
    behavior:
      "Each fader updates its own level and the derived bus; mute removes the stem from the bus without erasing its set level.",
    job: "stem-level-mixing",
  },
  {
    slug: "soundcheck-input-patch",
    name: "Soundcheck Input Patch",
    description:
      "Assigns stage sources to numbered console channels, flags duplicate assignments, and marks each line checked during a local soundcheck.",
    behavior:
      "Changing a source's channel validates uniqueness; checking a line records progress without claiming live hardware connection.",
    job: "soundcheck-patching",
  },
  {
    slug: "live-cue-sequencer",
    name: "Live Cue Sequencer",
    description:
      "Runs an ordered show cue list with current, next, and completed states for lights, playback, and stage entrance.",
    behavior:
      "Advancing moves exactly one cue into completed history and announces the next action; reset restores the rehearsal sequence.",
    job: "show-cue-sequencing",
  },
  {
    slug: "mastering-reference-review",
    name: "Mastering Reference Review",
    description:
      "Compares two local mastering options against a reference using selected listening notes and a loudness difference readout.",
    behavior:
      "A/B selection switches the active candidate, and saving an observation pins the candidate and note without simulating audio playback.",
    job: "mastering-reference-review",
  },
  {
    slug: "microphone-pickup-planner",
    name: "Microphone Pickup Planner",
    description:
      "Chooses a cardioid, omnidirectional, or figure-eight pickup pattern and presents distinct placement guidance before a recording session.",
    behavior:
      "Changing the selected polar pattern updates the placement plan, while a separate monitoring checklist can be revealed without pretending to measure live audio.",
    job: "microphone-pickup-planning",
  },
  {
    slug: "recording-take-comp",
    name: "Recording Take Comp",
    description:
      "Chooses the preferred take separately for verse, chorus, and bridge, producing a visible section-by-section comp map.",
    behavior:
      "Selecting a take for one section updates only that segment and announces the comp choice; the other sections remain unchanged.",
    job: "recording-take-comping",
  },
  {
    slug: "sync-license-clearance",
    name: "Sync License Clearance",
    description:
      "Tracks composition and master permissions independently for a proposed audiovisual placement, blocking clearance until both are granted.",
    behavior:
      "Each rights lane changes independently; the placement becomes locally clearable only after both permission states are approved.",
    job: "sync-license-clearance",
  },
  {
    slug: "podcast-chapter-editor",
    name: "Podcast Chapter Editor",
    description:
      "Adds timed podcast chapters, sorts them chronologically, and prevents duplicate timestamps in a local episode outline.",
    behavior:
      "Submitting a title and time inserts a chapter at the right position or reports a conflicting timestamp without losing the draft.",
    job: "podcast-chapter-authoring",
  },
  {
    slug: "release-metadata-builder",
    name: "Release Metadata Builder",
    description:
      "Builds a release card from title, artist, language, and clean or explicit status, then validates required fields before local approval.",
    behavior:
      "Form edits update the preview immediately; approval is recorded only when the title and artist are complete.",
    job: "audio-release-metadata",
  },
];

export const verifiedAssetsPhase11b: VerifiedLibraryAsset[] = audioBlueprints.map((item, index) => {
  const previewKey = `verified:audio-production-operations:${item.slug}` as VerifiedPreviewKey;
  return {
    id: `verified-${item.slug}`,
    slug: item.slug,
    name: item.name,
    type: "template",
    categorySlug: "audio-production-operations",
    categoryName: "Audio Production Operations",
    description: item.description,
    tags: ["audio-production", item.job, "verified", "react-tailwind", "phase-11b", "copy-ready"],
    frameworks: ["react", "tailwind"],
    style: (["bold", "neo", "editorial", "minimal", "glass", "playful"] as const)[index % 6]!,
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
        "Named controls, keyboard focus, touch-sized actions, semantic state, and polite result announcements are present in the actual component.",
      reducedMotion:
        "Workflow results are conveyed in text without relying on motion, with reduced-motion overrides in the component.",
      mobileTouch:
        "Tracks and ledgers reflow or scroll locally, while primary controls retain a 44px minimum target on mobile.",
      evidence: [
        {
          validator: "verify-verified-assets",
          assertion:
            "Audio jobs, behaviors, and descriptions are unique across the entire Verified catalog.",
        },
        {
          validator: "verify-implementation-samples",
          assertion:
            "Each copy source is the exact standalone TSX used in the dedicated live preview.",
        },
        {
          validator: "phase-11b-browser-a11y",
          assertion:
            "Preview interaction, lazy source, code copy, and mobile behavior are exercised in headless Chrome.",
        },
      ],
    },
  };
});
