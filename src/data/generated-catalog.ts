import type { AssetType, Framework, LibraryAsset, PreviewKind, StyleTrait } from "./types";

/**
 * Research-led expansion catalog.
 *
 * These assets are original FABRIK pattern combinations. The family vocabulary is
 * informed by recurring interface patterns observed across modern component/block
 * libraries, but no third-party source code, copy, screenshots, or proprietary
 * layouts are embedded here.
 */

export const GENERATED_CATALOG_VERSION = "2026.09";
export const GENERATED_CATALOG_COUNT = 3000;

export const catalogResearchSources = [
  "shadcn/ui blocks",
  "Magic UI",
  "Aceternity UI",
  "Uiverse",
  "Flowbite",
  "Preline UI",
  "HyperUI",
] as const;

type CategoryBlueprint = {
  slug: string;
  name: string;
  type: AssetType;
  preview: PreviewKind;
  frameworks: Framework[];
  baseTags: string[];
  families: readonly string[];
};

type VisualMode = {
  slug: string;
  label: string;
  style: StyleTrait;
  tags: string[];
  animated: boolean;
  prefersDark?: boolean;
};

const visualModes: readonly VisualMode[] = [
  { slug: "quiet", label: "Quiet", style: "minimal", tags: ["minimal", "clean"], animated: false },
  { slug: "glass", label: "Glass", style: "glass", tags: ["glass", "blur", "depth"], animated: true, prefersDark: true },
  { slug: "aurora", label: "Aurora", style: "bold", tags: ["gradient", "aurora", "glow"], animated: true, prefersDark: true },
  { slug: "editorial", label: "Editorial", style: "editorial", tags: ["editorial", "typography"], animated: false },
  { slug: "neo", label: "Neo", style: "neo", tags: ["neo", "soft-shadow"], animated: true },
  { slug: "mono", label: "Mono", style: "minimal", tags: ["monochrome", "system"], animated: false },
  { slug: "kinetic", label: "Kinetic", style: "bold", tags: ["motion", "micro-interaction"], animated: true },
  { slug: "spatial", label: "Spatial", style: "playful", tags: ["3d", "perspective", "depth"], animated: true, prefersDark: true },
  { slug: "retro", label: "Retro", style: "playful", tags: ["retro", "pixel", "expressive"], animated: true },
  { slug: "signal", label: "Signal", style: "bold", tags: ["data", "contrast", "dashboard"], animated: true, prefersDark: true },
];

