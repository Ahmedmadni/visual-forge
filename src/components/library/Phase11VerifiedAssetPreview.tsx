import type { ComponentType } from "react";
import type { VerifiedLibraryAsset } from "@/data/types";
import { CollectionAccessionIntake } from "@/components/verified/phase11/CollectionAccessionIntake";
import { CatalogAuthorityMerge } from "@/components/verified/phase11/CatalogAuthorityMerge";
import { CirculationCheckoutDesk } from "@/components/verified/phase11/CirculationCheckoutDesk";
import { HoldsPicklistRouting } from "@/components/verified/phase11/HoldsPicklistRouting";
import { InterlibraryLoanExchange } from "@/components/verified/phase11/InterlibraryLoanExchange";
import { ReadingRoomSeatBooking } from "@/components/verified/phase11/ReadingRoomSeatBooking";
import { LibraryProgramRegistration } from "@/components/verified/phase11/LibraryProgramRegistration";
import { DigitalCollectionRights } from "@/components/verified/phase11/DigitalCollectionRights";
import { ConservationConditionSurvey } from "@/components/verified/phase11/ConservationConditionSurvey";
import { AcquisitionsFundAllocation } from "@/components/verified/phase11/AcquisitionsFundAllocation";

const previews: Record<string, ComponentType> = {
  "collection-accession-intake": CollectionAccessionIntake,
  "catalog-authority-merge": CatalogAuthorityMerge,
  "circulation-checkout-desk": CirculationCheckoutDesk,
  "holds-picklist-routing": HoldsPicklistRouting,
  "interlibrary-loan-exchange": InterlibraryLoanExchange,
  "reading-room-seat-booking": ReadingRoomSeatBooking,
  "library-program-registration": LibraryProgramRegistration,
  "digital-collection-rights": DigitalCollectionRights,
  "conservation-condition-survey": ConservationConditionSurvey,
  "acquisitions-fund-allocation": AcquisitionsFundAllocation,
};

export function Phase11VerifiedAssetPreview({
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
