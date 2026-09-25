import type { ComponentType } from "react";
import type { VerifiedLibraryAsset } from "@/data/types";
import { TerminologyDecisionLedger } from "@/components/verified/phase11k/TerminologyDecisionLedger";
import { BilingualSegmentQa } from "@/components/verified/phase11k/BilingualSegmentQa";
import { SubtitleSpottingSheet } from "@/components/verified/phase11k/SubtitleSpottingSheet";
import { RtlLayoutReview } from "@/components/verified/phase11k/RtlLayoutReview";
import { VoiceoverCastingGrid } from "@/components/verified/phase11k/VoiceoverCastingGrid";
import { TranscreationApprovalRoom } from "@/components/verified/phase11k/TranscreationApprovalRoom";
import { WebsiteLocaleRelease } from "@/components/verified/phase11k/WebsiteLocaleRelease";
import { CertifiedTranslationPacket } from "@/components/verified/phase11k/CertifiedTranslationPacket";
import { LocalizationBugTriage } from "@/components/verified/phase11k/LocalizationBugTriage";
import { LinguisticSignoffDashboard } from "@/components/verified/phase11k/LinguisticSignoffDashboard";

const previews: Record<string, ComponentType> = {
  "terminology-decision-ledger": TerminologyDecisionLedger,
  "bilingual-segment-qa": BilingualSegmentQa,
  "subtitle-spotting-sheet": SubtitleSpottingSheet,
  "rtl-layout-review": RtlLayoutReview,
  "voiceover-casting-grid": VoiceoverCastingGrid,
  "transcreation-approval-room": TranscreationApprovalRoom,
  "website-locale-release": WebsiteLocaleRelease,
  "certified-translation-packet": CertifiedTranslationPacket,
  "localization-bug-triage": LocalizationBugTriage,
  "linguistic-signoff-dashboard": LinguisticSignoffDashboard,
};

export function Phase11kVerifiedAssetPreview({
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
