# FABRIK Catalog Expansion 2026

## Goal

Add at least 3,000 original browsing-ready design records across every existing FABRIK component/section category without copying third-party source code or proprietary layouts.

## Research snapshot

The expansion vocabulary was informed by recurring patterns visible across major modern UI libraries and galleries, including:

- shadcn/ui blocks — dashboards, sidebars, authentication flows, charts, data tables and composable application layouts.
- Magic UI — animated beams, bento grids, marquees, docks, hero media, grids, particle treatments and text motion.
- Aceternity UI — spotlight cards, 3D/perspective cards, carousels, timelines, background beams, lenses and animated testimonials.
- Uiverse — broad community demand around buttons, cards, loaders, forms, switches, gradients, glow, 3D and micro-interactions.
- Flowbite / Preline / HyperUI — practical navigation, accordion, modal, form, commerce and application UI patterns.

These sources are used as market-pattern research only. Generated FABRIK records use original names, combinations, descriptions, deterministic previews and implementation prompts. No third-party code or screenshots are embedded.

## Distribution

The generator creates exactly **3,000 new records**: 250 patterns per existing category.

| Category | New designs |
| --- | ---: |
| Buttons | 250 |
| Navigation | 250 |
| Cards | 250 |
| Forms | 250 |
| Hero | 250 |
| Pricing | 250 |
| Testimonials | 250 |
| Footers | 250 |
| Loaders | 250 |
| Tables | 250 |
| Modals | 250 |
| Tabs | 250 |
| **Total** | **3,000** |

Each category combines 25 functional pattern families with 10 visual modes: Quiet, Glass, Aurora, Editorial, Neo, Mono, Kinetic, Spatial, Retro and Signal.

## Product behavior

- Existing curated assets remain unchanged and continue to use their dedicated preview renderers.
- Generated catalog assets receive deterministic category-aware previews derived from their asset IDs.
- Every generated asset includes a curated implementation prompt.
- Search and existing category/framework/style filters automatically index all generated records because they join the existing `componentAssets` array.
- The browser initially renders 60 results and progressively loads 60 more to avoid mounting thousands of preview cards at once.
- Generated assets remain part of the local staged catalog during the ongoing Supabase production migration. They are not silently inserted into production database tables by this change.

## Quality principles

1. Original composition rather than screenshot recreation.
2. Semantic HTML and keyboard behavior appropriate to each component family.
3. `prefers-reduced-motion` as a baseline requirement for animated patterns.
4. RTL and dark-mode awareness where layout direction and surfaces matter.
5. Design-token driven color, spacing, radius, typography and focus treatment.
6. No arbitrary executable code loaded from catalog records.
7. Staged production review before any generated record is promoted into Supabase as a verified asset.
