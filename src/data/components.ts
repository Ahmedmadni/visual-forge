import type { LibraryAsset } from "./types";
import { generatedCatalogAssets } from "./generated-catalog";
import { verifiedAssets } from "./verified-assets";
import { verifiedAssetsPhase2 } from "./verified-assets-phase2";
import { verifiedAssetsPhase3 } from "./verified-assets-phase3";
import { verifiedAssetsPhase4 } from "./verified-assets-phase4";
import { verifiedAssetsPhase5 } from "./verified-assets-phase5";
import { verifiedAssetsPhase6 } from "./verified-assets-phase6";
import { verifiedAssetsPhase7 } from "./verified-assets-phase7";
import { verifiedAssetsPhase8 } from "./verified-assets-phase8";
import { verifiedAssetsPhase9 } from "./verified-assets-phase9";
import { verifiedAssetsPhase10 } from "./verified-assets-phase10";
import { verifiedAssetsPhase11 } from "./verified-assets-phase11";
import { verifiedAssetsPhase11b } from "./verified-assets-phase11b";
import { verifiedAssetsPhase11c } from "./verified-assets-phase11c";
import { verifiedAssetsPhase11d } from "./verified-assets-phase11d";
import { verifiedAssetsPhase11e } from "./verified-assets-phase11e";
import { verifiedAssetsPhase11f } from "./verified-assets-phase11f";
import { verifiedAssetsPhase11g } from "./verified-assets-phase11g";
import { verifiedAssetsPhase11h } from "./verified-assets-phase11h";
import { verifiedAssetsPhase11i } from "./verified-assets-phase11i";
import { verifiedAssetsPhase11j } from "./verified-assets-phase11j";
import { verifiedAssetsPhase11k } from "./verified-assets-phase11k";
import { verifiedAssetsPhase11l } from "./verified-assets-phase11l";
import { verifiedAssetsPhase11m } from "./verified-assets-phase11m";
import { verifiedAssetsPhase11n } from "./verified-assets-phase11n";

const magneticPrompt = `Implement a "Magnetic Button" component.

Behaviour
- On pointer move within the button bounds, translate the button toward the cursor
  by (cursorOffset * strength), clamped to 40% of the button's half-width.
- On pointer leave, spring back to origin over the configured duration.
- Label text, primary color, size, border radius, animation strength, animation
  duration and an optional trailing icon are all configurable props.

Constraints
- Use a single element with a transform; never animate layout properties.
- Respect prefers-reduced-motion: skip the translation and keep only the color
  transition.
- Keyboard users must get an identical visible focus ring; the magnetic effect is
  pointer-only progressive enhancement.
- Expose the button as a semantic <button> with an accessible label.

Tokens
- Use the project's semantic color tokens (primary / primary-foreground) rather
  than literal hex values.`;

