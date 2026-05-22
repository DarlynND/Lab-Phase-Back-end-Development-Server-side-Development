import type { Response } from "express";

export function sendData<T>(res: Response, data: T, status = 200) {
  return res.status(status).json({ data });
}

export function sendError(
  res: Response,
  message: string,
  code: string,
  status = 400,
) {
  return res.status(status).json({ error: { message, code } });
}
