import { Request, Response } from "express";
import { sq } from "../db/index.js";
import * as authService from "../services/auth.service.js";
import * as userService from "../services/user.service.js";
import { SignUpDTO } from "../types/user.types.js";
import { dataNotFoundValidator } from "../validators/index.js";
export async function signUp(req: Request, res: Response): Promise<Response> {
  const trx = await sq.transaction();
  try {
    // Extract user details from the request body
    const { user, password, userProfile, notificationSetting, userSubscription } = req.body as SignUpDTO;

    const passwordHash = await authService.hashPassword(password);
    user.passwordHash = passwordHash;
    const userId = await userService.createUser(user, trx);
    await userService.createUserProfile(userId, userProfile, trx);
    await userService.createNotificationSetting(userId, notificationSetting, trx);
    await userService.createUserSubscription(userId, userSubscription, trx);
    await userService.initializeUserQuota(userId, trx);
    await trx.commit();

    const { accessToken, refreshToken } = await authService.generateTokens({ id: userId, email: user.email, roleId: user.roleId });
    const { roleName, permissions } = await userService.getUserPermissions(user.roleId);
    // TODO: redis code is commented for now
    // await storeTokens(userId, accessToken, refreshToken, { id: userId, email: user.email, roleId: user.roleId, permissions });

    return res.status(201).json({
      status: "success",
      message: `User registered successfully. ${user.name} will get a welcome email soon! `,
      data: { accessToken, refreshToken, id: userId, email: user.email, roleName, permissions },
    });
  } catch (error) {
    await trx.rollback();
    console.error(`Error during user sign-up: ${error}`);
    return res.status(500).json({ message: "Internal server error" });
  }
}

export async function login(req: Request, res: Response): Promise<Response> {
  try {
    const { email, password } = req.body;

    const user = await userService.getUserByEmail(email);
    dataNotFoundValidator(user, "User not found");

    await authService.comparePasswords(password, user.passwordHash);

    const { accessToken, refreshToken } = await authService.generateTokens({ id: user.id, email: user.email, roleId: user.roleId });
    const resp = {
      id: user.id,
      email: user.email,
      permissions: user.permissions,
      roleId: user.roleId,
      roleName: user.roleName,

      accessToken,
      refreshToken,
    };

    // TODO: redis code is commented for now
    // await storeTokens(user.id, accessToken, refreshToken, user);
    return res.status(200).json({
      status: "success",
      message: "User logged in successfully",
      data: resp,
    });
  } catch (error) {
    console.error(`Error during user login: ${error}`);
    return res.status(500).json({ message: "Internal server error" });
  }
}
