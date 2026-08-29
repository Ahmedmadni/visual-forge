import { createFileRoute, Link } from "@tanstack/react-router";
import { PageBody, PageHeader } from "@/components/layout/AppShell";
import { PreviewRenderer } from "@/components/library/PreviewRenderer";
import { componentAssets } from "@/data/components";
import { Icon } from "@/lib/icon";

export const Route = createFileRoute("/templates")({
  head: () => ({
    meta: [
      { title: "Templates & Design Systems — FABRIK" },
      {
        name: "description",
        content:
          "Full page kits assembled from library sections: SaaS landing, dashboard shell, docs site and store front.",
      },
      { property: "og:title", content: "Templates & Design Systems — FABRIK" },
      {
        property: "og:description",
        content: "Complete page kits assembled from FABRIK sections and components.",
      },
    ],
  }),
  component: Templates,
});

const templates = [
  {
    id: "tpl-saas",
    name: "SaaS Launch",
    blurb: "Spotlight hero, bento features, animated pricing and a sitemap footer.",
    parts: ["spotlight-hero", "bento-features", "animated-pricing-card"],
    tone: "Marketing",
    screens: 6,
  },
  {
    id: "tpl-console",
    name: "Operator Console",
    blurb: "Dense dashboard shell with stat tables, segmented tabs and stacked modals.",
    parts: ["dense-stat-table", "segmented-tabs", "stacked-modal"],
    tone: "Product",
    screens: 9,
  },
  {
    id: "tpl-docs",
    name: "Docs & Reference",
    blurb: "Glass navbar, sidebar navigation, code surfaces and search overlay.",
    parts: ["glass-navbar", "gradient-border-card", "process-loader-card"],
    tone: "Documentation",
    screens: 5,
  },
  {
    id: "tpl-store",
    name: "Storefront",
    blurb: "Product grid, floating dock cart, shimmer CTAs and checkout states.",
    parts: ["shimmer-button", "floating-dock", "bento-features"],
    tone: "Ecommerce",
    screens: 7,
  },
];

function Templates() {
  return (
    <PageBody>
      <PageHeader
        eyebrow="Templates"
        title="Templates & Design Systems"
        description="Pre-assembled page kits. Each template is a composition of library parts, so anything you open here is also editable on its own detail page."
      />

      <div className="grid gap-4 lg:grid-cols-2">
        {templates.map((template) => {
          const parts = template.parts
            .map((slug) => componentAssets.find((asset) => asset.slug === slug))
            .filter(Boolean);

          return (
            <article
              key={template.id}
              className="flex flex-col overflow-hidden rounded-lg border border-border bg-surface transition-all hover:border-border-strong hover:shadow-lift"
            >
              <div className="grid grid-cols-3 gap-px border-b border-border bg-border">
                {parts.map((part) => (
                  <div
                    key={part!.id}
                    className="grid h-[150px] place-items-center overflow-hidden bg-surface-muted p-3"
                  >
                    <PreviewRenderer kind={part!.preview} scale={0.72} />
                  </div>
                ))}
              </div>

              <div className="flex flex-1 flex-col gap-2 p-4">
                <div className="flex items-center justify-between gap-3">
                  <h2 className="font-display text-[16px] font-semibold tracking-tight">
                    {template.name}
                  </h2>
                  <span className="label-mono">{template.tone}</span>
                </div>
                <p className="text-[13px] leading-relaxed text-muted-foreground">
                  {template.blurb}
                </p>

                <div className="mt-auto flex flex-wrap items-center gap-2 pt-2">
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                    {template.screens} screens
                  </span>
                  <div className="ml-auto flex flex-wrap gap-1.5">
                    {parts.map((part) => (
                      <Link
                        key={part!.id}
                        to="/components/$slug"
                        params={{ slug: part!.slug }}
                        className="focus-ring flex items-center gap-1 rounded-full border border-border px-2.5 py-1 text-[12px] text-muted-foreground hover:border-border-strong hover:text-foreground"
                      >
                        {part!.name}
                        <Icon name="ArrowUpRight" className="size-3" />
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </PageBody>
  );
}
