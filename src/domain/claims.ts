import type { Claim } from "./types";

const activeClaimStatuses = new Set<Claim["status"]>(["reserved", "purchased"]);

export function claimedQuantity(claims: Claim[]): number {
  return claims.reduce((total, claim) => activeClaimStatuses.has(claim.status) ? total + claim.quantity : total, 0);
}

export function purchasedQuantity(claims: Claim[]): number {
  return claims.reduce((total, claim) => claim.status === "purchased" ? total + claim.quantity : total, 0);
}

export function remainingQuantity(requestedQuantity: number, claims: Claim[]): number {
  return Math.max(0, requestedQuantity - claimedQuantity(claims));
}

export function canClaimQuantity(requestedQuantity: number, claims: Claim[], quantity: number): boolean {
  return Number.isInteger(quantity) && quantity > 0 && quantity <= remainingQuantity(requestedQuantity, claims);
}

