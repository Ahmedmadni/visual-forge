import type { SemanticToken, SemanticTokenName } from "@/data/types";
import type { VisualizerTab } from "@/data/palettes";
import { Icon } from "@/lib/icon";

type TokenMap = Record<SemanticTokenName, string>;

function toMap(tokens: SemanticToken[]): TokenMap {
  const map = {} as TokenMap;
  for (const token of tokens) map[token.name] = token.value;
  return map;
}

/** Relative luminance test so text stays readable on any generated swatch. */
function readableOn(hex: string) {
  const clean = hex.replace("#", "");
  const full =
    clean.length === 3
      ? clean
          .split("")
          .map((c) => c + c)
          .join("")
      : clean.padEnd(6, "0");
  const r = parseInt(full.slice(0, 2), 16) / 255;
  const g = parseInt(full.slice(2, 4), 16) / 255;
  const b = parseInt(full.slice(4, 6), 16) / 255;
  const lin = (c: number) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  const luminance = 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
  return luminance > 0.45 ? "#0B0B0F" : "#FFFFFF";
}

export function PaletteVisualizer({
  tab,
  tokens,
}: {
  tab: VisualizerTab;
  tokens: SemanticToken[];
}) {
  const t = toMap(tokens);

  return (
    <div
      className="overflow-hidden rounded-md border"
      style={{ backgroundColor: t.background, borderColor: t.border, color: t.text }}
    >
      {tab === "saas" && <SaasPreview t={t} />}
      {tab === "dashboard" && <DashboardPreview t={t} />}
      {tab === "ecommerce" && <EcommercePreview t={t} />}
    </div>
  );
}

function Bar({ t, label }: { t: TokenMap; label: string }) {
  return (
    <header
      className="flex items-center justify-between border-b px-4 py-3"
      style={{ borderColor: t.border, backgroundColor: t.surface }}
    >
      <div className="flex items-center gap-2">
        <span className="size-5 rounded" style={{ backgroundColor: t.primary }} />
        <span className="text-[13px] font-semibold">{label}</span>
      </div>
      <nav className="hidden gap-4 text-[12px] sm:flex" style={{ color: t.muted }}>
        <span>Product</span>
        <span>Pricing</span>
        <span>Docs</span>
      </nav>
      <span
        className="rounded px-2.5 py-1.5 text-[12px] font-medium"
        style={{ backgroundColor: t.primary, color: readableOn(t.primary) }}
      >
        Get started
      </span>
    </header>
  );
}

