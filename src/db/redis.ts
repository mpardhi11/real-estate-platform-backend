import Redis from "ioredis";
import { config } from "../config/index.js";

const redisClient = new (Redis as any)({
  host: config.redis.host,
  port: config.redis.port,
  lazyConnect: true, // Don't connect immediately
});
(async function connectRedis(): Promise<void> {
  try {
    await redisClient.connect();
    console.log("Redis connected successfully");
  } catch (error) {
    console.error({ message: "Failed to connect to Redis", error });
    // TODO: redis code is commented for now
    // process.exit(1);
  }
})();

export default redisClient;
