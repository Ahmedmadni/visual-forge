import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { toast } from "sonner";
import { PageBody, PageHeader } from "@/components/layout/AppShell";
import { CodePanel } from "@/components/library/CodePanel";
import { PaletteVisualizer } from "@/components/library/PaletteVisualizer";
import {
  buildTokens,
  defaultPalette,
  palettes,
  visualizerTabs,
  type VisualizerTab,
} from "@/data/palettes";
import { Icon } from "@/lib/icon";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/colors")({
  head: () => ({
    meta: [
      { title: "Color Lab — Palette Editor & Visualizer — FABRIK" },
      {
        name: "description",
        content:
          "Build a palette, lock the swatches you like, randomize the rest and preview the generated semantic token mapping.",
      },
      { property: "og:title", content: "Color Lab — FABRIK" },
      {
        property: "og:description",
        content: "Edit a palette, preview its token mapping and copy generated semantic tokens.",
      },
    ],
  }),
  component: Colors,
});

function randomHex() {
  const hue = Math.floor(Math.random() * 360);
  const sat = 35 + Math.floor(Math.random() * 55);
  const light = 20 + Math.floor(Math.random() * 65);
  return hslToHex(hue, sat, light);
}

function hslToHex(h: number, s: number, l: number) {
  const sN = s / 100;
  const lN = l / 100;
  const k = (n: number) => (n + h / 30) % 12;
  const a = sN * Math.min(lN, 1 - lN);
  const f = (n: number) => lN - a * Math.max(-1, Math.min(Math.min(k(n) - 3, 9 - k(n)), 1));
  const toHex = (x: number) =>
    Math.round(255 * x)
      .toString(16)
      .padStart(2, "0");
  return `#${toHex(f(0))}${toHex(f(8))}${toHex(f(4))}`.toUpperCase();
}

interface Swatch {
  color: string;
  locked: boolean;
}

