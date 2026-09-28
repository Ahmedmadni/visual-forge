import type { CodeSample, VerifiedCategorySlug, VerifiedPreviewKey } from "./types";
import { VERIFIED_PREVIEW_REGISTRY } from "./verified-preview-registry";

const phase1Categories = new Set<VerifiedCategorySlug>([
  "actions-buttons",
  "verified-navigation",
  "forms-inputs",
  "data-tables",
  "overlays-modals",
  "marketing-sections",
  "authentication-account",
  "ai-chat",
  "file-media",
  "scheduling-workflow",
]);

const phase2Categories = new Set<VerifiedCategorySlug>([
  "commerce-checkout",
  "search-discovery",
  "feedback-notifications",
  "analytics-visualization",
  "collaboration-teams",
  "content-publishing",
  "settings-preferences",
  "maps-location",
  "onboarding-education",
  "system-status-security",
]);

const phase3Categories = new Set<VerifiedCategorySlug>([
  "customer-support",
  "finance-billing",
  "developer-tools",
  "healthcare-wellness",
  "learning-assessment",
  "travel-hospitality",
  "logistics-operations",
  "hr-people",
  "legal-compliance",
  "iot-device-control",
]);

const phase4Categories = new Set<VerifiedCategorySlug>([
  "marketplace-vendor",
  "crm-sales",
  "project-management",
  "email-communication",
  "documents-knowledge",
  "booking-events",
  "subscriptions-membership",
  "admin-operations",
  "mobile-app-patterns",
  "automation-integrations",
]);

const phase5Categories = new Set<VerifiedCategorySlug>([
  "real-estate-property",
  "restaurants-food-service",
  "nonprofit-fundraising",
  "insurance-claims",
  "manufacturing-quality",
  "procurement-sourcing",
  "identity-access",
  "community-social",
  "creator-economy",
  "reporting-audit",
]);
const phase6Categories = new Set<VerifiedCategorySlug>([
  "civic-public-services",
  "agriculture-farm-operations",
  "energy-utilities",
  "construction-field",
  "automotive-fleet",
  "aviation-ground",
  "newsroom-media",
  "gaming-liveops",
  "research-laboratory",
  "environmental-sustainability",
]);
const phase7Categories = new Set<VerifiedCategorySlug>([
  "maritime-port-operations",
  "mining-extraction",
  "telecommunications-network",
  "education-administration",
  "arts-cultural-institutions",
  "sports-competition",
  "veterinary-animal-care",
  "home-field-services",
  "waste-circular-economy",
  "disaster-resilience",
]);
const phase8Categories = new Set<VerifiedCategorySlug>([
  "banking-treasury",
  "pharmacy-medication-operations",
  "water-wastewater",
  "fisheries-aquaculture",
  "forestry-land-management",
  "semiconductor-electronics",
  "chemical-process-operations",
  "hotel-property-operations",
  "postal-mail-operations",
  "satellite-space-operations",
]);
const phase9Categories = new Set<VerifiedCategorySlug>([
  "rail-transit-operations",
  "mortgage-lending-operations",
  "clinical-trial-operations",
  "food-production-safety",
  "elections-administration",
  "court-justice-operations",
  "childcare-family-services",
  "eldercare-community-operations",
  "renewable-energy-operations",
  "warehouse-fulfillment-operations",
]);
const phase10Categories = new Set<VerifiedCategorySlug>([
  "dental-practice-operations",
  "diagnostic-laboratory-operations",
  "blood-bank-transfusion-operations",
  "ambulance-emergency-operations",
  "fire-rescue-operations",
  "emergency-dispatch-operations",
  "public-health-operations",
  "weather-climate-operations",
  "surveying-geospatial-operations",
  "ocean-marine-research",
]);

export function hasLazyVerifiedImplementation(key: unknown): key is VerifiedPreviewKey {
  if (typeof key !== "string") return false;
  return Boolean(VERIFIED_PREVIEW_REGISTRY[key as VerifiedPreviewKey]);
}

