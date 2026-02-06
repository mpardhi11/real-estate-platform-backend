import { col, Transaction } from "sequelize";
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
    throw new HttpError(500, "Error creating user");
  }
}

export async function createUserProfile(userId: number, userProfileData: any, trx: Transaction): Promise<any> {
  try {
    const userProfile = await db.userProfiles.create({ ...userProfileData, userId }, { transaction: trx });
  } catch (error) {
    console.error(`Error creating user profile: ${error}`);
    throw new HttpError(500, "Error creating user profile");
  }
}

export async function createNotificationSetting(userId: number, notificationSettingData: any, trx: Transaction): Promise<any> {
  try {
    const notificationSetting = await db.userNotificationSettings.create({ ...notificationSettingData, userId }, { transaction: trx });
  } catch (error) {
    console.error(`Error creating notification setting: ${error}`);
    throw new HttpError(500, "Error creating notification setting");
  }
}

export async function createUserSubscription(userId: string, userSubscriptionData: any, trx: Transaction): Promise<any> {
  try {
    const userSubscription = await db.userSubscriptions.create({ ...userSubscriptionData, userId }, { transaction: trx });
  } catch (error) {
    console.error(`Error creating user subscription: ${error}`);
    throw new HttpError(500, "Error creating user subscription");
  }
}

export async function getUserByEmail(email: string): Promise<any> {
  try {
    const user = (await db.users.findOne({
      where: { email, deletedAt: null, accountStatus: "active" },
      include: [
        {
          model: db.roles,
          as: "role",
          attributes: [],
        },
      ],
      attributes: ["id", "email", "passwordHash", "roleId", "accountStatus", "name", [col("role.name"), "roleName"], [col("role.permissions"), "permissions"]],
      raw: true,
      nest: true,
    })) as any;

    return user;
  } catch (error) {
    console.error(`Error fetching user by email: ${error}`);
    throw new HttpError(500, "Error fetching user by email");
  }
}

export async function getUserPermissions(roleId: number): Promise<any> {
  try {
    const permissions = await db.roles.findOne({ where: { id: roleId }, attributes: ["permissions", [col("name"), "roleName"]], raw: true });
    return permissions;
  } catch (error) {
    console.error(`Error fetching user permissions: ${error}`);
    throw new HttpError(500, "Error fetching user permissions");
  }
}

export async function decrementUserPostLimit(userId: number, trx: Transaction): Promise<void> {
  try {
    const userQuota = await db.userQuotas.findOne({ where: { userId }, transaction: trx, raw: true });
    await db.userQuotas.update({ remainingPostLimit: userQuota?.remainingPostLimit! - 1 }, { where: { userId }, transaction: trx });
  } catch (error) {
    console.error(`Error decrementing user post limit: ${error}`);
    throw error instanceof HttpError ? error : new HttpError(500, "Error decrementing user post limit");
  }
}

export async function initializeUserQuota(userId: number, trx: Transaction): Promise<void> {
  try {
    await db.userQuotas.create({ userId, remainingPostLimit: 10, remainingPremiumPostLimit: 2 }, { transaction: trx });
  } catch (error: any) {
    console.error(`Error initializing user quota: ${error}`);
    throw new HttpError(500, error?.message || "Error initializing user quota");
  }
}

export async function getUserById(id: number): Promise<any> {
  try {
    const user = (await db.users.findOne({
      where: { id, deletedAt: null, accountStatus: "active" },
      include: [
        {
          model: db.roles,
          as: "role",
          attributes: [],
        },
      ],
      attributes: ["id", "email", "passwordHash", "roleId", "accountStatus", "name", [col("role.name"), "roleName"], [col("role.permissions"), "permissions"]],
      raw: true,
      nest: true,
    })) as any;

    return user;
  } catch (error) {
    console.error(`Error fetching user by email: ${error}`);
    throw new HttpError(500, "Error fetching user by email");
  }
}