const categoryBlueprints: readonly CategoryBlueprint[] = [
  {
    slug: "buttons",
    name: "Buttons",
    type: "component",
    preview: "shimmer-button",
    frameworks: ["react", "tailwind", "html", "vue"],
    baseTags: ["cta", "button", "interaction"],
    families: [
      "Magnetic Pull CTA", "Split Arrow CTA", "Orbit Icon Button", "Liquid Fill Button", "Border Beam CTA",
      "Ripple Confirm Button", "Hold To Confirm", "Progress Submit Button", "Morphing Action Button", "Spotlight CTA",
      "Stacked Shadow Button", "Gradient Mesh CTA", "Copy Success Button", "Command Key Button", "Pill Toggle CTA",
      "Elastic Icon Button", "Glare Sweep Button", "Noise Texture CTA", "Dual Tone Button", "Underline Reveal Button",
      "Floating Badge CTA", "Directional Hover Button", "Corner Cut Button", "Pixel Press Button", "Radial Glow Button",
    ],
  },
  {
    slug: "navigation",
    name: "Navigation",
    type: "component",
    preview: "glass-navbar",
    frameworks: ["react", "tailwind", "vue", "blade"],
    baseTags: ["navigation", "responsive", "keyboard"],
    families: [
      "Command Navbar", "Floating Island Navbar", "Mega Menu Matrix", "Dock Navigation", "Collapsible Rail Sidebar",
      "Workspace Sidebar", "Breadcrumb Command Bar", "Scroll Spy Navigation", "Contextual Subnav", "Mobile Bottom Dock",
      "Dual Sidebar Workspace", "Search First Header", "Account Switcher Nav", "Project Tree Sidebar", "Sticky Section Index",
      "Segmented Topbar", "Reveal On Scroll Header", "Centered Logo Nav", "Utility Strip Header", "Icon Capsule Nav",
      "Timeline Navigation", "Mini Map Navigation", "Nested Drawer Nav", "Category Mega Panel", "Focus Ring Navigation",
    ],
  },
  {
    slug: "cards",
    name: "Cards",
    type: "component",
    preview: "gradient-border-card",
    frameworks: ["react", "tailwind", "html", "vue"],
    baseTags: ["card", "surface", "content"],
    families: [
      "Spotlight Metric Card", "Bento Feature Card", "3D Tilt Product Card", "Expandable Story Card", "Profile Signal Card",
      "Command Result Card", "Gradient Border Card", "Comparison Card", "Media Lens Card", "File Preview Card",
      "Activity Stream Card", "Calendar Event Card", "Invoice Summary Card", "AI Response Card", "Notification Digest Card",
      "Status Health Card", "Map Location Card", "Repository Card", "Analytics Snapshot Card", "Onboarding Task Card",
      "Layered Image Card", "Quote Story Card", "Pricing Micro Card", "Timeline Event Card", "Keyboard Shortcut Card",
    ],
  },
  {
    slug: "forms",
    name: "Forms",
    type: "component",
    preview: "segmented-tabs",
    frameworks: ["react", "tailwind", "html", "vue"],
    baseTags: ["form", "input", "accessible"],
    families: [
      "Floating Label Input", "Command Search Input", "OTP Verification Form", "Drag Drop Upload", "Inline Validation Form",
      "Multi Step Wizard", "Smart Filter Form", "Password Strength Input", "Tag Composer Input", "Tokenized Multi Select",
      "Date Range Control", "Currency Amount Input", "Address Autocomplete Shell", "Newsletter Inline Form", "Feedback Score Form",
      "Checkout Contact Form", "Profile Settings Form", "Invite Members Form", "API Key Form", "Search With Suggestions",
      "Voice Search Shell", "Rich Text Composer", "Color Token Input", "File Attachment Composer", "Consent Preference Form",
    ],
  },
  {
    slug: "hero",
    name: "Hero",
    type: "section",
    preview: "spotlight-hero",
    frameworks: ["react", "tailwind", "html", "vue"],
    baseTags: ["hero", "marketing", "landing-page"],
    families: [
      "Spotlight Product Hero", "Aurora Mesh Hero", "Terminal Demo Hero", "Video Dialog Hero", "Bento Product Hero",
      "Dotted Map Hero", "Code Comparison Hero", "Interactive Grid Hero", "Orbit Product Hero", "Editorial Split Hero",
      "Dashboard Preview Hero", "Device Frame Hero", "Testimonials Led Hero", "Metric Proof Hero", "Gradient Typography Hero",
      "Noise Texture Hero", "Retro Grid Hero", "Layered Cards Hero", "Search Experience Hero", "Before After Hero",
      "Scrolling Logo Hero", "AI Prompt Hero", "Feature Timeline Hero", "Minimal Statement Hero", "Spatial Product Hero",
    ],
  },
  {
    slug: "pricing",
    name: "Pricing",
    type: "section",
    preview: "animated-pricing",
    frameworks: ["react", "tailwind", "html", "blade"],
    baseTags: ["pricing", "saas", "conversion"],
    families: [
      "Three Tier Pricing", "Usage Meter Pricing", "Seat Calculator Pricing", "Feature Matrix Pricing", "Toggle Billing Pricing",
      "Enterprise Contact Pricing", "Credit Pack Pricing", "API Volume Pricing", "Starter Growth Scale Pricing", "Highlighted Plan Pricing",
      "Compact Pricing Cards", "Comparison Drawer Pricing", "Slider Estimate Pricing", "Add On Builder Pricing", "Regional Pricing Shell",
      "Freemium Upgrade Pricing", "Annual Savings Pricing", "Team Bundle Pricing", "Module Based Pricing", "Pay As You Go Pricing",
      "Nonprofit Pricing", "Education Pricing", "Lifetime Deal Pricing", "Marketplace Fee Pricing", "Transparent Cost Breakdown",
    ],
  },
  {
    slug: "testimonials",
    name: "Testimonials",
    type: "section",
    preview: "bento-features",
    frameworks: ["react", "tailwind", "html", "vue"],
    baseTags: ["testimonials", "social-proof", "marketing"],
    families: [
      "Animated Testimonial Carousel", "Logo Wall With Quotes", "Bento Social Proof", "Founder Quote Spotlight", "Video Testimonial Grid",
      "Tweet Style Testimonials", "Case Study Metrics", "Customer Story Rail", "Infinite Quote Marquee", "Before After Story",
      "Industry Quote Tabs", "Role Based Testimonials", "Avatar Stack Proof", "Review Score Mosaic", "Single Quote Editorial",
      "Timeline Customer Story", "Map Customer Proof", "Community Wall", "Press Quote Strip", "Enterprise Logo Proof",
      "Product Hunt Proof", "App Store Review Wall", "Voice Note Testimonial", "Screenshot Story Card", "Outcome Stats Proof",
    ],
  },
  {
    slug: "footers",
    name: "Footers",
    type: "section",
    preview: "glass-navbar",
    frameworks: ["react", "tailwind", "html", "blade"],
    baseTags: ["footer", "navigation", "marketing"],
    families: [
      "Mega Sitemap Footer", "Minimal Legal Footer", "Newsletter Footer", "Product Directory Footer", "Developer Docs Footer",
      "Status Aware Footer", "Social Grid Footer", "Global Region Footer", "App Download Footer", "Brand Statement Footer",
      "CTA Bridge Footer", "Contact Led Footer", "Multi Product Footer", "Community Footer", "Support Center Footer",
      "Gradient Horizon Footer", "Editorial Footer", "Dark Terminal Footer", "Floating Card Footer", "Language Switcher Footer",
      "Trust Badge Footer", "Office Locations Footer", "Changelog Footer", "Partner Network Footer", "Compact Mobile Footer",
    ],
  },
  {
    slug: "loaders",
    name: "Loaders",
    type: "component",
    preview: "loader-card",
    frameworks: ["react", "tailwind", "html", "vue"],
    baseTags: ["loading", "progress", "motion"],
    families: [
      "Orbit Spinner", "Skeleton Dashboard", "Progress Ring", "Streaming Dots", "File Upload Progress",
      "Step Progress Loader", "Shimmer Content Skeleton", "Terminal Boot Loader", "Gradient Bar Loader", "Pulse Grid Loader",
      "AI Thinking Indicator", "Route Transition Loader", "Image Decode Skeleton", "Chart Loading State", "Table Row Skeleton",
      "Button Submit Loader", "Circular Segment Loader", "Waveform Loader", "Pixel Grid Loader", "Logo Draw Loader",
      "Data Sync Loader", "Queued Job Loader", "Map Tile Loader", "Search Results Skeleton", "Indeterminate Beam Loader",
    ],
  },
  {
    slug: "tables",
    name: "Tables",
    type: "component",
    preview: "stat-table",
    frameworks: ["react", "tailwind", "html", "blade"],
    baseTags: ["table", "data", "dashboard"],
    families: [
      "Dense Analytics Table", "Expandable Row Table", "Pinned Column Table", "Inline Edit Table", "Bulk Actions Table",
      "Financial Ledger Table", "User Management Table", "Audit Log Table", "Inventory Table", "Campaign Metrics Table",
      "Project Status Table", "API Usage Table", "Invoice Table", "Orders Table", "Permissions Matrix",
      "Comparison Matrix", "Timeline Table", "Grouped Rows Table", "Tree Grid Table", "Mobile Card Table",
      "Heatmap Table", "Sparkline Table", "Realtime Status Table", "Keyboard Navigation Table", "Column Builder Table",
    ],
  },
  {
    slug: "modals",
    name: "Modals",
    type: "component",
    preview: "modal-stack",
    frameworks: ["react", "tailwind", "vue", "html"],
    baseTags: ["modal", "dialog", "overlay"],
    families: [
      "Confirm Action Dialog", "Command Palette Dialog", "Multi Step Modal", "Full Screen Editor Modal", "Side Sheet Dialog",
      "Bottom Sheet Dialog", "Media Lightbox", "Upgrade Plan Dialog", "Invite Members Dialog", "Keyboard Shortcuts Dialog",
      "Quick Create Dialog", "Search Everything Dialog", "Danger Zone Dialog", "Onboarding Welcome Modal", "Feedback Dialog",
      "Share Link Dialog", "Export Data Dialog", "Date Picker Dialog", "Filter Builder Dialog", "Settings Drawer",
      "Stacked Workflow Modal", "AI Assistant Modal", "Payment Confirmation Dialog", "Session Timeout Dialog", "Changelog Modal",
    ],
  },
  {
    slug: "tabs",
    name: "Tabs",
    type: "component",
    preview: "segmented-tabs",
    frameworks: ["react", "tailwind", "html", "vue"],
    baseTags: ["tabs", "navigation", "keyboard"],
    families: [
      "Segmented Control Tabs", "Underline Navigation Tabs", "Pill Tabs", "Vertical Settings Tabs", "Scrollable Mobile Tabs",
      "Icon Label Tabs", "Badge Count Tabs", "Browser Style Tabs", "Workspace Tabs", "Code Editor Tabs",
      "Filter Tabs", "Metric Tabs", "Nested Tabs", "Responsive Dropdown Tabs", "Sticky Section Tabs",
      "Animated Indicator Tabs", "Command Tabs", "Compact Dense Tabs", "Card Header Tabs", "Timeline Tabs",
      "Split View Tabs", "Status Dot Tabs", "Closable Tabs", "Draggable Tabs", "Progress Step Tabs",
    ],
  },
] as const;

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function stableNumber(seed: number, min: number, max: number) {
  const span = max - min + 1;
  return min + ((seed * 9301 + 49297) % 233280) % span;
}

