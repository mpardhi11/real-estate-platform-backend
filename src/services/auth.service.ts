import bcrypt from "bcrypt";
import { config } from "../config/index.js";
import { HttpError } from "../errors/index.js";

export async function hashPassword(password: string): Promise<string> {
  try {
    const saltRounds = config.saltRounds;
    return await bcrypt.hash(password, saltRounds);
  } catch (error) {
    throw new HttpError(500, "Error hashing password", error instanceof Error ? error : undefined);
  }
}
