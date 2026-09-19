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
import { VerifiedCodePanel } from "@/components/library/VerifiedCodePanel";
import { LiveAsset } from "@/components/library/LiveAsset";
import { AssetCard } from "@/components/library/AssetCard";
import { SaveButton } from "@/components/library/SaveButton";
import { isGeneratedCatalogAsset } from "@/components/library/GeneratedCatalogPreview";
import { assetBySlug, componentAssets } from "@/data/components";
import { Icon } from "@/lib/icon";
import { useLocale } from "@/lib/locale";
import { getAssetDetail } from "@/domain/catalog/repository";
import { CatalogAssetDetail } from "@/components/library/CatalogAssetDetail";
import { isVerifiedAsset } from "@/domain/catalog/verified";

export const Route = createFileRoute("/components/$slug")({
  loader: async ({ params }) => {
    const catalogAsset = await getAssetDetail(params.slug);
    if (catalogAsset) return { asset: null, catalogAsset };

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
  const { direction, t } = useLocale();
  const isConcept = isGeneratedCatalogAsset(asset);
  const isVerified = isVerifiedAsset(asset);
  const verifiedFrameworks = isConcept ? [] : asset.frameworks;
  const promptTargets = isConcept ? asset.frameworks : [];
  const hasVerifiedCode =
    isVerified || (asset.code?.some((sample) => sample.framework !== "prompt") ?? false);

  const related = componentAssets
    .filter((item) => item.id !== asset.id && item.categorySlug === asset.categorySlug)
    .concat(componentAssets.filter((item) => item.id !== asset.id))
    .slice(0, 4);

  return (
    <PageBody>
      <nav className="flex items-center gap-1.5 text-[12.5px] text-muted-foreground">
        <Link to="/components" className="focus-ring rounded hover:text-foreground">
          {asset.type === "section" ? t("nav.sections") : t("nav.components")}
        </Link>
        <Icon name={direction === "rtl" ? "ChevronLeft" : "ChevronRight"} className="size-3.5" />
        <span>{asset.categoryName}</span>
        <Icon name={direction === "rtl" ? "ChevronLeft" : "ChevronRight"} className="size-3.5" />
        <span className="text-foreground">{asset.name}</span>
      </nav>

      <header className="flex flex-col gap-4 border-b border-border pb-5 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <div className="flex flex-wrap items-center gap-2">
            <p className="label-mono">{asset.type}</p>
            <span className="rounded-full border border-border px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
              {isConcept
                ? t("asset.concept")
                : isVerified
                  ? t("asset.verified")
                  : t("asset.curated")}
            </span>
            <span className="rounded-full border border-border px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
              {hasVerifiedCode ? t("asset.codeAvailable") : t("asset.promptOnly")}
            </span>
            {asset.animated && (
              <span className="flex items-center gap-1 rounded-full border border-border px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-primary">
                <Icon name="Zap" className="size-3" />
                {t("asset.animated")}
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
          <SaveButton assetId={asset.id} />
        </div>
      </header>

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_300px]">
        <div className="min-w-0 max-w-full flex flex-col gap-5">
          <PreviewCanvas
            defaultEnvironment={asset.prefersDark ? "dark" : "light"}
            onReplay={asset.animated ? () => setReplayKey((key) => key + 1) : undefined}
          >
            <LiveAsset asset={asset} values={values} replayKey={replayKey} />
          </PreviewCanvas>

          {isVerified ? (
            <VerifiedCodePanel asset={asset} />
          ) : (
            asset.code && asset.code.length > 0 && <CodePanel samples={asset.code} />
          )}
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
              <p className="label-mono">{t("asset.customize")}</p>
              <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">
                {t("asset.fixedComposition")}
              </p>
            </section>
          )}

          <section className="rounded-lg border border-border bg-surface">
            <header className="border-b border-border bg-chrome/25 px-3 py-2">
              <span className="label-mono">{t("asset.details")}</span>
            </header>
            <dl className="divide-y divide-border text-[12.5px]">
              <Row label={t("asset.category")} value={asset.categoryName} />
              <Row label={t("asset.style")} value={asset.style} />
              <Row
                label={t("asset.implementation")}
                value={hasVerifiedCode ? t("asset.codeAvailable") : t("asset.promptOnly")}
              />
              <Row
                label={t("asset.frameworks")}
                value={
                  verifiedFrameworks.length > 0
                    ? verifiedFrameworks.join(", ")
                    : t("asset.noVerifiedFrameworks")
                }
              />
              {promptTargets.length > 0 && (
                <Row label={t("asset.promptTargets")} value={promptTargets.join(", ")} />
              )}
              {isVerified && (
                <>
                  <Row
                    label={t("asset.origin")}
                    value={
                      asset.verification.origin === "oss-adapted"
                        ? t("asset.originAdapted")
                        : t("asset.originOriginal")
                    }
                  />
                  <Row label={t("asset.license")} value={asset.verification.license.name} />
                  <Row
                    label={t("asset.provenance")}
                    value={
                      asset.verification.source
                        ? `${asset.verification.source.repositoryUrl.replace("https://github.com/", "")} @ ${asset.verification.source.revision.slice(0, 7)}`
                        : asset.verification.functionalFamily
                    }
                  />
                </>
              )}
            </dl>
          </section>
        </aside>
      </div>

      <section className="flex flex-col gap-4">
        <div className="border-b border-border pb-3">
          <p className="label-mono">{t("asset.related")}</p>
          <h2 className="mt-1 font-display text-[20px] font-semibold tracking-tight">
            {t("asset.pairsWell")}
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
      <dd className="truncate text-end font-mono text-[11px]">{value}</dd>
    </div>
  );
}