function buildPrompt(category: CategoryBlueprint, family: string, mode: VisualMode) {
  return `Build an original ${family} pattern for FABRIK.\n\nCategory: ${category.name}\nVisual direction: ${mode.label}\n\nRequirements\n- Produce a production-ready, responsive implementation rather than a screenshot recreation.\n- Preserve semantic HTML and keyboard behavior appropriate to ${category.name.toLowerCase()}.\n- Respect prefers-reduced-motion and keep motion as progressive enhancement.\n- Support dark mode and RTL where layout direction matters.\n- Use design tokens for color, spacing, radius, typography and focus rings.\n- Avoid copying a named third-party design; use the pattern concept as inspiration and create an original composition.\n- Provide a React + Tailwind implementation plus concise adaptation notes for HTML/CSS and Vue.\n\nStyle cues: ${[...category.baseTags, ...mode.tags].join(", ")}.`;
}

export const generatedCatalogAssets: LibraryAsset[] = categoryBlueprints.flatMap(
  (category, categoryIndex) =>
    category.families.flatMap((family, familyIndex) =>
      visualModes.map((mode, modeIndex) => {
        const seed = categoryIndex * 1000 + familyIndex * 10 + modeIndex + 1;
        const familySlug = slugify(family);
        const name = `${mode.label} ${family}`;
        const prompt = buildPrompt(category, family, mode);

        return {
          id: `gen-${category.slug}-${familyIndex + 1}-${mode.slug}`,
          slug: `${familySlug}-${mode.slug}-${String(familyIndex + 1).padStart(2, "0")}`,
          name,
          type: category.type,
          categorySlug: category.slug,
          categoryName: category.name,
          description: `${family} explored through a ${mode.label.toLowerCase()} visual system with production-minded responsive and accessible behavior.`,
          tags: [...new Set([...category.baseTags, ...mode.tags, familySlug])],
          frameworks: category.frameworks,
          style: mode.style,
          preview: category.preview,
          prefersDark: mode.prefersDark ?? false,
          animated: mode.animated,
          saves: stableNumber(seed, 24, 4900),
          addedAt: `2026-09-${String(1 + ((seed - 1) % 9)).padStart(2, "0")}`,
          trendScore: stableNumber(seed + 11, 54, 99),
          popularity: stableNumber(seed + 29, 42, 99),
          code: [
            {
              framework: "prompt",
              label: "Implementation Prompt",
              language: "markdown",
              code: prompt,
            },
          ],
          implementationPrompt: prompt,
        } satisfies LibraryAsset;
      }),
    ),
);

if (generatedCatalogAssets.length !== GENERATED_CATALOG_COUNT) {
  throw new Error(
    `Generated FABRIK catalog count mismatch: expected ${GENERATED_CATALOG_COUNT}, got ${generatedCatalogAssets.length}`,
  );
}