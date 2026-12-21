import { createFileRoute, Link } from "@tanstack/react-router";
import { PageBody, PageHeader } from "@/components/layout/AppShell";
import { TemplatePreview } from "@/components/library/TemplatePreview";
import { componentAssets } from "@/data/components";
import { useLocale } from "@/lib/locale";
import { Icon } from "@/lib/icon";
import type { LibraryAsset } from "@/data/types";

export const Route = createFileRoute("/templates")({
  head: () => ({
    meta: [
      { title: "Templates & Design Systems — FABRIK" },
      {
        name: "description",
        content:
          "Local template concepts assembled from exact FABRIK component and section records.",
      },
      { property: "og:title", content: "Templates & Design Systems — FABRIK" },
      {
        property: "og:description",
        content: "Template concepts assembled from existing FABRIK records.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Templates,
});

const templates = [
  {
    id: "tpl-journal",
    name: "مجلة تحريرية · Editorial Journal",
    blurb: "مجلة عربية بعنوان تحريري كبير، قصة بارزة وفهرس مقالات مرتب.",
    parts: ["bento-features"],
    tone: "Editorial",
  },
  {
    id: "tpl-conference",
    name: "مؤتمر الإبداع · Creative Conference",
    blurb: "صفحة ملتقى داكنة ببطاقة حضور، برنامج زمني ومتحدثين.",
    parts: ["spotlight-hero"],
    tone: "Events",
  },
  {
    id: "tpl-portfolio",
    name: "معرض أعمال · Design Portfolio",
    blurb: "معرض بصري بهوية جانبية وشبكة أعمال متفاوتة الأحجام وتفاصيل كل مشروع.",
    parts: ["bento-features"],
    tone: "Portfolio",
  },
  {
    id: "tpl-saas",
    name: "SaaS Launch",
    blurb: "Spotlight hero, bento features and animated pricing assembled as a template concept.",
    parts: ["spotlight-hero", "bento-features", "animated-pricing-card"],
    tone: "Marketing",
  },
  {
    id: "tpl-console",
    name: "Operator Console",
    blurb:
      "Dense dashboard shell concept built from stat tables, segmented tabs and stacked modals.",
    parts: ["dense-stat-table", "segmented-tabs", "stacked-modal"],
    tone: "Product",
  },
  {
    id: "tpl-docs",
    name: "Docs & Reference",
    blurb:
      "Documentation concept composed from the exact local navbar, card and loader records below.",
    parts: ["glass-navbar", "gradient-border-card", "process-loader-card"],
    tone: "Documentation",
  },
  {
    id: "tpl-store",
    name: "Storefront",
    blurb: "Storefront concept assembled from the exact local CTA, dock and bento records below.",
    parts: ["shimmer-button", "floating-dock", "bento-features"],
    tone: "Ecommerce",
  },
  {
    id: "tpl-checkout",
    name: "Checkout Flow",
    blurb:
      "Commerce checkout concept with cart line management, stepped checkout and gift card redemption.",
    parts: ["cart-item-manager", "checkout-stepper", "gift-card-balance"],
    tone: "Ecommerce",
  },
  {
    id: "tpl-analytics",
    name: "Analytics Suite",
    blurb:
      "Analytics concept pairing an exportable chart panel, funnel inspector and cohort retention grid.",
    parts: ["exportable-chart-panel", "funnel-stage-inspector", "cohort-retention-grid"],
    tone: "Product",
  },
  {
    id: "tpl-support",
    name: "Support Desk",
    blurb: "Helpdesk concept with a comment thread, canned reply inserter and escalation timeline.",
    parts: ["inline-comment-thread", "canned-reply-inserter", "escalation-timeline"],
    tone: "Support",
  },
  {
    id: "tpl-devhub",
    name: "Developer Hub",
    blurb:
      "Developer tools concept with an API command console, token manager and environment editor.",
    parts: ["api-command-console", "api-token-manager", "environment-variable-editor"],
    tone: "Developer",
  },
  {
    id: "tpl-finance",
    name: "Finance Ops",
    blurb:
      "Finance concept combining a grouped ledger table, receipt review and budget threshold alert.",
    parts: ["grouped-ledger-table", "expense-receipt-review", "budget-threshold-alert"],
    tone: "Finance",
  },
  {
    id: "tpl-care",
    name: "Care Portal",
    blurb:
      "Healthcare concept with a care plan checklist, health reading entry and appointment preparation.",
    parts: ["care-plan-checklist", "vital-reading-entry", "appointment-preparation"],
    tone: "Healthcare",
  },
  {
    id: "tpl-learning",
    name: "Learning Studio",
    blurb:
      "Education concept with a flashcard study session, course search combobox and submission status.",
    parts: ["flashcard-study-session", "course-search-combobox", "assignment-submission-status"],
    tone: "Education",
  },
  {
    id: "tpl-people",
    name: "People Ops",
    blurb:
      "HR concept with an employee directory sidebar, compensation review and approval request card.",
    parts: ["employee-directory-sidebar", "compensation-change-review", "approval-request-card"],
    tone: "HR",
  },
  {
    id: "tpl-film",
    name: "Film Production",
    blurb: "Production workspace for scene breakdowns, shot sequencing and continuity tracking.",
    parts: ["scene-breakdown-board", "shot-list-sequencer", "continuity-take-log"],
    tone: "Production",
  },
  {
    id: "tpl-live-event",
    name: "Live Event Control",
    blurb: "Live operations center for venue arrivals, stage patching and backstage changeovers.",
    parts: ["venue-load-in-slots", "stage-plot-patch-map", "backstage-changeover-clock"],
    tone: "Events",
  },
  {
    id: "tpl-shelter",
    name: "Shelter Operations",
    blurb: "Emergency shelter workspace combining intake triage, bed assignment and shift handoff.",
    parts: ["intake-triage-queue", "household-bed-assignment", "volunteer-shift-handoff"],
    tone: "Response",
  },
  {
    id: "tpl-museum",
    name: "Museum Exhibition",
    blurb:
      "Exhibition logistics concept for crate acclimation, object movement and case inspection.",
    parts: ["incoming-crate-acclimation", "object-movement-escort", "display-case-seal-test"],
    tone: "Museum",
  },
  {
    id: "tpl-geology",
    name: "Geology Fieldwork",
    blurb: "Field research kit for stratigraphic logging, sample custody and traverse notes.",
    parts: ["stratigraphic-section-logger", "rock-sample-custody", "field-traverse-notebook"],
    tone: "Research",
  },
  {
    id: "tpl-localization",
    name: "Localization Studio",
    blurb: "Bilingual production workspace for terminology, segment QA and RTL layout review.",
    parts: ["terminology-decision-ledger", "bilingual-segment-qa", "rtl-layout-review"],
    tone: "Language",
  },
  {
    id: "tpl-garment",
    name: "Garment Production",
    blurb:
      "Apparel operations concept spanning measurement review, line balancing and quality control.",
    parts: [
      "tech-pack-measurement-review",
      "sewing-line-balance-board",
      "inline-quality-defect-map",
    ],
    tone: "Manufacturing",
  },
  {
    id: "tpl-publishing",
    name: "Publishing Workflow",
    blurb: "Editorial and print workflow for copyediting, pagination proofing and edition release.",
    parts: ["manuscript-copyedit-query-board", "book-pagination-proof", "edition-release-manifest"],
    tone: "Publishing",
  },
  {
    id: "tpl-library",
    name: "Public Library",
    blurb: "Library operations concept for circulation, hold routing and reading room seating.",
    parts: ["circulation-checkout-desk", "holds-picklist-routing", "reading-room-seat-booking"],
    tone: "Library",
  },
  {
    id: "tpl-observatory",
    name: "Observatory Night Ops",
    blurb:
      "Astronomy workspace for night planning, telescope time allocation and transit monitoring.",
    parts: ["observatory-night-planner", "telescope-time-allocation", "exoplanet-transit-monitor"],
    tone: "Astronomy",
  },
  {
    id: "tpl-botanic",
    name: "Botanic Garden",
    blurb:
      "Horticulture concept spanning living collection lineage, propagation and herbarium sheets.",
    parts: ["living-collection-lineage", "propagation-bench-tracker", "herbarium-sheet-composer"],
    tone: "Horticulture",
  },
  {
    id: "tpl-audio",
    name: "Audio Studio",
    blurb:
      "Music production suite for multitrack timelines, stem mixing and mastering reference review.",
    parts: ["multitrack-session-timeline", "stem-mix-console", "mastering-reference-review"],
    tone: "Audio",
  },
  {
    id: "tpl-podcast",
    name: "Podcast Production",
    blurb: "Podcast workflow for chapter editing, take comping and voiceover casting.",
    parts: ["podcast-chapter-editor", "recording-take-comp", "voiceover-casting-grid"],
    tone: "Podcast",
  },
  {
    id: "tpl-print",
    name: "Print Shop",
    blurb: "Prepress concept for color separation checks, proof approval and signature imposition.",
    parts: [
      "prepress-color-separation-check",
      "press-proof-approval",
      "print-signature-imposition-map",
    ],
    tone: "Print",
  },
  {
    id: "tpl-broadcast",
    name: "Broadcast Ops",
    blurb:
      "Radio and live broadcast suite for channel assignment, soundcheck patching and sync licensing.",
    parts: ["radio-channel-assignment", "soundcheck-input-patch", "sync-license-clearance"],
    tone: "Broadcast",
  },
  {
    id: "tpl-fieldwork",
    name: "Field Research",
    blurb: "Ecology fieldwork kit for phenology calendars, pollinator transects and survey grids.",
    parts: ["phenology-observation-calendar", "pollinator-transect-count", "survey-grid-recorder"],
    tone: "Fieldwork",
  },
] as const;

function isLibraryAsset(asset: LibraryAsset | undefined): asset is LibraryAsset {
  return asset !== undefined;
}

function Templates() {
  const { t } = useLocale();

  return (
    <PageBody>
      <PageHeader
        eyebrow={t("templates.eyebrow")}
        title={t("templates.title")}
        description={t("templates.description")}
      />

      <div className="grid gap-4 lg:grid-cols-2">
        {templates.map((template) => {
          const parts = template.parts
            .map((slug) => componentAssets.find((asset) => asset.slug === slug))
            .filter(isLibraryAsset);

          return (
            <article
              key={template.id}
              className="flex flex-col overflow-hidden rounded-lg border border-border bg-surface transition-all hover:border-border-strong hover:shadow-lift"
            >
              {parts[0] ? (
                <Link
                  to="/components/$slug"
                  params={{ slug: parts[0].slug }}
                  className="focus-ring block border-b border-border"
                  aria-label={template.name}
                >
                  <TemplatePreview templateId={template.id} />
                </Link>
              ) : (
                <div className="border-b border-border">
                  <TemplatePreview templateId={template.id} />
                </div>
              )}

              <div className="flex flex-1 flex-col gap-2 p-4">
                <div className="flex items-center justify-between gap-3">
                  {parts[0] ? (
                    <Link
                      to="/components/$slug"
                      params={{ slug: parts[0].slug }}
                      className="font-display text-[16px] font-semibold tracking-tight hover:text-primary"
                    >
                      {template.name}
                    </Link>
                  ) : (
                    <h2 className="font-display text-[16px] font-semibold tracking-tight">
                      {template.name}
                    </h2>
                  )}
                  <span className="label-mono">{template.tone}</span>
                </div>
                <p className="text-[13px] leading-relaxed text-muted-foreground">
                  {template.blurb}
                </p>

                <div className="mt-auto flex flex-wrap items-center gap-2 pt-2">
                  <div className="ms-auto flex flex-wrap gap-1.5">
                    {parts.map((part) => (
                      <Link
                        key={part.id}
                        to="/components/$slug"
                        params={{ slug: part.slug }}
                        className="focus-ring flex items-center gap-1 rounded-full border border-border px-2.5 py-1 text-[12px] text-muted-foreground hover:border-border-strong hover:text-foreground"
                      >
                        {part.name}
                        <Icon name="ArrowUpRight" className="size-3" />
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </PageBody>
  );
}
