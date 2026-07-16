import { Request, Response, NextFunction } from "express";
import { HttpError } from "../utils/http-error.js";

// Agar ZodErrorni middleware ichida next(error) orqali yuborsang, uni shu global error handlerda ushlash kerak.
// Sababi: barcha validation xatolarining response formati bitta joyda boshqariladi.
export const errorMiddleware = (
  err: HttpError,
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  const statusCode = err.statusCode || 500;

  res.status(statusCode).json({
    success: false,
    message: err.message || "Serverda xatolik yuz berdi",
  });
};
