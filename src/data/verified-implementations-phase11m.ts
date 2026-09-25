import type { CodeSample, VerifiedPreviewKey } from "./types";
const sources: Record<string, () => Promise<{ default: string }>> = {
  "manuscript-copyedit-query-board": () =>
    import("../components/verified/phase11m/ManuscriptCopyeditQueryBoard.tsx?raw"),
  "book-pagination-proof": () =>
    import("../components/verified/phase11m/BookPaginationProof.tsx?raw"),
  "cover-spine-calculator": () =>
    import("../components/verified/phase11m/CoverSpineCalculator.tsx?raw"),
  "image-rights-caption-ledger": () =>
    import("../components/verified/phase11m/ImageRightsCaptionLedger.tsx?raw"),
  "prepress-color-separation-check": () =>
    import("../components/verified/phase11m/PrepressColorSeparationCheck.tsx?raw"),
  "print-signature-imposition-map": () =>
    import("../components/verified/phase11m/PrintSignatureImpositionMap.tsx?raw"),
  "paper-stock-press-sheet": () =>
    import("../components/verified/phase11m/PaperStockPressSheet.tsx?raw"),
  "press-proof-approval": () =>
    import("../components/verified/phase11m/PressProofApproval.tsx?raw"),
  "bindery-finishing-route": () =>
    import("../components/verified/phase11m/BinderyFinishingRoute.tsx?raw"),
  "edition-release-manifest": () =>
    import("../components/verified/phase11m/EditionReleaseManifest.tsx?raw"),
};
export async function getPhase11mImplementation(
  key: VerifiedPreviewKey,
): Promise<CodeSample | undefined> {
  const slug = key.split(":")[2];
  const load = slug ? sources[slug] : undefined;
  if (!load || !key.startsWith("verified:publishing-print-production:")) return undefined;
  const { default: code } = await load();
  return { framework: "react", label: "React + Tailwind", language: "tsx", code };
}
