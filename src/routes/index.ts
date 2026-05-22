import { Router } from "express";
import * as productsController from "../controllers/products.controller.js";
import * as shippingController from "../controllers/shipping.controller.js";
import * as ordersController from "../controllers/orders.controller.js";
import * as healthController from "../controllers/health.controller.js";

const router = Router();

router.get("/health", healthController.healthCheck);

router.get("/products", productsController.listProducts);
router.get("/products/:id/related", productsController.getRelatedProducts);
router.get("/products/:id", productsController.getProduct);
router.get("/categories", productsController.listCategories);
router.get("/brands", productsController.listBrands);

router.get("/shipping/methods", shippingController.listMethods);

router.get("/orders", ordersController.listOrders);
router.post("/orders", ordersController.createOrder);
router.get("/orders/:id/tracking", ordersController.getTracking);
router.get("/orders/:id", ordersController.getOrder);

router.get("/admin/orders", ordersController.listOrders);
router.patch("/admin/orders/:id/status", ordersController.updateStatus);

export default router;
