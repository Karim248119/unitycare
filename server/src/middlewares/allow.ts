import type { NextFunction, Request, Response } from "express";
import type { Role } from "../types/roles";

export default function allow(...roles: Role[]) {
  return (req: Request, res: Response, next: NextFunction) => {
    if (req.user && roles.includes(req.user.role)) {
      return next();
    }
    res.status(403).json({ message: "Forbidden" });
  };
}
