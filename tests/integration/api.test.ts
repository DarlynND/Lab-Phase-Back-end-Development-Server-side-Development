import { describe, it, expect, beforeAll, afterAll } from "vitest";
import request from "supertest";
import { createApp } from "../../src/app.js";
import { prisma } from "../../src/lib/prisma.js";

const app = createApp();

/** Contact de test — contextualisation Sénégal */
const contactSenegal = {
  name: "Fatou Sall",
  countryCode: "+221",
  phone: "78 456 12 34",
  email: "fatou.sall@test.sn",
  address: "Mermoz, Villa n° 12 — près marché Tilène",
  country: "SN",
  province: "dakar",
  zip: "11000",
};

beforeAll(async () => {
  try {
    await prisma.$queryRaw`SELECT 1`;
  } catch (err) {
    console.error(
      "[tests] PostgreSQL indisponible. Lancez : docker compose up -d db && pnpm db:seed",
    );
    throw err;
  }
});

afterAll(async () => {
  await prisma.$disconnect();
});

describe("API REST — intégration", () => {
  it("GET / — métadonnées API", async () => {
    const res = await request(app).get("/");
    expect(res.status).toBe(200);
    expect(res.body.name).toBe("WokaTroc API");
  });

  it("GET /api/v1/health — base connectée", async () => {
    const res = await request(app).get("/api/v1/health");
    expect(res.status).toBe(200);
    expect(res.body.data).toEqual({ status: "ok", db: "connected" });
  });

  it("GET /api/v1/products — catalogue (≥ 7 produits)", async () => {
    const res = await request(app).get("/api/v1/products");
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body.data)).toBe(true);
    expect(res.body.data.length).toBeGreaterThanOrEqual(7);
  });

  it("GET /api/v1/products/asus-zenbook — détail produit", async () => {
    const res = await request(app).get("/api/v1/products/asus-zenbook");
    expect(res.status).toBe(200);
    expect(res.body.data.id).toBe("asus-zenbook");
    expect(res.body.data.brand).toBe("ASUS");
  });

  it("GET /api/v1/products/inconnu — 404", async () => {
    const res = await request(app).get("/api/v1/products/produit-inexistant");
    expect(res.status).toBe(404);
    expect(res.body.error?.code).toBe("PRODUCT_NOT_FOUND");
  });

  it("GET /api/v1/shipping/methods — transporteurs Sénégal", async () => {
    const res = await request(app).get("/api/v1/shipping/methods");
    expect(res.status).toBe(200);
    expect(res.body.data).toHaveLength(3);
    const names = res.body.data.map((c: { name: string }) => c.name);
    expect(names).toContain("Colis Rapide SN");
  });

  it("GET /api/v1/orders/WK-2A4F9C — commande démo seed", async () => {
    const res = await request(app).get("/api/v1/orders/WK-2A4F9C");
    expect(res.status).toBe(200);
    expect(res.body.data.contact.country).toBe("SN");
    expect(res.body.data.status).toBe("expedie");
  });

  it("GET /api/v1/orders/WK-2A4F9C/tracking — suivi public", async () => {
    const res = await request(app).get("/api/v1/orders/WK-2A4F9C/tracking");
    expect(res.status).toBe(200);
    expect(res.body.data.id).toBe("WK-2A4F9C");
    expect(res.body.data.history.length).toBeGreaterThanOrEqual(1);
    expect(res.body.data).not.toHaveProperty("contact");
  });

  it("POST /api/v1/orders — création commande (contact SN + momo)", async () => {
    const res = await request(app)
      .post("/api/v1/orders")
      .send({
        items: [{ productId: "brosse-dent", qty: 1 }],
        contact: contactSenegal,
        carrierId: "tiki",
        paymentMethod: "momo",
      });

    expect(res.status).toBe(201);
    expect(res.body.data.id).toMatch(/^WK-[0-9A-Z]{6}$/);
    expect(res.body.data.contact.name).toBe("Fatou Sall");
    expect(res.body.data.paymentMethod).toBe("momo");
    expect(res.body.data.status).toBe("en_preparation");
    expect(res.body.data.total).toBeGreaterThan(0);
  });

  it("POST /api/v1/orders — rejet si panier vide", async () => {
    const res = await request(app)
      .post("/api/v1/orders")
      .send({
        items: [],
        contact: contactSenegal,
        carrierId: "jne",
        paymentMethod: "card",
      });
    expect(res.status).toBe(400);
  });

  it("PATCH /api/v1/admin/orders/WK-71B0DE/status — mise à jour admin", async () => {
    const res = await request(app)
      .patch("/api/v1/admin/orders/WK-71B0DE/status")
      .send({ status: "expedie", note: "Colis quitté l'entrepôt — Dakar" });

    expect(res.status).toBe(200);
    expect(res.body.data.status).toBe("expedie");
  });
});
