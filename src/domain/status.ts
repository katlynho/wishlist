import { claimedQuantity, purchasedQuantity } from "./claims";
import type { Claim, DisplayStatus, RegistryItem } from "./types";

export function deriveDisplayStatus(item: RegistryItem, claims: Claim[]): DisplayStatus {
  if (item.lifecycleStatus === "archived") return "archived";
  if (item.lifecycleStatus === "unavailable") return "unavailable";
  if (purchasedQuantity(claims) >= item.requestedQuantity) return "purchased";
  if (claimedQuantity(claims) >= item.requestedQuantity) return "reserved";
  return "available";
}

