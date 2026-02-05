import { Transaction } from "sequelize";
import { db } from "../db/index.js";
import { HttpError } from "../errors/index.js";

export async function createUser(userData: any, trx: Transaction): Promise<any> {
  try {
    const user = (await db.users.create(userData, { transaction: trx })).get({ plain: true });
    const { id } = user;
    await db.users.update({ createdBy: id, updatedBy: id }, { where: { id }, transaction: trx });
    return id;
  } catch (error) {
    console.error(`Error creating user: ${error}`);
    throw new HttpError(500, "Error creating user", error instanceof Error ? error : undefined);
  }
}

export async function createUserProfile(userId: number, userProfileData: any, trx: Transaction): Promise<any> {
  try {
    const userProfile = await db.userProfiles.create({ ...userProfileData, userId }, { transaction: trx });
  } catch (error) {
    console.error(`Error creating user profile: ${error}`);
    throw new HttpError(500, "Error creating user profile", error instanceof Error ? error : undefined);
  }
}

export async function createNotificationSetting(userId: number, notificationSettingData: any, trx: Transaction): Promise<any> {
  try {
    const notificationSetting = await db.userNotificationSettings.create({ ...notificationSettingData, userId }, { transaction: trx });
  } catch (error) {
    console.error(`Error creating notification setting: ${error}`);
    throw new HttpError(500, "Error creating notification setting", error instanceof Error ? error : undefined);
  }
}

export async function createUserSubscription(userId: string, userSubscriptionData: any, trx: Transaction): Promise<any> {
  try {
    const userSubscription = await db.userSubscriptions.create({ ...userSubscriptionData, userId }, { transaction: trx });
  } catch (error) {
    console.error(`Error creating user subscription: ${error}`);
    throw new HttpError(500, "Error creating user subscription", error instanceof Error ? error : undefined);
  }
}
