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
      {isPhase4 ? (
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
