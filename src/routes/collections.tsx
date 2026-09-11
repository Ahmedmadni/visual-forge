import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { PageBody, PageHeader } from "@/components/layout/AppShell";
import { AssetCard } from "@/components/library/AssetCard";
import { EmptyState } from "@/components/library/AssetBrowser";
import { componentAssets } from "@/data/components";
import { animationAssets } from "@/data/animations";
import { iconAssets } from "@/data/icons";
import { palettes } from "@/data/palettes";
import { fontPairings } from "@/data/typography";
import { useCollections } from "@/lib/collections";
import { useLocale, type TranslationKey } from "@/lib/locale";
import { Icon } from "@/lib/icon";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/collections")({
  head: () => ({
    meta: [
      { title: "Collections — Saved Assets — FABRIK" },
      {
        name: "description",
        content:
          "Your locally saved components, animations, icons, palettes and type pairings, grouped into browser collections.",
      },
      { property: "og:title", content: "Collections — FABRIK" },
      {
        property: "og:description",
        content: "Assets saved in the current browser collection state.",
      },
    ],
  }),
  component: Collections,
});

type OtherLabelKey =
  | "collections.label.animation"
  | "collections.label.icon"
  | "collections.label.palette"
  | "collections.label.typePairing";

type ResolvedItem =
  | { kind: "component"; id: string; asset: (typeof componentAssets)[number] }
  | {
      kind: "other";
      id: string;
      name: string;
      labelKey: OtherLabelKey;
      icon: string;
      swatches?: string[];
    };

function resolve(id: string): ResolvedItem | null {
  const component = componentAssets.find((asset) => asset.id === id);
  if (component) return { kind: "component", id, asset: component };

  const animation = animationAssets.find((asset) => asset.id === id);
  if (animation)
    return {
      kind: "other",
      id,
      name: animation.name,
      labelKey: "collections.label.animation",
      icon: "Wand2",
    };

  const icon = iconAssets.find((asset) => asset.id === id);
  if (icon)
    return {
      kind: "other",
      id,
      name: icon.name,
      labelKey: "collections.label.icon",
      icon: icon.icon,
    };

  const palette = palettes.find((asset) => asset.id === id);
  if (palette)
    return {
      kind: "other",
      id,
      name: palette.name,
      labelKey: "collections.label.palette",
      icon: "Swatch",
      swatches: palette.colors,
    };

  const pairing = fontPairings.find((asset) => asset.id === id);
  if (pairing)
    return {
      kind: "other",
      id,
      name: pairing.name,
      labelKey: "collections.label.typePairing",
      icon: "Type",
    };

  return null;
}

function Collections() {
  const { collections, savedIds, createCollection, toggleInCollection } = useCollections();
  const { locale, t } = useLocale();
  const [activeId, setActiveId] = useState("all");
  const [newName, setNewName] = useState("");

  const active = collections.find((collection) => collection.id === activeId);
  const ids = active ? active.itemIds : savedIds;
  const items = ids.map(resolve).filter((item): item is ResolvedItem => item !== null);

  return (
    <PageBody>
      <PageHeader
        eyebrow={t("collections.eyebrow")}
        title={t("collections.title")}
        description={t("collections.description")}
        actions={
          <form
            onSubmit={(event) => {
              event.preventDefault();
              if (!newName.trim()) return;
              createCollection(newName.trim());
              setNewName("");
            }}
            className="flex gap-2"
          >
            <input
              value={newName}
              onChange={(event) => setNewName(event.target.value)}
              placeholder={t("collections.newName")}
              className="focus-ring w-44 rounded-md border border-border bg-surface px-3 py-2 text-[13px]"
            />
            <button
              type="submit"
              className="focus-ring inline-flex items-center gap-1.5 rounded-md bg-foreground px-3 py-2 text-[13px] font-medium text-background transition-opacity hover:opacity-90"
            >
              <Icon name="Plus" className="size-4" />
              {t("collections.create")}
            </button>
          </form>
        }
      />

      <div className="flex flex-wrap gap-2">
        <Chip
          active={activeId === "all"}
          onClick={() => setActiveId("all")}
          label={t("collections.allSaved")}
          count={savedIds.length.toLocaleString(locale)}
        />
        {collections.map((collection) => (
          <Chip
            key={collection.id}
            active={activeId === collection.id}
            onClick={() => setActiveId(collection.id)}
            label={collection.name}
            count={collection.itemIds.length.toLocaleString(locale)}
          />
        ))}
      </div>

      {items.length === 0 ? (
        <div className="flex flex-col items-center gap-4">
          <EmptyState
            title={t("collections.emptyTitle")}
            description={t("collections.emptyDescription")}
          />
          <Link
            to="/explore"
            className="focus-ring inline-flex items-center gap-1.5 rounded-md border border-border px-3.5 py-2 text-[13px] font-medium transition-colors hover:bg-surface-muted"
          >
            <Icon name="Compass" className="size-4" />
            {t("collections.browse")}
          </Link>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {items.map((item) =>
            item.kind === "component" ? (
              <AssetCard key={item.id} asset={item.asset} />
            ) : (
              <article key={item.id} className="panel flex items-center gap-3 p-4">
                {item.swatches ? (
                  <span className="flex h-10 w-14 overflow-hidden rounded border border-border">
                    {item.swatches.map((color) => (
                      <span key={color} className="flex-1" style={{ backgroundColor: color }} />
                    ))}
                  </span>
                ) : (
                  <span className="grid size-10 place-items-center rounded border border-border bg-surface-muted">
                    <Icon name={item.icon} className="size-4.5" />
                  </span>
                )}
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[14px] font-medium">{item.name}</p>
                  <p className="label-mono mt-0.5">{t(item.labelKey as TranslationKey)}</p>
                </div>
                {active && (
                  <button
                    type="button"
                    aria-label={t("collections.remove")}
                    onClick={() => toggleInCollection(active.id, item.id)}
                    className="focus-ring grid size-8 place-items-center rounded-md text-muted-foreground transition-colors hover:bg-surface-muted hover:text-foreground"
                  >
                    <Icon name="X" className="size-4" />
                  </button>
                )}
              </article>
            ),
          )}
        </div>
      )}
    </PageBody>
  );
}

function Chip({
  active,
  onClick,
  label,
  count,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
  count: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "focus-ring inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[12.5px] transition-colors",
        active
          ? "border-foreground/40 bg-surface-muted font-medium"
          : "border-border text-muted-foreground hover:bg-surface-muted hover:text-foreground",
      )}
    >
      {label}
      <span className="font-mono text-[11px] opacity-70">{count}</span>
    </button>
  );
}
