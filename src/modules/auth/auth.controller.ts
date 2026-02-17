import { Request, Response, NextFunction } from "express";
import bcrypt from "bcrypt";
import { User } from "../user/user.modal";
import { signToken } from "../../utils/jwt";
import { loginInput, RegisterInput } from "./auth.schema";

export const register = async (
  req: Request<{}, {}, RegisterInput>,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { name, email, password } = req.body;

    const hashedPassword = await bcrypt.hash(password, 12);

    const user = await User.create({ name, email, password: hashedPassword });

    res.status(201).json({
      message: "success",
      data: { token: signToken(user._id.toString()) },
    });
  } catch (error) {
    next(error);
  }
};

export const login = async (
  req: Request<{}, {}, loginInput>,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email }).select("password").lean();

    const isPasswordCorrect = await bcrypt.compare(
      password,
      user?.password as string,
    );
    if (!user || !isPasswordCorrect) {
      return res.status(401).json({ message: "Incorrect emailor password" });
    }

    return res.status(200).json({
      message: "success",
      data: { token: signToken(user._id.toString()) },
    });
  } catch (error) {
    next(error);
  }
};
