# Verified Designs — Phase 5

Phase 5 is a focused intake of 10 FABRIK-original commerce and checkout designs. This batch is intentionally small so each design can receive a dedicated preview architecture, copy-ready React + Tailwind implementation, and full gate coverage before merge.

## Intake

1. **Cart Fulfillment Splitter** — partitions one cart across shipping, pickup, and unavailable inventory; moving an item changes fulfillment ownership and recalculates only affected groups.
2. **Address Validation Resolver** — compares entered and normalized postal addresses, preserves apartment/unit data, and requires an explicit choice before checkout continues.
3. **Delivery Promise Selector** — presents dated delivery promises with carrier/service trade-offs, cutoff context, and disabled impossible options rather than generic speed labels.
4. **Tax Exemption Checkout** — captures exemption jurisdiction and certificate state, separates pending review from accepted exemption, and keeps taxable totals explicit until verification.
5. **Gift Order Composer** — coordinates recipient-specific gift messages, wrapping choices, hidden prices, and split-recipient summaries without conflating gifting with shipping.
6. **Subscription Cadence Builder** — chooses replenishment interval, previews future shipment dates, distinguishes skip from cancel, and exposes first-renewal pricing.
7. **Store Credit Tender Mixer** — applies bounded store credit alongside a second tender, prevents over-application, and makes remaining payable balance persistent.
8. **Backorder Consent Review** — isolates delayed line items, exposes expected restock windows, and records per-item ship-together versus ship-separately consent.
9. **Return Exchange Matcher** — maps returned variants to replacement variants, computes inventory and price differences, and keeps refund-versus-exchange outcomes distinct.
10. **B2B Purchase Order Checkout** — validates PO reference, billing contact, payment terms, approval threshold, and invoice destination for account purchasing.

## Acceptance contract

No item is Verified merely by appearing in this manifest. Promotion requires a unique `verified:` preview key, a dedicated semantic preview architecture, a lazy copy-ready React + Tailwind implementation, provenance/license metadata, dependency/setup metadata where needed, keyboard/focus and mobile/touch behavior, reduced-motion handling, and all repository gates passing. The canonical verified count must continue to be derived through `isVerifiedAsset` only.

The batch must be rejected if any intake item degenerates into a styling-only variant of an existing checkout/cart/form design, shares a repeated DOM composition with superficial content changes, uses placeholder handlers or omitted state, or introduces a hardcoded public count.