# Product Spec

## Overview

Wishlist is a private, persistent product registry for everyday wants. A person can save products they may want over time, specify the exact variant and context, and share a clean view with family or friends.

The product is designed for birthdays, holidays, school needs, family support, self-planning, and ordinary personal shopping. It is not limited to one formal event.

## Product Thesis

People need a lightweight, shareable home for everyday wants, not only items tied to a wedding, baby shower, or other formal registry event.

## Core User Loop

1. The owner saves an item, either manually or from a product URL.
2. The app creates an editable item with product details, desired variant, quantity, priority, and notes.
3. The owner shares a private registry link with trusted people.
4. A gift-giver opens the shared view, reserves an item, buys it externally, and marks it purchased.
5. The owner keeps using the registry as a living list over time.

## MVP

The MVP should validate whether people understand and value the save, specify, share, reserve, and purchase loop.

Core MVP capabilities:

- Responsive web app.
- One default registry experience.
- Manual item entry.
- URL-backed item creation with safe validation and manual fallback.
- Editable product fields: title, image, retailer, price snapshot, URL, availability note, size, color, model, quantity, category, need type, priority, and notes.
- Registry cards that show enough detail to prevent wrong-variant gifts.
- Private share link.
- Shared read-only registry view.
- Viewer reservation flow.
- Viewer mark-purchased flow.
- Owner control for whether gift activity is visible or hidden.

## Prototype Scope

The clickable prototype should stay smaller than the production MVP:

- Use local or mocked data.
- Mock metadata extraction rather than scraping live retailers.
- Show realistic success, failure, empty, reserved, and purchased states.
- Do not build real authentication, email delivery, background workers, production analytics, or real retailer integrations.

## Non-Goals

- Native checkout, payments, refunds, or order fulfillment.
- Public social network, follower feed, or influencer storefront.
- Public discovery or searchable registry profiles.
- Guaranteed real-time price or inventory.
- Browser extension or native mobile app.
- Group gifting, cash funds, or contribution splitting.
- Full retailer partnership platform.
- Complex multi-registry and occasion workflows in the first prototype.

## User Experience Principles

- Capture first: pasting a link or starting manually should quickly create something editable.
- The owner is authoritative: scraped metadata helps, but user-entered details are the source of truth.
- Manual fallback is normal: extraction failure should feel graceful, not broken.
- Sharing is intentional: registries are private by default, and owners should understand what viewers can see.
- Prevent duplicate surprises: claim state must be obvious to gift-givers.
- Keep gifts accurate: size, color, model, quantity, and notes should be visible where purchase decisions happen.
- Preserve surprise where desired: owners can hide gift activity while viewers still see accurate availability.
- Stay retailer-neutral: the product should support links from many stores without requiring direct integrations.
- Be usable on mobile: registry cards, item editing, and claiming must work well on small screens.
- Be accessible: do not rely on color alone, support keyboard use, provide visible focus states, and use meaningful labels.

## Success Criteria

A new user can save a correctly specified item in under one minute, share the registry without exposing private account data, and let gift-givers reserve or mark items purchased without duplicate purchases or ambiguity about variant details.
