import type { Prisma, ProductCondition } from "@prisma/client";
import { prisma } from "../lib/prisma.js";
import { AppError } from "../middleware/errorHandler.js";

export type ProductFilters = {
  q?: string;
  brand?: string;
  category?: string;
  condition?: ProductCondition;
};

function buildWhere(filters: ProductFilters): Prisma.ProductWhereInput {
  const where: Prisma.ProductWhereInput = {};

  if (filters.brand) where.brand = filters.brand;
  if (filters.category) where.category = filters.category;
  if (filters.condition) where.condition = filters.condition;

  if (filters.q) {
    const q = filters.q.trim();
    where.OR = [
      { name: { contains: q, mode: "insensitive" } },
      { brand: { contains: q, mode: "insensitive" } },
      { description: { contains: q, mode: "insensitive" } },
      { category: { contains: q, mode: "insensitive" } },
    ];
  }

  return where;
}

export async function listProducts(filters: ProductFilters = {}) {
  return prisma.product.findMany({
    where: buildWhere(filters),
    orderBy: { name: "asc" },
  });
}

export async function getProductById(id: string) {
  const product = await prisma.product.findUnique({ where: { id } });
  if (!product) throw new AppError("Produit introuvable", "PRODUCT_NOT_FOUND", 404);
  return product;
}

export async function getRelatedProducts(id: string, limit = 4) {
  const product = await getProductById(id);
  return prisma.product.findMany({
    where: { category: product.category, id: { not: id } },
    take: limit,
    orderBy: { rating: "desc" },
  });
}

export async function listCategories() {
  const rows = await prisma.product.findMany({
    select: { category: true },
    distinct: ["category"],
    orderBy: { category: "asc" },
  });
  return rows.map((r) => ({ name: r.category, slug: r.category }));
}

export async function listBrands() {
  const rows = await prisma.product.findMany({
    select: { brand: true },
    distinct: ["brand"],
    orderBy: { brand: "asc" },
  });
  return rows.map((r) => r.brand);
}
