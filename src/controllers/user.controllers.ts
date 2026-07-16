import { Request, Response } from "express";

import {
  CreateUserBody,
  IdParam,
  UpdateUserBody,
  UserResponse,
} from "../types/dataTypes.js";
import { UserModel } from "../models/user.model.js";

export const getUsersAll = (
  req: Request,
  res: Response<UserResponse>,
): void => {
  const response: UserResponse = {
    success: true,
    message: "Barcha foydalanuvchilar ro'yxati",
    data: UserModel.findAll(),
  };

  res.json(response);
};

export const getUserById = (
  req: Request<IdParam>,
  res: Response<UserResponse>,
): void => {
  const id = Number(req.params.id);

  const user = UserModel.findById(id);

  if (!user) {
    res.status(404).json({
      success: false,
      message: "Foydalanuvchi topilmadi",
    });
    return;
  }

  res.json({
    success: true,
    message: "Foydalanuvchi topildi",
    data: user,
  });
};

export const createUser = (
  req: Request<unknown, unknown, CreateUserBody>,
  res: Response<UserResponse>,
): void => {
  const newUser = UserModel.create(req.body);

  const response: UserResponse = {
    success: true,
    message: "Foydalanuvchi yaratildi",
    data: newUser,
  };

  res.status(201).json(response);
};

export const updateUser = (
  req: Request<IdParam, unknown, UpdateUserBody>,
  res: Response<UserResponse>,
): void => {
  const id = Number(req.params.id);

  const user = UserModel.update(id, req.body);

  if (!user) {
    res.status(404).json({
      success: false,
      message: "Foydalanuvchi topilmadi",
    });
    return;
  }

  res.status(200).json({
    success: true,
    message: "Foydalanuvchi yangilandi",
    data: user,
  });
};
