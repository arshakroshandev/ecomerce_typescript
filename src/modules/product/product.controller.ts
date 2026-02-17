import { Request, Response, NextFunction } from "express";
import { IProduct, Product } from "./product.modal";
import { AuthRequest } from "../../middleware/auth.middleware";
import fetchData from "../../utils/fetchPaginatedData";
import { CreateProductInput } from "./product.schema";
import { deleteCache, getCache, setCache } from "../../utils/cache";

export const createProduct = async (
  req: AuthRequest<{}, {}, CreateProductInput>,
  res: Response,
  next: NextFunction,
) => {
  try {
    await Product.create(req.body);
    await deleteCache("products:all");
    res.status(201).json({ message: "success" });
  } catch (error) {
    next(error);
  }
};

export const getProducts = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const cacheKey = "products:all";
    const cachedProducts = await getCache<(typeof Product)[]>(cacheKey);
    if (cachedProducts) {
      return res.status(200).json({ message: "success", data: cachedProducts });
    }
    const data = await fetchData(
      Product,
      {},
      Number(req.query.page),
      Number(req.query.limit),
    );

    await setCache(cacheKey, JSON.stringify(data), 120);
    res.status(200).json({ message: "success", data });
  } catch (error) {
    next(error);
  }
};
