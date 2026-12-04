import Decimal from "decimal.js";
import type { LineItem } from "../types/financial";

export function calculateLineTotal(
  item: LineItem
): string {
  const quantity = new Decimal(item.quantity);
  const unitPrice = new Decimal(item.unitPrice);

  if (!quantity.isFinite() || quantity.lte(0)) {
    throw new Error("Quantity must be greater than zero");
  }

  if (!unitPrice.isFinite() || unitPrice.lt(0)) {
    throw new Error("Unit price cannot be negative or non-finite");
  }

  return quantity.times(unitPrice).toString();
}

export function calculateSubtotal(
  items: LineItem[]
): string {
  return items
    .reduce(
      (total, item) => total.plus(calculateLineTotal(item)),
      new Decimal(0)
    )
    .toString();
}