export async function loadVerifiedImplementation(key: VerifiedPreviewKey): Promise<CodeSample[]> {
  const entry = VERIFIED_PREVIEW_REGISTRY[key];
  if (!entry) {
    throw new Error(`Unknown lazy verified implementation: ${key}`);
  }
  const category = entry.category;
  let sample: CodeSample | undefined;
  if (phase1Categories.has(category)) {
    const { getPhase1Implementation } = await import("./verified-implementations-phase1");
    sample = getPhase1Implementation(key);
  } else if (phase2Categories.has(category)) {
    const { getPhase2Implementation } = await import("./verified-implementations-phase2");
    sample = getPhase2Implementation(key);
  } else if (phase3Categories.has(category)) {
    const { getPhase3Implementation } = await import("./verified-implementations-phase3");
    sample = getPhase3Implementation(key);
  } else if (phase4Categories.has(category)) {
    const { getPhase4Implementation } = await import("./verified-implementations-phase4");
    sample = getPhase4Implementation(key);
  } else if (phase5Categories.has(category)) {
    const { getPhase5Implementation } = await import("./verified-implementations-phase5");
    sample = getPhase5Implementation(key);
  } else if (phase6Categories.has(category)) {
    const { getPhase6Implementation } = await import("./verified-implementations-phase6");
    sample = getPhase6Implementation(key);
  } else if (phase7Categories.has(category)) {
    const { getPhase7Implementation } = await import("./verified-implementations-phase7");
    sample = getPhase7Implementation(key);
  } else if (phase8Categories.has(category)) {
    const { getPhase8Implementation } = await import("./verified-implementations-phase8");
    sample = getPhase8Implementation(key);
  } else if (phase9Categories.has(category)) {
    const { getPhase9Implementation } = await import("./verified-implementations-phase9");
    sample = getPhase9Implementation(key);
  } else if (phase10Categories.has(category)) {
    const { getPhase10Implementation } = await import("./verified-implementations-phase10");
    sample = getPhase10Implementation(key);
  } else if (category === "public-library-operations") {
    const { getPhase11Implementation } = await import("./verified-implementations-phase11");
    sample = await getPhase11Implementation(key);
  } else if (category === "audio-production-operations") {
    const { getPhase11bImplementation } = await import("./verified-implementations-phase11b");
    sample = await getPhase11bImplementation(key);
  } else if (category === "botanical-garden-operations") {
    const { getPhase11cImplementation } = await import("./verified-implementations-phase11c");
    sample = await getPhase11cImplementation(key);
  } else if (category === "astronomy-observatory-operations") {
    const { getPhase11dImplementation } = await import("./verified-implementations-phase11d");
    sample = await getPhase11dImplementation(key);
  } else if (category === "archaeology-field-operations") {
    const { getPhase11eImplementation } = await import("./verified-implementations-phase11e");
    sample = await getPhase11eImplementation(key);
  } else if (category === "geology-field-operations") {
    const { getPhase11fImplementation } = await import("./verified-implementations-phase11f");
    sample = await getPhase11fImplementation(key);
  } else if (category === "film-production-operations") {
    const { getPhase11gImplementation } = await import("./verified-implementations-phase11g");
    sample = await getPhase11gImplementation(key);
  } else if (category === "live-event-production-operations") {
    const { getPhase11hImplementation } = await import("./verified-implementations-phase11h");
    sample = await getPhase11hImplementation(key);
  } else if (category === "emergency-shelter-operations") {
    const { getPhase11iImplementation } = await import("./verified-implementations-phase11i");
    sample = await getPhase11iImplementation(key);
  } else if (category === "museum-exhibition-logistics") {
    const { getPhase11jImplementation } = await import("./verified-implementations-phase11j");
    sample = await getPhase11jImplementation(key);
  } else if (category === "translation-localization-operations") {
    const { getPhase11kImplementation } = await import("./verified-implementations-phase11k");
    sample = await getPhase11kImplementation(key);
  } else if (category === "fashion-garment-production") {
    const { getPhase11lImplementation } = await import("./verified-implementations-phase11l");
    sample = await getPhase11lImplementation(key);
  } else if (category === "publishing-print-production") {
    const { getPhase11mImplementation } = await import("./verified-implementations-phase11m");
    sample = await getPhase11mImplementation(key);
  } else if (category === "seed-breeding-production") {
    const { getPhase11nImplementation } = await import("./verified-implementations-phase11n");
    sample = await getPhase11nImplementation(key);
  }
  if (!sample) throw new Error(`Missing lazy verified implementation: ${key}`);
  return [sample];
}
