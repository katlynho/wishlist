# AGENTS.md

## Project Purpose

Wishlist is a consumer web application for saving, organizing, and privately sharing products a person may want over time. The product replaces scattered tabs, screenshots, bookmarks, and notes with a durable registry that captures the exact item, variant, priority, and context the owner wants.

The MVP is intentionally not a marketplace. Purchases happen on retailer sites. Wishlist tracks intent, sharing, reservation, and purchase status.

## Persistent Product Rules

- A saved item represents the owner's request, not the retailer's canonical product record.
- Owner-entered title, desired variant, quantity, notes, category, need type, and priority are authoritative and must never be overwritten by metadata refresh.
- URL metadata extraction is a convenience only. Failed extraction must preserve the original URL and still allow manual item entry.
- Registries are private by default and shared only through intentional, revocable links.
- Shared views must not expose private owner account data, unnecessary internal IDs, raw viewer emails, or hidden gift activity.
- Gift-giver reservation and purchase state must prevent duplicate gifts where possible.
- Reserved plus purchased quantity must never exceed the owner's requested quantity.
- Gift activity visibility is controlled separately for owner and viewer projections. Viewers must see accurate claim availability even when the owner view hides surprise details.
- Product price and availability are timestamped observations, not guarantees.
- Removing or blocking a retailer page must not delete the saved item.

## MVP Scope Boundaries

Build only the first validation surface until explicitly expanded:

- One default registry per user experience.
- Manual item creation.
- URL-backed item creation with mocked or asynchronous metadata extraction.
- Editable item details: title, image, retailer, price snapshot, URL, size, color, model, quantity, category, need type, priority, and notes.
- Owner registry view.
- Private shared registry view.
- Reserve and mark-purchased flow for viewers.
- Simple owner setting for whether gift activity is visible or hidden.

Do not implement these until a later milestone:

- Native checkout, payments, refunds, order fulfillment, or cash contributions.
- Public discovery, social following, influencer storefronts, or searchable profiles.
- Browser extensions, native mobile apps, or share-sheet integrations.
- Group gifting or contribution splitting.
- Full retailer integrations.
- Guaranteed real-time price or inventory.
- Multiple registries, occasion views, notifications, and metadata refresh unless explicitly pulled into scope.

## Architecture Guidelines

- Prefer a modular monolith for the first production implementation.
- Keep major domains separated: identity, registry, catalog capture, sharing, claims, notifications, and operations.
- Use PostgreSQL or another relational database for ownership, sharing, claims, quantities, and audit events.
- Treat metadata import as asynchronous work. Item creation should not depend on retailer parsing succeeding.
- Use strong transactional consistency for reservation and purchase quantity changes.
- Require idempotency keys for claim-creating or purchase-state-changing operations.
- Store share tokens and management tokens only as hashes.
- Use sanitized projections for shared views rather than returning owner-facing records directly.
- Keep external fetch logic isolated from the main application process where practical.

## Safe URL Metadata Extraction Rules

- Accept only HTTP and HTTPS URLs.
- Reject unsupported schemes, embedded credentials, localhost, private IP ranges, loopback, link-local, multicast, reserved ranges, and cloud metadata IPs.
- Resolve and validate DNS before fetching and after every redirect.
- Limit redirects, ports, response size, content type, and request timeout.
- Never execute retailer JavaScript during extraction.
- Parse metadata as inert data using this priority: retailer adapter, JSON-LD Product, Open Graph, Twitter card, then conservative HTML fallback.
- Store field provenance, confidence, and observed timestamp.
- Do not hotlink or cache arbitrary images without validation of content type, size, dimensions, and policy constraints.

## Coding Standards

- Use TypeScript for app and API code unless the project later standardizes otherwise.
- Favor explicit domain types for registry items, product snapshots, share links, and claims.
- Keep validation close to API boundaries and repeat critical database invariants at the database layer.
- Prefer small, testable modules over cross-cutting service objects.
- Do not put secrets in source code.
- Write tests for quantity invariants, authorization boundaries, URL safety checks, and shared-view sanitization.
- Maintain accessible UI defaults: keyboard support, visible focus, semantic labels, non-color-only status communication, and 44px minimum touch targets.

## Implementation Discipline

- Keep changes aligned with the current milestone.
- Do not implement features from the broader design doc unless they are included in the current milestone.
- Prefer realistic mocked states over premature backend complexity in the clickable prototype.
- When in doubt, optimize for validating the owner add-item loop and gift-giver reserve/purchase loop.