function Colors() {
  const [swatches, setSwatches] = useState<Swatch[]>(
    defaultPalette.map((color) => ({ color, locked: false })),
  );
  const [tab, setTab] = useState<VisualizerTab>("saas");

  const colors = useMemo(() => swatches.map((swatch) => swatch.color), [swatches]);
  const tokens = useMemo(() => buildTokens(colors), [colors]);

  const randomize = () =>
    setSwatches((prev) =>
      prev.map((swatch) => (swatch.locked ? swatch : { ...swatch, color: randomHex() })),
    );

  const setColor = (index: number, color: string) => {
    const normalized = color.toUpperCase();
    if (!/^#[0-9A-F]{6}$/.test(normalized)) return;
    setSwatches((prev) =>
      prev.map((swatch, swatchIndex) =>
        swatchIndex === index ? { ...swatch, color: normalized } : swatch,
      ),
    );
  };

  const toggleLock = (index: number) =>
    setSwatches((prev) =>
      prev.map((swatch, swatchIndex) =>
        swatchIndex === index ? { ...swatch, locked: !swatch.locked } : swatch,
      ),
    );

  const addSwatch = () =>
    setSwatches((prev) =>
      prev.length >= 8 ? prev : [...prev, { color: randomHex(), locked: false }],
    );

  const removeSwatch = (index: number) =>
    setSwatches((prev) => (prev.length <= 2 ? prev : prev.filter((_, i) => i !== index)));

  const cssCode = `:root {\n${tokens.map((token) => `  --${token.name}: ${token.value};`).join("\n")}\n}`;
  const tailwindCode = `@theme {\n${tokens.map((token) => `  --color-${token.name}: ${token.value};`).join("\n")}\n}`;
  const jsonCode = JSON.stringify(
    Object.fromEntries(
      tokens.map((token) => [token.name, { value: token.value, role: token.role }]),
    ),
    null,
    2,
  );

  return (
    <PageBody>
      <PageHeader
        eyebrow="Color Lab"
        title="Palette Editor & Visualizer"
        description="Edit swatches directly, lock the ones you want to keep, then randomize the rest. The visualizer and generated semantic tokens update from the current palette values."
        actions={
          <div className="flex gap-2">
            <button
              type="button"
              onClick={randomize}
              className="focus-ring inline-flex items-center gap-2 rounded-md bg-foreground px-3.5 py-2 text-[13px] font-medium text-background transition-opacity hover:opacity-90"
            >
              <Icon name="Shuffle" className="size-4" />
              Randomize
            </button>
            <button
              type="button"
              onClick={addSwatch}
              className="focus-ring inline-flex items-center gap-2 rounded-md border border-border px-3.5 py-2 text-[13px] font-medium transition-colors hover:bg-surface-muted"
            >
              <Icon name="Plus" className="size-4" />
              Add color
            </button>
          </div>
        }
      />

      <section className="grid gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {swatches.map((swatch, index) => (
          <div key={index} className="panel overflow-hidden">
            <div className="relative h-28" style={{ backgroundColor: swatch.color }}>
              <input
                type="color"
                aria-label={`Swatch ${index + 1} color`}
                value={swatch.color}
                onChange={(event) => setColor(index, event.target.value.toUpperCase())}
                className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
              />
              <div className="pointer-events-none absolute end-2 top-2 flex gap-1">
                {swatch.locked && (
                  <span className="rounded bg-black/45 p-1 text-white">
                    <Icon name="Lock" className="size-3" />
                  </span>
                )}
              </div>
            </div>
            <div className="flex items-center gap-1 px-2 py-2">
              <input
                value={swatch.color}
                onChange={(event) => setColor(index, event.target.value.toUpperCase())}
                aria-label={`Swatch ${index + 1} hex value`}
                maxLength={7}
                pattern="#[0-9A-Fa-f]{6}"
                spellCheck={false}
                className="focus-ring min-w-0 flex-1 rounded bg-transparent px-1 py-1 font-mono text-[12px] uppercase"
              />
              <IconBtn
                label={swatch.locked ? "Unlock" : "Lock"}
                icon={swatch.locked ? "Lock" : "LockOpen"}
                onClick={() => toggleLock(index)}
                active={swatch.locked}
              />
              <IconBtn
                label="Copy"
                icon="Copy"
                onClick={async () => {
                  await navigator.clipboard.writeText(swatch.color);
                  toast.success(`${swatch.color} copied`);
                }}
              />
              <IconBtn
                label="Remove"
                icon="Minus"
                onClick={() => removeSwatch(index)}
                disabled={swatches.length <= 2}
              />
            </div>
          </div>
        ))}
      </section>

      <section className="overflow-hidden rounded-lg border border-border bg-surface">
        <header className="flex flex-wrap items-center gap-1 border-b border-border bg-chrome/25 px-2 py-1.5">
          {visualizerTabs.map((item) => (
            <button
              key={item.value}
              type="button"
              onClick={() => setTab(item.value)}
              aria-pressed={tab === item.value}
              className={cn(
                "focus-ring rounded-md px-2.5 py-1.5 text-[12.5px] transition-colors",
                tab === item.value
                  ? "bg-foreground text-background"
                  : "text-muted-foreground hover:bg-surface-muted hover:text-foreground",
              )}
            >
              {item.label}
            </button>
          ))}
          <span className="label-mono ms-auto pe-2">Live visualizer</span>
        </header>
        <div className="p-4 sm:p-6">
          <PaletteVisualizer tab={tab} tokens={tokens} />
        </div>
      </section>

      <section className="overflow-hidden rounded-lg border border-border bg-surface">
        <header className="border-b border-border bg-chrome/25 px-4 py-2.5">
          <p className="label-mono">Semantic token mapping</p>
        </header>
        <div className="divide-y divide-border">
          {tokens.map((token) => (
            <div key={token.name} className="flex items-center gap-3 px-4 py-2.5">
              <span
                className="size-6 shrink-0 rounded border border-border"
                style={{ backgroundColor: token.value }}
              />
              <span className="w-28 font-mono text-[12px]">{token.name}</span>
              <span className="w-24 font-mono text-[12px] text-muted-foreground">
                {token.value}
              </span>
              <span className="flex-1 text-[12.5px] text-muted-foreground">{token.role}</span>
            </div>
          ))}
        </div>
      </section>

      <CodePanel
        samples={[
          { framework: "html", label: "CSS", language: "css", code: cssCode },
          { framework: "tailwind", label: "Tailwind", language: "css", code: tailwindCode },
          { framework: "react", label: "JSON", language: "json", code: jsonCode },
        ]}
      />

      <section className="flex flex-col gap-3">
        <p className="label-mono">Curated palettes</p>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {palettes.map((palette) => (
            <button
              key={palette.id}
              type="button"
              onClick={() => setSwatches(palette.colors.map((color) => ({ color, locked: false })))}
              className="panel focus-ring overflow-hidden text-start transition-colors hover:border-foreground/25"
            >
              <div className="flex h-16">
                {palette.colors.map((color) => (
                  <span key={color} className="flex-1" style={{ backgroundColor: color }} />
                ))}
              </div>
              <div className="px-3 py-2.5">
                <span className="text-[13px] font-medium">{palette.name}</span>
              </div>
            </button>
          ))}
        </div>
      </section>
    </PageBody>
  );
}

function IconBtn({
  label,
  icon,
  onClick,
  active,
  disabled,
}: {
  label: string;
  icon: string;
  onClick: () => void;
  active?: boolean;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={onClick}
      disabled={disabled}
      className={cn(
        "focus-ring grid size-7 shrink-0 place-items-center rounded transition-colors disabled:opacity-35",
        active ? "bg-foreground text-background" : "hover:bg-surface-muted",
      )}
    >
      <Icon name={icon} className="size-3.5" />
    </button>
  );
}
