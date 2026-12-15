import bcrypt from "bcrypt";
import userModel from "../models/user";
import { validateLogin, validateRegister } from "../utils/validators";
import type { Request, Response } from "express";

const login = async (req: Request, res: Response) => {
  const result = validateLogin(req.body);
  if (!result.success)
    return res.status(400).json({ errors: result.error.issues });

  const { email, password } = result.data;
  const user = await userModel.findOne({ email });
  const valid = user && (await bcrypt.compare(password, user.password));
  if (!valid)
    return res.status(401).json({ message: "Invalid email or password" });

  res.json({ token: user.generateAuthToken() });
};

const register = async (req: Request, res: Response) => {
  const result = validateRegister(req.body);
  if (!result.success)
    return res.status(400).json({ errors: result.error.issues });

  const { name, email, password } = result.data;
  const hashed = await bcrypt.hash(password, 10);

  const user = await userModel.create({ name, email, password: hashed });
  res.status(201).json({
    token: user.generateAuthToken(),
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
  });
};

export { login, register };