const curatedComponentAssets: LibraryAsset[] = [
  {
    id: "cmp-magnetic-button",
    slug: "magnetic-button",
    name: "Magnetic Button",
    type: "component",
    categorySlug: "buttons",
    categoryName: "Buttons",
    description:
      "A primary call-to-action that leans toward the cursor with a springy, pointer-tracked transform and settles back on leave.",
    tags: ["hover", "physics", "cta", "motion"],
    frameworks: ["react", "tailwind", "html", "blade"],
    style: "bold",
    preview: "magnetic-button",
    animated: true,
    saves: 2412,
    addedAt: "2026-07-18",
    trendScore: 98,
    popularity: 96,
    controls: [
      { id: "label", label: "Label text", kind: "text", defaultValue: "Get started" },
      { id: "color", label: "Primary color", kind: "color", defaultValue: "#EA5A17" },
      {
        id: "size",
        label: "Size",
        kind: "select",
        defaultValue: "md",
        options: [
          { value: "sm", label: "Small" },
          { value: "md", label: "Medium" },
          { value: "lg", label: "Large" },
        ],
      },
      {
        id: "radius",
        label: "Border radius",
        kind: "range",
        defaultValue: 999,
        min: 0,
        max: 999,
        step: 1,
        unit: "px",
      },
      {
        id: "strength",
        label: "Animation strength",
        kind: "range",
        defaultValue: 0.45,
        min: 0,
        max: 1,
        step: 0.05,
      },
      {
        id: "duration",
        label: "Animation duration",
        kind: "range",
        defaultValue: 400,
        min: 100,
        max: 900,
        step: 50,
        unit: "ms",
      },
      { id: "icon", label: "Trailing icon", kind: "toggle", defaultValue: true },
    ],
    code: [
      {
        framework: "tailwind",
        label: "Tailwind",
        language: "html",
        code: `<button
  data-magnetic
  class="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3
         text-sm font-medium text-primary-foreground transition-transform
         duration-[400ms] ease-[cubic-bezier(.32,.72,0,1)]
         hover:shadow-lg focus-visible:outline-2 focus-visible:outline-ring"
>
  Get started
  <span class="transition-transform group-hover:translate-x-0.5">-&gt;</span>
</button>`,
      },
      {
        framework: "html",
        label: "HTML/CSS",
        language: "css",
        code: `.magnetic {
  --strength: 0.45;
  --duration: 400ms;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1.5rem;
  border-radius: 999px;
  background: var(--primary);
  color: var(--primary-foreground);
  transition: transform var(--duration) cubic-bezier(.32,.72,0,1);
}

@media (prefers-reduced-motion: reduce) {
  .magnetic { transition: none; }
}`,
      },
      {
        framework: "react",
        label: "React",
        language: "tsx",
        code: `import { useRef, useState } from "react";

export function MagneticButton({
  label = "Get started",
  strength = 0.45,
  duration = 400,
}) {
  const ref = useRef<HTMLButtonElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  function handleMove(event: React.PointerEvent) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    setOffset({
      x: (event.clientX - (rect.left + rect.width / 2)) * strength,
      y: (event.clientY - (rect.top + rect.height / 2)) * strength,
    });
  }

  return (
    <button
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={() => setOffset({ x: 0, y: 0 })}
      style={{
        transform: \`translate3d(\${offset.x}px, \${offset.y}px, 0)\`,
        transitionDuration: \`\${duration}ms\`,
      }}
      className="rounded-full bg-primary px-6 py-3 text-primary-foreground transition-transform"
    >
      {label}
    </button>
  );
}`,
      },
      {
        framework: "blade",
        label: "Laravel Blade",
        language: "blade",
        code: `{{-- resources/views/components/magnetic-button.blade.php --}}
@props([
  'label' => 'Get started',
  'strength' => 0.45,
  'duration' => 400,
])

<button
  {{ $attributes->merge(['class' => 'magnetic rounded-full bg-primary px-6 py-3 text-primary-foreground']) }}
  data-magnetic
  data-strength="{{ $strength }}"
  style="--duration: {{ $duration }}ms"
>
  {{ $label }}
</button>`,
      },
      {
        framework: "prompt",
        label: "Implementation Prompt",
        language: "markdown",
        code: magneticPrompt,
      },
    ],
    implementationPrompt: magneticPrompt,
  },
  {
    id: "cmp-animated-pricing-card",
    slug: "animated-pricing-card",
    name: "Animated Pricing Card",
    type: "component",
    categorySlug: "pricing",
    categoryName: "Pricing",
    description: "Tier card with staggered feature reveal and a lifting hover state.",
    tags: ["saas", "marketing", "motion"],
    frameworks: ["vue", "react", "tailwind"],
    style: "minimal",
    preview: "animated-pricing",
    animated: true,
    saves: 1804,
    addedAt: "2026-08-02",
    trendScore: 91,
    popularity: 88,
  },
  {
    id: "cmp-glass-navbar",
    slug: "glass-navbar",
    name: "Glass Navbar",
    type: "component",
    categorySlug: "navigation",
    categoryName: "Navigation",
    description: "Sticky translucent navigation bar with an active indicator dot.",
    tags: ["glass", "dark", "minimal"],
    frameworks: ["react", "tailwind", "blade"],
    style: "glass",
    preview: "glass-navbar",
    prefersDark: true,
    animated: false,
    saves: 3120,
    addedAt: "2026-06-11",
    trendScore: 95,
    popularity: 99,
  },
  {
    id: "cmp-spotlight-hero",
    slug: "spotlight-hero",
    name: "Spotlight Hero",
    type: "section",
    categorySlug: "hero",
    categoryName: "Hero",
    description: "Hero section with a cursor-following radial spotlight behind the headline.",
    tags: ["marketing", "gradient", "hover"],
    frameworks: ["html", "tailwind"],
    style: "bold",
    preview: "spotlight-hero",
    animated: true,
    saves: 1206,
    addedAt: "2026-08-14",
    trendScore: 93,
    popularity: 74,
  },
  {
    id: "cmp-floating-dock",
    slug: "floating-dock",
    name: "Floating Dock",
    type: "effect",
    categorySlug: "navigation",
    categoryName: "Navigation",
    description: "macOS-style dock where the hovered item scales and neighbours ease outward.",
    tags: ["hover", "motion", "minimal"],
    frameworks: ["react", "svelte"],
    style: "neo",
    preview: "floating-dock",
    animated: true,
    saves: 980,
    addedAt: "2026-08-20",
    trendScore: 89,
    popularity: 68,
  },
  {
    id: "cmp-bento-features",
    slug: "bento-features",
    name: "Bento Features",
    type: "section",
    categorySlug: "cards",
    categoryName: "Cards",
    description: "Asymmetric feature grid with mixed-size tiles and one accent metric tile.",
    tags: ["marketing", "saas", "minimal"],
    frameworks: ["react", "tailwind"],
    style: "editorial",
    preview: "bento-features",
    animated: false,
    saves: 2040,
    addedAt: "2026-07-29",
    trendScore: 87,
    popularity: 84,
  },
  {
    id: "cmp-shimmer-button",
    slug: "shimmer-button",
    name: "Shimmer Button",
    type: "component",
    categorySlug: "buttons",
    categoryName: "Buttons",
    description: "Accent button with a looping specular sweep across the surface.",
    tags: ["cta", "gradient", "motion"],
    frameworks: ["html", "tailwind"],
    style: "bold",
    preview: "shimmer-button",
    animated: true,
    saves: 1508,
    addedAt: "2026-08-25",
    trendScore: 96,
    popularity: 79,
  },
  {
    id: "cmp-gradient-border-card",
    slug: "gradient-border-card",
    name: "Gradient Border Card",
    type: "component",
    categorySlug: "cards",
    categoryName: "Cards",
    description: "Card with a conic border highlight that rotates slowly on hover.",
    tags: ["gradient", "dark", "hover"],
    frameworks: ["vue", "html"],
    style: "glass",
    preview: "gradient-border-card",
    animated: true,
    saves: 762,
    addedAt: "2026-08-27",
    trendScore: 85,
    popularity: 61,
  },
  {
    id: "cmp-loader-card",
    slug: "process-loader-card",
    name: "Process Loader Card",
    type: "component",
    categorySlug: "loaders",
    categoryName: "Loaders",
    description: "Determinate loader panel with window chrome and progress caption.",
    tags: ["data", "motion", "minimal"],
    frameworks: ["react", "tailwind"],
    style: "minimal",
    preview: "loader-card",
    animated: true,
    saves: 640,
    addedAt: "2026-08-05",
    trendScore: 72,
    popularity: 58,
  },
  {
    id: "cmp-stat-table",
    slug: "dense-stat-table",
    name: "Dense Stat Table",
    type: "component",
    categorySlug: "tables",
    categoryName: "Tables",
    description: "Compact tabular layout with monospaced numerics and delta chips.",
    tags: ["data", "dashboard", "minimal"],
    frameworks: ["react", "blade"],
    style: "minimal",
    preview: "stat-table",
    animated: false,
    saves: 1130,
    addedAt: "2026-07-02",
    trendScore: 70,
    popularity: 81,
  },
  {
    id: "cmp-modal-stack",
    slug: "stacked-modal",
    name: "Stacked Modal",
    type: "component",
    categorySlug: "modals",
    categoryName: "Modals",
    description: "Layered dialog with depth offsets for multi-step confirmation flows.",
    tags: ["motion", "minimal"],
    frameworks: ["react", "vue"],
    style: "neo",
    preview: "modal-stack",
    animated: true,
    saves: 512,
    addedAt: "2026-08-22",
    trendScore: 66,
    popularity: 47,
  },
  {
    id: "cmp-segmented-tabs",
    slug: "segmented-tabs",
    name: "Segmented Tabs",
    type: "component",
    categorySlug: "tabs",
    categoryName: "Tabs",
    description: "Sliding segmented control with an animated active pill.",
    tags: ["hover", "minimal", "motion"],
    frameworks: ["react", "tailwind", "blade"],
    style: "minimal",
    preview: "segmented-tabs",
    animated: true,
    saves: 894,
    addedAt: "2026-08-11",
    trendScore: 78,
    popularity: 72,
  },
];

