import type { Claim, Registry, RegistryItem } from "../src/domain/types";

export const registry: Registry = {
  id: "registry-1",
  ownerId: "owner-1",
  name: "Fashion",
  description: "Things I would love.",
  visibility: "private",
  giftActivityVisible: false,
  itemIds: ["item-1"],
  createdAt: "2026-08-13T00:00:00.000Z",
  updatedAt: "2026-08-13T00:00:00.000Z",
};

export const item: RegistryItem = {
  id: "item-1",
  registryId: registry.id,
  title: "Mint dress",
  sourceUrl: "https://example.com/dress",
  notes: "The soft green one, please.",
  category: "Clothing",
  needType: "Want",
  priority: "High",
  requestedQuantity: 2,
  lifecycleStatus: "available",
  desiredVariant: { color: "Mint Tea", size: "M", attributes: {} },
  productSnapshot: { retailer: "Example Store", priceAmount: 98, currency: "USD", observedAt: "2026-08-13T00:00:00.000Z" },
  createdAt: "2026-08-13T00:00:00.000Z",
  updatedAt: "2026-08-13T00:00:00.000Z",
};

export const reservedClaim: Claim = {
  id: "claim-reserved",
  itemId: item.id,
  quantity: 1,
  status: "reserved",
  managementTokenHash: "hash",
  createdAt: "2026-08-13T00:00:00.000Z",
  updatedAt: "2026-08-13T00:00:00.000Z",
};

