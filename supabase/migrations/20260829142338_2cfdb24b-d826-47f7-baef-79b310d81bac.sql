CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = pg_catalog
AS $function$
BEGIN
  NEW.updated_at = statement_timestamp();
  RETURN NEW;
END;
$function$;

CREATE TABLE public.asset_types (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  key text NOT NULL,
  name text NOT NULL,
  description text,
  sort_order integer NOT NULL DEFAULT 0,
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT statement_timestamp(),
  updated_at timestamptz NOT NULL DEFAULT statement_timestamp(),
  CONSTRAINT asset_types_key_unique UNIQUE (key),
  CONSTRAINT asset_types_key_not_blank CHECK (btrim(key) <> ''),
  CONSTRAINT asset_types_key_format CHECK (key ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'),
  CONSTRAINT asset_types_name_not_blank CHECK (btrim(name) <> '')
);

CREATE INDEX asset_types_active_order_idx
  ON public.asset_types (sort_order, name, id)
  WHERE is_active = true;

CREATE TRIGGER asset_types_set_updated_at
BEFORE UPDATE ON public.asset_types
FOR EACH ROW
EXECUTE FUNCTION public.set_updated_at();

CREATE TABLE public.categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  asset_type_id uuid,
  parent_id uuid,
  slug text NOT NULL,
  name text NOT NULL,
  description text,
  sort_order integer NOT NULL DEFAULT 0,
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT statement_timestamp(),
  updated_at timestamptz NOT NULL DEFAULT statement_timestamp(),
  CONSTRAINT categories_asset_type_fk FOREIGN KEY (asset_type_id) REFERENCES public.asset_types (id) ON UPDATE RESTRICT ON DELETE RESTRICT,
  CONSTRAINT categories_parent_fk FOREIGN KEY (parent_id) REFERENCES public.categories (id) ON UPDATE RESTRICT ON DELETE RESTRICT,
  CONSTRAINT categories_slug_not_blank CHECK (btrim(slug) <> ''),
  CONSTRAINT categories_slug_format CHECK (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'),
  CONSTRAINT categories_name_not_blank CHECK (btrim(name) <> ''),
  CONSTRAINT categories_not_own_parent CHECK (parent_id IS NULL OR parent_id <> id)
);

CREATE UNIQUE INDEX categories_global_root_slug_unique_idx
  ON public.categories (slug)
  WHERE asset_type_id IS NULL AND parent_id IS NULL;

CREATE UNIQUE INDEX categories_type_root_slug_unique_idx
  ON public.categories (asset_type_id, slug)
  WHERE asset_type_id IS NOT NULL AND parent_id IS NULL;

CREATE UNIQUE INDEX categories_global_child_slug_unique_idx
  ON public.categories (parent_id, slug)
  WHERE asset_type_id IS NULL AND parent_id IS NOT NULL;

CREATE UNIQUE INDEX categories_type_child_slug_unique_idx
  ON public.categories (asset_type_id, parent_id, slug)
  WHERE asset_type_id IS NOT NULL AND parent_id IS NOT NULL;

CREATE INDEX categories_asset_type_idx ON public.categories (asset_type_id);
CREATE INDEX categories_parent_idx ON public.categories (parent_id);
CREATE INDEX categories_active_order_idx
  ON public.categories (asset_type_id, parent_id, sort_order, name, id)
  WHERE is_active = true;

CREATE TRIGGER categories_set_updated_at
BEFORE UPDATE ON public.categories
FOR EACH ROW
EXECUTE FUNCTION public.set_updated_at();

CREATE TABLE public.assets (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  asset_type_id uuid NOT NULL,
  primary_category_id uuid,
  slug text NOT NULL,
  name text NOT NULL,
  short_description text,
  long_description text,
  status text NOT NULL DEFAULT 'draft',
  visibility text NOT NULL DEFAULT 'private',
  revision integer NOT NULL DEFAULT 1,
  supports_dark_mode boolean,
  supports_rtl boolean,
  is_responsive boolean,
  supports_reduced_motion boolean,
  is_keyboard_accessible boolean,
  is_mobile_tested boolean,
  is_touch_friendly boolean,
  is_animated boolean,
  review_status text NOT NULL DEFAULT 'not_reviewed',
  accessibility_status text NOT NULL DEFAULT 'not_reviewed',
  performance_grade text,
  reviewer_notes text,
  last_reviewed_at timestamptz,
  published_at timestamptz,
  deprecated_at timestamptz,
  source_url text,
  creator_name text,
  attribution_text text,
  created_at timestamptz NOT NULL DEFAULT statement_timestamp(),
  updated_at timestamptz NOT NULL DEFAULT statement_timestamp(),
  CONSTRAINT assets_asset_type_fk FOREIGN KEY (asset_type_id) REFERENCES public.asset_types (id) ON UPDATE RESTRICT ON DELETE RESTRICT,
  CONSTRAINT assets_primary_category_fk FOREIGN KEY (primary_category_id) REFERENCES public.categories (id) ON UPDATE RESTRICT ON DELETE SET NULL,
  CONSTRAINT assets_slug_unique UNIQUE (slug),
  CONSTRAINT assets_slug_not_blank CHECK (btrim(slug) <> ''),
  CONSTRAINT assets_slug_format CHECK (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'),
  CONSTRAINT assets_name_not_blank CHECK (btrim(name) <> ''),
  CONSTRAINT assets_status_valid CHECK (status IN ('draft','review','published','deprecated')),
  CONSTRAINT assets_visibility_valid CHECK (visibility IN ('public','unlisted','private')),
  CONSTRAINT assets_review_status_valid CHECK (review_status IN ('not_reviewed','in_review','changes_requested','approved')),
  CONSTRAINT assets_accessibility_status_valid CHECK (accessibility_status IN ('not_reviewed','partial','reviewed','issues_found')),
  CONSTRAINT assets_performance_grade_valid CHECK (performance_grade IS NULL OR performance_grade IN ('A','B','C','D','F')),
  CONSTRAINT assets_revision_positive CHECK (revision >= 1),
  CONSTRAINT assets_published_at_required_when_published CHECK (status <> 'published' OR published_at IS NOT NULL),
  CONSTRAINT assets_deprecated_at_consistent CHECK ((status = 'deprecated' AND deprecated_at IS NOT NULL) OR (status <> 'deprecated' AND deprecated_at IS NULL))
);

CREATE INDEX assets_asset_type_idx ON public.assets (asset_type_id);
CREATE INDEX assets_primary_category_idx ON public.assets (primary_category_id);
CREATE INDEX assets_status_visibility_idx ON public.assets (status, visibility);
CREATE INDEX assets_public_browse_idx
  ON public.assets (asset_type_id, published_at DESC, id DESC)
  WHERE status = 'published' AND visibility = 'public';

CREATE TRIGGER assets_set_updated_at
BEFORE UPDATE ON public.assets
FOR EACH ROW
EXECUTE FUNCTION public.set_updated_at();

CREATE TABLE public.asset_variants (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  asset_id uuid NOT NULL,
  slug text NOT NULL,
  name text NOT NULL,
  description text,
  sort_order integer NOT NULL DEFAULT 0,
  is_default boolean NOT NULL DEFAULT false,
  status text NOT NULL DEFAULT 'draft',
  revision integer NOT NULL DEFAULT 1,
  default_values jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT statement_timestamp(),
  updated_at timestamptz NOT NULL DEFAULT statement_timestamp(),
  CONSTRAINT asset_variants_asset_fk FOREIGN KEY (asset_id) REFERENCES public.assets (id) ON UPDATE RESTRICT ON DELETE CASCADE,
  CONSTRAINT asset_variants_asset_slug_unique UNIQUE (asset_id, slug),
  CONSTRAINT asset_variants_slug_not_blank CHECK (btrim(slug) <> ''),
  CONSTRAINT asset_variants_slug_format CHECK (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'),
  CONSTRAINT asset_variants_name_not_blank CHECK (btrim(name) <> ''),
  CONSTRAINT asset_variants_status_valid CHECK (status IN ('draft','review','published','deprecated')),
  CONSTRAINT asset_variants_revision_positive CHECK (revision >= 1),
  CONSTRAINT asset_variants_default_values_object CHECK (jsonb_typeof(default_values) = 'object')
);

CREATE INDEX asset_variants_asset_status_order_idx
  ON public.asset_variants (asset_id, status, sort_order, id);

CREATE UNIQUE INDEX asset_variants_one_default_per_asset_idx
  ON public.asset_variants (asset_id)
  WHERE is_default = true;

CREATE TRIGGER asset_variants_set_updated_at
BEFORE UPDATE ON public.asset_variants
FOR EACH ROW
EXECUTE FUNCTION public.set_updated_at();

ALTER TABLE public.asset_types ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.assets ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.asset_variants ENABLE ROW LEVEL SECURITY;