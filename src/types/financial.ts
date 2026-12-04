export type Money = string | number;

export interface LineItem {
  description: string;
  quantity: Money;
  unitPrice: Money;
}

export interface Discount {
  type: "fixed" | "percentage";
  value: Money;
}

export interface Tax {
  name: string;
  rate: Money;
  inclusive?: boolean;
}