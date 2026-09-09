import { useMemo, useState } from "react";
import type { LibraryAsset } from "@/data/types";
import { categories } from "@/data/categories";
import { frameworks, styleTraits, assetTypes } from "@/data/tags";
import { AssetCard } from "./AssetCard";
import { FilterBar, type FilterGroup } from "./FilterBar";
import { Icon } from "@/lib/icon";

const sortOptions = [
  { value: "trending", label: "Trending" },
  { value: "newest", label: "Newest" },
  { value: "popular", label: "Most saved" },
  { value: "az", label: "A–Z" },
];

export function AssetBrowser({
  assets,
  showTypeFilter = false,
  showCategoryFilter = true,
}: {
  assets: LibraryAsset[];
  showTypeFilter?: boolean;
  showCategoryFilter?: boolean;
}) {
  const [query, setQuery] = useState("");
  const [type, setType] = useState("all");
  const [category, setCategory] = useState("all");
  const [framework, setFramework] = useState("all");
  const [style, setStyle] = useState("all");
  const [sort, setSort] = useState("trending");

  const usedCategories = useMemo(() => {
    const slugs = new Set(assets.map((asset) => asset.categorySlug));
    return categories.filter((item) => slugs.has(item.slug));
  }, [assets]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = assets.filter((asset) => {
      if (type !== "all" && asset.type !== type) return false;
      if (category !== "all" && asset.categorySlug !== category) return false;
      if (framework !== "all" && !asset.frameworks.includes(framework as never)) return false;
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
      if (sort === "newest") return b.addedAt.localeCompare(a.addedAt);
      if (sort === "popular") return b.saves - a.saves;
      if (sort === "az") return a.name.localeCompare(b.name);
      return b.trendScore - a.trendScore;
    });
  }, [assets, query, type, category, framework, style, sort]);

  const groups: FilterGroup[] = [];

  if (showTypeFilter) {
    groups.push({
      id: "type",
      label: "Type",
      value: type,
      onChange: setType,
      options: [{ value: "all", label: "All" }, ...assetTypes],
    });
  }

  if (showCategoryFilter && usedCategories.length > 1) {
    groups.push({
      id: "category",
      label: "Category",
      value: category,
      onChange: setCategory,
      options: [
        { value: "all", label: "All" },
        ...usedCategories.map((item) => ({ value: item.slug, label: item.name })),
      ],
    });
  }

  groups.push(
    {
      id: "framework",
      label: "Framework",
      value: framework,
      onChange: setFramework,
      options: [{ value: "all", label: "All" }, ...frameworks],
    },
    {
      id: "style",
      label: "Style",
      value: style,
      onChange: setStyle,
      options: [{ value: "all", label: "All" }, ...styleTraits],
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
          label: "Sort",
          value: sort,
          onChange: setSort,
          options: sortOptions,
        }}
      />

      {results.length === 0 ? (
        <EmptyState />
      ) : (
        <div className="grid auto-rows-auto gap-4 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
          {results.map((asset, index) => (
            <AssetCard
              key={asset.id}
              asset={asset}
              className={index % 11 === 0 ? "lg:col-span-2" : undefined}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export function EmptyState({
  title = "No matches",
  description = "Try loosening a filter or searching a different term.",
}: {
  title?: string;
  description?: string;
}) {
  return (
    <div className="grid place-items-center gap-2 rounded-lg border border-dashed border-border bg-surface py-16 text-center">
      <Icon name="SearchX" className="size-6 text-muted-foreground" />
      <p className="font-display text-[15px] font-semibold">{title}</p>
      <p className="max-w-sm text-[13px] text-muted-foreground">{description}</p>
    </div>
  );
}
