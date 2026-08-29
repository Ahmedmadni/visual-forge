import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import { collectionPresets } from "@/data/palettes";

export interface Collection {
  id: string;
  name: string;
  itemIds: string[];
}

interface CollectionsContextValue {
  collections: Collection[];
  savedIds: string[];
  isSaved: (assetId: string) => boolean;
  toggleInCollection: (collectionId: string, assetId: string) => void;
  createCollection: (name: string, assetId?: string) => void;
  collectionsForAsset: (assetId: string) => Collection[];
}

const CollectionsContext = createContext<CollectionsContextValue | null>(null);

export function CollectionsProvider({ children }: { children: ReactNode }) {
  const [collections, setCollections] = useState<Collection[]>(() =>
    collectionPresets.map((name, index) => ({
      id: `col-${index}`,
      name,
      itemIds: [],
    })),
  );

  const toggleInCollection = useCallback((collectionId: string, assetId: string) => {
    setCollections((prev) =>
      prev.map((collection) =>
        collection.id === collectionId
          ? {
              ...collection,
              itemIds: collection.itemIds.includes(assetId)
                ? collection.itemIds.filter((id) => id !== assetId)
                : [...collection.itemIds, assetId],
            }
          : collection,
      ),
    );
  }, []);

  const createCollection = useCallback((name: string, assetId?: string) => {
    setCollections((prev) => [
      ...prev,
      { id: `col-${prev.length}-${Date.now()}`, name, itemIds: assetId ? [assetId] : [] },
    ]);
  }, []);

  const value = useMemo<CollectionsContextValue>(() => {
    const savedIds = Array.from(new Set(collections.flatMap((c) => c.itemIds)));
    return {
      collections,
      savedIds,
      isSaved: (assetId) => savedIds.includes(assetId),
      toggleInCollection,
      createCollection,
      collectionsForAsset: (assetId) => collections.filter((c) => c.itemIds.includes(assetId)),
    };
  }, [collections, toggleInCollection, createCollection]);

  return <CollectionsContext.Provider value={value}>{children}</CollectionsContext.Provider>;
}

export function useCollections() {
  const ctx = useContext(CollectionsContext);
  if (!ctx) throw new Error("useCollections must be used inside CollectionsProvider");
  return ctx;
}
