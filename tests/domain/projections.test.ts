import { describe, expect, it } from "vitest";
import { projectOwnerItem, projectSharedRegistry } from "../../src/domain/projections";
import { item, registry, reservedClaim } from "../fixtures";

describe("owner and shared projections", () => {
  it("hides gift activity from the owner without changing viewer availability", () => {
    const fullyClaimedItem = { ...item, requestedQuantity: 1 };
    expect(projectOwnerItem(fullyClaimedItem, [reservedClaim], false)).toMatchObject({ displayStatus: "available" });
    expect(projectOwnerItem(fullyClaimedItem, [reservedClaim], false)).not.toHaveProperty("claimedQuantity");
    expect(projectSharedRegistry(registry, [fullyClaimedItem], [reservedClaim]).items[0]).toMatchObject({ displayStatus: "reserved", remainingQuantity: 0 });
  });

  it("returns a sanitized shared registry without owner identifiers or token data", () => {
    const projection = projectSharedRegistry(registry, [item], []);
    expect(projection).toEqual(expect.objectContaining({ name: "Fashion" }));
    expect(projection).not.toHaveProperty("ownerId");
    expect(projection.items[0]).not.toHaveProperty("registryId");
    expect(projection.items[0]).not.toHaveProperty("managementTokenHash");
  });
});

