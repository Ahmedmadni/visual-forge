/**
 * Shared asset contracts for the FABRIK library.
 *
 * These shapes intentionally mirror what a Laravel API would return
 * (snake-free camelCase JSON), so mock data can be swapped for fetches later.
 */

export type AssetType =
  "component" | "section" | "animation" | "icon" | "palette" | "effect" | "template" | "typography";

export type Framework = "react" | "vue" | "html" | "tailwind" | "blade" | "svelte";

export type StyleTrait = "minimal" | "bold" | "glass" | "neo" | "editorial" | "playful";

export type AssetOrigin = "curated-local" | "generated-concept" | "fabrik-original" | "oss-adapted";
export type AssetMaturity = "curated" | "concept" | "verified";

export type VerifiedCategorySlug =
  | "actions-buttons"
  | "verified-navigation"
  | "forms-inputs"
  | "data-tables"
  | "overlays-modals"
  | "marketing-sections"
  | "authentication-account"
  | "ai-chat"
  | "file-media"
  | "scheduling-workflow"
  | "commerce-checkout"
  | "search-discovery"
  | "feedback-notifications"
  | "analytics-visualization"
  | "collaboration-teams"
  | "content-publishing"
  | "settings-preferences"
  | "maps-location"
  | "onboarding-education"
  | "system-status-security"
  | "customer-support"
  | "finance-billing"
  | "developer-tools"
  | "healthcare-wellness"
  | "learning-assessment"
  | "travel-hospitality"
  | "logistics-operations"
  | "hr-people"
  | "legal-compliance"
  | "iot-device-control"
  | "marketplace-vendor"
  | "crm-sales"
  | "project-management"
  | "email-communication"
  | "documents-knowledge"
  | "booking-events"
  | "subscriptions-membership"
  | "admin-operations"
  | "mobile-app-patterns"
  | "automation-integrations"
  | "real-estate-property"
  | "restaurants-food-service"
  | "nonprofit-fundraising"
  | "insurance-claims"
  | "manufacturing-quality"
  | "procurement-sourcing"
  | "identity-access"
  | "community-social"
  | "creator-economy"
  | "reporting-audit"
  | "civic-public-services"
  | "agriculture-farm-operations"
  | "energy-utilities"
  | "construction-field"
  | "automotive-fleet"
  | "aviation-ground"
  | "newsroom-media"
  | "gaming-liveops"
  | "research-laboratory"
  | "environmental-sustainability"
  | "maritime-port-operations"
  | "mining-extraction"
  | "telecommunications-network"
  | "education-administration"
  | "arts-cultural-institutions"
  | "sports-competition"
  | "veterinary-animal-care"
  | "home-field-services"
  | "waste-circular-economy"
  | "disaster-resilience"
  | "banking-treasury"
  | "pharmacy-medication-operations"
  | "water-wastewater"
  | "fisheries-aquaculture"
  | "forestry-land-management"
  | "semiconductor-electronics"
  | "chemical-process-operations"
  | "hotel-property-operations"
  | "postal-mail-operations"
  | "satellite-space-operations"
  | "rail-transit-operations"
  | "mortgage-lending-operations"
  | "clinical-trial-operations"
  | "food-production-safety"
  | "elections-administration"
  | "court-justice-operations"
  | "childcare-family-services"
  | "eldercare-community-operations"
  | "renewable-energy-operations"
  | "warehouse-fulfillment-operations"
  | "dental-practice-operations"
  | "diagnostic-laboratory-operations"
  | "blood-bank-transfusion-operations"
  | "ambulance-emergency-operations"
  | "fire-rescue-operations"
  | "emergency-dispatch-operations"
  | "public-health-operations"
  | "weather-climate-operations"
  | "surveying-geospatial-operations"
  | "ocean-marine-research"
  | "public-library-operations"
  | "audio-production-operations"
  | "botanical-garden-operations"
  | "astronomy-observatory-operations"
  | "archaeology-field-operations"
  | "geology-field-operations"
  | "film-production-operations"
  | "live-event-production-operations"
  | "emergency-shelter-operations"
  | "museum-exhibition-logistics"
  | "translation-localization-operations"
  | "fashion-garment-production"
  | "publishing-print-production";

