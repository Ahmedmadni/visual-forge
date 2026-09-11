# FABRIK verified assets — Phase 1

Phase 1 introduces a deterministic intake manifest for 100 independently useful interface assets. The public verified count is never stored here or in UI copy; it is calculated by filtering the loaded catalog through `isVerifiedAsset(asset)`.

## Scope

- 10 functional categories with 10 verified assets in each category.
- 100 unique functional families, specifications, slugs, IDs and preview keys.
- 100 copyable React + Tailwind implementation samples.
- 100 dedicated interactive preview registrations.
- 3,000 generated records retained as prompt-only concepts and excluded from verified totals.
- No Supabase schema, RLS, migration or production-data changes.

## Provenance and licensing

All Phase 1 verified implementations are FABRIK originals. They were authored for this repository from functional requirements rather than copied from third-party libraries, screenshots, premium products or closed-source code. Each intake record therefore uses:

- origin: `fabrik-original`
- license kind: `project-original`
- SPDX expression: `LicenseRef-FABRIK-Original`
- external source metadata: omitted, because implying a third-party source would be inaccurate

The contract supports `oss-adapted` assets for later phases. Such a record cannot become verified unless it includes an exact GitHub repository URL, immutable revision, source path, open-source license name, SPDX identifier and license URL.

## Architecture

`src/data/verified-assets.ts` is the canonical intake manifest and implementation-sample source. `src/data/verified-preview-registry.ts` independently registers each preview key to one category renderer and one of ten functional variants. `VerifiedAssetPreview.tsx` renders the actual keyboard-usable preview behavior. Shared visual primitives are reused, but preview keys, states and jobs-to-be-done remain asset-specific.

`src/domain/catalog/verified.ts` contains the only verified predicate. Cards, detail pages, category totals, home totals and validation scripts all consume that predicate.

## Validation

`scripts/verify-verified-assets.ts` rejects duplicate IDs, slugs, families, specs or preview keys; missing provenance or license metadata; adapted assets with invalid source metadata; missing implementation code; missing preview registrations; incomplete functional/accessibility/motion/touch documentation; concept leakage; orphan preview keys; incorrect category distribution; and hardcoded public verified totals.

The existing generated-catalog validator remains a separate gate so the 3,000 concept records retain their deterministic 12 × 25 × 10 integrity contract.
