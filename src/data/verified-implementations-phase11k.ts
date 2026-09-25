import type { CodeSample, VerifiedPreviewKey } from "./types";

const sources: Record<string, () => Promise<{ default: string }>> = {
  "terminology-decision-ledger": () =>
    import("../components/verified/phase11k/TerminologyDecisionLedger.tsx?raw"),
  "bilingual-segment-qa": () =>
    import("../components/verified/phase11k/BilingualSegmentQa.tsx?raw"),
  "subtitle-spotting-sheet": () =>
    import("../components/verified/phase11k/SubtitleSpottingSheet.tsx?raw"),
  "rtl-layout-review": () => import("../components/verified/phase11k/RtlLayoutReview.tsx?raw"),
  "voiceover-casting-grid": () =>
    import("../components/verified/phase11k/VoiceoverCastingGrid.tsx?raw"),
  "transcreation-approval-room": () =>
    import("../components/verified/phase11k/TranscreationApprovalRoom.tsx?raw"),
  "website-locale-release": () =>
    import("../components/verified/phase11k/WebsiteLocaleRelease.tsx?raw"),
  "certified-translation-packet": () =>
    import("../components/verified/phase11k/CertifiedTranslationPacket.tsx?raw"),
  "localization-bug-triage": () =>
    import("../components/verified/phase11k/LocalizationBugTriage.tsx?raw"),
  "linguistic-signoff-dashboard": () =>
    import("../components/verified/phase11k/LinguisticSignoffDashboard.tsx?raw"),
};

export async function getPhase11kImplementation(
  key: VerifiedPreviewKey,
): Promise<CodeSample | undefined> {
  const slug = key.split(":")[2];
  const load = slug ? sources[slug] : undefined;
  if (!load || !key.startsWith("verified:translation-localization-operations:")) return undefined;
  const { default: code } = await load();
  return { framework: "react", label: "React + Tailwind", language: "tsx", code };
}
