import type { Request, Response, NextFunction } from "express";
import * as shippingService from "../services/shipping.service.js";
import { sendData } from "../utils/apiResponse.js";

export async function listMethods(_req: Request, res: Response, next: NextFunction) {
  try {
    const carriers = await shippingService.listCarriers();
    return sendData(res, carriers);
  } catch (err) {
    next(err);
  }
}
