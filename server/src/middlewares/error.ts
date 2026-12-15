import type { ErrorRequestHandler } from "express";

interface AppError extends Error {
  code?: number;
  keyPattern?: Record<string, unknown>;
  status?: number;
}

const errorHandler: ErrorRequestHandler = (err: AppError, _req, res, _next) => {
  if (err.name === "CastError") {
    return res.status(400).json({ message: "Invalid id" });
  }
  if (err.name === "ValidationError") {
    return res.status(400).json({ message: err.message });
  }
  if (err.code === 11000) {
    const field = Object.keys(err.keyPattern ?? {})[0] ?? "value";
    return res.status(409).json({ message: `${field} already exists` });
  }
  // JSON مكسور من express.json() وأخطاء 4xx الجاهزة
  if (err.status && err.status >= 400 && err.status < 500) {
    return res.status(err.status).json({ message: "Bad request" });
  }

  console.error(err); // الأخطاء غير المتوقعة بس
  return res.status(500).json({ message: "Something went wrong" });
};

export default errorHandler;
