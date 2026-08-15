import { describe, expect, it } from "vitest";
import { canClaimQuantity, claimedQuantity, purchasedQuantity, remainingQuantity } from "../../src/domain/claims";
import { reservedClaim } from "../fixtures";

describe("claim quantity calculations", () => {
  it("counts reserved and purchased claims but not released claims", () => {
    const claims = [reservedClaim, { ...reservedClaim, id: "purchased", status: "purchased" as const }, { ...reservedClaim, id: "released", status: "released" as const }];
    expect(claimedQuantity(claims)).toBe(2);
    expect(purchasedQuantity(claims)).toBe(1);
  });

  it("never exposes a negative remaining quantity", () => {
    expect(remainingQuantity(1, [reservedClaim, { ...reservedClaim, id: "second" }])).toBe(0);
  });

  it("rejects zero, fractional, and over-limit claims", () => {
    expect(canClaimQuantity(2, [reservedClaim], 1)).toBe(true);
    expect(canClaimQuantity(2, [reservedClaim], 2)).toBe(false);
    expect(canClaimQuantity(2, [], 0)).toBe(false);
    expect(canClaimQuantity(2, [], 1.5)).toBe(false);
  });
});

