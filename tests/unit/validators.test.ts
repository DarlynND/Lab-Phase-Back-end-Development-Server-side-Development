import { describe, it, expect } from "vitest";
import {
  contactSchema,
  createOrderSchema,
  updateStatusSchema,
} from "../../src/validators/orders.js";

/** Contact type client sénégalais (exemple cours / démo) */
const contactSenegal = {
  name: "Amadou Diop",
  countryCode: "+221",
  phone: "77 123 45 67",
  email: "amadou.diop@wokatroc.sn",
  address: "Avenue Cheikh Anta Diop, Plateau",
  country: "SN",
  province: "dakar",
  zip: "12500",
};

describe("contactSchema", () => {
  it("accepte un contact valide au Sénégal", () => {
    expect(contactSchema.safeParse(contactSenegal).success).toBe(true);
  });

  it("rejette un e-mail invalide", () => {
    const result = contactSchema.safeParse({ ...contactSenegal, email: "pas-un-email" });
    expect(result.success).toBe(false);
  });

  it("rejette un numéro trop court", () => {
    const result = contactSchema.safeParse({ ...contactSenegal, phone: "12" });
    expect(result.success).toBe(false);
  });
});

describe("createOrderSchema", () => {
  it("accepte une commande complète avec Mobile Money", () => {
    const result = createOrderSchema.safeParse({
      items: [{ productId: "brosse-dent", qty: 1 }],
      contact: contactSenegal,
      carrierId: "jne",
      paymentMethod: "momo",
    });
    expect(result.success).toBe(true);
  });

  it("rejette un panier vide", () => {
    const result = createOrderSchema.safeParse({
      items: [],
      contact: contactSenegal,
      carrierId: "dhl",
      paymentMethod: "card",
    });
    expect(result.success).toBe(false);
  });
});

describe("updateStatusSchema", () => {
  it("accepte un changement de statut avec note", () => {
    const result = updateStatusSchema.safeParse({
      status: "livre",
      note: "Remise au point relais — Plateau",
    });
    expect(result.success).toBe(true);
  });

  it("rejette un statut inconnu", () => {
    const result = updateStatusSchema.safeParse({ status: "en_cours" });
    expect(result.success).toBe(false);
  });
});
