import { describe, expect, it } from "vitest";
import { deriveDisplayStatus } from "../../src/domain/status";
import { item, reservedClaim } from "../fixtures";

describe("display status derivation", () => {
  it("prioritizes archived and unavailable item states", () => {
    expect(deriveDisplayStatus({ ...item, lifecycleStatus: "archived" }, [reservedClaim])).toBe("archived");
    expect(deriveDisplayStatus({ ...item, lifecycleStatus: "unavailable" }, [reservedClaim])).toBe("unavailable");
  });

  it("derives available, reserved, and purchased from claim quantities", () => {
    expect(deriveDisplayStatus(item, [])).toBe("available");
    expect(deriveDisplayStatus(item, [reservedClaim])).toBe("available");
    expect(deriveDisplayStatus(item, [reservedClaim, { ...reservedClaim, id: "second" }])).toBe("reserved");
    expect(deriveDisplayStatus({ ...item, requestedQuantity: 1 }, [{ ...reservedClaim, status: "purchased" }])).toBe("purchased");
  });
});

