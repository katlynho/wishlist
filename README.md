# Wishlist

Wishlist is a private, persistent product registry for everyday wants. It helps people save products, specify the exact variant they want, and share a clean registry with family or friends so gifts are less ambiguous and less likely to be duplicated.

The first version should focus on the core loop: save an item, clarify the desired variant, share the registry, reserve an item, and mark it purchased.

## Current Status

Milestone 3 is complete. The responsive prototype now sits on an explicit TypeScript domain foundation with typed registry, item, variant, snapshot, sharing, claim, and import-job models; isolated status and quantity rules; sanitized owner/shared projections; a replaceable asynchronous mock repository; and unit/component coverage.

## Documentation

- `AGENTS.md`: persistent product rules, architecture guidelines, coding standards, and scope boundaries.
- `docs/PRODUCT_SPEC.md`: product description, MVP, non-goals, and user experience principles.
- `docs/ARCHITECTURE.md`: proposed application architecture and major component responsibilities.
- `docs/IMPLEMENTATION_PLAN.md`: small, testable development milestones.

## Setup

Requires a current Node.js release and npm.

```bash
npm install
npm run dev
```

Useful verification commands:

```bash
npm run typecheck
npm test
npm run build
npm run test:sites
```

The prototype uses local data only and does not require environment variables. Product rules live in `src/domain`, mock persistence lives in `src/data`, and UI component coverage lives in `tests/components`.

## Scope Reminder

Do not implement unrelated features from the broader design doc by default. The first build should validate the owner add-item loop and gift-giver reserve/purchase loop before expanding into metadata refresh, multiple registries, occasion views, notifications, browser extensions, native apps, or group gifting.
