import type { CodeSample, VerifiedPreviewKey } from "./types";

const sources: Record<string, () => Promise<{ default: string }>> = {
  "intake-triage-queue": () => import("../components/verified/phase11i/IntakeTriageQueue.tsx?raw"),
  "household-bed-assignment": () =>
    import("../components/verified/phase11i/HouseholdBedAssignment.tsx?raw"),
  "accessible-accommodation-match": () =>
    import("../components/verified/phase11i/AccessibleAccommodationMatch.tsx?raw"),
  "dormitory-quiet-hours-zoning": () =>
    import("../components/verified/phase11i/DormitoryQuietHoursZoning.tsx?raw"),
  "meal-service-allergen-board": () =>
    import("../components/verified/phase11i/MealServiceAllergenBoard.tsx?raw"),
  "medication-refrigeration-log": () =>
    import("../components/verified/phase11i/MedicationRefrigerationLog.tsx?raw"),
  "reunification-message-desk": () =>
    import("../components/verified/phase11i/ReunificationMessageDesk.tsx?raw"),
  "pet-co-sheltering-roster": () =>
    import("../components/verified/phase11i/PetCoShelteringRoster.tsx?raw"),
  "volunteer-shift-handoff": () =>
    import("../components/verified/phase11i/VolunteerShiftHandoff.tsx?raw"),
  "demobilization-exit-checklist": () =>
    import("../components/verified/phase11i/DemobilizationExitChecklist.tsx?raw"),
};

export async function getPhase11iImplementation(
  key: VerifiedPreviewKey,
): Promise<CodeSample | undefined> {
  const slug = key.split(":")[2];
  const load = slug ? sources[slug] : undefined;
  if (!load || !key.startsWith("verified:emergency-shelter-operations:")) return undefined;
  const { default: code } = await load();
  return { framework: "react", label: "React + Tailwind", language: "tsx", code };
}