export type VerifiedPreviewKey = `verified:${VerifiedCategorySlug}:${string}`;

export interface Tag {
  id: string;
  label: string;
  count: number;
}

export interface Category {
  id: string;
  slug: string;
  name: string;
  /** lucide-react icon name */
  icon: string;
  count: number;
  blurb: string;
}

/** Keys resolved by the preview registry into a real mini UI render. */
export type CuratedPreviewKind =
  | "magnetic-button"
  | "shimmer-button"
  | "gradient-border-card"
  | "glass-navbar"
  | "animated-pricing"
  | "spotlight-hero"
  | "floating-dock"
  | "bento-features"
  | "loader-card"
  | "stat-table"
  | "modal-stack"
  | "segmented-tabs"
  | "split-arrow-button"
  | "hold-confirm-button"
  | "neon-pulse-button"
  | "liquid-fill-button"
  | "pixel-corner-button"
  | "orbit-icon-button"
  | "loading-progress-button"
  | "stacked-depth-button";

export type PreviewKind = CuratedPreviewKind | VerifiedPreviewKey;

export interface AssetSourceMetadata {
  repositoryUrl: string;
  revision: string;
  sourcePath: string;
}

export interface AssetLicenseMetadata {
  kind: "project-original" | "open-source";
  spdx: string;
  name: string;
  url?: string;
}

export interface VerificationEvidence {
  validator: string;
  assertion: string;
}

export interface VerifiedAssetContract {
  status: "verified";
  functionalFamily: string;
  functionalSpec: string;
  origin: "fabrik-original" | "oss-adapted";
  source?: AssetSourceMetadata;
  license: AssetLicenseMetadata;
  previewKey: VerifiedPreviewKey;
  previewBehavior: string;
  accessibility: string;
  reducedMotion: string;
  mobileTouch: string;
  evidence: VerificationEvidence[];
  /** Optional key for an implementation sample that is loaded only on the detail page. */
  implementationKey?: VerifiedPreviewKey;
}

export interface CodeSample {
  framework: Framework | "prompt";
  label: string;
  language: string;
  code: string;
}

export interface ControlDef {
  id: string;
  label: string;
  kind: "text" | "color" | "range" | "select" | "toggle";
  defaultValue: string | number | boolean;
  min?: number;
  max?: number;
  step?: number;
  unit?: string;
  options?: { value: string; label: string }[];
}

export interface LibraryAsset {
  id: string;
  slug: string;
  name: string;
  type: AssetType;
  categorySlug: string;
  categoryName: string;
  description: string;
  tags: string[];
  /** Frameworks with actual implementation samples attached to this local record. */
  frameworks: Framework[];
  /** Frameworks mentioned by a prompt-only concept as intended implementation targets. */
  promptTargets?: Framework[];
  style: StyleTrait;
  preview: PreviewKind;
  /** preview canvas prefers a dark surface */
  prefersDark?: boolean;
  animated: boolean;
  origin?: AssetOrigin;
  maturity?: AssetMaturity;
  family?: string;
  visualMode?: string;
  /**
   * Legacy behavioral metadata. It must never be presented as real user activity unless
   * metricsVerified is explicitly true. Generated concepts currently keep these fields
   * only for backward compatibility with older local data contracts.
   */
  saves: number;
  addedAt: string;
  trendScore: number;
  popularity: number;
  metricsVerified?: boolean;
  controls?: ControlDef[];
  code?: CodeSample[];
  implementationPrompt?: string;
  verification?: VerifiedAssetContract;
}

export interface VerifiedLibraryAsset extends LibraryAsset {
  origin: "fabrik-original" | "oss-adapted";
  maturity: "verified";
  preview: VerifiedPreviewKey;
  verification: VerifiedAssetContract;
  code?: [CodeSample, ...CodeSample[]];
}

