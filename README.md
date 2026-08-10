# Wishlist

Wishlist is a private, persistent product registry for everyday wants. It helps people save products, specify the exact variant they want, and share a clean registry with family or friends so gifts are less ambiguous and less likely to be duplicated.

The first version should focus on the core loop: save an item, clarify the desired variant, share the registry, reserve an item, and mark it purchased.

## Current Status

This repository currently contains project planning documentation only. Implementation should stay within the milestone boundaries in `docs/IMPLEMENTATION_PLAN.md`.

## Documentation

- `AGENTS.md`: persistent product rules, architecture guidelines, coding standards, and scope boundaries.
- `docs/PRODUCT_SPEC.md`: product description, MVP, non-goals, and user experience principles.
- `docs/ARCHITECTURE.md`: proposed application architecture and major component responsibilities.
- `docs/IMPLEMENTATION_PLAN.md`: small, testable development milestones.

## Setup

No runtime setup is required yet.

When implementation begins, add stack-specific setup instructions here, including:

- Required language/runtime versions.
- Dependency installation command.
- Local development command.
- Test command.
- Environment variables.

## Scope Reminder

Do not implement unrelated features from the broader design doc by default. The first build should validate the owner add-item loop and gift-giver reserve/purchase loop before expanding into metadata refresh, multiple registries, occasion views, notifications, browser extensions, native apps, or group gifting.
