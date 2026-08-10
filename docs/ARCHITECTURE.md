# Architecture

## Recommended Shape

Start with a modular monolith and asynchronous workers. This keeps operational overhead low while preserving boundaries that can later split into separate services if needed.

For the prototype, use frontend-local state or a lightweight mock API. Do not build production infrastructure until the core user loop is validated.

## Major Components

### Web Client

Responsible for owner and shared-view experiences:

- Owner registry dashboard.
- Add-item and edit-item forms.
- Registry item cards.
- Share preview.
- Gift-giver reserve and mark-purchased flow.
- Responsive and accessible interaction states.

Recommended production stack: React or Next.js with TypeScript.

### Application API

Responsible for product behavior and authorization:

- User/session boundaries.
- Registry CRUD.
- Item CRUD.
- Share-link creation, rotation, revocation, and projection.
- Claim creation and claim state changes.
- Idempotency handling for reservation and purchase actions.

The API should never accept owner identity from the client as authorization proof. Owner endpoints authorize by session and ownership. Shared endpoints authorize by share token.

### Relational Database

Responsible for transactional source of truth:

- Users.
- Registries.
- Registry items.
- Desired variants.
- Product snapshots.
- Share links.
- Claims.
- Claim events.
- Import jobs.

Use database constraints for critical invariants, especially requested quantity and claim quantity. Reservation and purchase accounting must be race-safe.

### Catalog Capture Worker

Responsible for safe URL metadata extraction:

- URL normalization.
- Import job execution.
- SSRF-safe fetch.
- Metadata parsing.
- Product snapshot creation.
- Extraction provenance and confidence.

Item creation should not block on successful extraction. Failed extraction should preserve the URL and keep the item editable.

### Sharing And Claims

Responsible for viewer-safe registry access:

- Generate unguessable share tokens and store only token hashes.
- Return sanitized shared projections.
- Hide private owner account data.
- Respect owner gift-activity visibility settings.
- Create claims with transactionally enforced quantity limits.
- Issue management tokens for claim updates and store only token hashes.

### Notifications

Out of scope for the first prototype. Later, notifications may support sign-in, share delivery, claim management, reservation reminders, price changes, and availability changes.

### Operations

Out of scope for the first prototype, but production alpha should include:

- Structured logs.
- Request IDs.
- Safe error codes.
- Metrics for item saves, import outcomes, share views, claims, conflicts, and background job backlog.
- Backups and restore testing.

## Data Model

Core entities:

- User: account identity and status.
- Registry: owner, name, description, visibility, gift-activity setting.
- RegistryItem: owner-entered request, source URL, title, notes, category, need type, priority, requested quantity, sort order, and archive state.
- DesiredVariant: size, color, model, SKU, and flexible attributes.
- ProductSnapshot: retailer metadata observed at a point in time, including merchant, canonical URL, image URL, price, currency, availability, and observed timestamp.
- ShareLink: registry access token hash, permission, expiry, and revocation state.
- Claim: item, quantity, status, optional encrypted viewer email, management token hash, and expiry.
- ClaimEvent: immutable audit trail of claim changes.
- ImportJob: asynchronous URL extraction state, attempts, and safe error code.

## Safe URL Metadata Extraction

URL ingestion is a security-critical boundary.

Rules:

- Accept only HTTP and HTTPS.
- Reject embedded credentials.
- Reject unsupported schemes.
- Block localhost, private, loopback, link-local, multicast, reserved ranges, and cloud metadata IPs.
- Restrict ports to standard web ports unless explicitly allowed.
- Resolve DNS safely before fetching.
- Revalidate safety after every redirect.
- Limit redirect count, request timeout, response size, and content type.
- Never execute JavaScript.
- Parse only inert HTML or structured data.

Extraction priority:

1. Retailer-specific adapter.
2. JSON-LD Product schema.
3. Open Graph metadata.
4. Twitter card metadata.
5. Conservative HTML fallback.

Each extracted field should store value, source, confidence, and observed timestamp.

## Consistency Model

Registry edits can use ordinary read-after-write consistency.

Claim creation, release, and purchase updates require strong transactional consistency. The system must prevent active reserved plus purchased quantity from exceeding requested quantity, including under concurrent viewer actions.

Clients must send idempotency keys for claim-creating and purchase-state-changing requests.