export type AnimationCategory =
  "hover" | "click" | "entrance" | "scroll" | "loading" | "text" | "background" | "page-transition" | "login";

export interface AnimationAsset {
  id: string;
  slug: string;
  name: string;
  category: AnimationCategory;
  description: string;
  duration: string;
  easing: string;
  tags: string[];
  /** key resolved by the animation preview registry */
  preview:
    | "fade-up"
    | "blur-reveal"
    | "magnetic-hover"
    | "ripple-click"
    | "shimmer-sweep"
    | "floating-motion"
    | "scroll-reveal"
    | "text-gradient-flow"
    | "tilt-card"
    | "glow-border"
    | "lift-shadow"
    | "press-scale"
    | "shake-feedback"
    | "burst-confetti"
    | "scale-in"
    | "slide-in-side"
    | "flip-in"
    | "parallax-drift"
    | "stagger-grid"
    | "progress-bar"
    | "dot-pulse"
    | "spinner-dash"
    | "wave-bars"
    | "typewriter"
    | "letter-cascade"
    | "word-slide"
    | "gradient-pan"
    | "pulse-glow"
    | "grid-drift"
    | "wipe-slide"
    | "fade-zoom"
    | "curtain-reveal"
     | "border-trace"
     | "icon-orbit"
     | "toggle-morph"
     | "radial-menu"
     | "mask-reveal"
     | "elastic-stack"
     | "horizontal-scrub"
     | "sticky-counter"
     | "orbital-loader"
     | "liquid-meter"
     | "text-split"
     | "kinetic-underline"
      | "glyph-wave"
      | "highlight-sweep"
      | "line-mirror"
      | "character-shutter"
      | "text-glitch"
      | "word-wheel"
      | "ink-bleed"
      | "outline-fill"
     | "aurora-ribbons"
     | "contour-wave"
     | "panel-stack"
     | "pixel-dissolve"
    | "login-astronaut-pull"
    | "login-moto-delivery"
    | "login-car-arrival"
    | "login-plane-banner"
    | "login-robot-peek"
    | "login-door-open"
    | "login-spotlight-stage"
    | "login-paper-plane"
    | "cursor-spotlight"
    | "shockwave-ring"
    | "cube-flip"
    | "scroll-progress"
    | "morph-dots"
    | "marquee-strip"
    | "grid-pulse"
    | "svg-path-draw"
    | "spring-field"
    | "scroll-camera-zoom"
    | "scene-fold-3d"
    | "helix-loader"
    | "variable-stretch"
    | "path-follow-badge"
    | "chromatic-focus"
    | "iris-wipe"
    | "breathing-dots"
    | "cascade-tiles"
    | "neon-flicker"
    | "pendulum-swing"
    | "radar-sweep"
    | "stretch-letters"
    | "depth-blur"
    | "snap-back"
    | "tilt-glare"
    | "magnetic-snap"
    | "unfold-letter"
    | "stack-fan"
    | "ring-fill"
    | "blur-focus-words"
    | "drifting-embers"
    | "slide-overlap"
    | "ink-rise"
    | "aperture-open"
    | "ribbon-drop"
    | "soft-land";
  frameworks: Framework[];
}

export type IconVariant = "outline" | "filled";

export interface IconAsset {
  id: string;
  slug: string;
  name: string;
  /** lucide-react icon name */
  icon: string;
  variant: IconVariant;
  animated: boolean;
  /** motion applied on hover / activation */
  motion: "spin" | "pulse" | "bounce" | "draw" | "morph" | "none";
  tags: string[];
}

export interface Palette {
  id: string;
  slug: string;
  name: string;
  colors: string[];
  tags: string[];
  saves: number;
}

export type SemanticTokenName =
  "primary" | "secondary" | "accent" | "background" | "surface" | "text" | "muted" | "border";

export interface SemanticToken {
  name: SemanticTokenName;
  value: string;
  role: string;
}
