# Verified Library Performance Gate

This change hardens the existing 300-design verified library before the next catalog expansion. It does not add designs or change the separate 3,000-concept dataset.

## Implementation loading

All three verified phases now store only an implementation key in the eager catalog contract. Opening a verified detail page resolves that key through one registry, dynamically loads the corresponding phase implementation module, and generates only the requested sample. The UI retains an accessible loading and error state.

Every one of the 300 generated React + Tailwind samples is resolved independently, checked for its preview identity and interaction/accessibility markers, and parsed as TSX. CI also opens representative detail pages from all three phases in headless Chrome and confirms that their separate code modules load.

## Icon loading

The previous dynamic Lucide namespace imported every icon into the client. FABRIK now uses a reviewed static registry containing only icons referenced by source data and UI controls. A validator scans those references and fails when a required icon is missing or the full namespace import returns.

## Measured boundary

The minified client entry fell from 1,331,440 bytes after Phase 3 to about 873,000 bytes, a reduction of roughly 34 percent. CI caps the entry below 950,000 bytes and requires separate implementation chunks for all three phases.
