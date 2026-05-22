import type { NextFunction, Request, Response } from "express";
import { ZodError } from "zod";
import { Prisma } from "@prisma/client";
import { sendError } from "../utils/apiResponse.js";

export class AppError extends Error {
  constructor(
    message: string,
    public code: string,
    public status = 400,
  ) {
    super(message);
    this.name = "AppError";
  }
}

export function errorHandler(
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction,
) {
  if (err instanceof AppError) {
    return sendError(res, err.message, err.code, err.status);
  }

  if (err instanceof ZodError) {
    const message = err.errors.map((e) => e.message).join("; ");
    return sendError(res, message, "VALIDATION_ERROR", 400);
  }

  if (err instanceof Prisma.PrismaClientKnownRequestError) {
    if (err.code === "P2025") {
      return sendError(res, "Ressource introuvable", "NOT_FOUND", 404);
    }
    if (err.code === "P2002") {
      return sendError(res, "Conflit de données", "CONFLICT", 409);
    }
  }

  console.error(err);
  return sendError(
    res,
    "Erreur interne du serveur",
    "INTERNAL_ERROR",
    500,
  );
}

export function notFoundHandler(_req: Request, res: Response) {
  return sendError(res, "Route introuvable", "NOT_FOUND", 404);
}
