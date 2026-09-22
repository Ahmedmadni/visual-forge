import type { ComponentType } from "react";
import type { VerifiedLibraryAsset } from "@/data/types";
import { MultitrackSessionTimeline } from "@/components/verified/phase11b/MultitrackSessionTimeline";
import { StemMixConsole } from "@/components/verified/phase11b/StemMixConsole";
import { SoundcheckInputPatch } from "@/components/verified/phase11b/SoundcheckInputPatch";
import { LiveCueSequencer } from "@/components/verified/phase11b/LiveCueSequencer";
import { MasteringReferenceReview } from "@/components/verified/phase11b/MasteringReferenceReview";
import { MicrophonePickupPlanner } from "@/components/verified/phase11b/MicrophonePickupPlanner";
import { RecordingTakeComp } from "@/components/verified/phase11b/RecordingTakeComp";
import { SyncLicenseClearance } from "@/components/verified/phase11b/SyncLicenseClearance";
import { PodcastChapterEditor } from "@/components/verified/phase11b/PodcastChapterEditor";
import { ReleaseMetadataBuilder } from "@/components/verified/phase11b/ReleaseMetadataBuilder";

const previews: Record<string, ComponentType> = {
  "multitrack-session-timeline": MultitrackSessionTimeline,
  "stem-mix-console": StemMixConsole,
  "soundcheck-input-patch": SoundcheckInputPatch,
  "live-cue-sequencer": LiveCueSequencer,
  "mastering-reference-review": MasteringReferenceReview,
  "microphone-pickup-planner": MicrophonePickupPlanner,
  "recording-take-comp": RecordingTakeComp,
  "sync-license-clearance": SyncLicenseClearance,
  "podcast-chapter-editor": PodcastChapterEditor,
  "release-metadata-builder": ReleaseMetadataBuilder,
};

export function Phase11bVerifiedAssetPreview({
  asset,
  scale = 1,
}: {
  asset: VerifiedLibraryAsset;
  scale?: number;
}) {
  const Preview = previews[asset.slug];
  if (!Preview) return null;
  return (
    <div
      data-verified-preview={asset.preview}
      className="w-full overflow-auto p-3 motion-reduce:[&_*]:animate-none"
      style={{ transform: `scale(${scale})`, transformOrigin: "center" }}
    >
      <Preview />
    </div>
  );
}
