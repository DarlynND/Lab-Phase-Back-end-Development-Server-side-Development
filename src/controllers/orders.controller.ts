import type { Request, Response, NextFunction } from "express";
import type { OrderStatus } from "@prisma/client";
import * as ordersService from "../services/orders.service.js";
import { createOrderSchema, updateStatusSchema } from "../validators/orders.js";
import { sendData } from "../utils/apiResponse.js";
import { paramId } from "../utils/params.js";

export async function listOrders(req: Request, res: Response, next: NextFunction) {
  try {
    const status =
      typeof req.query.status === "string" &&
      ["en_preparation", "expedie", "livre", "annule"].includes(req.query.status)
        ? (req.query.status as OrderStatus)
        : undefined;
    const orders = await ordersService.listOrders(status);
    return sendData(res, orders);
  } catch (err) {
    next(err);
  }
}

export async function getOrder(req: Request, res: Response, next: NextFunction) {
  try {
    const order = await ordersService.getOrderById(paramId(req.params.id));
    return sendData(res, order);
  } catch (err) {
    next(err);
  }
}

export async function getTracking(req: Request, res: Response, next: NextFunction) {
  try {
    const tracking = await ordersService.getOrderTracking(paramId(req.params.id));
    return sendData(res, tracking);
  } catch (err) {
    next(err);
  }
}

export async function createOrder(req: Request, res: Response, next: NextFunction) {
  try {
    const body = createOrderSchema.parse(req.body);
    const order = await ordersService.createOrder(body);
    return sendData(res, order, 201);
  } catch (err) {
    next(err);
  }
}

export async function updateStatus(req: Request, res: Response, next: NextFunction) {
  try {
    const body = updateStatusSchema.parse(req.body);
    const order = await ordersService.updateOrderStatus(
      paramId(req.params.id),
      body.status,
      body.note,
    );
    return sendData(res, order);
  } catch (err) {
    next(err);
  }
}
