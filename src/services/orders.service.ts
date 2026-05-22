import type { OrderStatus } from "@prisma/client";
import { prisma } from "../lib/prisma.js";
import { AppError } from "../middleware/errorHandler.js";
import type { CreateOrderInput, OrderResponse, TrackingResponse } from "../types/index.js";
import { generateOrderId } from "../utils/orderId.js";

function mapOrder(order: {
  id: string;
  date: Date;
  contact: unknown;
  carrierId: string;
  carrierPrice: number;
  paymentMethod: "card" | "momo";
  subtotal: number;
  shipping: number;
  total: number;
  status: OrderStatus;
  items: { productId: string; name: string; image: string; price: number; qty: number; variant: string | null }[];
  history: { at: Date; status: OrderStatus; note: string | null }[];
}): OrderResponse {
  return {
    id: order.id,
    date: order.date.toISOString(),
    items: order.items.map((i) => ({
      id: i.productId,
      name: i.name,
      image: i.image,
      price: i.price,
      qty: i.qty,
      ...(i.variant ? { variant: i.variant } : {}),
    })),
    contact: order.contact as OrderResponse["contact"],
    carrier: { id: order.carrierId, price: order.carrierPrice },
    paymentMethod: order.paymentMethod,
    subtotal: order.subtotal,
    shipping: order.shipping,
    total: order.total,
    status: order.status,
    history: order.history.map((h) => ({
      at: h.at.toISOString(),
      status: h.status,
      ...(h.note ? { note: h.note } : {}),
    })),
  };
}

const orderInclude = {
  items: true,
  history: { orderBy: { at: "asc" as const } },
};

export async function listOrders(status?: OrderStatus) {
  const orders = await prisma.order.findMany({
    where: status ? { status } : undefined,
    include: orderInclude,
    orderBy: { date: "desc" },
  });
  return orders.map(mapOrder);
}

export async function getOrderById(id: string) {
  const order = await prisma.order.findUnique({
    where: { id },
    include: orderInclude,
  });
  if (!order) throw new AppError("Commande introuvable", "ORDER_NOT_FOUND", 404);
  return mapOrder(order);
}

export async function getOrderTracking(id: string): Promise<TrackingResponse> {
  const order = await prisma.order.findUnique({
    where: { id },
    include: { history: { orderBy: { at: "asc" } } },
  });
  if (!order) throw new AppError("Commande introuvable", "ORDER_NOT_FOUND", 404);
  return {
    id: order.id,
    status: order.status,
    history: order.history.map((h) => ({
      at: h.at.toISOString(),
      status: h.status,
      ...(h.note ? { note: h.note } : {}),
    })),
  };
}

export async function createOrder(input: CreateOrderInput) {
  const carrier = await prisma.carrier.findUnique({ where: { id: input.carrierId } });
  if (!carrier) throw new AppError("Transporteur introuvable", "CARRIER_NOT_FOUND", 404);

  const productIds = input.items.map((i) => i.productId);
  const products = await prisma.product.findMany({ where: { id: { in: productIds } } });

  if (products.length !== productIds.length) {
    throw new AppError("Un ou plusieurs produits sont introuvables", "PRODUCT_NOT_FOUND", 404);
  }

  const productMap = new Map(products.map((p) => [p.id, p]));
  let subtotal = 0;
  const lineItems: {
    productId: string;
    name: string;
    image: string;
    price: number;
    qty: number;
    variant: string | null;
  }[] = [];

  for (const item of input.items) {
    const product = productMap.get(item.productId)!;
    if (product.stock < item.qty) {
      throw new AppError(
        `Stock insuffisant pour « ${product.name} » (${product.stock} disponible)`,
        "INSUFFICIENT_STOCK",
        400,
      );
    }
    const lineTotal = product.price * item.qty;
    subtotal += lineTotal;
    lineItems.push({
      productId: product.id,
      name: product.name,
      image: product.image,
      price: product.price,
      qty: item.qty,
      variant: item.variant ?? null,
    });
  }

  const shipping = carrier.price;
  const total = subtotal + shipping;
  const now = new Date();
  const orderId = generateOrderId();

  const order = await prisma.$transaction(async (tx) => {
    for (const item of input.items) {
      await tx.product.update({
        where: { id: item.productId },
        data: { stock: { decrement: item.qty } },
      });
    }

    return tx.order.create({
      data: {
        id: orderId,
        date: now,
        contact: input.contact,
        carrierId: carrier.id,
        carrierPrice: shipping,
        paymentMethod: input.paymentMethod,
        subtotal,
        shipping,
        total,
        status: "en_preparation",
        items: { create: lineItems },
        history: {
          create: {
            at: now,
            status: "en_preparation",
            note: "Commande créée",
          },
        },
      },
      include: orderInclude,
    });
  });

  return mapOrder(order);
}

export async function updateOrderStatus(id: string, status: OrderStatus, note?: string) {
  const existing = await prisma.order.findUnique({ where: { id } });
  if (!existing) throw new AppError("Commande introuvable", "ORDER_NOT_FOUND", 404);

  const now = new Date();
  const order = await prisma.order.update({
    where: { id },
    data: {
      status,
      history: {
        create: { at: now, status, note: note ?? null },
      },
    },
    include: orderInclude,
  });

  return mapOrder(order);
}
