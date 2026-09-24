import type { VerifiedLibraryAsset, VerifiedPreviewKey } from "./types";

type ShelterBlueprint = {
  slug: string;
  name: string;
  description: string;
  behavior: string;
  job: string;
};

export const shelterBlueprints: readonly ShelterBlueprint[] = [
  {
    slug: "intake-triage-queue",
    name: "Intake Triage Queue",
    description:
      "Sequences arriving households by immediate safety, language, mobility, medical, documentation, and reunification needs before registration.",
    behavior:
      "Promoting a household updates only the local triage order and announced reason without claiming emergency-service or identity-system synchronization.",
    job: "shelter-arrival-triage",
  },
  {
    slug: "household-bed-assignment",
    name: "Household Bed Assignment",
    description:
      "Allocates adjacent shelter beds to household members while respecting capacity, age, privacy, caregiver, and overnight supervision constraints.",
    behavior:
      "Assigning an available bay reserves its displayed beds together and exposes conflicts before a local placement can be confirmed.",
    job: "shelter-household-bed-allocation",
  },
  {
    slug: "accessible-accommodation-match",
    name: "Accessible Accommodation Match",
    description:
      "Matches guests with step-free routes, transfer space, charging access, communication supports, service-animal relief, and quiet placement.",
    behavior:
      "Selecting a requirement recalculates compatible local spaces and explains every excluded option instead of hiding unmet accessibility needs.",
    job: "shelter-accessibility-accommodation-match",
  },
  {
    slug: "dormitory-quiet-hours-zoning",
    name: "Dormitory Quiet-hours Zoning",
    description:
      "Plans sleep, family, medical-observation, and late-arrival zones with lighting cutoffs, patrol routes, noise limits, and exception windows.",
    behavior:
      "Moving the quiet-hours boundary updates the visible zone schedule and flags overlaps with arrivals while leaving building controls untouched.",
    job: "shelter-dormitory-quiet-zoning",
  },
  {
    slug: "meal-service-allergen-board",
    name: "Meal Service Allergen Board",
    description:
      "Coordinates shelter meal waves by dietary restriction, allergen separation, cultural preference, temperature hold, portion count, and pickup point.",
    behavior:
      "Recording a served batch reduces its local remaining portions and keeps allergen and temperature evidence visible for the next handoff.",
    job: "shelter-meal-allergen-service",
  },
  {
    slug: "medication-refrigeration-log",
    name: "Medication Refrigeration Log",
    description:
      "Logs guest-owned refrigerated medication by sealed container, storage slot, temperature check, access witness, retrieval window, and exception note.",
    behavior:
      "Adding a temperature observation updates the local custody timeline and opens a review state when the documented range is exceeded.",
    job: "shelter-medication-cold-custody",
  },
  {
    slug: "reunification-message-desk",
    name: "Reunification Message Desk",
    description:
      "Routes consented family-reunification messages through verified callback details, safe wording, language support, privacy status, and delivery attempts.",
    behavior:
      "Logging an attempt advances only the local message status and preserves consent boundaries without exposing guest location or personal details.",
    job: "shelter-reunification-message-routing",
  },
  {
    slug: "pet-co-sheltering-roster",
    name: "Pet Co-sheltering Roster",
    description:
      "Tracks companion animals by household link, enclosure, feeding plan, medication, temperament, relief schedule, supplies, and welfare observations.",
    behavior:
      "Completing a care round records a local welfare checkpoint and surfaces overdue needs without pretending to update veterinary records.",
    job: "shelter-companion-animal-care-roster",
  },
  {
    slug: "volunteer-shift-handoff",
    name: "Volunteer Shift Handoff",
    description:
      "Hands shelter posts between trained volunteers using role coverage, unresolved tasks, safety notes, equipment custody, breaks, and supervisor escalation.",
    behavior:
      "Acknowledging each handoff item enables local shift acceptance only when critical notes and accountable equipment have been reviewed.",
    job: "shelter-volunteer-shift-handoff",
  },
  {
    slug: "demobilization-exit-checklist",
    name: "Demobilization Exit Checklist",
    description:
      "Guides household departure through onward destination, transport, belongings, medications, documents, referrals, accessibility, and consented follow-up.",
    behavior:
      "Completing an exit gate updates the local readiness summary while unresolved essentials continue to block a final departure confirmation.",
    job: "shelter-household-demobilization",
  },
];

export const verifiedAssetsPhase11i: VerifiedLibraryAsset[] = shelterBlueprints.map(
  (item, index) => {
    const previewKey = `verified:emergency-shelter-operations:${item.slug}` as VerifiedPreviewKey;
    return {
      id: `verified-${item.slug}`,
      slug: item.slug,
      name: item.name,
      type: "template",
      categorySlug: "emergency-shelter-operations",
      categoryName: "Emergency Shelter Operations",
      description: item.description,
      tags: [
        "emergency-shelter",
        item.job,
        "verified",
        "react-tailwind",
        "phase-11i",
        "copy-ready",
      ],
      frameworks: ["react", "tailwind"],
      style: (["editorial", "bold", "minimal", "glass", "playful", "neo"] as const)[index % 6]!,
      preview: previewKey,
      animated: false,
      origin: "fabrik-original",
      maturity: "verified",
      saves: 0,
      addedAt: "2026-09-24",
      trendScore: 0,
      popularity: 0,
      metricsVerified: false,
      verification: {
        status: "verified",
        functionalFamily: item.job,
        functionalSpec: item.description,
        origin: "fabrik-original",
        license: {
          kind: "project-original",
          spdx: "LicenseRef-FABRIK-Original",
          name: "FABRIK original implementation",
        },
        previewKey,
        implementationKey: previewKey,
        previewBehavior: item.behavior,
        accessibility:
          "Arabic/RTL labels, semantic controls, visible focus, touch-sized actions, and polite state announcements are implemented in the actual component.",
        reducedMotion:
          "All state changes remain understandable without animation and reduced-motion overrides are included.",
        mobileTouch:
          "Operational records reflow or scroll inside their own region while controls retain a 44px minimum target.",
        evidence: [
          {
            validator: "verify-verified-assets",
            assertion:
              "Shelter jobs, behaviors, descriptions, and keys remain unique across the complete Verified catalog.",
          },
          {
            validator: "verify-implementation-samples",
            assertion:
              "Every preview and copy action expose the same independently parsed TSX source.",
          },
          {
            validator: "phase-11i-browser-a11y",
            assertion:
              "Interaction, lazy source, clipboard copy, mobile layout, and icon sizing are exercised in Chrome.",
          },
        ],
      },
    };
  },
);
