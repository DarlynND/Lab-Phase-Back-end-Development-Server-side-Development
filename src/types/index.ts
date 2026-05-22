import type { OrderStatus, PaymentMethod, ProductCondition } from "@prisma/client";

export type ContactInfo = {
  name: string;
  countryCode: string;
  phone: string;
  email: string;
  address: string;
  country: string;
  province: string;
  zip: string;
};

export type VariantOption = { label: string; value: string; priceDelta?: number };
export type ProductVariants = { name: string; options: VariantOption[] };

export type OrderItemInput = {
  productId: string;
  qty: number;
  variant?: string;
};

export type CreateOrderInput = {
  items: OrderItemInput[];
  contact: ContactInfo;
  carrierId: string;
  paymentMethod: PaymentMethod;
};

export type OrderResponse = {
  id: string;
  date: string;
  items: {
    id: string;
    name: string;
    image: string;
    price: number;
    qty: number;
    variant?: string;
  }[];
  contact: ContactInfo;
  carrier: { id: string; price: number };
  paymentMethod: PaymentMethod;
  subtotal: number;
  shipping: number;
  total: number;
  status: OrderStatus;
  history: { at: string; status: OrderStatus; note?: string }[];
};

export type TrackingResponse = {
  id: string;
  status: OrderStatus;
  history: { at: string; status: OrderStatus; note?: string }[];
};

export { OrderStatus, PaymentMethod, ProductCondition };
