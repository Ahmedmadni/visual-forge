import type { CodeSample, VerifiedPreviewKey } from "./types";

const sources: Record<string, () => Promise<{ default: string }>> = {
  "collection-accession-intake": () =>
    import("../components/verified/phase11/CollectionAccessionIntake.tsx?raw"),
  "catalog-authority-merge": () =>
    import("../components/verified/phase11/CatalogAuthorityMerge.tsx?raw"),
  "circulation-checkout-desk": () =>
    import("../components/verified/phase11/CirculationCheckoutDesk.tsx?raw"),
  "holds-picklist-routing": () =>
    import("../components/verified/phase11/HoldsPicklistRouting.tsx?raw"),
  "interlibrary-loan-exchange": () =>
    import("../components/verified/phase11/InterlibraryLoanExchange.tsx?raw"),
  "reading-room-seat-booking": () =>
    import("../components/verified/phase11/ReadingRoomSeatBooking.tsx?raw"),
  "library-program-registration": () =>
    import("../components/verified/phase11/LibraryProgramRegistration.tsx?raw"),
  "digital-collection-rights": () =>
    import("../components/verified/phase11/DigitalCollectionRights.tsx?raw"),
  "conservation-condition-survey": () =>
    import("../components/verified/phase11/ConservationConditionSurvey.tsx?raw"),
  "acquisitions-fund-allocation": () =>
    import("../components/verified/phase11/AcquisitionsFundAllocation.tsx?raw"),
};

export async function getPhase11Implementation(
  key: VerifiedPreviewKey,
): Promise<CodeSample | undefined> {
  const slug = key.split(":")[2];
  const load = slug ? sources[slug] : undefined;
  if (!load || !key.startsWith("verified:public-library-operations:")) return undefined;
  const { default: code } = await load();
  return { framework: "react", label: "React + Tailwind", language: "tsx", code };
}
