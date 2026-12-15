import type { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import { ROLES, type Role } from "../types/roles";

export default function auth(req: Request, res: Response, next: NextFunction) {
  const header = req.header("Authorization");
  if (!header?.startsWith("Bearer ")) {
    return res.status(401).json({ message: "No token" });
  }

  try {
    const payload = jwt.verify(header.split(" ")[1], process.env.JWT_SECRET!);

    if (
      typeof payload === "string" ||
      typeof payload.id !== "string" ||
      !ROLES.includes(payload.role as Role)
    ) {
      return res.status(401).json({ message: "Invalid token" });
    }

    req.user = { id: payload.id, role: payload.role as Role };
    next();
  } catch {
    res.status(401).json({ message: "Invalid or expired token" });
  }
}
