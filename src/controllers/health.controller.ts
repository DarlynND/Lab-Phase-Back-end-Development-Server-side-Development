import type { Request, Response, NextFunction } from "express";
import { prisma } from "../lib/prisma.js";
import { sendData } from "../utils/apiResponse.js";

export async function healthCheck(_req: Request, res: Response, next: NextFunction) {
  try {
    await prisma.$queryRaw`SELECT 1`;
    return sendData(res, { status: "ok", db: "connected" });
  } catch (err) {
    next(err);
  }
}
