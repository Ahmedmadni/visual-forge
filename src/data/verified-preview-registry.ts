import type { VerifiedCategorySlug, VerifiedPreviewKey } from "./types";

const previewSlugsByCategory: Record<VerifiedCategorySlug, readonly string[]> = {
  "actions-buttons": [
    "async-submit-button",
    "hold-to-confirm-button",
    "copy-feedback-button",
    "split-action-menu",
    "two-step-destructive-button",
    "favorite-toggle-button",
    "quantity-stepper",
    "voice-record-button",
    "command-launcher-button",
    "undo-toast-action",
  ],
  "verified-navigation": [
    "responsive-breadcrumbs",
    "command-navigation",
    "checkout-stepper",
    "mobile-bottom-dock",
    "cursor-pagination",
    "disclosure-tree",
    "workspace-tabs",
    "collapsible-sidebar",
    "section-scrollspy",
    "locale-direction-switcher",
  ],
  "forms-inputs": [
    "otp-code-input",
    "token-tag-input",
    "currency-input",
    "password-strength-field",
    "address-suggestion-field",
    "date-range-field",
    "dropzone-field",
    "rating-scale-field",
    "inline-validation-field",
    "combobox-field",
  ],
  "data-tables": [
    "sortable-data-table",
    "bulk-selection-table",
    "inline-edit-table",
    "expandable-row-table",
    "column-visibility-table",
    "filter-chip-table",
    "grouped-ledger-table",
    "live-status-table",
    "server-pagination-table",
    "matrix-heatmap-table",
  ],
  "overlays-modals": [
    "confirmation-dialog",
    "settings-drawer",
    "anchored-popover",
    "command-palette-overlay",
    "media-lightbox",
    "mobile-bottom-sheet",
    "notification-center",
    "coachmark-overlay",
    "context-action-menu",
    "wizard-modal",
  ],
  "marketing-sections": [
    "email-capture-hero",
    "usage-pricing-calculator",
    "customer-logo-marquee",
    "testimonial-carousel",
    "faq-accordion",
    "plan-comparison-section",
    "launch-countdown-banner",
    "outcome-stats-section",
    "feature-demo-tabs",
    "case-study-section",
  ],
  "authentication-account": [
    "password-sign-in",
    "progressive-sign-up",
    "otp-verification",
    "passkey-sign-in",
    "password-reset",
    "session-manager",
    "profile-editor",
    "team-invitation",
    "role-permission-editor",
    "account-deletion-flow",
  ],
  "ai-chat": [
    "attachment-chat-composer",
    "streaming-answer",
    "model-selector",
    "prompt-suggestion-grid",
    "tool-call-status",
    "cited-answer",
    "response-branching",
    "voice-transcript-review",
    "image-prompt-builder",
    "safety-interruption",
  ],
  "file-media": [
    "multi-file-dropzone",
    "upload-queue",
    "image-cropper",
    "selectable-gallery",
    "media-scrubber",
    "folder-tree",
    "inline-file-rename",
    "storage-usage-meter",
    "sharing-permission-panel",
    "file-version-history",
  ],
  "scheduling-workflow": [
    "month-calendar",
    "availability-slots",
    "timezone-picker",
    "recurrence-builder",
    "kanban-workflow",
    "approval-flow",
    "project-timeline",
    "booking-form",
    "sla-countdown",
    "automation-builder",
  ],
};

export type VerifiedPreviewRegistryEntry = {
  category: VerifiedCategorySlug;
  variant: number;
};

export const VERIFIED_PREVIEW_REGISTRY = Object.fromEntries(
  Object.entries(previewSlugsByCategory).flatMap(([category, slugs]) =>
    slugs.map((slug, variant) => [
      `verified:${category}:${slug}`,
      { category: category as VerifiedCategorySlug, variant },
    ]),
  ),
) as Record<VerifiedPreviewKey, VerifiedPreviewRegistryEntry>;

export const verifiedPreviewKeys = Object.keys(VERIFIED_PREVIEW_REGISTRY) as VerifiedPreviewKey[];

export function hasVerifiedPreview(key: string): key is VerifiedPreviewKey {
  return Object.hasOwn(VERIFIED_PREVIEW_REGISTRY, key);
}
