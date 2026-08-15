import { describe, expect, it } from "vitest";
import { MockWishlistRepository } from "../../src/data/wishlistRepository";
import { item, registry, reservedClaim } from "../fixtures";

describe("mock wishlist repository", () => {
  it("provides an asynchronous, mutation-safe data boundary", async () => {
    const repository = new MockWishlistRepository({ registries: [registry], items: [item], claims: [], shareLinks: [], importJobs: [] });
    const snapshot = await repository.readSnapshot();
    snapshot.registries[0].name = "Changed outside the repository";
    expect((await repository.readSnapshot()).registries[0].name).toBe("Fashion");
  });

  it("upserts registry, item, and claim records", async () => {
    const repository = new MockWishlistRepository({ registries: [registry], items: [item], claims: [], shareLinks: [], importJobs: [] });
    await repository.saveRegistry({ ...registry, name: "Updated Fashion" });
    await repository.saveItem({ ...item, title: "Updated dress" });
    await repository.saveClaim(reservedClaim);
    const snapshot = await repository.readSnapshot();
    expect(snapshot.registries).toHaveLength(1);
    expect(snapshot.registries[0].name).toBe("Updated Fashion");
    expect(snapshot.items[0].title).toBe("Updated dress");
    expect(snapshot.claims).toEqual([reservedClaim]);
  });
});

