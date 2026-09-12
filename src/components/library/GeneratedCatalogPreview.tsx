import type { LibraryAsset } from "@/data/types";
import { isConceptAsset } from "@/domain/catalog/verified";
import { cn } from "@/lib/utils";

function hashString(value: string) {
  let hash = 2166136261;
  for (let index = 0; index < value.length; index += 1) {
    hash ^= value.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return Math.abs(hash >>> 0);
}

function pick<T>(items: readonly T[], seed: number, offset = 0) {
  return items[(seed + offset) % items.length]!;
}

const accentClasses = [
  "bg-primary text-primary-foreground",
  "bg-foreground text-background",
  "bg-primary/15 text-primary border border-primary/30",
  "bg-surface border border-border-strong text-foreground",
] as const;

const surfaceClasses = [
  "border-border bg-surface",
  "border-border-strong bg-surface-muted",
  "border-primary/25 bg-primary/5",
  "border-border bg-background",
] as const;

export function isGeneratedCatalogAsset(asset: LibraryAsset) {
  return isConceptAsset(asset);
}

export function GeneratedCatalogPreview({
  asset,
  scale = 1,
}: {
  asset: LibraryAsset;
  scale?: number;
}) {
  const seed = hashString(asset.id);
  const accent = pick(accentClasses, seed);
  const surface = pick(surfaceClasses, seed, 1);

  const content = (() => {
    switch (asset.categorySlug) {
      case "buttons":
        return <ButtonPreview seed={seed} accent={accent} />;
      case "navigation":
        return <NavigationPreview seed={seed} accent={accent} surface={surface} />;
      case "cards":
        return <CardPreview seed={seed} accent={accent} surface={surface} />;
      case "forms":
        return <FormPreview seed={seed} accent={accent} surface={surface} />;
      case "hero":
        return <HeroPreview seed={seed} accent={accent} />;
      case "pricing":
        return <PricingPreview seed={seed} accent={accent} surface={surface} />;
      case "testimonials":
        return <TestimonialPreview seed={seed} accent={accent} surface={surface} />;
      case "footers":
        return <FooterPreview seed={seed} accent={accent} />;
      case "loaders":
        return <LoaderPreview seed={seed} accent={accent} />;
      case "tables":
        return <TablePreview seed={seed} accent={accent} />;
      case "modals":
        return <ModalPreview seed={seed} accent={accent} surface={surface} />;
      case "tabs":
        return <TabsPreview seed={seed} accent={accent} />;
      default:
        return <CardPreview seed={seed} accent={accent} surface={surface} />;
    }
  })();

  return (
    <div
      className={cn(
        "relative grid h-full w-full place-items-center overflow-hidden",
        asset.prefersDark && "bg-foreground/95 text-background",
      )}
      style={{ transform: `scale(${scale})` }}
      data-generated-preview={asset.categorySlug}
    >
      <div
        aria-hidden
        className={cn(
          "pointer-events-none absolute size-28 rounded-full blur-3xl",
          asset.style === "bold" || asset.style === "playful" ? "bg-primary/20" : "bg-transparent",
        )}
        style={{ transform: `translate(${(seed % 31) - 15}px, ${((seed >> 4) % 31) - 15}px)` }}
      />
      <div className="relative h-full w-full">{content}</div>
    </div>
  );
}

function ButtonPreview({ seed, accent }: { seed: number; accent: string }) {
  const rounded = seed % 3 === 0 ? "rounded-full" : seed % 3 === 1 ? "rounded-lg" : "rounded-md";
  return (
    <div className="grid h-full place-items-center">
      <div className="flex items-center gap-2">
        <button
          type="button"
          tabIndex={-1}
          className={cn(
            "min-h-10 px-4 font-display text-xs font-semibold shadow-sm",
            rounded,
            accent,
          )}
        >
          {seed % 2 === 0 ? "Continue" : "Create project"}
        </button>
        {seed % 4 === 0 && (
          <span className="grid size-10 place-items-center rounded-full border border-border bg-surface font-mono text-xs">
            ↗
          </span>
        )}
      </div>
    </div>
  );
}

function NavigationPreview({
  seed,
  accent,
  surface,
}: {
  seed: number;
  accent: string;
  surface: string;
}) {
  if (seed % 3 === 0) {
    return (
      <div className="flex h-full items-center px-4">
        <div className={cn("flex h-32 w-24 flex-col gap-2 rounded-lg border p-2", surface)}>
          <span className="h-5 rounded bg-foreground/10" />
          {[0, 1, 2, 3].map((item) => (
            <span
              key={item}
              className={cn("h-5 rounded", item === seed % 4 ? accent : "bg-surface-muted")}
            />
          ))}
        </div>
      </div>
    );
  }
  return (
    <div className="flex h-full items-center px-4">
      <div
        className={cn(
          "flex w-full items-center justify-between rounded-lg border px-3 py-2",
          surface,
        )}
      >
        <span className="font-display text-[10px] font-bold">FABRIK</span>
        <div className="flex gap-1.5">
          {[0, 1, 2].map((item) => (
            <span
              key={item}
              className={cn(
                "h-5 rounded px-2 font-mono text-[8px] leading-5",
                item === 1 ? accent : "text-muted-foreground",
              )}
            >
              Nav
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function CardPreview({ seed, accent, surface }: { seed: number; accent: string; surface: string }) {
  const width = 145 + (seed % 35);
  return (
    <div className="grid h-full place-items-center p-4">
      <div className={cn("rounded-xl border p-3 shadow-sm", surface)} style={{ width }}>
        <div className="flex items-center justify-between">
          <span className="font-display text-[10px] font-semibold">Metric</span>
          <span className={cn("rounded-full px-1.5 py-0.5 font-mono text-[8px]", accent)}>
            +{8 + (seed % 41)}%
          </span>
        </div>
        <div className="mt-3 font-display text-xl font-semibold">{(seed % 89) + 11}.4k</div>
        <div className="mt-3 flex h-8 items-end gap-1">
          {[0, 1, 2, 3, 4, 5, 6].map((item) => (
            <span
              key={item}
              className="flex-1 rounded-sm bg-primary/25"
              style={{ height: `${25 + ((seed + item * 17) % 70)}%` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function FormPreview({ seed, accent, surface }: { seed: number; accent: string; surface: string }) {
  return (
    <div className="grid h-full place-items-center p-4">
      <div className={cn("w-44 rounded-lg border p-3", surface)}>
        <span className="font-display text-[10px] font-semibold">
          {seed % 2 === 0 ? "Create account" : "Quick filter"}
        </span>
        <div className="mt-2 space-y-2">
          <div className="h-7 rounded border border-border bg-background px-2 font-mono text-[8px] leading-7 text-muted-foreground">
            name@example.com
          </div>
          <div className="h-7 rounded border border-border bg-background" />
          <div className={cn("grid h-7 place-items-center rounded font-mono text-[9px]", accent)}>
            Submit
          </div>
        </div>
      </div>
    </div>
  );
}

function HeroPreview({ seed, accent }: { seed: number; accent: string }) {
  return (
    <div className="relative flex h-full items-center overflow-hidden px-5">
      <div className="max-w-[190px]">
        <span className={cn("inline-block rounded-full px-2 py-0.5 font-mono text-[8px]", accent)}>
          NEW RELEASE
        </span>
        <div className="mt-2 font-display text-lg font-bold leading-tight">
          Build interfaces that feel intentional.
        </div>
        <div className="mt-2 h-1.5 w-4/5 rounded bg-foreground/10" />
        <div className="mt-1 h-1.5 w-3/5 rounded bg-foreground/10" />
      </div>
      <div className="ml-auto grid size-20 rotate-3 place-items-center rounded-2xl border border-primary/25 bg-primary/10 font-mono text-lg">
        {seed % 99}
      </div>
    </div>
  );
}

function PricingPreview({
  seed,
  accent,
  surface,
}: {
  seed: number;
  accent: string;
  surface: string;
}) {
  return (
    <div className="grid h-full grid-cols-3 gap-1.5 p-3">
      {[0, 1, 2].map((item) => (
        <div
          key={item}
          className={cn(
            "flex flex-col rounded-lg border p-2",
            item === seed % 3 ? "border-primary bg-primary/5" : surface,
          )}
        >
          <span className="font-mono text-[8px] text-muted-foreground">
            {["Free", "Pro", "Scale"][item]}
          </span>
          <span className="mt-1 font-display text-sm font-bold">${[0, 24, 79][item]}</span>
          <div className="mt-2 space-y-1">
            <span className="block h-1 rounded bg-foreground/10" />
            <span className="block h-1 w-4/5 rounded bg-foreground/10" />
          </div>
          <span
            className={cn(
              "mt-auto h-5 rounded text-center font-mono text-[7px] leading-5",
              item === seed % 3 ? accent : "border border-border",
            )}
          >
            Choose
          </span>
        </div>
      ))}
    </div>
  );
}

function TestimonialPreview({
  seed,
  accent,
  surface,
}: {
  seed: number;
  accent: string;
  surface: string;
}) {
  return (
    <div className="grid h-full grid-cols-2 gap-2 p-4">
      {[0, 1, 2, 3].map((item) => (
        <div
          key={item}
          className={cn(
            "rounded-lg border p-2",
            item === seed % 4 ? "border-primary/40 bg-primary/5" : surface,
          )}
        >
          <div className="flex items-center gap-1.5">
            <span className={cn("size-5 rounded-full", accent)} />
            <span className="h-1 w-10 rounded bg-foreground/15" />
          </div>
          <span className="mt-2 block h-1 rounded bg-foreground/10" />
          <span className="mt-1 block h-1 w-4/5 rounded bg-foreground/10" />
        </div>
      ))}
    </div>
  );
}

function FooterPreview({ seed, accent }: { seed: number; accent: string }) {
  return (
    <div className="flex h-full items-end p-4">
      <div className="w-full rounded-lg border border-border bg-surface p-3">
        <div className="grid grid-cols-4 gap-3">
          <div>
            <span className="font-display text-[10px] font-bold">FABRIK</span>
            <span className={cn("mt-2 block h-5 w-12 rounded", accent)} />
          </div>
          {[0, 1, 2].map((item) => (
            <div key={item} className="space-y-1">
              <span className="block h-1 w-10 rounded bg-foreground/20" />
              <span className="block h-1 w-8 rounded bg-foreground/10" />
              <span className="block h-1 w-11 rounded bg-foreground/10" />
            </div>
          ))}
        </div>
        <div className="mt-3 border-t border-border pt-2 font-mono text-[7px] text-muted-foreground">
          © 2026 · {seed % 2 === 0 ? "All systems operational" : "Built for the web"}
        </div>
      </div>
    </div>
  );
}

function LoaderPreview({ seed, accent }: { seed: number; accent: string }) {
  const variant = seed % 3;
  return (
    <div className="grid h-full place-items-center">
      {variant === 0 ? (
        <div className="relative size-14 rounded-full border-4 border-border">
          <span
            className={cn(
              "absolute inset-[-4px] animate-spin rounded-full border-4 border-transparent border-t-current",
              accent,
            )}
          />
        </div>
      ) : variant === 1 ? (
        <div className="flex gap-1.5">
          {[0, 1, 2, 3].map((item) => (
            <span
              key={item}
              className={cn("size-2 rounded-full animate-pulse", accent)}
              style={{ animationDelay: `${item * 90}ms` }}
            />
          ))}
        </div>
      ) : (
        <div className="w-40 space-y-2">
          <span className="block h-3 animate-pulse rounded bg-foreground/10" />
          <span className="block h-3 w-4/5 animate-pulse rounded bg-foreground/10" />
          <span className="block h-16 animate-pulse rounded-lg bg-foreground/10" />
        </div>
      )}
    </div>
  );
}

function TablePreview({ seed, accent }: { seed: number; accent: string }) {
  return (
    <div className="flex h-full items-center p-3">
      <div className="w-full overflow-hidden rounded-lg border border-border bg-surface">
        <div className="grid grid-cols-[1.2fr_1fr_.7fr] gap-2 border-b border-border bg-surface-muted px-2 py-1.5 font-mono text-[8px] text-muted-foreground">
          <span>Name</span>
          <span>Status</span>
          <span className="text-right">Value</span>
        </div>
        {[0, 1, 2, 3].map((item) => (
          <div
            key={item}
            className="grid grid-cols-[1.2fr_1fr_.7fr] gap-2 border-b border-border px-2 py-1.5 text-[8px] last:border-0"
          >
            <span>Row {item + 1}</span>
            <span
              className={cn(
                "w-fit rounded-full px-1.5",
                item === seed % 4 ? accent : "bg-surface-muted",
              )}
            >
              Active
            </span>
            <span className="text-right font-mono">{(seed + item * 13) % 100}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function ModalPreview({
  seed,
  accent,
  surface,
}: {
  seed: number;
  accent: string;
  surface: string;
}) {
  return (
    <div className="relative grid h-full place-items-center">
      <div className="absolute inset-4 rounded-lg bg-foreground/5" />
      <div className={cn("relative w-44 rounded-xl border p-3 shadow-lg", surface)}>
        <span className="font-display text-[11px] font-semibold">
          {seed % 2 === 0 ? "Confirm action" : "Quick create"}
        </span>
        <span className="mt-2 block h-1.5 w-full rounded bg-foreground/10" />
        <span className="mt-1 block h-1.5 w-3/4 rounded bg-foreground/10" />
        <div className="mt-3 flex justify-end gap-1">
          <span className="rounded border border-border px-2 py-1 font-mono text-[7px]">
            Cancel
          </span>
          <span className={cn("rounded px-2 py-1 font-mono text-[7px]", accent)}>Confirm</span>
        </div>
      </div>
    </div>
  );
}

function TabsPreview({ seed, accent }: { seed: number; accent: string }) {
  const vertical = seed % 4 === 0;
  return (
    <div
      className={cn(
        "grid h-full place-items-center p-4",
        vertical ? "grid-cols-[80px_1fr] gap-3" : "grid-rows-[auto_1fr]",
      )}
    >
      <div
        className={cn(
          "flex gap-1 rounded-lg border border-border bg-surface p-1",
          vertical && "flex-col",
        )}
      >
        {["Preview", "Code", "Props"].map((label, item) => (
          <span
            key={label}
            className={cn(
              "rounded px-2 py-1 font-mono text-[8px]",
              item === seed % 3 ? accent : "text-muted-foreground",
            )}
          >
            {label}
          </span>
        ))}
      </div>
      <div className="mt-2 h-16 w-full rounded-lg border border-border bg-surface-muted p-2">
        <span className="block h-1.5 w-2/3 rounded bg-foreground/15" />
        <span className="mt-2 block h-1.5 w-4/5 rounded bg-foreground/10" />
      </div>
    </div>
  );
}
