import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { PageBody } from "@/components/layout/AppShell";
import { PreviewCanvas } from "@/components/library/PreviewCanvas";
import {
  CustomizePanel,
  defaultValues,
  type ControlValues,
} from "@/components/library/CustomizePanel";
import { CodePanel } from "@/components/library/CodePanel";
import { LiveAsset } from "@/components/library/LiveAsset";
import { AssetCard } from "@/components/library/AssetCard";
import { SaveButton } from "@/components/library/SaveButton";
import { assetBySlug, componentAssets } from "@/data/components";
import { Icon } from "@/lib/icon";
import { getAssetDetail } from "@/domain/catalog/repository";
import { CatalogAssetDetail } from "@/components/library/CatalogAssetDetail";

export const Route = createFileRoute("/components/$slug")({
  loader: async ({ params }) => {
    if (params.slug === "magnetic-button") {
      const catalogAsset = await getAssetDetail(params.slug);
      if (!catalogAsset) throw notFound();
      return { asset: null, catalogAsset };
    }

    const asset = assetBySlug(params.slug);
    if (!asset) throw notFound();
    return { asset, catalogAsset: null };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [{ title: "Component not found — FABRIK" }, { name: "robots", content: "noindex" }],
      };
    }
    const asset = loaderData.catalogAsset ?? loaderData.asset;
    if (!asset) return { meta: [{ title: "Component not found — FABRIK" }] };
    return {
      meta: [
        { title: `${asset.name} — FABRIK` },
        { name: "description", content: asset.description },
        { property: "og:title", content: `${asset.name} — FABRIK` },
        { property: "og:description", content: asset.description },
      ],
    };
  },
  component: AssetDetail,
});

function AssetDetail() {
  const { asset, catalogAsset } = Route.useLoaderData();
  if (catalogAsset) return <CatalogAssetDetail asset={catalogAsset} />;
  if (!asset) return null;
  return <MockAssetDetail asset={asset} />;
}

function MockAssetDetail({ asset }: { asset: (typeof componentAssets)[number] }) {
  const controls = asset.controls ?? [];
  const [values, setValues] = useState<ControlValues>(() => defaultValues(controls));
  const [replayKey, setReplayKey] = useState(0);

  const related = componentAssets
    .filter((item) => item.id !== asset.id && item.categorySlug === asset.categorySlug)
    .concat(componentAssets.filter((item) => item.id !== asset.id))
    .slice(0, 4);

  return (
    <PageBody>
      <nav className="flex items-center gap-1.5 text-[12.5px] text-muted-foreground">
        <Link to="/components" className="focus-ring rounded hover:text-foreground">
          Components
        </Link>
        <Icon name="ChevronRight" className="size-3.5" />
        <span>{asset.categoryName}</span>
        <Icon name="ChevronRight" className="size-3.5" />
        <span className="text-foreground">{asset.name}</span>
      </nav>

      <header className="flex flex-col gap-4 border-b border-border pb-5 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <div className="flex items-center gap-2">
            <p className="label-mono">{asset.type}</p>
            {asset.animated && (
              <span className="flex items-center gap-1 rounded-full border border-border px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-primary">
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
                key={tag}
                className="rounded-full border border-border px-2.5 py-1 font-mono text-[11px] text-muted-foreground"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <span className="flex items-center gap-1 font-mono text-[11px] text-muted-foreground">
            <Icon name="Bookmark" className="size-3.5" />
            {asset.saves.toLocaleString()} saves
          </span>
          <SaveButton assetId={asset.id} />
        </div>
      </header>

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_300px]">
        <div className="flex flex-col gap-5">
          <PreviewCanvas
            defaultEnvironment={asset.prefersDark ? "dark" : "light"}
            onReplay={asset.animated ? () => setReplayKey((key) => key + 1) : undefined}
          >
            <LiveAsset asset={asset} values={values} replayKey={replayKey} />
          </PreviewCanvas>

          {asset.code && asset.code.length > 0 && <CodePanel samples={asset.code} />}
        </div>

        <aside className="flex flex-col gap-4">
          {controls.length > 0 ? (
            <CustomizePanel
              controls={controls}
              values={values}
              onChange={(id, value) => setValues((prev) => ({ ...prev, [id]: value }))}
              onReset={() => setValues(defaultValues(controls))}
            />
          ) : (
            <section className="rounded-lg border border-dashed border-border bg-surface p-4">
              <p className="label-mono">Customize</p>
              <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">
                This asset ships as a fixed composition — edit it directly in the copied code.
              </p>
            </section>
          )}

          <section className="rounded-lg border border-border bg-surface">
            <header className="border-b border-border bg-chrome/25 px-3 py-2">
              <span className="label-mono">Details</span>
            </header>
            <dl className="divide-y divide-border text-[12.5px]">
              <Row label="Category" value={asset.categoryName} />
              <Row label="Style" value={asset.style} />
              <Row label="Frameworks" value={asset.frameworks.join(", ")} />
              <Row label="Added" value={asset.addedAt} />
              <Row label="Trend score" value={String(asset.trendScore)} />
            </dl>
          </section>
        </aside>
      </div>

      <section className="flex flex-col gap-4">
        <div className="border-b border-border pb-3">
          <p className="label-mono">Related</p>
          <h2 className="mt-1 font-display text-[20px] font-semibold tracking-tight">
            Pairs well with
          </h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {related.map((item) => (
            <AssetCard key={item.id} asset={item} />
          ))}
        </div>
      </section>
    </PageBody>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-3 px-3 py-2">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="truncate font-mono text-[11px] uppercase">{value}</dd>
    </div>
  );
}
