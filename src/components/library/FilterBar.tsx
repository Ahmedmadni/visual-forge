import { Icon } from "@/lib/icon";
import { cn } from "@/lib/utils";
import { useLocale } from "@/lib/locale";

export interface FilterGroup {
  id: string;
  label: string;
  options: { value: string; label: string }[];
  value: string;
  onChange: (value: string) => void;
}

export function FilterBar({
  groups,
  query,
  onQueryChange,
  resultCount,
  sort,
}: {
  groups: FilterGroup[];
  query?: string;
  onQueryChange?: (value: string) => void;
  resultCount?: number;
  sort?: FilterGroup;
}) {
  const { locale, t } = useLocale();
  return (
    <div className="flex flex-col gap-3 rounded-lg border border-border bg-surface p-3">
      <div className="flex flex-wrap items-center gap-2">
        {onQueryChange && (
          <div className="relative min-w-[200px] flex-1">
            <Icon
              name="Search"
              className="pointer-events-none absolute start-2.5 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground"
            />
            <input
              value={query ?? ""}
              onChange={(event) => onQueryChange(event.target.value)}
              placeholder={t("filter.placeholder")}
              className="focus-ring h-9 w-full rounded-md border border-border bg-background pe-3 ps-8 text-[13px]"
            />
          </div>
        )}
        {sort && (
          <select
            value={sort.value}
            onChange={(event) => sort.onChange(event.target.value)}
            className="focus-ring h-9 rounded-md border border-border bg-background px-2 text-[13px]"
            aria-label={sort.label}
          >
            {sort.options.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        )}
        {typeof resultCount === "number" && (
          <span className="label-mono ms-auto">
            {t("filter.results", { count: resultCount.toLocaleString(locale) })}
          </span>
        )}
      </div>

      <div className="flex flex-col gap-2 border-t border-border pt-3">
        {groups.map((group) => (
          <div key={group.id} className="flex flex-wrap items-center gap-1.5">
            <span className="label-mono w-[86px] shrink-0">{group.label}</span>
            {group.options.map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => group.onChange(option.value)}
                aria-pressed={group.value === option.value}
                className={cn(
                  "focus-ring rounded-full border px-2.5 py-1 text-[12px] transition-colors",
                  group.value === option.value
                    ? "border-transparent bg-foreground text-background"
                    : "border-border text-muted-foreground hover:border-border-strong hover:text-foreground",
                )}
              >
                {option.label}
              </button>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
