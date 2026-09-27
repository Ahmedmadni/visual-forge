import { Link } from "@tanstack/react-router";
import { toast } from "sonner";
import type { CuratedPreviewKind, LibraryAsset } from "@/data/types";
import { PreviewRenderer } from "./PreviewRenderer";
import { GeneratedCatalogPreview, isGeneratedCatalogAsset } from "./GeneratedCatalogPreview";
import { SaveButton } from "./SaveButton";
import { Icon } from "@/lib/icon";
import { cn } from "@/lib/utils";
import { useLocale } from "@/lib/locale";
import { VerifiedAssetPreviewLoader } from "./VerifiedAssetPreviewLoader";
import { isVerifiedAsset } from "@/domain/catalog/verified";

export function AssetCard({ asset, className }: { asset: LibraryAsset; className?: string }) {
  const { t } = useLocale();
  const isConcept = isGeneratedCatalogAsset(asset);
  const isVerified = isVerifiedAsset(asset);
  const hasVerifiedCode =
    isVerified || (asset.code?.some((sample) => sample.framework !== "prompt") ?? false);

  const copyPrompt = async () => {
    const promptSample = asset.code?.find((sample) => sample.framework === "prompt");
    const text =
      promptSample?.code ??
      `Build a production-ready ${asset.name} (${asset.type}) component.\n\nDescription: ${asset.description}\n\nRequirements: accessible, themeable with design tokens, responsive, and matching the FABRIK visual language.`;
    if (typeof navigator === "undefined" || !navigator.clipboard) {
      toast.error(t("asset.copyUnavailable"));
      return;
    }
    try {
      await navigator.clipboard.writeText(text);
      toast.success(t("asset.promptCopied"));
    } catch {
      toast.error(t("asset.copyFailed"));
    }
  };

  return (
    <article
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-lg border border-border bg-surface transition-all hover:border-border-strong hover:shadow-lift",
        className,
      )}
    >
      <div className="absolute end-2 top-2 z-10 opacity-0 transition-opacity focus-within:opacity-100 group-hover:opacity-100">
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
          {isConcept ? (
            <GeneratedCatalogPreview asset={asset} />
          ) : isVerified ? (
            <VerifiedAssetPreviewLoader asset={asset} />
          ) : (
            <PreviewRenderer kind={asset.preview as CuratedPreviewKind} />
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

        <div className="mt-auto flex flex-wrap items-center gap-1.5 pt-1">
          <span
            className={cn(
              "rounded-full border px-2 py-0.5 font-mono text-[10px]",
              isConcept
                ? "border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300"
                : isVerified
                  ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                  : "border-border text-muted-foreground",
            )}
          >
            {isConcept ? t("asset.concept") : isVerified ? t("asset.verified") : t("asset.curated")}
          </span>

          <button
            type="button"
            onClick={(event) => {
              event.preventDefault();
              event.stopPropagation();
              void copyPrompt();
            }}
            title={t("asset.copyPrompt")}
            className="focus-ring rounded-full border border-border px-2 py-0.5 font-mono text-[10px] text-muted-foreground transition-colors hover:border-primary hover:text-primary"
          >
            {hasVerifiedCode ? t("asset.codeAvailable") : t("asset.promptOnly")}
          </button>

          {asset.animated && (
            <span className="ms-auto flex items-center gap-1 font-mono text-[10px] text-muted-foreground">
              <Icon name="Zap" className="size-3 text-primary" />
              {t("asset.animated")}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
