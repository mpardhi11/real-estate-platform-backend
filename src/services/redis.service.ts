import redisClient from "../db/redis.js";

const ACCESS_TOKEN_EXPIRATION = 60 * 60 * 6; // 6 hours in seconds
const REFRESH_TOKEN_EXPIRATION = 60 * 60 * 24 * 7; // 7 days in seconds

export async function storeTokens(userId: string, accessToken: string, refreshToken: string, user: any): Promise<void> {
  const accessTokenKey = `user:${userId}:accessToken`;
  const refreshTokenKey = `user:${userId}:refreshToken`;
  await redisClient.set(accessTokenKey, JSON.stringify({ token: accessToken, user }), "EX", ACCESS_TOKEN_EXPIRATION);
  await redisClient.set(refreshTokenKey, JSON.stringify({ token: refreshToken, user }), "EX", REFRESH_TOKEN_EXPIRATION);
}

export async function getToken(key: string): Promise<{ token: string; user: any } | null> {
  const data = await redisClient.get(key);
  return data ? JSON.parse(data) : null;
}

export async function deleteToken(key: string): Promise<void> {
  await redisClient.del(key);
}
