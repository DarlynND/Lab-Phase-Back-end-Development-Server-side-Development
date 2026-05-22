import type { Request, Response, NextFunction } from "express";
import type { ProductCondition } from "@prisma/client";
import * as productsService from "../services/products.service.js";
import { sendData } from "../utils/apiResponse.js";
import { paramId } from "../utils/params.js";

export async function listProducts(req: Request, res: Response, next: NextFunction) {
  try {
    const { q, brand, category, condition } = req.query;
    const products = await productsService.listProducts({
      q: typeof q === "string" ? q : undefined,
      brand: typeof brand === "string" ? brand : undefined,
      category: typeof category === "string" ? category : undefined,
      condition:
        typeof condition === "string" &&
        (condition === "neuf" || condition === "reconditionne")
          ? (condition as ProductCondition)
          : undefined,
    });
    return sendData(res, products);
  } catch (err) {
    next(err);
  }
}

export async function getProduct(req: Request, res: Response, next: NextFunction) {
  try {
    const product = await productsService.getProductById(paramId(req.params.id));
    return sendData(res, product);
  } catch (err) {
    next(err);
  }
}

export async function getRelatedProducts(req: Request, res: Response, next: NextFunction) {
  try {
    const related = await productsService.getRelatedProducts(paramId(req.params.id));
    return sendData(res, related);
  } catch (err) {
    next(err);
  }
}

export async function listCategories(_req: Request, res: Response, next: NextFunction) {
  try {
    const categories = await productsService.listCategories();
    return sendData(res, categories);
  } catch (err) {
    next(err);
  }
}

export async function listBrands(_req: Request, res: Response, next: NextFunction) {
  try {
    const brands = await productsService.listBrands();
    return sendData(res, brands);
  } catch (err) {
    next(err);
  }
}
