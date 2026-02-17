import { Router } from "express";
import { createOrder, getOrders } from "./order.controller";
import { createOrderSchema } from "./order.schema";
import { validate } from "../../middleware/validate.middleware";

const router = Router();

router.post("/", validate(createOrderSchema), createOrder);
router.get("/", getOrders);

export default router;
