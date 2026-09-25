import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { toast } from "sonner";
import { PageBody, PageHeader } from "@/components/layout/AppShell";
import { EmptyState } from "@/components/library/AssetBrowser";
import { FilterBar } from "@/components/library/FilterBar";
import { iconAssets, iconFilters, type IconFilter } from "@/data/icons";
import type { IconAsset } from "@/data/types";
import { Icon } from "@/lib/icon";
import { useLocale } from "@/lib/locale";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/icons")({
  head: () => ({
    meta: [
      { title: "Animated Icons — FABRIK" },
      {
        name: "description",
        content:
          "Browse the current static and animated icon records and copy their JSX icon names.",
      },
      { property: "og:title", content: "Animated Icons — FABRIK" },
      {
        property: "og:description",
        content: "Static and animated icon records with copyable JSX names.",
      },
       { property: "og:type", content: "website" },
       { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Icons,
});

const motionClass: Record<IconAsset["motion"], string> = {
  spin: "group-hover:animate-[spin_1.2s_linear_infinite]",
  pulse: "group-hover:animate-[pulse_1s_ease-in-out_infinite]",
  bounce: "group-hover:-translate-y-1 group-hover:scale-110",
  draw: "group-hover:scale-110 group-hover:rotate-3",
  morph: "group-hover:translate-x-1 group-hover:scale-105",
  none: "",
};

function Icons() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<IconFilter>("all");
  const { t } = useLocale();

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return iconAssets.filter((asset) => {
      if (filter === "static" && asset.animated) return false;
      if (filter === "animated" && !asset.animated) return false;
      if (filter === "outline" && asset.variant !== "outline") return false;
      if (filter === "filled" && asset.variant !== "filled") return false;
      if (q && ![asset.name, asset.motion, ...asset.tags].join(" ").toLowerCase().includes(q))
        return false;
      return true;
    });
  }, [query, filter]);

  const copy = async (asset: IconAsset) => {
    try {
      await navigator.clipboard.writeText(`<${asset.icon} className="size-8" />`);
      toast.success(t("icons.copySuccess", { name: asset.name }));
    } catch {
      toast.error(t("icons.copyFailed"));
    }
  };

  return (
    <PageBody>
      <PageHeader
        eyebrow={t("icons.eyebrow")}
        title={t("icons.title")}
        description={t("icons.description")}
      />

      <FilterBar
        query={query}
        onQueryChange={setQuery}
        resultCount={results.length}
        groups={[
          {
            id: "variant",
            label: t("icons.set"),
            value: filter,
            onChange: (value) => setFilter(value as IconFilter),
            options: iconFilters.map((item) => ({ value: item.value, label: item.label })),
          },
        ]}
      />

      {results.length === 0 ? (
        <EmptyState title={t("icons.noMatches")} description={t("icons.noMatchesDescription")} />
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-6">
          {results.map((asset) => (
            <button
              key={asset.id}
              type="button"
              onClick={() => copy(asset)}
              className="panel focus-ring group flex min-h-44 flex-col items-center justify-center gap-4 px-3 py-7 transition-colors hover:border-foreground/25"
            >
              <span className="grid size-20 place-items-center rounded-2xl bg-surface-muted text-foreground transition-colors group-hover:bg-primary/10 group-hover:text-primary">
                <Icon
                  name={asset.icon}
                  className={cn(
                    "size-12 transition-transform duration-300",
                    asset.variant === "filled" ? "fill-current/15" : "",
                    asset.animated ? motionClass[asset.motion] : "",
                  )}
                  strokeWidth={1.7}
                />
              </span>
              <span className="text-[13px] font-medium">{asset.name}</span>
              <span className="label-mono">{asset.animated ? asset.motion : asset.variant}</span>
            </button>
          ))}
        </div>
      )}
    </PageBody>
  );
}
