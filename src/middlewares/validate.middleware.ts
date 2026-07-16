import { Request, Response, NextFunction } from "express";
import { z } from "zod";

import { HttpError } from "../utils/http-error.js";

type ValidateTarget = "body" | "params" | "query";

export const validate =
  (schema: z.ZodType, target: ValidateTarget = "body") =>
  (req: Request, res: Response, next: NextFunction): void => {
    const result = schema.safeParse(req[target]);

    if (!result.success) {
      const message = result.error.issues[0]?.message;

      throw new HttpError(400, message || "Validation xatoligi");
    }

    req[target] = result.data;

    next();
  };
