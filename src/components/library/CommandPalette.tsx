import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { useCommandPalette } from "@/lib/command-palette";
import { searchAssets, searchSuggestions, type SearchHit } from "@/data/search";
import { Icon } from "@/lib/icon";
import { cn } from "@/lib/utils";
import { useLocale, type TranslationKey } from "@/lib/locale";

const groupOrder = ["Components", "Animations", "Icons", "Colors"] as const;

export function CommandPalette() {
  const { open, setOpen, query, setQuery } = useCommandPalette();
  const navigate = useNavigate();
  const [active, setActive] = useState(0);
  const { t } = useLocale();

  const hits = useMemo(() => searchAssets(query).slice(0, 24), [query]);

  useEffect(() => setActive(0), [query, open]);

  const go = (hit: SearchHit) => {
    setOpen(false);
    if (hit.params) {
      void navigate({ to: hit.to as "/components/$slug", params: hit.params as { slug: string } });
    } else {
      void navigate({ to: hit.to as "/animations" });
    }
  };

  const grouped = groupOrder
    .map((group) => ({ group, items: hits.filter((hit) => hit.group === group) }))
    .filter((entry) => entry.items.length > 0);
  const orderedHits = grouped.flatMap((entry) => entry.items);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent
        className="max-w-2xl gap-0 overflow-hidden p-0"
        onKeyDown={(event) => {
          if (event.key === "ArrowDown") {
            event.preventDefault();
            setActive((i) => Math.min(i + 1, Math.max(orderedHits.length - 1, 0)));
          } else if (event.key === "ArrowUp") {
            event.preventDefault();
            setActive((i) => Math.max(i - 1, 0));
          } else if (event.key === "Enter") {
            const hit = orderedHits[active];
            if (hit) {
              event.preventDefault();
              go(hit);
            }
          }
        }}
      >
        <DialogTitle className="sr-only">{t("search.title")}</DialogTitle>

        <div className="flex items-center gap-2 border-b border-border px-4">
          <Icon name="Search" className="size-4 text-muted-foreground" />
          <input
            autoFocus
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={t("search.placeholder")}
            className="h-12 flex-1 bg-transparent text-[14px] outline-none placeholder:text-muted-foreground"
          />
          <kbd className="rounded border border-border bg-surface-muted px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
            ESC
          </kbd>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-2">
          {!query && (
            <div className="flex flex-wrap gap-1.5 p-2">
              {searchSuggestions.map((suggestion) => (
                <button
                  key={suggestion}
                  type="button"
                  onClick={() => setQuery(suggestion)}
                  className="rounded-full border border-border px-2.5 py-1 text-[12px] text-muted-foreground hover:text-foreground"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          )}

          {grouped.length === 0 && (
            <p className="p-6 text-center text-[13px] text-muted-foreground">
              {t("search.noMatches", { query })}
            </p>
          )}

          {grouped.map(({ group, items }) => (
            <div key={group} className="pb-2">
              <p className="label-mono px-2 py-1.5">
                {t(`search.group.${group}` as TranslationKey)}
              </p>
              {items.map((hit) => {
                const index = orderedHits.indexOf(hit);
                return (
                  <button
                    key={hit.id}
                    type="button"
                    onMouseEnter={() => setActive(index)}
                    onClick={() => go(hit)}
                    className={cn(
                      "flex w-full items-center gap-3 rounded-md px-2 py-2 text-start transition-colors",
                      index === active ? "bg-surface-muted" : "hover:bg-surface-muted/60",
                    )}
                  >
                    <HitThumb hit={hit} />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[13px] font-medium">{hit.title}</span>
                      <span className="block truncate text-[11.5px] text-muted-foreground">
                        {hit.subtitle}
                      </span>
                    </span>
                    <Icon
                      name="ArrowRight"
                      className="size-3.5 text-muted-foreground rtl:rotate-180"
                    />
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}

function HitThumb({ hit }: { hit: SearchHit }) {
  if (hit.thumb.kind === "colors") {
    return (
      <span className="flex size-8 shrink-0 overflow-hidden rounded-md border border-border">
        {hit.thumb.value.map((color) => (
          <span key={color} className="flex-1" style={{ backgroundColor: color }} />
        ))}
      </span>
    );
  }
  const name = hit.thumb.kind === "icon" ? hit.thumb.value : "Component";
  return (
    <span className="grid size-8 shrink-0 place-items-center rounded-md border border-border bg-surface-muted">
      <Icon name={name} className="size-4 text-muted-foreground" />
    </span>
  );
}
