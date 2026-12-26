import { useRef, useState } from "react";
import type { AnimationAsset, CuratedPreviewKind } from "@/data/types";
import { AnimationPreview } from "./AnimationPreview";
import { cn } from "@/lib/utils";

/**
 * Miniature real-UI previews. Each entry renders actual interface elements
 * (buttons, navbars, pricing cards) rather than placeholder rectangles.
 */

function MagneticPreview({ scale = 1 }: { scale?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  return (
    <div
      ref={ref}
      className="grid h-full w-full place-items-center"
      onPointerMove={(event) => {
        const rect = ref.current?.getBoundingClientRect();
        if (!rect) return;
        setOffset({
          x: (event.clientX - (rect.left + rect.width / 2)) * 0.25,
          y: (event.clientY - (rect.top + rect.height / 2)) * 0.25,
        });
      }}
      onPointerLeave={() => setOffset({ x: 0, y: 0 })}
    >
      <span
        className="inline-flex items-center gap-1.5 rounded-full bg-primary font-display font-medium text-primary-foreground shadow-sm transition-transform duration-500 ease-console"
        style={{
          transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
          padding: `${0.5 * scale}rem ${1.1 * scale}rem`,
          fontSize: `${13 * scale}px`,
        }}
      >
        Magnetic <span aria-hidden>→</span>
      </span>
    </div>
  );
}

function ShimmerPreview({ scale = 1 }: { scale?: number }) {
  return (
    <div className="grid h-full w-full place-items-center">
      <span
        className="relative overflow-hidden rounded-md bg-primary font-display font-medium text-primary-foreground"
        style={{ padding: `${0.5 * scale}rem ${1.1 * scale}rem`, fontSize: `${13 * scale}px` }}
      >
        <span className="relative">Shimmer</span>
        <span className="absolute inset-y-0 w-1/3 animate-shimmer bg-primary-foreground/35 blur-[2px]" />
      </span>
    </div>
  );
}

function GradientBorderPreview() {
  return (
    <div className="grid h-full w-full place-items-center">
      <div className="w-40 rounded-lg bg-linear-to-br from-primary via-accent to-primary p-px">
        <div className="rounded-[7px] bg-surface p-3">
          <div className="font-display text-xs font-semibold">Deploy preview</div>
          <div className="mt-1 font-mono text-[10px] text-muted-foreground">edge · 42ms</div>
          <div className="mt-2 h-1.5 w-full rounded-full bg-surface-muted">
            <div className="h-full w-2/3 rounded-full bg-primary" />
          </div>
        </div>
      </div>
    </div>
  );
}

function GlassNavbarPreview() {
  return (
    <div className="flex h-full w-full flex-col justify-center gap-2 px-3">
      <div className="flex items-center justify-between rounded-md border border-white/15 bg-white/10 px-3 py-2 backdrop-blur-md">
        <span className="font-display text-[10px] font-bold tracking-tight text-white">NOVA</span>
        <span className="flex gap-1.5" aria-hidden>
          <span className="size-1.5 rounded-full bg-white/40" />
          <span className="size-1.5 rounded-full bg-white/40" />
          <span className="size-1.5 rounded-full bg-primary" />
        </span>
      </div>
      <div className="flex gap-1.5">
        <span className="rounded bg-primary px-2 py-1 font-mono text-[9px] text-primary-foreground">
          Sign in
        </span>
        <span className="rounded border border-white/25 px-2 py-1 font-mono text-[9px] text-white/80">
          Docs
        </span>
      </div>
    </div>
  );
}

function AnimatedPricingPreview() {
  return (
    <div className="grid h-full w-full place-items-center p-3">
      <div className="w-full max-w-[170px] rounded-lg border border-border-strong bg-surface p-3">
        <div className="font-display text-[11px] font-bold tracking-tight">Pro Tier</div>
        <div className="mt-1 font-mono text-[11px] text-muted-foreground">
          $24<span className="text-[8px]">/mo</span>
        </div>
        <div className="mt-2 space-y-1">
          <div className="h-1.5 rounded-full bg-surface-muted" />
          <div className="h-1.5 w-3/4 rounded-full bg-surface-muted" />
          <div className="h-1.5 w-5/6 rounded-full bg-surface-muted" />
        </div>
        <div className="mt-2.5 grid h-5 place-items-center rounded bg-primary font-mono text-[9px] text-primary-foreground">
          Choose
        </div>
      </div>
    </div>
  );
}

function SpotlightHeroPreview() {
  return (
    <div className="relative grid h-full w-full place-items-center overflow-hidden">
      <span
        className="absolute size-24 -translate-y-4 rounded-full bg-primary/30 blur-xl"
        aria-hidden
      />
      <div className="relative text-center">
        <div className="font-display text-lg font-bold tracking-tight">Spotlight</div>
        <div className="mt-1 font-mono text-[9px] text-muted-foreground">follows the cursor</div>
      </div>
    </div>
  );
}

function FloatingDockPreview() {
  return (
    <div className="grid h-full w-full place-items-end pb-4">
      <div className="flex items-end gap-2">
        {["A", "B", "C", "D", "E"].map((key, index) => (
          <span
            key={key}
            className={cn(
              "grid place-items-center rounded-lg border border-border bg-surface font-mono text-[10px] text-muted-foreground transition-transform",
              index === 2
                ? "size-9 -translate-y-1.5 border-transparent bg-primary text-primary-foreground"
                : "size-8",
            )}
          >
            {key}
          </span>
        ))}
      </div>
    </div>
  );
}

function BentoPreview() {
  return (
    <div className="grid h-full w-full grid-cols-2 gap-1.5 p-3">
      <div className="col-span-2 flex items-center rounded-md bg-foreground px-2.5 py-2">
        <span className="font-display text-[11px] font-bold text-background">Bento</span>
      </div>
      <div className="grid place-items-center rounded-md border border-border bg-surface font-mono text-[9px] text-muted-foreground">
        Metric
      </div>
      <div className="grid place-items-center rounded-md bg-primary font-mono text-[9px] text-primary-foreground">
        +42%
      </div>
    </div>
  );
}

function LoaderCardPreview() {
  return (
    <div className="grid h-full w-full place-items-center p-4">
      <div className="flex h-full w-full flex-col rounded-md border border-border bg-surface p-2.5">
        <div className="flex items-center gap-1.5" aria-hidden>
          <span className="size-1.5 rounded-full bg-primary" />
          <span className="size-1.5 rounded-full bg-chrome" />
          <span className="size-1.5 rounded-full bg-chrome" />
        </div>
        <div className="grid flex-1 place-items-center">
          <span className="size-8 animate-spin rounded-full border-2 border-chrome border-t-primary" />
        </div>
        <div className="mx-auto h-1.5 w-2/3 rounded-full bg-surface-muted" />
      </div>
    </div>
  );
}

function StatTablePreview() {
  const rows = [
    ["Sessions", "12,904", "+4.1%"],
    ["Signups", "1,282", "+9.6%"],
    ["Churn", "1.9%", "-0.4%"],
  ];
  return (
    <div className="flex h-full w-full items-center p-3">
      <table className="w-full font-mono text-[9px]">
        <tbody>
          {rows.map(([label, value, delta]) => (
            <tr key={label} className="border-b border-border last:border-0">
              <td className="py-1.5 text-muted-foreground">{label}</td>
              <td className="py-1.5 text-right">{value}</td>
              <td className="py-1.5 text-right text-primary">{delta}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function ModalStackPreview() {
  return (
    <div className="relative grid h-full w-full place-items-center">
      <div className="absolute h-20 w-36 translate-y-3 rounded-md border border-border bg-surface-muted" />
      <div className="absolute h-20 w-40 translate-y-1 rounded-md border border-border bg-surface" />
      <div className="relative h-20 w-44 rounded-md border border-border-strong bg-surface p-2.5 shadow-lift">
        <div className="font-display text-[10px] font-semibold">Confirm deploy</div>
        <div className="mt-1 h-1.5 w-3/4 rounded-full bg-surface-muted" />
        <div className="mt-3 flex gap-1.5">
          <span className="rounded bg-primary px-2 py-0.5 font-mono text-[8px] text-primary-foreground">
            Ship
          </span>
          <span className="rounded border border-border px-2 py-0.5 font-mono text-[8px] text-muted-foreground">
            Cancel
          </span>
        </div>
      </div>
    </div>
  );
}

function SegmentedTabsPreview() {
  return (
    <div className="grid h-full w-full place-items-center">
      <div className="flex rounded-md border border-border bg-surface p-1">
        {["Preview", "Code", "Props"].map((label, index) => (
          <span
            key={label}
            className={cn(
              "rounded px-2.5 py-1 font-mono text-[9px]",
              index === 0 ? "bg-foreground text-background" : "text-muted-foreground",
            )}
          >
            {label}
          </span>
        ))}
      </div>
    </div>
  );
}

function SplitArrowButtonPreview() {
  return (
    <div className="group grid h-full w-full place-items-center">
      <button
        type="button"
        className="focus-ring flex overflow-hidden rounded-md border border-foreground bg-foreground text-background shadow-sm"
      >
        <span className="px-4 py-2.5 font-display text-xs font-semibold">Explore</span>
        <span className="grid w-10 place-items-center border-s border-background/20 bg-primary text-primary-foreground transition-transform group-hover:translate-x-1">
          →
        </span>
      </button>
    </div>
  );
}

function HoldConfirmButtonPreview() {
  const [held, setHeld] = useState(false);
  return (
    <div className="grid h-full w-full place-items-center">
      <button
        type="button"
        onPointerDown={() => setHeld(true)}
        onPointerUp={() => setHeld(false)}
        onPointerLeave={() => setHeld(false)}
        className="focus-ring relative w-36 overflow-hidden rounded-md border border-border-strong bg-surface px-4 py-2.5 font-mono text-[10px]"
      >
        <span
          className={cn(
            "absolute inset-y-0 start-0 bg-primary/20 transition-all duration-700",
            held ? "w-full" : "w-0",
          )}
        />
        <span className="relative">{held ? "KEEP HOLDING…" : "HOLD TO CONFIRM"}</span>
      </button>
    </div>
  );
}

function NeonPulseButtonPreview() {
  return (
    <div className="grid h-full w-full place-items-center bg-foreground">
      <button
        type="button"
        className="focus-ring animate-pulse rounded-full border border-primary bg-primary/10 px-5 py-2.5 font-mono text-[10px] text-primary shadow-[0_0_20px_var(--color-primary)]"
      >
        ACTIVATE
      </button>
    </div>
  );
}

function LiquidFillButtonPreview() {
  return (
    <div className="grid h-full w-full place-items-center">
      <button
        type="button"
        className="focus-ring group relative overflow-hidden rounded-full border border-primary px-5 py-2.5 font-display text-xs font-semibold text-primary"
      >
        <span className="absolute inset-x-0 bottom-0 h-0 bg-primary transition-all duration-500 group-hover:h-full" />
        <span className="relative transition-colors group-hover:text-primary-foreground">
          Get access
        </span>
      </button>
    </div>
  );
}

function PixelCornerButtonPreview() {
  return (
    <div className="grid h-full w-full place-items-center bg-surface-muted">
      <button
        type="button"
        className="focus-ring relative border-2 border-foreground bg-accent px-5 py-2.5 font-mono text-[10px] font-bold text-accent-foreground shadow-[4px_4px_0_var(--color-foreground)] transition-transform hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[2px_2px_0_var(--color-foreground)]"
      >
        START GAME
        <span className="absolute -end-0.5 -top-0.5 size-1.5 bg-background" />
        <span className="absolute -bottom-0.5 -start-0.5 size-1.5 bg-background" />
      </button>
    </div>
  );
}

function OrbitIconButtonPreview() {
  return (
    <div className="grid h-full w-full place-items-center">
      <button
        type="button"
        aria-label="Launch"
        className="focus-ring group relative grid size-14 place-items-center rounded-full bg-foreground text-background"
      >
        <span className="text-base">↗</span>
        <span className="absolute inset-[-7px] rounded-full border border-dashed border-primary transition-transform duration-700 group-hover:rotate-180" />
        <span className="absolute -top-2 size-2 rounded-full bg-primary" />
      </button>
    </div>
  );
}

function LoadingProgressButtonPreview() {
  const [loading, setLoading] = useState(false);
  return (
    <div className="grid h-full w-full place-items-center">
      <button
        type="button"
        onClick={() => setLoading((value) => !value)}
        className="focus-ring relative w-36 overflow-hidden rounded-md bg-foreground px-4 py-2.5 font-mono text-[10px] text-background"
      >
        <span>{loading ? "UPLOADING 68%" : "UPLOAD FILE"}</span>
        <span
          className={cn(
            "absolute inset-x-0 bottom-0 h-1 bg-primary transition-all",
            loading ? "w-[68%]" : "w-0",
          )}
        />
      </button>
    </div>
  );
}

function StackedDepthButtonPreview() {
  return (
    <div className="grid h-full w-full place-items-center">
      <button type="button" className="focus-ring group relative">
        <span className="absolute inset-0 translate-x-2 translate-y-2 rounded-md border border-border-strong bg-surface-muted transition-transform group-hover:translate-x-1 group-hover:translate-y-1" />
        <span className="absolute inset-0 translate-x-1 translate-y-1 rounded-md bg-primary/30" />
        <span className="relative block rounded-md border border-foreground bg-surface px-5 py-2.5 font-display text-xs font-semibold">
          Create project
        </span>
      </button>
    </div>
  );
}

const registry: Record<CuratedPreviewKind, (props: { scale?: number }) => React.ReactElement> = {
  "magnetic-button": MagneticPreview,
  "shimmer-button": ShimmerPreview,
  "gradient-border-card": GradientBorderPreview,
  "glass-navbar": GlassNavbarPreview,
  "animated-pricing": AnimatedPricingPreview,
  "spotlight-hero": SpotlightHeroPreview,
  "floating-dock": FloatingDockPreview,
  "bento-features": BentoPreview,
  "loader-card": LoaderCardPreview,
  "stat-table": StatTablePreview,
  "modal-stack": ModalStackPreview,
  "segmented-tabs": SegmentedTabsPreview,
  "split-arrow-button": SplitArrowButtonPreview,
  "hold-confirm-button": HoldConfirmButtonPreview,
  "neon-pulse-button": NeonPulseButtonPreview,
  "liquid-fill-button": LiquidFillButtonPreview,
  "pixel-corner-button": PixelCornerButtonPreview,
  "orbit-icon-button": OrbitIconButtonPreview,
  "loading-progress-button": LoadingProgressButtonPreview,
  "stacked-depth-button": StackedDepthButtonPreview,
};

export const latestAnimationRegistry = {
  "ink-rise": ({ playKey }: { playKey: number }) => (
    <AnimationPreview kind="ink-rise" playKey={playKey} />
  ),
  "aperture-open": ({ playKey }: { playKey: number }) => (
    <AnimationPreview kind="aperture-open" playKey={playKey} />
  ),
  "ribbon-drop": ({ playKey }: { playKey: number }) => (
    <AnimationPreview kind="ribbon-drop" playKey={playKey} />
  ),
  "soft-land": ({ playKey }: { playKey: number }) => (
    <AnimationPreview kind="soft-land" playKey={playKey} />
  ),
  "tilt-glare": ({ playKey }: { playKey: number }) => (
    <AnimationPreview kind="tilt-glare" playKey={playKey} />
  ),
  "magnetic-snap": ({ playKey }: { playKey: number }) => (
    <AnimationPreview kind="magnetic-snap" playKey={playKey} />
  ),
  "unfold-letter": ({ playKey }: { playKey: number }) => (
    <AnimationPreview kind="unfold-letter" playKey={playKey} />
  ),
  "stack-fan": ({ playKey }: { playKey: number }) => (
    <AnimationPreview kind="stack-fan" playKey={playKey} />
  ),
  "ring-fill": ({ playKey }: { playKey: number }) => (
    <AnimationPreview kind="ring-fill" playKey={playKey} />
  ),
  "blur-focus-words": ({ playKey }: { playKey: number }) => (
    <AnimationPreview kind="blur-focus-words" playKey={playKey} />
  ),
  "drifting-embers": ({ playKey }: { playKey: number }) => (
    <AnimationPreview kind="drifting-embers" playKey={playKey} />
  ),
  "slide-overlap": ({ playKey }: { playKey: number }) => (
    <AnimationPreview kind="slide-overlap" playKey={playKey} />
  ),
};

function isCuratedKind(kind: string): kind is CuratedPreviewKind {
  return Object.hasOwn(registry, kind);
}

export function PreviewRenderer({
  kind,
  scale = 1,
  playKey = 0,
}: {
  kind: CuratedPreviewKind | AnimationAsset["preview"];
  scale?: number;
  playKey?: number;
}) {
  if (isCuratedKind(kind)) {
    const Component = registry[kind];
    return <Component scale={scale} />;
  }
  const entry = Object.entries(latestAnimationRegistry).find(([key]) => key === kind);
  if (entry) {
    const Component = entry[1];
    return <Component playKey={playKey} />;
  }
  return <AnimationPreview kind={kind} playKey={playKey} />;
}
