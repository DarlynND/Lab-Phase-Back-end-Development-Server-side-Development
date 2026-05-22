import { describe, it, expect } from "vitest";
import { generateOrderId } from "../../src/utils/orderId.js";

describe("generateOrderId", () => {
  it("génère un identifiant au format WK-XXXXXX", () => {
    const id = generateOrderId();
    expect(id).toMatch(/^WK-[0-9A-Z]{6}$/);
  });

  it("génère des identifiants distincts", () => {
    const ids = new Set(Array.from({ length: 20 }, () => generateOrderId()));
    expect(ids.size).toBe(20);
  });
});
