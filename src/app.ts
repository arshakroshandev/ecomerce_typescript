import express from "express";
import authRoutes from "./modules/auth/auth.routes";
import productRoutes from "./modules/product/product.routes";
import orderRoutes from "./modules/order/order.routes";
import { globalErrorHandler } from "./middleware/errorhandler.middleware";
import { protect } from "./middleware/auth.middleware";

const app = express();
app.use(express.json());

app.get("/health", (req, res) => {
  res.send("OK");
});
app.use("/auth", authRoutes);
app.use("/product", productRoutes);
app.use("/order", protect, orderRoutes);

app.use(globalErrorHandler);

export default app;
