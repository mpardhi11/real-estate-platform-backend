import { NextFunction, Request, Response } from "express";
import { SignUpDTO } from "../types/user.types.js";

export function signUpDTO(req: Request, res: Response, next: NextFunction) {
  const DTO: SignUpDTO = {
    user: {
      name: `${req.body.firstName} ${req.body.lastName}`,
      email: req.body.email,
      roleId: 1,
      accountStatus: "active",
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    password: req.body.password,
    userProfile: {
      firstName: req.body.firstName,
      lastName: req.body.lastName,
      registrationDate: new Date(),
      lastLoginAt: new Date(),
    },

    notificationSetting: {
      isEmailNotificationsEnabled: true,
      isSmsNotificationsEnabled: true,
      isWhatsappNotificationsEnabled: true,
      isInAppNotificationsEnabled: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    userSubscription: {
      planId: 1,
      startAt: new Date(),
      endsAt: new Date(new Date().setMonth(new Date().getMonth() + 1)), // 1 month subscription
      createdAt: new Date(),
      updatedAt: new Date(),
      status: "active",
    },
  };

  req.body = DTO;
  next();
}
