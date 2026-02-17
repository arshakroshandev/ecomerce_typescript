import { Response, NextFunction } from "express";
import { AuthRequest } from "../../middleware/auth.middleware";
import { Order } from "./order.modal";
import { createOrderInput } from "./order.schema";

export const createOrder = async (
  req: AuthRequest<{}, {}, createOrderInput>,
  res: Response,
  next: NextFunction,
) => {
  try {
    req.body.user = req.user?._id.toString() as string;
    await Order.create(req.body);
    res.status(201).json({ message: "success" });
  } catch (error) {
    next(error);
  }
};

export const getOrders = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction,
) => {
  try {
    if (!req.user?._id) {
      return res.status(400).json({ message: "user id not found" });
    }
    const data = await Order.find({
      user: req.user?._id.toString(),
    });

    res.status(200).json({ message: "success", data });
  } catch (error) {
    next(error);
  }
};
