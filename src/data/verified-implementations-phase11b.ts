import type { CodeSample, VerifiedPreviewKey } from "./types";

const sources: Record<string, () => Promise<{ default: string }>> = {
  "multitrack-session-timeline": () =>
    import("../components/verified/phase11b/MultitrackSessionTimeline.tsx?raw"),
  "stem-mix-console": () => import("../components/verified/phase11b/StemMixConsole.tsx?raw"),
  "soundcheck-input-patch": () =>
    import("../components/verified/phase11b/SoundcheckInputPatch.tsx?raw"),
  "live-cue-sequencer": () => import("../components/verified/phase11b/LiveCueSequencer.tsx?raw"),
  "mastering-reference-review": () =>
    import("../components/verified/phase11b/MasteringReferenceReview.tsx?raw"),
  "microphone-pickup-planner": () =>
    import("../components/verified/phase11b/MicrophonePickupPlanner.tsx?raw"),
  "recording-take-comp": () => import("../components/verified/phase11b/RecordingTakeComp.tsx?raw"),
  "sync-license-clearance": () =>
    import("../components/verified/phase11b/SyncLicenseClearance.tsx?raw"),
  "podcast-chapter-editor": () =>
    import("../components/verified/phase11b/PodcastChapterEditor.tsx?raw"),
  "release-metadata-builder": () =>
    import("../components/verified/phase11b/ReleaseMetadataBuilder.tsx?raw"),
};

export async function getPhase11bImplementation(
  key: VerifiedPreviewKey,
): Promise<CodeSample | undefined> {
  const slug = key.split(":")[2];
  const load = slug ? sources[slug] : undefined;
  if (!load || !key.startsWith("verified:audio-production-operations:")) return undefined;
  const { default: code } = await load();
  return { framework: "react", label: "React + Tailwind", language: "tsx", code };
}
