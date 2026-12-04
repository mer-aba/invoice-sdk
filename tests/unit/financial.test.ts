import { describe, it, expect } from "vitest";

import {
  calculateLineTotal,
  calculateSubtotal,
  calculateDiscount,
} from "../../src";

describe("Financial calculation engine", () => {
  it("calculates a line item total", () => {
    expect(
      calculateLineTotal({
        description: "Hosting",
        quantity: 2,
        unitPrice: 50000,
      })
    ).toBe("100000");
  });

  it("calculates invoice subtotal", () => {
    expect(
      calculateSubtotal([
        {
          description: "Website development",
          quantity: 1,
          unitPrice: 950000,
        },
        {
          description: "Hosting",
          quantity: 1,
          unitPrice: 50000,
        },
      ])
    ).toBe("1000000");
  });

  it("handles decimal precision", () => {
    expect(
      calculateSubtotal([
        {
          description: "Item A",
          quantity: 1,
          unitPrice: "0.1",
        },
        {
          description: "Item B",
          quantity: 1,
          unitPrice: "0.2",
        },
      ])
    ).toBe("0.3");
  });

  it("handles empty line items", () => {
    expect(calculateSubtotal([])).toBe("0");
  });

  it("calculates percentage discounts", () => {
    expect(
      calculateDiscount(1000000, {
        type: "percentage",
        value: 10,
      })
    ).toBe("100000");
  });

  it("calculates fixed discounts", () => {
    expect(
      calculateDiscount(1000000, {
        type: "fixed",
        value: 50000,
      })
    ).toBe("50000");
  });

  it("rejects excessive percentage discounts", () => {
    expect(() =>
      calculateDiscount(1000000, {
        type: "percentage",
        value: 110,
      })
    ).toThrow();
  });

  it("rejects negative quantities", () => {
    expect(() =>
      calculateLineTotal({
        description: "Invalid item",
        quantity: -1,
        unitPrice: 100,
      })
    ).toThrow();
  });

  it("rejects negative prices", () => {
    expect(() =>
      calculateLineTotal({
        description: "Invalid item",
        quantity: 1,
        unitPrice: -100,
      })
    ).toThrow();
  });

  it("rejects excessive fixed discounts", () => {
    expect(() =>
      calculateDiscount(100, {
        type: "fixed",
        value: 200,
      })
    ).toThrow();
  });
});