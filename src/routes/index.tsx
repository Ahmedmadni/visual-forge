import { createFileRoute, Link } from "@tanstack/react-router";
import { PageBody } from "@/components/layout/AppShell";
import { AssetCard } from "@/components/library/AssetCard";
import { categories, conceptAssetCount, verifiedAssetCount } from "@/data/categories";
import { componentAssets } from "@/data/components";
import { searchSuggestions } from "@/data/search";
import { useCommandPalette } from "@/lib/command-palette";
import { useLocale } from "@/lib/locale";
import { Icon } from "@/lib/icon";
import { isVerifiedAsset } from "@/domain/catalog/verified";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "FABRIK — Visual library for UI components & motion" },
      {
        name: "description",
        content:
          "Browse real previews of components, sections, animations, icons and palettes. Concept records and curated implementations are labeled separately.",
      },
      { property: "og:title", content: "FABRIK — Visual library for UI components & motion" },
      {
        property: "og:description",
        content:
          "Preview interface concepts and curated implementations with transparent status labels.",
      },
    ],
  }),
  component: Home,
});

function Home() {
  const { setOpen } = useCommandPalette();
  const { locale, direction, t } = useLocale();
  const verifiedAssets = componentAssets.filter(isVerifiedAsset);

  return (
    <PageBody>
      <section className="relative overflow-hidden rounded-xl border border-border bg-surface px-5 py-14 sm:px-10 sm:py-20">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage:
              "linear-gradient(to right, var(--border) 1px, transparent 1px), linear-gradient(to bottom, var(--border) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
            maskImage: "radial-gradient(ellipse at 50% 0%, black, transparent 72%)",
          }}
        />

        <div className="relative mx-auto flex max-w-3xl flex-col items-center text-center">
          <div className="flex flex-wrap justify-center gap-2">
            <span
              data-catalog-count-kind="verified"
              data-catalog-count={verifiedAssetCount}
              className="label-mono flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-emerald-700 dark:text-emerald-300"
            >
              <Icon name="BadgeCheck" className="size-3" />
              {t("home.verifiedCount", { count: verifiedAssetCount.toLocaleString(locale) })}
            </span>
            <span
              data-catalog-count-kind="concept"
              data-catalog-count={conceptAssetCount}
              className="label-mono flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-1 text-amber-700 dark:text-amber-300"
            >
              <Icon name="Lightbulb" className="size-3" />
              {t("home.conceptCount", { count: conceptAssetCount.toLocaleString(locale) })}
            </span>
          </div>

          <h1 className="mt-5 font-display text-[38px] font-semibold leading-[1.05] tracking-tight sm:text-[58px]">
            {t("home.titleLine1")}
            <span className="block text-primary">{t("home.titleLine2")}</span>
          </h1>

          <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-muted-foreground">
            {t("home.description")}
          </p>

          <button
            type="button"
            onClick={() => setOpen(true)}
            className="focus-ring mt-8 flex h-12 w-full max-w-xl items-center gap-3 rounded-lg border border-border bg-background px-4 text-start text-[14px] text-muted-foreground transition-colors hover:border-border-strong"
          >
            <Icon name="Search" className="size-4" />
            {t("home.search")}
            <kbd className="ms-auto rounded border border-border bg-surface-muted px-1.5 py-0.5 font-mono text-[10px]">
              ⌘K
            </kbd>
          </button>

          <div className="mt-4 flex flex-wrap justify-center gap-1.5">
            {searchSuggestions.map((suggestion) => (
              <button
                key={suggestion}
                type="button"
                onClick={() => setOpen(true)}
                className="focus-ring rounded-full border border-border px-3 py-1.5 text-[12.5px] text-muted-foreground transition-colors hover:border-border-strong hover:text-foreground"
              >
                {suggestion}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <SectionHead
          eyebrow={t("home.browse")}
          title={t("home.categories")}
          action={{ to: "/explore", label: t("home.exploreEverything") }}
          direction={direction}
        />
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
          {categories.map((category) => (
            <Link
              key={category.id}
              to="/components"
              className="focus-ring group flex items-start gap-3 rounded-lg border border-border bg-surface p-3.5 transition-all hover:border-border-strong hover:shadow-lift"
            >
              <span className="grid size-9 shrink-0 place-items-center rounded-md border border-border bg-surface-muted text-muted-foreground transition-colors group-hover:text-primary">
                <Icon name={category.icon} className="size-4" />
              </span>
              <span className="min-w-0">
                <span className="flex items-center gap-2">
                  <span className="font-display text-[14px] font-semibold tracking-tight">
                    {category.name}
                  </span>
                  <span className="font-mono text-[10px] text-muted-foreground">
                    {category.count.toLocaleString(locale)}
                  </span>
                </span>
                <span className="mt-0.5 block truncate text-[12.5px] text-muted-foreground">
                  {category.blurb}
                </span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <SectionHead
          eyebrow={t("home.curatedEyebrow")}
          title={t("home.curatedTitle")}
          action={{ to: "/components", label: t("home.allComponents") }}
          direction={direction}
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
          {verifiedAssets.slice(0, 8).map((asset) => (
            <AssetCard key={asset.id} asset={asset} />
          ))}
        </div>
      </section>
    </PageBody>
  );
}

function SectionHead({
  eyebrow,
  title,
  action,
  direction,
}: {
  eyebrow: string;
  title: string;
  action: { to: string; label: string };
  direction: "ltr" | "rtl";
}) {
  return (
    <div className="flex items-end justify-between gap-4 border-b border-border pb-3">
      <div>
        <p className="label-mono">{eyebrow}</p>
        <h2 className="mt-1 font-display text-[20px] font-semibold tracking-tight">{title}</h2>
      </div>
      <Link
        to={action.to}
        className="focus-ring flex shrink-0 items-center gap-1 rounded-md text-[13px] text-muted-foreground hover:text-foreground"
      >
        {action.label}
        <Icon name={direction === "rtl" ? "ArrowLeft" : "ArrowRight"} className="size-3.5" />
      </Link>
    </div>
  );
}
