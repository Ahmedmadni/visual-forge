import { componentAssets } from "./components";
import type { Category } from "./types";
import { isConceptAsset, isVerifiedAsset } from "@/domain/catalog/verified";

const categoryDefinitions: Omit<Category, "count">[] = [
  {
    id: "cat-actions-buttons",
    slug: "actions-buttons",
    name: "Actions / Buttons",
    icon: "MousePointerClick",
    blurb: "Async, guarded, toggle, recording and reversible actions",
  },
  {
    id: "cat-verified-navigation",
    slug: "verified-navigation",
    name: "Navigation",
    icon: "Navigation",
    blurb: "Hierarchy, workspaces, pagination, trees and direction switching",
  },
  {
    id: "cat-forms-inputs",
    slug: "forms-inputs",
    name: "Forms / Inputs",
    icon: "TextCursorInput",
    blurb: "OTP, tags, currency, date ranges, validation and comboboxes",
  },
  {
    id: "cat-data-tables",
    slug: "data-tables",
    name: "Data / Tables",
    icon: "Table",
    blurb: "Sorting, selection, editing, grouping and server pagination",
  },
  {
    id: "cat-overlays-modals",
    slug: "overlays-modals",
    name: "Overlays / Modals",
    icon: "Layers",
    blurb: "Dialogs, drawers, popovers, lightboxes, sheets and guided flows",
  },
  {
    id: "cat-marketing-sections",
    slug: "marketing-sections",
    name: "Marketing / Sections",
    icon: "Megaphone",
    blurb: "Conversion, pricing, proof, comparison and case-study sections",
  },
  {
    id: "cat-authentication-account",
    slug: "authentication-account",
    name: "Authentication / Account",
    icon: "ShieldCheck",
    blurb: "Sign-in, passkeys, sessions, invitations and account protection",
  },
  {
    id: "cat-ai-chat",
    slug: "ai-chat",
    name: "AI / Chat Interfaces",
    icon: "Bot",
    blurb: "Streaming, tools, sources, branching, voice and safety states",
  },
  {
    id: "cat-file-media",
    slug: "file-media",
    name: "File / Media Management",
    icon: "FolderOpen",
    blurb: "Upload, crop, gallery, playback, permissions and version history",
  },
  {
    id: "cat-scheduling-workflow",
    slug: "scheduling-workflow",
    name: "Scheduling / Workflow",
    icon: "CalendarClock",
    blurb: "Calendars, booking, recurrence, approvals and automation rules",
  },
  {
    id: "cat-commerce-checkout",
    slug: "commerce-checkout",
    name: "Commerce / Checkout",
    icon: "ShoppingCart",
    blurb: "Cart, discounts, delivery, subscriptions, refunds and order actions",
  },
  {
    id: "cat-search-discovery",
    slug: "search-discovery",
    name: "Search / Discovery",
    icon: "Search",
    blurb: "Facets, saved queries, semantic suggestions and result recovery",
  },
  {
    id: "cat-feedback-notifications",
    slug: "feedback-notifications",
    name: "Feedback / Notifications",
    icon: "BellRing",
    blurb: "Alerts, inbox states, progress, incidents and quiet hours",
  },
  {
    id: "cat-analytics-visualization",
    slug: "analytics-visualization",
    name: "Analytics / Visualization",
    icon: "ChartNoAxesCombined",
    blurb: "KPIs, funnels, cohorts, anomalies and exportable charts",
  },
  {
    id: "cat-collaboration-teams",
    slug: "collaboration-teams",
    name: "Collaboration / Teams",
    icon: "Users",
    blurb: "Presence, comments, roles, approvals, handoffs and decisions",
  },
  {
    id: "cat-content-publishing",
    slug: "content-publishing",
    name: "Content / Publishing",
    icon: "FilePenLine",
    blurb: "Editing, revisions, scheduling, SEO, localization and embeds",
  },
  {
    id: "cat-settings-preferences",
    slug: "settings-preferences",
    name: "Settings / Preferences",
    icon: "Settings2",
    blurb: "Themes, locale, privacy, integrations, tokens and defaults",
  },
  {
    id: "cat-maps-location",
    slug: "maps-location",
    name: "Maps / Location",
    icon: "MapPinned",
    blurb: "Pins, routes, geofences, live tracking and area selection",
  },
  {
    id: "cat-onboarding-education",
    slug: "onboarding-education",
    name: "Onboarding / Education",
    icon: "GraduationCap",
    blurb: "Checklists, tours, tutorials, personalization and first success",
  },
  {
    id: "cat-system-status-security",
    slug: "system-status-security",
    name: "System / Status / Security",
    icon: "ShieldAlert",
    blurb: "Health, offline recovery, jobs, audits, risks and backups",
  },
  {
    id: "cat-customer-support",
    slug: "customer-support",
    name: "Customer Support",
    icon: "LifeBuoy",
    blurb: "Help centers, tickets, conversations, escalations and handoffs",
  },
  {
    id: "cat-finance-billing",
    slug: "finance-billing",
    name: "Finance / Billing",
    icon: "ReceiptText",
    blurb: "Invoices, payments, expenses, payouts, credits and recovery",
  },
  {
    id: "cat-developer-tools",
    slug: "developer-tools",
    name: "Developer Tools / API",
    icon: "SquareTerminal",
    blurb: "API consoles, webhooks, environments, deployments and SDKs",
  },
  {
    id: "cat-healthcare-wellness",
    slug: "healthcare-wellness",
    name: "Healthcare / Wellness",
    icon: "HeartPulse",
    blurb: "Intake, schedules, readings, care tasks and accessibility needs",
  },
  {
    id: "cat-learning-assessment",
    slug: "learning-assessment",
    name: "Learning / Assessment",
    icon: "BookCheck",
    blurb: "Courses, quizzes, rubrics, progress, reviews and certificates",
  },
  {
    id: "cat-travel-hospitality",
    slug: "travel-hospitality",
    name: "Travel / Hospitality",
    icon: "Plane",
    blurb: "Dates, rooms, itineraries, passenger readiness and disruption",
  },
  {
    id: "cat-logistics-operations",
    slug: "logistics-operations",
    name: "Logistics / Operations",
    icon: "PackageCheck",
    blurb: "Shipments, inventory, docks, temperature, routes and receipts",
  },
  {
    id: "cat-hr-people",
    slug: "hr-people",
    name: "HR / People",
    icon: "ContactRound",
    blurb: "Directory, leave, hiring, goals, skills, shifts and offboarding",
  },
  {
    id: "cat-legal-compliance",
    slug: "legal-compliance",
    name: "Legal / Compliance",
    icon: "Scale",
    blurb: "Policies, consent, contracts, deadlines, evidence and legal holds",
  },
  {
    id: "cat-iot-device-control",
    slug: "iot-device-control",
    name: "IoT / Device Control",
    icon: "RadioTower",
    blurb: "Pairing, sensors, firmware, scenes, diagnostics and safe shutoff",
  },
  {
    id: "cat-marketplace-vendor",
    slug: "marketplace-vendor",
    name: "Marketplace / Vendor",
    icon: "Store",
    blurb: "Seller onboarding, listing quality, moderation, payouts and disputes",
  },
  {
    id: "cat-crm-sales",
    slug: "crm-sales",
    name: "CRM / Sales",
    icon: "Handshake",
    blurb: "Lead qualification, deals, forecasts, territories and renewals",
  },
  {
    id: "cat-project-management",
    slug: "project-management",
    name: "Project Management",
    icon: "GanttChartSquare",
    blurb: "Dependencies, scope, risks, milestones, capacity and decisions",
  },
  {
    id: "cat-email-communication",
    slug: "email-communication",
    name: "Email / Communication",
    icon: "Mail",
    blurb: "Campaign audiences, approvals, localization, delivery and preferences",
  },
  {
    id: "cat-documents-knowledge",
    slug: "documents-knowledge",
    name: "Documents / Knowledge",
    icon: "LibraryBig",
    blurb: "Controlled documents, knowledge graphs, reviews, citations and expiry",
  },
  {
    id: "cat-booking-events",
    slug: "booking-events",
    name: "Booking / Events",
    icon: "CalendarDays",
    blurb: "Capacity, agendas, registration, check-in, speakers and live moderation",
  },
  {
    id: "cat-subscriptions-membership",
    slug: "subscriptions-membership",
    name: "Subscriptions / Membership",
    icon: "BadgeCheck",
    blurb: "Tiers, entitlements, quotas, renewals, benefits and cancellation",
  },
  {
    id: "cat-admin-operations",
    slug: "admin-operations",
    name: "Admin / Operations",
    icon: "ShieldEllipsis",
    blurb: "Tenant setup, roles, imports, maintenance, audit and service accounts",
  },
  {
    id: "cat-mobile-app-patterns",
    slug: "mobile-app-patterns",
    name: "Mobile App Patterns",
    icon: "Smartphone",
    blurb: "Offline sync, permissions, gestures, sheets, capture and deep links",
  },
  {
    id: "cat-automation-integrations",
    slug: "automation-integrations",
    name: "Automation / Integrations",
    icon: "Workflow",
    blurb: "Triggers, connections, mapping, webhooks, debugging and versioning",
  },
  {
    id: "cat-buttons",
    slug: "buttons",
    name: "Buttons",
    icon: "MousePointerClick",
    blurb: "CTAs, icon buttons, magnetic, beam, ripple and spatial variants",
  },
  {
    id: "cat-navigation",
    slug: "navigation",
    name: "Navigation",
    icon: "Menu",
    blurb: "Navbars, docks, sidebars, mega menus and command navigation",
  },
  {
    id: "cat-cards",
    slug: "cards",
    name: "Cards",
    icon: "Square",
    blurb: "Content, analytics, bento, media, profile and spatial cards",
  },
  {
    id: "cat-forms",
    slug: "forms",
    name: "Forms",
    icon: "TextCursorInput",
    blurb: "Inputs, uploaders, validation, search and multi-step flows",
  },
  {
    id: "cat-hero",
    slug: "hero",
    name: "Hero",
    icon: "Sparkles",
    blurb: "Spotlights, terminals, bento, device, spatial and editorial heroes",
  },
  {
    id: "cat-pricing",
    slug: "pricing",
    name: "Pricing",
    icon: "BadgeDollarSign",
    blurb: "Tier cards, usage pricing, calculators and comparison matrices",
  },
  {
    id: "cat-testimonials",
    slug: "testimonials",
    name: "Testimonials",
    icon: "Quote",
    blurb: "Quote walls, carousels, case-study metrics and social proof",
  },
  {
    id: "cat-footers",
    slug: "footers",
    name: "Footers",
    icon: "PanelBottom",
    blurb: "Sitemaps, newsletters, directories, trust and global footers",
  },
  {
    id: "cat-loaders",
    slug: "loaders",
    name: "Loaders",
    icon: "LoaderCircle",
    blurb: "Spinners, skeletons, progress, AI thinking and streaming states",
  },
  {
    id: "cat-tables",
    slug: "tables",
    name: "Tables",
    icon: "Table",
    blurb: "Data grids, ledgers, editable rows, matrices and realtime tables",
  },
  {
    id: "cat-modals",
    slug: "modals",
    name: "Modals",
    icon: "Layers",
    blurb: "Dialogs, sheets, command surfaces, workflows and lightboxes",
  },
  {
    id: "cat-tabs",
    slug: "tabs",
    name: "Tabs",
    icon: "Rows3",
    blurb: "Segmented, underline, vertical, workspace and responsive tabs",
  },
];

export const categories: Category[] = categoryDefinitions.map((category) => ({
  ...category,
  count: componentAssets.filter((asset) => asset.categorySlug === category.slug).length,
}));

export const categoryBySlug = (slug: string) =>
  categories.find((category) => category.slug === slug);

/**
 * Exact size of the local component/section/effect catalog currently loaded by the browser.
 * This intentionally does not claim to include separate animation, icon, palette, typography,
 * template or Supabase production datasets.
 */
export const componentCatalogCount = componentAssets.length;

export const verifiedAssetCount = componentAssets.filter(isVerifiedAsset).length;
export const conceptAssetCount = componentAssets.filter(isConceptAsset).length;

export const verifiedCountsByCategory = Object.fromEntries(
  categories
    .map((category): [string, number] => [
      category.slug,
      componentAssets.filter(
        (asset) => isVerifiedAsset(asset) && asset.categorySlug === category.slug,
      ).length,
    ])
    .filter((entry) => entry[1] > 0),
) as Record<string, number>;

/** @deprecated Prefer componentCatalogCount so the scope is explicit. */
export const totalAssetCount = componentCatalogCount;
