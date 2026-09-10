import { useState } from "react";
import { Icon } from "@/lib/icon";
import { useCollections } from "@/lib/collections";
import { cn } from "@/lib/utils";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { useLocale } from "@/lib/locale";

export function SaveButton({
  assetId,
  className,
  variant = "icon",
}: {
  assetId: string;
  className?: string;
  variant?: "icon" | "full";
}) {
  const { collections, isSaved, toggleInCollection, createCollection } = useCollections();
  const [name, setName] = useState("");
  const saved = isSaved(assetId);
  const { t } = useLocale();

  return (
    <Popover>
      <PopoverTrigger asChild>
        <button
          type="button"
          aria-label={saved ? t("save.saved") : t("save.save")}
          className={cn(
            "focus-ring inline-flex items-center gap-1.5 rounded-md border border-border bg-surface/90 text-[12px] backdrop-blur transition-colors hover:border-border-strong",
            variant === "icon" ? "size-8 justify-center" : "px-2.5 py-1.5",
            saved ? "text-primary" : "text-muted-foreground hover:text-foreground",
            className,
          )}
        >
          <Icon name="Bookmark" className={cn("size-3.5", saved && "fill-current")} />
          {variant === "full" && <span>{saved ? t("save.saved") : t("save.save")}</span>}
        </button>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-60 p-2">
        <p className="label-mono px-1 pb-2">{t("save.toCollection")}</p>
        <div className="grid gap-0.5">
          {collections.map((collection) => {
            const inside = collection.itemIds.includes(assetId);
            return (
              <button
                key={collection.id}
                type="button"
                onClick={() => toggleInCollection(collection.id, assetId)}
                className="flex items-center justify-between rounded-md px-2 py-1.5 text-[13px] transition-colors hover:bg-surface-muted"
              >
                <span className="truncate">{collection.name}</span>
                {inside ? (
                  <Icon name="Check" className="size-3.5 text-primary" />
                ) : (
                  <span className="font-mono text-[10px] text-muted-foreground">
                    {collection.itemIds.length}
                  </span>
                )}
              </button>
            );
          })}
        </div>
        <form
          className="mt-2 flex gap-1 border-t border-border pt-2"
          onSubmit={(event) => {
            event.preventDefault();
            if (!name.trim()) return;
            createCollection(name.trim(), assetId);
            setName("");
          }}
        >
          <input
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder={t("save.newCollection")}
            className="focus-ring min-w-0 flex-1 rounded-md border border-border bg-background px-2 py-1.5 text-[12px]"
          />
          <button
            type="submit"
            className="focus-ring grid size-8 shrink-0 place-items-center rounded-md bg-foreground text-background"
            aria-label={t("save.createCollection")}
          >
            <Icon name="Plus" className="size-3.5" />
          </button>
        </form>
      </PopoverContent>
    </Popover>
  );
}
