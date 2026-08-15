import { MockWishlistRepository, type WishlistDataSnapshot } from "./wishlistRepository";

const now = "2026-08-13T12:00:00.000Z";

export const mockData: WishlistDataSnapshot = {
  registries: [{
    id: "fashion",
    ownerId: "owner-katlyn",
    name: "Fashion",
    description: "Pieces I’d love to wear and keep for years.",
    visibility: "private",
    giftActivityVisible: false,
    coverImageUrl: "/images/samples/dress.jpeg",
    itemIds: ["groove-slip"],
    createdAt: now,
    updatedAt: now,
  }],
  items: [{
    id: "groove-slip",
    registryId: "fashion",
    title: "In This Groove Mini Slip",
    sourceUrl: "https://www.freepeople.com/shop/in-this-groove-mini-slip/",
    ownerImageUrl: "/images/samples/dress.jpeg",
    notes: "The soft green color, please. This would be lovely for summer dinners.",
    category: "Clothing",
    needType: "Want",
    priority: "High",
    requestedQuantity: 1,
    lifecycleStatus: "available",
    desiredVariant: { size: "M", color: "Mint Tea", model: "Style 96464631", attributes: {} },
    productSnapshot: { retailer: "Free People", priceAmount: 98, currency: "USD", availability: "In stock when saved", observedAt: now },
    createdAt: now,
    updatedAt: now,
  }],
  claims: [],
  shareLinks: [{ id: "share-fashion", registryId: "fashion", tokenHash: "mock-hash-not-a-token", permission: "view_and_claim", createdAt: now }],
  importJobs: [],
};

export const mockWishlistRepository = new MockWishlistRepository(mockData);
