import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { toast } from "sonner";
import { useLocale } from "@/lib/locale";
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
const STORAGE_KEY = "fabrik-collections-v1";

function validCollections(value: unknown): value is Collection[] {
  return (
    Array.isArray(value) &&
    value.every(
      (item) =>
        item &&
        typeof item.id === "string" &&
        typeof item.name === "string" &&
        Array.isArray(item.itemIds) &&
        item.itemIds.every((id: unknown) => typeof id === "string"),
    )
  );
}

export function CollectionsProvider({ children }: { children: ReactNode }) {
  const { t } = useLocale();
  const [collections, setCollections] = useState<Collection[]>(() =>
    collectionPresets.map((name, index) => ({
      id: `col-${index}`,
      name,
      itemIds: [],
    })),
  );

  const current = useRef(collections);
  const restored = useRef(false);

  // The server and initial client render use the same presets. Restore once
  // after hydration, or before the first user mutation if it arrives earlier.
  const restore = useCallback(() => {
    if (restored.current || typeof window === "undefined") return current.current;
    restored.current = true;
    try {
      const raw = window.sessionStorage.getItem(STORAGE_KEY);
      const stored: unknown = raw ? JSON.parse(raw) : null;
      if (validCollections(stored)) current.current = stored;
    } catch {
      // An unavailable or damaged session store must not break browsing.
    }
    return current.current;
  }, []);

  useEffect(() => {
    setCollections(restore());
  }, [restore]);

  // Persist at the user's mutation, not on a delayed effect that could be
  // interrupted by a refresh. Session storage honors the advertised scope.
  const update = useCallback(
    (change: (previous: Collection[]) => Collection[]) => {
      const next = change(restore());
      current.current = next;
      setCollections(next);
      try {
        window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        toast.error(t("collections.storageUnavailable"));
      }
    },
    [restore, t],
  );

  const toggleInCollection = useCallback(
    (collectionId: string, assetId: string) => {
      update((prev) =>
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
    },
    [update],
  );

  const createCollection = useCallback(
    (name: string, assetId?: string) => {
      update((prev) => [
        ...prev,
        { id: `col-${prev.length}-${Date.now()}`, name, itemIds: assetId ? [assetId] : [] },
      ]);
    },
    [update],
  );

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
