import bcrypt from "bcrypt";
import jwt, { SignOptions } from "jsonwebtoken";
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

export async function generateAccessToken(user: any): Promise<string> {
  const payload = {
    id: user.id,
    email: user.email,
    roleId: user.roleId,
  };

  // Implement JWT token generation logic here
  const options: SignOptions = { expiresIn: config.jwt.expiresInAccess };
  return jwt.sign(payload, config.jwt.secret as string, options);
}

export async function generateRefreshToken(user: any): Promise<string> {
  const payload = {
    id: user.id,
    email: user.email,
    roleId: user.roleId,
  };

  // Implement JWT token generation logic here
  const options: SignOptions = { expiresIn: config.jwt.expiresInRefresh };
  return jwt.sign(payload, config.jwt.secret as string, options);
}

export async function generateTokens(user: any): Promise<{ accessToken: string; refreshToken: string }> {
  const accessToken = await generateAccessToken(user);
  const refreshToken = await generateRefreshToken(user);
  return { accessToken, refreshToken };
}

export async function verifyToken(token: string): Promise<any> {
  try {
    jwt.verify(token, config.jwt.secret as string);
    const resp = jwt.decode(token);
    return resp;
  } catch (error) {
    throw new HttpError(401, "Invalid or expired token");
  }
}

export async function comparePasswords(plainPassword: string, hashedPassword: string): Promise<void> {
  try {
    const resp = await bcrypt.compare(plainPassword, hashedPassword);
    if (!resp) throw new HttpError(401, "Invalid credentials");
  } catch (error) {
    throw new HttpError(500, error instanceof Error ? error.message : "Password Not Matched try again");
  }
}
