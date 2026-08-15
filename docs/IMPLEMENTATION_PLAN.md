# Implementation Plan

## Milestone 1: Documentation And Product Frame

Status: Completed

Goal: establish shared product and engineering boundaries before implementation.

Deliverables:

- `AGENTS.md` with persistent rules and scope boundaries.
- `docs/PRODUCT_SPEC.md` with product loop, MVP, non-goals, and UX principles.
- `docs/ARCHITECTURE.md` with proposed architecture and component responsibilities.
- `docs/IMPLEMENTATION_PLAN.md` with small, testable milestones.
- `README.md` with project overview and setup notes.

Acceptance criteria:

- Documentation clearly separates prototype scope from later production features.
- No implementation from the broader design doc is added accidentally.

## Milestone 2: Clickable Static Prototype

Goal: validate the core owner and gift-giver experience with realistic local data.

Deliverables:

- Responsive owner registry screen.
- Create list screen
- Add-item form with URL and manual entry paths.
- Editable fields for title, image, retailer, price snapshot, URL, size, color, model, quantity, category, need type, priority, and notes.
- Registry item cards with available, reserved, purchased, unavailable, and archived visual states.
- Shared registry view.
- Reserve and mark-purchased interactions using local state.
- Owner gift-activity visibility toggle.

Tests:

- Manual walkthrough on desktop and mobile viewport sizes.
- Keyboard navigation through primary controls.
- Verify no text overlap or hidden variant details on mobile.

## Milestone 3: App Foundation

Status: Completed

Goal: prepare a production-capable app shell without expanding product scope.

Deliverables:

- TypeScript app structure.
- Domain types for registry, item, desired variant, product snapshot, share link, claim, and import job.
- Mock data layer that can later be replaced by API calls.
- Basic component tests for item cards, add/edit form, shared view, and claim actions.

Tests:

- Unit tests for display status derivation.
- Unit tests for claim quantity calculations.
- Component tests for owner and shared projections.

Implementation notes:

- Domain entities and product-rule calculations live under `src/domain`.
- The asynchronous `WishlistRepository` interface and in-memory implementation live under `src/data` and form the replacement boundary for Milestone 4 APIs.
- Vitest and Testing Library cover domain calculations, projection privacy, mock repository behavior, item cards, item editing, shared views, and claim actions.

## Milestone 4: Backend Skeleton

Goal: introduce API and persistence boundaries while keeping behavior minimal.

Deliverables:

- API routes for default registry read, item create/update, shared registry read, reserve item, and mark purchased.
- Database schema or migration draft for core entities.
- Authorization placeholders for owner session and share token boundaries.
- Idempotency-key handling for claim creation.

Tests:

- API tests for item creation and update.
- API tests for shared projection sanitization.
- Concurrent claim tests proving requested quantity cannot be over-claimed.

## Milestone 5: Safe URL Import Spike

Goal: prove safe metadata extraction before productionizing URL import.

Deliverables:

- URL validation module.
- SSRF-safe DNS and IP blocking checks.
- Restricted fetcher with timeout, redirect, size, content-type, and port limits.
- Metadata parser for JSON-LD Product, Open Graph, Twitter cards, and basic HTML fallback.
- Import failure codes that preserve the original URL.

Tests:

- Reject unsafe schemes.
- Reject embedded credentials.
- Reject localhost and private IP ranges.
- Reject redirects into private IP space.
- Enforce timeout and response-size limits.
- Extract metadata from a curated set of representative retailer pages or fixtures.
- Confirm failed extraction still creates an editable item draft.

## Milestone 6: Private Alpha Readiness

Goal: harden the minimal product for a small invited audience.

Deliverables:

- Real authentication.
- Persistent default registry.
- Asynchronous import jobs.
- Share-link creation, rotation, and revocation.
- Claim management tokens.
- Basic telemetry and safe error logging.
- Backup and restore plan.

Tests:

- End-to-end owner add-item flow.
- End-to-end shared reserve and purchase flow.
- Share-link revocation test.
- Accessibility smoke test.
- Privacy review of shared response payloads.

## Later Milestones

Do not start these until the core loop is validated:

- Search, filtering, and sorting.
- Metadata refresh.
- Multiple registries.
- Occasion views.
- Claim recovery email.
- Price and availability notifications.
- Browser extension.
- Native apps.
- Group gifting.
