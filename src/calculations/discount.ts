import Decimal from "decimal.js";
import type { Money, Discount } from "../types/financial";

export function calculateDiscount(
  subtotal: Money,
  discount: Discount
): string {
  const amount = new Decimal(subtotal);
  const value = new Decimal(discount.value);

  if (!amount.isFinite() || amount.lt(0)) {
    throw new Error("Invalid subtotal");
  }

  if (!value.isFinite() || value.lt(0)) {
    throw new Error("Invalid discount value");
  }

  if (discount.type === "percentage") {
    if (value.gt(100)) {
      throw new Error("Percentage cannot exceed 100");
    }

    return amount.times(value).div(100).toString();
  }

  if (discount.type !== "fixed") {
    throw new Error("Unsupported discount type");
  }

  if (value.gt(amount)) {
    throw new Error("Discount cannot exceed subtotal");
  }

  return value.toString();
}