import { Link } from "@tanstack/react-router";
import type { LibraryAsset } from "@/data/types";
import { PreviewRenderer } from "./PreviewRenderer";
import { GeneratedCatalogPreview, isGeneratedCatalogAsset } from "./GeneratedCatalogPreview";
import { SaveButton } from "./SaveButton";
import { Icon } from "@/lib/icon";
import { cn } from "@/lib/utils";
import { useLocale } from "@/lib/locale";

export function AssetCard({ asset, className }: { asset: LibraryAsset; className?: string }) {
  const { locale, t } = useLocale();
  return (
    <article
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-lg border border-border bg-surface transition-all hover:border-border-strong hover:shadow-lift",
        className,
      )}
    >
      <div className="absolute right-2 top-2 z-10 opacity-0 transition-opacity focus-within:opacity-100 group-hover:opacity-100">
        <SaveButton assetId={asset.id} />
      </div>

      <Link
        to="/components/$slug"
        params={{ slug: asset.slug }}
        className="focus-ring block"
        aria-label={t("asset.open", { name: asset.name })}
      >
        <div
          className={cn(
            "grid h-[190px] place-items-center overflow-hidden border-b border-border p-4",
            asset.prefersDark ? "bg-foreground/95" : "bg-surface-muted",
          )}
        >
          {isGeneratedCatalogAsset(asset) ? (
            <GeneratedCatalogPreview asset={asset} />
          ) : (
            <PreviewRenderer kind={asset.preview} />
          )}
        </div>
      </Link>

      <div className="flex flex-1 flex-col gap-2 p-3">
        <div className="flex items-start justify-between gap-2">
          <Link
            to="/components/$slug"
            params={{ slug: asset.slug }}
            className="font-display text-[14px] font-semibold tracking-tight hover:text-primary"
          >
            {asset.name}
          </Link>
          <span className="label-mono shrink-0 pt-0.5">{asset.type}</span>
        </div>

        <p className="line-clamp-2 text-[12.5px] leading-relaxed text-muted-foreground">
          {asset.description}
        </p>

        <div className="mt-auto flex items-center justify-between gap-2 pt-1">
          <div className="flex flex-wrap gap-1">
            {asset.frameworks.slice(0, 3).map((framework) => (
              <span
                key={framework}
                className="rounded border border-border px-1.5 py-0.5 font-mono text-[10px] uppercase text-muted-foreground"
              >
                {framework}
              </span>
            ))}
          </div>
          <span className="flex items-center gap-1 font-mono text-[10px] text-muted-foreground">
            {asset.animated && <Icon name="Zap" className="size-3 text-primary" />}
            <Icon name="Bookmark" className="size-3" />
            {asset.saves.toLocaleString(locale)}
          </span>
        </div>
      </div>
    </article>
  );
}
