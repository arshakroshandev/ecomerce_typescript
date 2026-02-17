import { Router } from "express";
import { createProduct, getProducts } from "./product.controller";
import { protect } from "../../middleware/auth.middleware";
import { validate } from "../../middleware/validate.middleware";
import { createProductSchema } from "./product.schema";

const router = Router();

router.post("/", protect, validate(createProductSchema), createProduct);
router.get("/", getProducts);

export default router;
