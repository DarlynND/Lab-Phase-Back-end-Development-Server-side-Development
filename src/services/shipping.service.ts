import { prisma } from "../lib/prisma.js";

export async function listCarriers() {
  return prisma.carrier.findMany({ orderBy: { price: "asc" } });
}

export async function getCarrierById(id: string) {
  return prisma.carrier.findUnique({ where: { id } });
}
