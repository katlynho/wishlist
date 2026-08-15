import { remainingQuantity } from "./claims";
import { deriveDisplayStatus } from "./status";
import type { Claim, Registry, RegistryItem } from "./types";

export type OwnerItemProjection = RegistryItem & {
  displayStatus: ReturnType<typeof deriveDisplayStatus>;
  claimedQuantity?: number;
};

export type SharedItemProjection = {
  id: string;
  title: string;
  sourceUrl?: string;
  imageUrl?: string;
  notes?: string;
  requestedQuantity: number;
  remainingQuantity: number;
  displayStatus: ReturnType<typeof deriveDisplayStatus>;
  desiredVariant: RegistryItem["desiredVariant"];
  productSnapshot?: RegistryItem["productSnapshot"];
};

export type SharedRegistryProjection = {
  name: string;
  description?: string;
  items: SharedItemProjection[];
};

export function projectOwnerItem(item: RegistryItem, claims: Claim[], giftActivityVisible: boolean): OwnerItemProjection {
  const displayStatus = deriveDisplayStatus(item, claims);
  return {
    ...item,
    displayStatus: giftActivityVisible ? displayStatus : displayStatus === "reserved" || displayStatus === "purchased" ? "available" : displayStatus,
    ...(giftActivityVisible ? { claimedQuantity: item.requestedQuantity - remainingQuantity(item.requestedQuantity, claims) } : {}),
  };
}

export function projectSharedRegistry(registry: Registry, items: RegistryItem[], claims: Claim[]): SharedRegistryProjection {
  return {
    name: registry.name,
    description: registry.description,
    items: items.filter((item) => item.registryId === registry.id && item.lifecycleStatus !== "archived").map((item) => {
      const itemClaims = claims.filter((claim) => claim.itemId === item.id);
      return {
        id: item.id,
        title: item.title,
        sourceUrl: item.sourceUrl,
        imageUrl: item.ownerImageUrl ?? item.productSnapshot?.imageUrl,
        notes: item.notes,
        requestedQuantity: item.requestedQuantity,
        remainingQuantity: remainingQuantity(item.requestedQuantity, itemClaims),
        displayStatus: deriveDisplayStatus(item, itemClaims),
        desiredVariant: item.desiredVariant,
        productSnapshot: item.productSnapshot,
      };
    }),
  };
}

