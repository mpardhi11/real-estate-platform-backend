import { Request, Response } from "express";
import { sq } from "../db/index.js";
import * as authService from "../services/auth.service.js";
import { createNotificationSetting, createUser, createUserProfile, createUserSubscription } from "../services/user.service.js";
import { SignUpDTO } from "../types/user.types.js";
export async function signUp(req: Request, res: Response): Promise<Response> {
  const trx = await sq.transaction();
  try {
    // Extract user details from the request body
    const { user, password, userProfile, notificationSetting, userSubscription } = req.body as SignUpDTO;

    const passwordHash = await authService.hashPassword(password);
    user.passwordHash = passwordHash;
    const userId = await createUser(user, trx);
    await createUserProfile(userId, userProfile, trx);
    await createNotificationSetting(userId, notificationSetting, trx);
    await createUserSubscription(userId, userSubscription, trx);

    await trx.commit();
    return res.status(201).json({
      status: "success",
      message: `User registered successfully. ${user.name} will get a welcome email soon! `,
    });
  } catch (error) {
    await trx.rollback();
    console.error(`Error during user sign-up: ${error}`);
    return res.status(500).json({ message: "Internal server error" });
  }
}

export async function login(req: Request, res: Response): Promise<Response> {
  // Extract login credentials from the request body
  const { username, password } = req.body;

  // Here you would typically add logic to verify the user's credentials
  // For demonstration purposes, we'll just return a success message
  await new Promise((resolve) => setTimeout(resolve, 100)); // Simulate async operation

  return res.status(200).json({ message: "User logged in successfully", user: { username } });
}