export const componentAssets: LibraryAsset[] = [
  ...verifiedAssets,
  ...verifiedAssetsPhase2,
  ...verifiedAssetsPhase3,
  ...verifiedAssetsPhase4,
  ...verifiedAssetsPhase5,
  ...verifiedAssetsPhase6,
  ...verifiedAssetsPhase7,
  ...verifiedAssetsPhase8,
  ...verifiedAssetsPhase9,
  ...verifiedAssetsPhase10,
  ...verifiedAssetsPhase11,
  ...verifiedAssetsPhase11b,
  ...verifiedAssetsPhase11c,
  ...verifiedAssetsPhase11d,
  ...verifiedAssetsPhase11e,
  ...verifiedAssetsPhase11f,
  ...verifiedAssetsPhase11g,
  ...verifiedAssetsPhase11h,
  ...verifiedAssetsPhase11i,
  ...verifiedAssetsPhase11j,
  ...verifiedAssetsPhase11k,
  ...verifiedAssetsPhase11l,
  ...verifiedAssetsPhase11m,
  ...verifiedAssetsPhase11n,
  ...curatedComponentAssets,
  ...generatedCatalogAssets,
];

export const assetBySlug = (slug: string) => componentAssets.find((a) => a.slug === slug);

export const trendingAssets = [...componentAssets].sort((a, b) => b.trendScore - a.trendScore);
export const newestAssets = [...componentAssets].sort((a, b) => b.addedAt.localeCompare(a.addedAt));
export const popularAssets = [...componentAssets].sort((a, b) => b.popularity - a.popularity);
