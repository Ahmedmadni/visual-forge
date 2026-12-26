import type { CuratedPreviewKind, LibraryAsset, StyleTrait } from "./types";

type ButtonBlueprint = {
  slug: string;
  name: string;
  description: string;
  preview: CuratedPreviewKind;
  style: StyleTrait;
  tags: string[];
  markup: string;
  behavior: string;
};

const blueprints: ButtonBlueprint[] = [
  {
    slug: "split-arrow-button",
    name: "Split Arrow Button",
    description:
      "Two-part action button with a dedicated directional segment that shifts on hover.",
    preview: "split-arrow-button",
    style: "editorial",
    tags: ["cta", "split", "directional"],
    markup:
      '<button className="group flex overflow-hidden rounded-md bg-foreground text-background"><span className="px-4 py-3">Explore</span><span className="border-s border-background/20 bg-primary px-3 py-3 transition-transform group-hover:translate-x-1">→</span></button>',
    behavior:
      "Keep the label stable while the arrow segment shifts toward the reading direction on hover.",
  },
  {
    slug: "hold-confirm-button",
    name: "Hold to Confirm",
    description:
      "Safety action that fills progressively while pressed and resets when released early.",
    preview: "hold-confirm-button",
    style: "minimal",
    tags: ["confirmation", "press", "safety"],
    markup:
      '<button className="relative overflow-hidden rounded-md border px-4 py-3">Hold to confirm</button>',
    behavior:
      "Start a visible progress fill on pointer down, confirm after 700ms, and cancel on early release or pointer leave.",
  },
  {
    slug: "neon-pulse-button",
    name: "Neon Pulse Button",
    description:
      "Dark-mode activation control with a restrained luminous pulse and outlined silhouette.",
    preview: "neon-pulse-button",
    style: "bold",
    tags: ["dark", "glow", "pulse"],
    markup:
      '<button className="animate-pulse rounded-full border border-primary bg-primary/10 px-5 py-3 text-primary">Activate</button>',
    behavior:
      "Pulse the border and glow without changing the button dimensions; disable the pulse for reduced motion.",
  },
  {
    slug: "liquid-fill-button",
    name: "Liquid Fill Button",
    description: "Outlined pill whose accent surface rises from the base while its label inverts.",
    preview: "liquid-fill-button",
    style: "playful",
    tags: ["fill", "hover", "pill"],
    markup:
      '<button className="group relative overflow-hidden rounded-full border border-primary px-5 py-3 text-primary"><span className="absolute inset-x-0 bottom-0 h-0 bg-primary transition-all group-hover:h-full" /><span className="relative group-hover:text-primary-foreground">Get access</span></button>',
    behavior:
      "Raise a clipped accent layer from bottom to top and invert only the foreground label at completion.",
  },
  {
    slug: "pixel-corner-button",
    name: "Pixel Corner Button",
    description:
      "Arcade-inspired square action with clipped corner pixels and a tactile offset shadow.",
    preview: "pixel-corner-button",
    style: "neo",
    tags: ["pixel", "game", "press"],
    markup:
      '<button className="border-2 border-foreground bg-accent px-5 py-3 font-mono shadow-[4px_4px_0_var(--color-foreground)] active:translate-x-1 active:translate-y-1">Start game</button>',
    behavior:
      "Compress the offset shadow on hover and press while preserving the hard-edged pixel silhouette.",
  },
  {
    slug: "orbit-icon-button",
    name: "Orbit Icon Button",
    description:
      "Circular icon action surrounded by a rotating dashed track and traveling status dot.",
    preview: "orbit-icon-button",
    style: "minimal",
    tags: ["icon", "orbit", "launch"],
    markup:
      '<button aria-label="Launch" className="group relative grid size-14 place-items-center rounded-full bg-foreground text-background"><span>↗</span><span className="absolute inset-[-7px] rounded-full border border-dashed border-primary transition-transform group-hover:rotate-180" /></button>',
    behavior:
      "Rotate the outer track independently while the central launch icon remains readable and stable.",
  },
  {
    slug: "loading-progress-button",
    name: "Inline Progress Button",
    description:
      "Upload action that converts its lower edge into a determinate progress indicator.",
    preview: "loading-progress-button",
    style: "minimal",
    tags: ["upload", "progress", "status"],
    markup:
      '<button className="relative overflow-hidden rounded-md bg-foreground px-5 py-3 text-background">Uploading 68%<span className="absolute inset-x-0 bottom-0 h-1 w-[68%] bg-primary" /></button>',
    behavior:
      "Replace the idle label with live percentage text and grow a bottom progress rule without resizing the control.",
  },
  {
    slug: "stacked-depth-button",
    name: "Stacked Depth Button",
    description:
      "Layered creation control whose offset plates compress toward the main surface on hover.",
    preview: "stacked-depth-button",
    style: "editorial",
    tags: ["layers", "depth", "creation"],
    markup:
      '<button className="group relative"><span className="absolute inset-0 translate-x-2 translate-y-2 rounded-md border bg-muted group-hover:translate-x-1 group-hover:translate-y-1" /><span className="relative block rounded-md border bg-background px-5 py-3">Create project</span></button>',
    behavior:
      "Compress two decorative backing plates toward the foreground surface without moving surrounding layout.",
  },
];

export const curatedButtonAssets: LibraryAsset[] = blueprints.map((button, index) => {
  const prompt = `Implement the ${button.name} component.\n\nVisual direction\n- ${button.description}\n\nInteraction\n- ${button.behavior}\n- Preserve keyboard focus visibility and semantic button behavior.\n- Respect prefers-reduced-motion.\n- Use semantic design tokens instead of fixed colors.`;
  return {
    id: `cmp-${button.slug}`,
    slug: button.slug,
    name: button.name,
    type: "component",
    categorySlug: "buttons",
    categoryName: "Buttons",
    description: button.description,
    tags: button.tags,
    frameworks: ["react", "tailwind"],
    style: button.style,
    preview: button.preview,
    animated: true,
    saves: 320 + index * 71,
    addedAt: "2026-10-01",
    trendScore: 74 + index * 2,
    popularity: 58 + index * 3,
    code: [
      { framework: "react", label: "React + Tailwind", language: "tsx", code: button.markup },
      { framework: "prompt", label: "Implementation Prompt", language: "markdown", code: prompt },
    ],
    implementationPrompt: prompt,
  };
});
