import { Router } from "express";

import {
  getUsersAll,
  getUserById,
  createUser,
  updateUser,
} from "../controllers/user.controllers.js";

import { validate } from "../middlewares/validate.middleware.js";

import {
  createUserSchema,
  updateUserSchema,
  idParamSchema,
} from "../schemas/user.schema.js";

const userRouter = Router();

userRouter.get("/", getUsersAll);

userRouter.get("/:id", validate(idParamSchema, "params"), getUserById);

userRouter.post("/", validate(createUserSchema, "body"), createUser);

userRouter.patch(
  "/:id",
  validate(idParamSchema, "params"),
  validate(updateUserSchema, "body"),
  updateUser,
);

userRouter.put(
  "/:id",
  validate(idParamSchema, "params"),
  validate(updateUserSchema, "body"),
  updateUser,
);

export default userRouter;
