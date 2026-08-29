import { createFileRoute, Link } from "@tanstack/react-router";
import { PageBody } from "@/components/layout/AppShell";
import { AssetCard } from "@/components/library/AssetCard";
import { categories, totalAssetCount } from "@/data/categories";
import { trendingAssets, newestAssets } from "@/data/components";
import { searchSuggestions } from "@/data/search";
import { useCommandPalette } from "@/lib/command-palette";
import { Icon } from "@/lib/icon";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "FABRIK — Visual library for UI components & motion" },
      {
        name: "description",
        content:
          "Browse real previews of components, sections, animations, icons and palettes. Customize, then copy Tailwind, React, HTML or Blade code.",
      },
      { property: "og:title", content: "FABRIK — Visual library for UI components & motion" },
      {
        property: "og:description",
        content: "Preview, customize and copy production-ready interface parts.",
      },
    ],
  }),
  component: Home,
});

function Home() {
  const { setOpen } = useCommandPalette();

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
          <span className="label-mono flex items-center gap-1.5 rounded-full border border-border px-2.5 py-1">
            <Icon name="Blocks" className="size-3" />
            {totalAssetCount.toLocaleString()} curated assets
          </span>

          <h1 className="mt-5 font-display text-[38px] font-semibold leading-[1.05] tracking-tight sm:text-[58px]">
            The visual library for
            <span className="block text-primary">building interfaces</span>
          </h1>

          <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-muted-foreground">
            Browse real, running previews. Tune them in the workspace. Copy Tailwind, HTML/CSS,
            React or Blade — or an implementation prompt for your own stack.
          </p>

          <button
            type="button"
            onClick={() => setOpen(true)}
            className="focus-ring mt-8 flex h-12 w-full max-w-xl items-center gap-3 rounded-lg border border-border bg-background px-4 text-left text-[14px] text-muted-foreground transition-colors hover:border-border-strong"
          >
            <Icon name="Search" className="size-4" />
            Search components, animations, icons, palettes…
            <kbd className="ml-auto rounded border border-border bg-surface-muted px-1.5 py-0.5 font-mono text-[10px]">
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
          eyebrow="Browse"
          title="Categories"
          action={{ to: "/explore", label: "Explore everything" }}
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
                    {category.count}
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
          eyebrow="Live previews"
          title="Trending this week"
          action={{ to: "/components", label: "All components" }}
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
          {trendingAssets.slice(0, 8).map((asset) => (
            <AssetCard key={asset.id} asset={asset} />
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <SectionHead
          eyebrow="Fresh"
          title="Recently added"
          action={{ to: "/explore", label: "See all" }}
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
          {newestAssets.slice(0, 4).map((asset) => (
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
}: {
  eyebrow: string;
  title: string;
  action: { to: string; label: string };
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
        <Icon name="ArrowRight" className="size-3.5" />
      </Link>
    </div>
  );
}
