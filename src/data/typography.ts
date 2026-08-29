export interface FontPairing {
  id: string;
  slug: string;
  name: string;
  displayFont: string;
  bodyFont: string;
  displayStack: string;
  bodyStack: string;
  mood: string;
  tags: string[];
  sample: string;
}

export interface TypeScaleStep {
  token: string;
  size: string;
  lineHeight: string;
  tracking: string;
  usage: string;
}

export const fontPairings: FontPairing[] = [
  {
    id: "typ-console",
    slug: "console",
    name: "Console",
    displayFont: "Space Grotesk",
    bodyFont: "Inter",
    displayStack: "'Space Grotesk', system-ui, sans-serif",
    bodyStack: "Inter, system-ui, sans-serif",
    mood: "Precise, technical, developer-tool default.",
    tags: ["saas", "dashboard"],
    sample: "Build the interface, not the boilerplate.",
  },
  {
    id: "typ-editorial",
    slug: "editorial",
    name: "Editorial",
    displayFont: "Georgia",
    bodyFont: "Inter",
    displayStack: "Georgia, 'Times New Roman', serif",
    bodyStack: "Inter, system-ui, sans-serif",
    mood: "Long-form authority with a neutral reading body.",
    tags: ["blog", "docs"],
    sample: "A quiet serif carries a long argument.",
  },
  {
    id: "typ-mono-brut",
    slug: "mono-brut",
    name: "Mono Brut",
    displayFont: "JetBrains Mono",
    bodyFont: "Inter",
    displayStack: "'JetBrains Mono', ui-monospace, monospace",
    bodyStack: "Inter, system-ui, sans-serif",
    mood: "Terminal-forward headings for infra and API products.",
    tags: ["devtool", "bold"],
    sample: "SHIP_IT --no-ceremony",
  },
  {
    id: "typ-system",
    slug: "system",
    name: "System Native",
    displayFont: "system-ui",
    bodyFont: "system-ui",
    displayStack: "system-ui, -apple-system, sans-serif",
    bodyStack: "system-ui, -apple-system, sans-serif",
    mood: "Zero font payload, native feel on every platform.",
    tags: ["minimal", "fast"],
    sample: "Nothing to download, nothing to shift.",
  },
];

export const typeScale: TypeScaleStep[] = [
  {
    token: "display",
    size: "44px",
    lineHeight: "1.05",
    tracking: "-0.03em",
    usage: "Hero headline",
  },
  { token: "h1", size: "34px", lineHeight: "1.1", tracking: "-0.02em", usage: "Page title" },
  { token: "h2", size: "24px", lineHeight: "1.2", tracking: "-0.015em", usage: "Section title" },
  { token: "h3", size: "18px", lineHeight: "1.3", tracking: "-0.01em", usage: "Card title" },
  { token: "body", size: "14px", lineHeight: "1.65", tracking: "0", usage: "Paragraph copy" },
  { token: "small", size: "12.5px", lineHeight: "1.5", tracking: "0", usage: "Metadata, captions" },
  { token: "mono", size: "11px", lineHeight: "1.4", tracking: "0.12em", usage: "Labels, eyebrows" },
];
