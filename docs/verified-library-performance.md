# Verified Library Performance Gate

The catalog now contains 1,010 Verified designs and a separate 3,000-concept dataset. Public counts are always computed from the loaded records rather than written as constants.

## Implementation loading

Every Verified record stores only an implementation key in the eager catalog contract. Opening a detail page resolves that key through a dynamic phase implementation module and generates or loads only the requested code sample. Phase 11 additionally imports the exact preview component file as a raw copy source. The UI retains an accessible loading and error state.

All 1,010 React + Tailwind samples are resolved independently, checked for preview identity and interaction/accessibility markers, and parsed as TSX. CI opens representative detail pages in headless Chrome and checks code loading, copy, local interaction, mobile targets, and icon sizing.

## Icon loading

The previous dynamic Lucide namespace imported every icon into the client. FABRIK now uses a reviewed static registry containing only icons referenced by source data and UI controls. A validator scans those references and fails when a required icon is missing or the full namespace import returns.

## Measured boundary

After Phase 11, the minified client entry was 938,830 bytes. To keep later phases from inflating it, Verified manifests now have one cacheable chunk per phase and the generated concepts have a separate chunk. In the first build with that boundary, the entry is about 812,000 bytes, 39 percent below the Phase 3 baseline. CI caps the entry below 850,000 bytes, requires every phase manifest to stay under 80,000 bytes, and still requires separate lazy implementation chunks. Metadata is currently loaded for catalog-wide search and counts; the potentially much larger implementation source payloads are not.