function SaasPreview({ t }: { t: TokenMap }) {
  return (
    <div>
      <Bar t={t} label="Northwind" />
      <div className="px-6 py-10 text-center sm:px-10 sm:py-14">
        <span
          className="inline-flex rounded-full px-2.5 py-1 text-[11px] font-medium"
          style={{ backgroundColor: t.accent, color: readableOn(t.accent) }}
        >
          New — v2 released
        </span>
        <h3 className="mx-auto mt-4 max-w-lg text-[26px] font-semibold leading-tight sm:text-[32px]">
          Ship your interface in an afternoon
        </h3>
        <p
          className="mx-auto mt-3 max-w-md text-[13.5px] leading-relaxed"
          style={{ color: t.muted }}
        >
          Every colour on this page comes from your palette — headings, surfaces, borders and calls
          to action included.
        </p>
        <div className="mt-6 flex justify-center gap-2">
          <span
            className="rounded px-4 py-2 text-[13px] font-medium"
            style={{ backgroundColor: t.primary, color: readableOn(t.primary) }}
          >
            Start free
          </span>
          <span
            className="rounded border px-4 py-2 text-[13px] font-medium"
            style={{ borderColor: t.border, backgroundColor: t.surface }}
          >
            Book a demo
          </span>
        </div>
      </div>
      <div className="grid gap-3 px-6 pb-8 sm:grid-cols-3 sm:px-10">
        {["Composable", "Typed", "Fast"].map((title) => (
          <div
            key={title}
            className="rounded border p-4"
            style={{ borderColor: t.border, backgroundColor: t.surface }}
          >
            <span
              className="grid size-7 place-items-center rounded"
              style={{ backgroundColor: t.accent, color: readableOn(t.accent) }}
            >
              <Icon name="Sparkles" className="size-4" />
            </span>
            <p className="mt-3 text-[13px] font-semibold">{title}</p>
            <p className="mt-1 text-[12px] leading-relaxed" style={{ color: t.muted }}>
              Palette-driven surface with a hairline border.
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

function DashboardPreview({ t }: { t: TokenMap }) {
  const bars = [46, 72, 38, 88, 61, 79, 54];
  return (
    <div className="flex min-h-[320px]">
      <aside
        className="hidden w-44 shrink-0 border-r p-4 sm:block"
        style={{ borderColor: t.border, backgroundColor: t.surface }}
      >
        <div className="flex items-center gap-2">
          <span className="size-5 rounded" style={{ backgroundColor: t.primary }} />
          <span className="text-[12.5px] font-semibold">Console</span>
        </div>
        <nav className="mt-5 flex flex-col gap-1 text-[12.5px]">
          {["Overview", "Revenue", "Customers", "Settings"].map((item, index) => (
            <span
              key={item}
              className="rounded px-2 py-1.5"
              style={
                index === 0
                  ? { backgroundColor: t.primary, color: readableOn(t.primary) }
                  : { color: t.muted }
              }
            >
              {item}
            </span>
          ))}
        </nav>
      </aside>
      <div className="flex-1 p-5">
        <div className="flex items-center justify-between">
          <h3 className="text-[16px] font-semibold">Overview</h3>
          <span
            className="rounded px-2.5 py-1.5 text-[12px] font-medium"
            style={{ backgroundColor: t.accent, color: readableOn(t.accent) }}
          >
            Export
          </span>
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {[
            { label: "MRR", value: "$48.2k" },
            { label: "Active", value: "1,284" },
            { label: "Churn", value: "1.8%" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded border p-3"
              style={{ borderColor: t.border, backgroundColor: t.surface }}
            >
              <p className="text-[11px] uppercase tracking-widest" style={{ color: t.muted }}>
                {stat.label}
              </p>
              <p className="mt-1 text-[19px] font-semibold">{stat.value}</p>
            </div>
          ))}
        </div>
        <div
          className="mt-3 rounded border p-4"
          style={{ borderColor: t.border, backgroundColor: t.surface }}
        >
          <p className="text-[12px]" style={{ color: t.muted }}>
            Weekly signups
          </p>
          <div className="mt-3 flex h-28 items-end gap-2">
            {bars.map((height, index) => (
              <span
                key={index}
                className="flex-1 rounded-t"
                style={{
                  height: `${height}%`,
                  backgroundColor: index === 3 ? t.accent : t.primary,
                  opacity: index === 3 ? 1 : 0.75,
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function EcommercePreview({ t }: { t: TokenMap }) {
  return (
    <div>
      <Bar t={t} label="Atelier" />
      <div className="grid gap-3 p-5 sm:grid-cols-3">
        {["Linen Shirt", "Wool Coat", "Canvas Bag"].map((name, index) => (
          <div
            key={name}
            className="overflow-hidden rounded border"
            style={{ borderColor: t.border, backgroundColor: t.surface }}
          >
            <div
              className="h-28"
              style={{
                background: `linear-gradient(135deg, ${t.primary} 0%, ${t.accent} 100%)`,
                opacity: 0.9 - index * 0.15,
              }}
            />
            <div className="p-3">
              <p className="text-[13px] font-semibold">{name}</p>
              <p className="mt-0.5 text-[12px]" style={{ color: t.muted }}>
                Studio collection
              </p>
              <div className="mt-3 flex items-center justify-between">
                <span className="text-[13px] font-semibold">${89 + index * 40}</span>
                <span
                  className="rounded px-2.5 py-1.5 text-[11.5px] font-medium"
                  style={{ backgroundColor: t.primary, color: readableOn(t.primary) }}
                >
                  Add to bag
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div
        className="flex flex-wrap items-center justify-between gap-3 border-t px-5 py-4"
        style={{ borderColor: t.border, backgroundColor: t.surface }}
      >
        <p className="text-[12.5px]" style={{ color: t.muted }}>
          Free shipping over $120
        </p>
        <span
          className="rounded px-3 py-2 text-[12.5px] font-medium"
          style={{ backgroundColor: t.accent, color: readableOn(t.accent) }}
        >
          Checkout
        </span>
      </div>
    </div>
  );
}
