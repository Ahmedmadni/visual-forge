import { lazy, Suspense } from "react";
import type { VerifiedCategorySlug, VerifiedLibraryAsset } from "@/data/types";

const Phase1Preview = lazy(() =>
  import("./VerifiedAssetPreview").then((module) => ({ default: module.VerifiedAssetPreview })),
);
const Phase2Preview = lazy(() =>
  import("./Phase2VerifiedAssetPreview").then((module) => ({
    default: module.Phase2VerifiedAssetPreview,
  })),
);
const Phase3Preview = lazy(() =>
  import("./Phase3VerifiedAssetPreview").then((module) => ({
    default: module.Phase3VerifiedAssetPreview,
  })),
);
const Phase4Preview = lazy(() =>
  import("./Phase4VerifiedAssetPreview").then((module) => ({
    default: module.Phase4VerifiedAssetPreview,
  })),
);
const Phase5Preview = lazy(() =>
  import("./Phase5VerifiedAssetPreview").then((module) => ({
    default: module.Phase5VerifiedAssetPreview,
  })),
);
const Phase6Preview = lazy(() =>
  import("./Phase6VerifiedAssetPreview").then((module) => ({
    default: module.Phase6VerifiedAssetPreview,
  })),
);
const Phase7Preview = lazy(() =>
  import("./Phase7VerifiedAssetPreview").then((module) => ({
    default: module.Phase7VerifiedAssetPreview,
  })),
);
const Phase8Preview = lazy(() =>
  import("./Phase8VerifiedAssetPreview").then((module) => ({
    default: module.Phase8VerifiedAssetPreview,
  })),
);
const Phase9Preview = lazy(() =>
  import("./Phase9VerifiedAssetPreview").then((module) => ({
    default: module.Phase9VerifiedAssetPreview,
  })),
);
const Phase10Preview = lazy(() =>
  import("./Phase10VerifiedAssetPreview").then((module) => ({
    default: module.Phase10VerifiedAssetPreview,
  })),
);
const Phase11Preview = lazy(() =>
  import("./Phase11VerifiedAssetPreview").then((module) => ({
    default: module.Phase11VerifiedAssetPreview,
  })),
);
const Phase11bPreview = lazy(() =>
  import("./Phase11bVerifiedAssetPreview").then((module) => ({
    default: module.Phase11bVerifiedAssetPreview,
  })),
);
const Phase11cPreview = lazy(() =>
  import("./Phase11cVerifiedAssetPreview").then((module) => ({
    default: module.Phase11cVerifiedAssetPreview,
  })),
);
const Phase11dPreview = lazy(() =>
  import("./Phase11dVerifiedAssetPreview").then((module) => ({
    default: module.Phase11dVerifiedAssetPreview,
  })),
);
const Phase11ePreview = lazy(() =>
  import("./Phase11eVerifiedAssetPreview").then((module) => ({
    default: module.Phase11eVerifiedAssetPreview,
  })),
);
const Phase11fPreview = lazy(() =>
  import("./Phase11fVerifiedAssetPreview").then((module) => ({
    default: module.Phase11fVerifiedAssetPreview,
  })),
);
const Phase11gPreview = lazy(() =>
  import("./Phase11gVerifiedAssetPreview").then((module) => ({
    default: module.Phase11gVerifiedAssetPreview,
  })),
);
const Phase11hPreview = lazy(() =>
  import("./Phase11hVerifiedAssetPreview").then((module) => ({
    default: module.Phase11hVerifiedAssetPreview,
  })),
);
const Phase11iPreview = lazy(() =>
  import("./Phase11iVerifiedAssetPreview").then((module) => ({
    default: module.Phase11iVerifiedAssetPreview,
  })),
);
const Phase11jPreview = lazy(() =>
  import("./Phase11jVerifiedAssetPreview").then((module) => ({
    default: module.Phase11jVerifiedAssetPreview,
  })),
);
const Phase11kPreview = lazy(() =>
  import("./Phase11kVerifiedAssetPreview").then((module) => ({
    default: module.Phase11kVerifiedAssetPreview,
  })),
);
const Phase11lPreview = lazy(() =>
  import("./Phase11lVerifiedAssetPreview").then((module) => ({
    default: module.Phase11lVerifiedAssetPreview,
  })),
);
const Phase11mPreview = lazy(() =>
  import("./Phase11mVerifiedAssetPreview").then((module) => ({
    default: module.Phase11mVerifiedAssetPreview,
  })),
);
const Phase11nPreview = lazy(() =>
  import("./Phase11nVerifiedAssetPreview").then((module) => ({
    default: module.Phase11nVerifiedAssetPreview,
  })),
);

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

