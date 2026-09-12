# Verified Designs — Phase 3

Phase 3 adds exactly 100 verified designs while leaving the existing 3,000 generated records as prompt-only concepts. The public verified total is computed exclusively through `isVerifiedAsset(asset)`.

## Intake distribution

Each category contains exactly ten materially distinct functional families:

- Customer Support
- Finance / Billing
- Developer Tools / API
- Healthcare / Wellness
- Learning / Assessment
- Travel / Hospitality
- Logistics / Operations
- HR / People
- Legal / Compliance
- IoT / Device Control

Ninety designs are FABRIK-original. Ten designs are adaptations of permissively licensed shadcn/ui primitives—one in each category. The adapted intake is pinned to shadcn/ui commit `2b3e6d4f8d9161fe5c19340dc383aade392012dd`; every adapted record stores the repository URL, exact revision, exact source path, SPDX identifier `MIT`, and the license URL at that revision. No premium or closed-source material is included.

## Runtime architecture

- The deterministic asset manifest contains contracts and provenance, not large code strings.
- Phase 3 preview rendering is loaded as a separate module and selects one of ten semantic interaction architectures.
- Every asset has its own registered preview key and functional content/state.
- The 100 React + Tailwind samples live in a separate dynamically imported module and load only on the detail page.
- Interactive samples include keyboard focus treatment, named controls, state announcements, touch-sized primary actions, and reduced-motion handling.

## Validation

CI rejects duplicate IDs, slugs, families, specs, or preview keys; missing or malformed provenance and license data; concept leakage; incomplete contracts; orphan previews; missing implementations; invalid TSX syntax; hardcoded public totals; accessibility-contract regressions; and incorrect browser counts. It also runs the existing 3,000-concept integrity validator, TypeScript, ESLint, a production build, and a hydrated headless-browser smoke test.

After this phase, the expected loaded totals are 300 verified designs across 30 categories and 3,000 separate concepts.
