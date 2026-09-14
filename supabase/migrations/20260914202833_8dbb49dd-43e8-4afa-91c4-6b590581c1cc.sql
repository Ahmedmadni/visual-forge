DROP POLICY IF EXISTS collection_items_select ON public.collection_items;

CREATE POLICY collection_items_select
ON public.collection_items
FOR SELECT
TO anon, authenticated
USING (
  EXISTS (
    SELECT 1 FROM public.collections c
    WHERE c.id = collection_items.collection_id
      AND (
        c.owner_id = auth.uid()
        OR (
          c.visibility = 'public'
          AND EXISTS (
            SELECT 1 FROM public.assets a
            WHERE a.id = collection_items.asset_id
              AND a.visibility = 'public'
              AND a.status = 'published'
          )
          AND (
            collection_items.variant_id IS NULL
            OR EXISTS (
              SELECT 1 FROM public.asset_variants v
              WHERE v.id = collection_items.variant_id
                AND v.asset_id = collection_items.asset_id
                AND v.status = 'published'
            )
          )
        )
      )
  )
);