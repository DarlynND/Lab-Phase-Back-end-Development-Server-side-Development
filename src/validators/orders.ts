import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2).max(100),
  countryCode: z.string().min(2),
  phone: z.string().trim().min(6).max(20),
  email: z.string().trim().email().max(255),
  address: z.string().trim().min(5).max(255),
  country: z.string().min(1),
  province: z.string().min(1),
  zip: z.string().trim().min(3).max(10),
});

export const createOrderSchema = z.object({
  items: z
    .array(
      z.object({
        productId: z.string().min(1),
        qty: z.number().int().min(1).max(99),
        variant: z.string().optional(),
      }),
    )
    .min(1),
  contact: contactSchema,
  carrierId: z.string().min(1),
  paymentMethod: z.enum(["card", "momo"]),
});

export const updateStatusSchema = z.object({
  status: z.enum(["en_preparation", "expedie", "livre", "annule"]),
  note: z.string().trim().max(500).optional(),
});
