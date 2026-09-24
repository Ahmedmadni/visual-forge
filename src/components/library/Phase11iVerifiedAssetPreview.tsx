import type { ComponentType } from "react";
import type { VerifiedLibraryAsset } from "@/data/types";
import { IntakeTriageQueue } from "@/components/verified/phase11i/IntakeTriageQueue";
import { HouseholdBedAssignment } from "@/components/verified/phase11i/HouseholdBedAssignment";
import { AccessibleAccommodationMatch } from "@/components/verified/phase11i/AccessibleAccommodationMatch";
import { DormitoryQuietHoursZoning } from "@/components/verified/phase11i/DormitoryQuietHoursZoning";
import { MealServiceAllergenBoard } from "@/components/verified/phase11i/MealServiceAllergenBoard";
import { MedicationRefrigerationLog } from "@/components/verified/phase11i/MedicationRefrigerationLog";
import { ReunificationMessageDesk } from "@/components/verified/phase11i/ReunificationMessageDesk";
import { PetCoShelteringRoster } from "@/components/verified/phase11i/PetCoShelteringRoster";
import { VolunteerShiftHandoff } from "@/components/verified/phase11i/VolunteerShiftHandoff";
import { DemobilizationExitChecklist } from "@/components/verified/phase11i/DemobilizationExitChecklist";

const previews: Record<string, ComponentType> = {
  "intake-triage-queue": IntakeTriageQueue,
  "household-bed-assignment": HouseholdBedAssignment,
  "accessible-accommodation-match": AccessibleAccommodationMatch,
  "dormitory-quiet-hours-zoning": DormitoryQuietHoursZoning,
  "meal-service-allergen-board": MealServiceAllergenBoard,
  "medication-refrigeration-log": MedicationRefrigerationLog,
  "reunification-message-desk": ReunificationMessageDesk,
  "pet-co-sheltering-roster": PetCoShelteringRoster,
  "volunteer-shift-handoff": VolunteerShiftHandoff,
  "demobilization-exit-checklist": DemobilizationExitChecklist,
};

export function Phase11iVerifiedAssetPreview({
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
