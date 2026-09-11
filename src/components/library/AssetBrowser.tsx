import { useEffect, useMemo, useState } from "react";
import type { LibraryAsset } from "@/data/types";
import { categories } from "@/data/categories";
import { frameworks, styleTraits, assetTypes } from "@/data/tags";
import { AssetCard } from "./AssetCard";
import { FilterBar, type FilterGroup } from "./FilterBar";
import { isGeneratedCatalogAsset } from "./GeneratedCatalogPreview";
import { Icon } from "@/lib/icon";
import { useLocale } from "@/lib/locale";

const INITIAL_VISIBLE_COUNT = 60;
const LOAD_MORE_COUNT = 60;

export function AssetBrowser({
  assets,
  showTypeFilter = false,
  showCategoryFilter = true,
}: {
  assets: LibraryAsset[];
  showTypeFilter?: boolean;
  showCategoryFilter?: boolean;
}) {
  const { locale, t } = useLocale();
  const [query, setQuery] = useState("");
  const [type, setType] = useState("all");
  const [category, setCategory] = useState("all");
  const [framework, setFramework] = useState("all");
  const [style, setStyle] = useState("all");
  const [sort, setSort] = useState("az");
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE_COUNT);

  const usedCategories = useMemo(() => {
    const slugs = new Set(assets.map((asset) => asset.categorySlug));
    return categories.filter((item) => slugs.has(item.slug));
  }, [assets]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = assets.filter((asset) => {
      if (type !== "all" && asset.type !== type) return false;
      if (category !== "all" && asset.categorySlug !== category) return false;

      // Generated concept records currently ship with prompts, not verified framework code.
      // Do not let a framework filter imply implementation coverage that does not exist.
      const verifiedFrameworks = isGeneratedCatalogAsset(asset) ? [] : asset.frameworks;
      if (framework !== "all" && !verifiedFrameworks.includes(framework as never)) return false;

      if (style !== "all" && asset.style !== style) return false;
      if (
        q &&
        ![asset.name, asset.description, asset.categoryName, ...asset.tags, ...asset.frameworks]
          .join(" ")
          .toLowerCase()
          .includes(q)
      )
        return false;
      return true;
    });

    return [...filtered].sort((a, b) => {
      const comparison = a.name.localeCompare(b.name, locale);
      return sort === "za" ? -comparison : comparison;
    });
  }, [assets, query, type, category, framework, style, sort, locale]);

  useEffect(() => {
    setVisibleCount(INITIAL_VISIBLE_COUNT);
  }, [query, type, category, framework, style, sort]);

  const visibleResults = results.slice(0, visibleCount);
  const remaining = Math.max(results.length - visibleResults.length, 0);

  const groups: FilterGroup[] = [];

  if (showTypeFilter) {
    groups.push({
      id: "type",
      label: t("filter.type"),
      value: type,
      onChange: setType,
      options: [{ value: "all", label: t("filter.all") }, ...assetTypes],
    });
  }

  if (showCategoryFilter && usedCategories.length > 1) {
    groups.push({
      id: "category",
      label: t("filter.category"),
      value: category,
      onChange: setCategory,
      options: [
        { value: "all", label: t("filter.all") },
        ...usedCategories.map((item) => ({ value: item.slug, label: item.name })),
      ],
    });
  }

  groups.push(
    {
      id: "framework",
      label: t("filter.framework"),
      value: framework,
      onChange: setFramework,
      options: [{ value: "all", label: t("filter.all") }, ...frameworks],
    },
    {
      id: "style",
      label: t("filter.style"),
      value: style,
      onChange: setStyle,
      options: [{ value: "all", label: t("filter.all") }, ...styleTraits],
    },
  );

  return (
    <div className="flex flex-col gap-5">
      <FilterBar
        groups={groups}
        query={query}
        onQueryChange={setQuery}
        resultCount={results.length}
        sort={{
          id: "sort",
          label: t("filter.sort"),
          value: sort,
          onChange: setSort,
          options: [
            { value: "az", label: t("sort.az") },
            { value: "za", label: t("sort.za") },
          ],
        }}
      />

      {results.length === 0 ? (
        <EmptyState />
      ) : (
        <>
          <div className="grid auto-rows-auto gap-4 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
            {visibleResults.map((asset, index) => (
              <AssetCard
                key={asset.id}
                asset={asset}
                className={index % 11 === 0 ? "lg:col-span-2" : ""}
              />
            ))}
          </div>

          {remaining > 0 && (
            <div className="flex flex-col items-center gap-2 border-t border-border pt-5">
              <p className="font-mono text-[11px] text-muted-foreground">
                {t("browser.showing", {
                  visible: visibleResults.length.toLocaleString(locale),
                  total: results.length.toLocaleString(locale),
                })}
              </p>
              <button
                type="button"
                onClick={() => setVisibleCount((current) => current + LOAD_MORE_COUNT)}
                className="focus-ring inline-flex items-center gap-2 rounded-md border border-border bg-surface px-4 py-2 text-[13px] font-medium transition-colors hover:border-border-strong hover:bg-surface-muted"
              >
                {t("browser.loadMore", {
                  count: Math.min(LOAD_MORE_COUNT, remaining).toLocaleString(locale),
                })}
                <Icon name="ChevronDown" className="size-3.5" />
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export function EmptyState({
  title,
  description,
}: {
  title?: string;
  description?: string;
}) {
  const { t } = useLocale();
  return (
    <div className="grid place-items-center gap-2 rounded-lg border border-dashed border-border bg-surface py-16 text-center">
      <Icon name="SearchX" className="size-6 text-muted-foreground" />
      <p className="font-display text-[15px] font-semibold">{title ?? t("empty.title")}</p>
      <p className="max-w-sm text-[13px] text-muted-foreground">
        {description ?? t("empty.description")}
      </p>
    </div>
  );
}
