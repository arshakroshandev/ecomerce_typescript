import { Request, Response, NextFunction } from "express";

export const globalErrorHandler = async (
  error: Error,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  return res.status(500).json({ message: "Internal server error", error });
};
