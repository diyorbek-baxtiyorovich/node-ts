import {Request, Response, NextFunction} from "express";
import {HttpError} from "../utils/http-error.js";

export const notFoundMiddleware = (req: Request, res: Response, next: NextFunction): void => {
    next(new HttpError(404, "Sahifa topilmadi"));
}