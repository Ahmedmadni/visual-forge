import { useState } from "react";
import { Link } from "@tanstack/react-router";
import type { AssetDetail, CanonicalValues } from "@/domain/catalog/types";
import { mergeCustomizationDefaults, selectInitialVariant } from "@/domain/catalog/normalize";
import { PageBody } from "@/components/layout/AppShell";
import { PreviewCanvas } from "./PreviewCanvas";
import { CatalogPreview } from "./CatalogPreview";
import { CatalogCodePanel } from "./CatalogCodePanel";
import { CustomizePanel } from "./CustomizePanel";
import { SaveButton } from "./SaveButton";
import { Icon } from "@/lib/icon";
import type { ControlDef } from "@/data/types";
import { cn } from "@/lib/utils";

export function CatalogAssetDetail({ asset }: { asset: AssetDetail }) {
  const defaultVariant = selectInitialVariant(asset.variants);
  const [variantId, setVariantId] = useState(defaultVariant?.id ?? "");
  const variant = asset.variants.find((item) => item.id === variantId) ?? defaultVariant;
  const initial = () =>
    mergeCustomizationDefaults(asset.customizationControls, variant?.defaultValues ?? {});
  const [values, setValues] = useState<CanonicalValues>(initial);
  const controls: ControlDef[] = asset.customizationControls.map((control) => {
    const base = {
      id: control.key,
      label: control.label,
      kind: control.type === "boolean" ? ("toggle" as const) : control.type,
      defaultValue: control.defaultValue,
    };
    return {
      ...base,
      ...(control.min === null ? {} : { min: control.min }),
      ...(control.max === null ? {} : { max: control.max }),
      ...(control.step === null ? {} : { step: control.step }),
      ...(control.unit === null ? {} : { unit: control.unit }),
    };
  });
  const selectVariant = (id: string) => {
    const next = asset.variants.find((item) => item.id === id);
    if (!next) return;
    setVariantId(id);
    setValues(mergeCustomizationDefaults(asset.customizationControls, next.defaultValues));
  };
  const preview =
    asset.previewConfigs.find((config) => config.variantId === variant?.id) ??
    asset.previewConfigs.find((config) => config.isPrimary) ??
    asset.previewConfigs[0];
  return (
    <PageBody>
      <nav className="flex items-center gap-1.5 text-[12.5px] text-muted-foreground">
        <Link to="/components" className="focus-ring rounded hover:text-foreground">
          Components
        </Link>
        <Icon name="ChevronRight" className="size-3.5" />
        <span>{asset.primaryCategory?.name ?? "Components"}</span>
        <Icon name="ChevronRight" className="size-3.5" />
        <span className="text-foreground">{asset.name}</span>
      </nav>
      {asset.source === "fallback" && (
        <div
          role="status"
          className="rounded-md border border-border bg-chrome/25 px-3 py-2 text-[12px] text-muted-foreground"
        >
          Live catalog is temporarily unavailable. Showing the isolated development fallback.
        </div>
      )}
      <header className="flex flex-col gap-4 border-b border-border pb-5 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <div className="flex items-center gap-2">
            <p className="label-mono">{asset.type.name}</p>
            {asset.isAnimated && (
              <span className="flex items-center gap-1 rounded-full border border-border px-2 py-0.5 font-mono text-[10px] uppercase tracking-[.14em] text-primary">
                <Icon name="Zap" className="size-3" />
                Animated
              </span>
            )}
          </div>
          <h1 className="mt-2 font-display text-[30px] font-semibold leading-tight tracking-tight sm:text-[36px]">
            {asset.name}
          </h1>
          <p className="mt-2 text-[14px] leading-relaxed text-muted-foreground">
            {asset.description}
          </p>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {asset.tags.map((tag) => (
              <span
                key={tag.id}
                className="rounded-full border border-border px-2.5 py-1 font-mono text-[11px] text-muted-foreground"
              >
                #{tag.name}
              </span>
            ))}
          </div>
        </div>
        <SaveButton assetId={asset.id} />
      </header>
      <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_300px]">
        <div className="flex min-w-0 flex-col gap-5">
          <PreviewCanvas defaultEnvironment={asset.supportsDarkMode ? "dark" : "light"}>
            <CatalogPreview
              previewKey={preview?.previewKey ?? null}
              values={values}
              variant={variant?.slug ?? "default"}
            />
          </PreviewCanvas>
          <CatalogCodePanel
            implementations={asset.implementations}
            prompts={asset.promptTemplates}
            values={{ ...values, variant: variant?.slug ?? "" }}
          />
        </div>
        <aside className="flex flex-col gap-4">
          {asset.variants.length > 0 ? (
            <section className="rounded-lg border border-border bg-surface">
              <header className="border-b border-border bg-chrome/25 px-3 py-2">
                <span className="label-mono">Variant</span>
              </header>
              <div className="grid grid-cols-2 gap-1.5 p-3">
                {asset.variants.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => selectVariant(item.id)}
                    aria-pressed={item.id === variant?.id}
                    className={cn(
                      "focus-ring rounded-md border px-2 py-2 text-[12px]",
                      item.id === variant?.id
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border text-muted-foreground hover:text-foreground",
                    )}
                  >
                    {item.name}
                  </button>
                ))}
              </div>
            </section>
          ) : (
            <section className="rounded-lg border border-dashed border-border p-4 text-[13px] text-muted-foreground">
              No published variants are available.
            </section>
          )}
          {controls.length ? (
            <CustomizePanel
              controls={controls}
              values={values}
              onChange={(key, value) => setValues((current) => ({ ...current, [key]: value }))}
              onReset={() => setValues(initial())}
            />
          ) : (
            <section className="rounded-lg border border-dashed border-border p-4 text-[13px] text-muted-foreground">
              This asset has no customization controls.
            </section>
          )}
          <section className="rounded-lg border border-border bg-surface">
            <header className="border-b border-border bg-chrome/25 px-3 py-2">
              <span className="label-mono">Details</span>
            </header>
            <dl className="divide-y divide-border text-[12.5px]">
              <Row label="Category" value={asset.primaryCategory?.name ?? "—"} />
              <Row label="Dark mode" value={asset.supportsDarkMode ? "Yes" : "No"} />
              <Row label="RTL" value={asset.supportsRtl ? "Yes" : "No"} />
              <Row label="Reduced motion" value={asset.supportsReducedMotion ? "Yes" : "No"} />
            </dl>
          </section>
        </aside>
      </div>
    </PageBody>
  );
}
function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-3 px-3 py-2">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="font-mono text-[11px] uppercase">{value}</dd>
    </div>
  );
}
