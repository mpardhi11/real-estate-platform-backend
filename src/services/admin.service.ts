import { db } from "../db/index.js";
import { HttpError } from "../errors/index.js";

export async function fetchAllUsers(): Promise<any> {
  try {
    const users = await db.users.findAll({
      where: { deletedAt: null },
      include: [{ model: db.roles, as: "role", attributes: ["name", "permissions"] }],
      attributes: { exclude: ["passwordHash", "role_id", "banned_by", "created_by", "deleted_by", "updated_by"] },
      raw: true,
      nest: true,
    });
    return users;
  } catch (error) {
    console.error("Error fetching users:", error);
    throw new HttpError(500, "Error fetching users");
  }
}
