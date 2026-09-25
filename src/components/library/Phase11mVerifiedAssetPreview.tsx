import type { ComponentType } from "react";
import type { VerifiedLibraryAsset } from "@/data/types";
import { ManuscriptCopyeditQueryBoard } from "@/components/verified/phase11m/ManuscriptCopyeditQueryBoard";
import { BookPaginationProof } from "@/components/verified/phase11m/BookPaginationProof";
import { CoverSpineCalculator } from "@/components/verified/phase11m/CoverSpineCalculator";
import { ImageRightsCaptionLedger } from "@/components/verified/phase11m/ImageRightsCaptionLedger";
import { PrepressColorSeparationCheck } from "@/components/verified/phase11m/PrepressColorSeparationCheck";
import { PrintSignatureImpositionMap } from "@/components/verified/phase11m/PrintSignatureImpositionMap";
import { PaperStockPressSheet } from "@/components/verified/phase11m/PaperStockPressSheet";
import { PressProofApproval } from "@/components/verified/phase11m/PressProofApproval";
import { BinderyFinishingRoute } from "@/components/verified/phase11m/BinderyFinishingRoute";
import { EditionReleaseManifest } from "@/components/verified/phase11m/EditionReleaseManifest";
const previews: Record<string, ComponentType> = {
  "manuscript-copyedit-query-board": ManuscriptCopyeditQueryBoard,
  "book-pagination-proof": BookPaginationProof,
  "cover-spine-calculator": CoverSpineCalculator,
  "image-rights-caption-ledger": ImageRightsCaptionLedger,
  "prepress-color-separation-check": PrepressColorSeparationCheck,
  "print-signature-imposition-map": PrintSignatureImpositionMap,
  "paper-stock-press-sheet": PaperStockPressSheet,
  "press-proof-approval": PressProofApproval,
  "bindery-finishing-route": BinderyFinishingRoute,
  "edition-release-manifest": EditionReleaseManifest,
};
export function Phase11mVerifiedAssetPreview({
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