export function VerifiedAssetPreviewLoader({
  asset,
  scale = 1,
}: {
  asset: VerifiedLibraryAsset;
  scale?: number;
}) {
  const isPhase2 = phase2Categories.has(
    asset.verification.previewKey.split(":")[1] as VerifiedCategorySlug,
  );
  const category = asset.verification.previewKey.split(":")[1] as VerifiedCategorySlug;
  const isPhase3 = phase3Categories.has(category);
  const isPhase4 = phase4Categories.has(category);
  const isPhase5 = phase5Categories.has(category);
  const isPhase6 = phase6Categories.has(category);
  const isPhase7 = phase7Categories.has(category);
  const isPhase8 = phase8Categories.has(category);
  const isPhase9 = phase9Categories.has(category);
  const isPhase10 = phase10Categories.has(category);
  const isPhase11 = category === "public-library-operations";
  const isPhase11b = category === "audio-production-operations";
  const isPhase11c = category === "botanical-garden-operations";
  const isPhase11d = category === "astronomy-observatory-operations";
  const isPhase11e = category === "archaeology-field-operations";
  const isPhase11f = category === "geology-field-operations";
  const isPhase11g = category === "film-production-operations";
  const isPhase11h = category === "live-event-production-operations";
  const isPhase11i = category === "emergency-shelter-operations";
  const isPhase11j = category === "museum-exhibition-logistics";
  const isPhase11k = category === "translation-localization-operations";
  const isPhase11l = category === "fashion-garment-production";
  const isPhase11m = category === "publishing-print-production";
  const isPhase11n = category === "seed-breeding-production";

  return (
    <Suspense
      fallback={
        <div
          role="status"
          aria-label="Loading verified preview"
          className="h-20 w-full max-w-[260px] animate-pulse rounded-xl bg-surface-muted motion-reduce:animate-none"
        />
      }
    >
      {isPhase11n ? (
        <Phase11nPreview asset={asset} scale={scale} />
      ) : isPhase11m ? (
        <Phase11mPreview asset={asset} scale={scale} />
      ) : isPhase11l ? (
        <Phase11lPreview asset={asset} scale={scale} />
      ) : isPhase11k ? (
        <Phase11kPreview asset={asset} scale={scale} />
      ) : isPhase11j ? (
        <Phase11jPreview asset={asset} scale={scale} />
      ) : isPhase11i ? (
        <Phase11iPreview asset={asset} scale={scale} />
      ) : isPhase11h ? (
        <Phase11hPreview asset={asset} scale={scale} />
      ) : isPhase11g ? (
        <Phase11gPreview asset={asset} scale={scale} />
      ) : isPhase11f ? (
        <Phase11fPreview asset={asset} scale={scale} />
      ) : isPhase11e ? (
        <Phase11ePreview asset={asset} scale={scale} />
      ) : isPhase11d ? (
        <Phase11dPreview asset={asset} scale={scale} />
      ) : isPhase11c ? (
        <Phase11cPreview asset={asset} scale={scale} />
      ) : isPhase11b ? (
        <Phase11bPreview asset={asset} scale={scale} />
      ) : isPhase11 ? (
        <Phase11Preview asset={asset} scale={scale} />
      ) : isPhase10 ? (
        <Phase10Preview asset={asset} scale={scale} />
      ) : isPhase9 ? (
        <Phase9Preview asset={asset} scale={scale} />
      ) : isPhase8 ? (
        <Phase8Preview asset={asset} scale={scale} />
      ) : isPhase7 ? (
        <Phase7Preview asset={asset} scale={scale} />
      ) : isPhase6 ? (
        <Phase6Preview asset={asset} scale={scale} />
      ) : isPhase5 ? (
        <Phase5Preview asset={asset} scale={scale} />
      ) : isPhase4 ? (
        <Phase4Preview asset={asset} scale={scale} />
      ) : isPhase3 ? (
        <Phase3Preview asset={asset} scale={scale} />
      ) : isPhase2 ? (
        <Phase2Preview asset={asset} scale={scale} />
      ) : (
        <Phase1Preview asset={asset} scale={scale} />
      )}
    </Suspense>
  );
}
