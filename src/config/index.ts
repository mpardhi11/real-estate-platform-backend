/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable no-console */
import * as dotenv from "dotenv";
import { Config } from "../types/config.types.js";
dotenv.config();

const validateRequiredKeys = ["db.name", "db.user", "db.password", "db.host", "applicationName", "nodeEnv", "morgan.enabled", "morgan.format", "saltRounds"];

const buildConfig = (): Config => ({
  db: {
    name: process.env.DB_NAME ?? "",
    user: process.env.DB_USER ?? "",
    password: process.env.DB_PASSWORD ?? "",
    host: process.env.DB_HOST ?? "",
    dialect: process.env.DB_DIALECT ?? "postgres",
    port: Number(process.env.DB_PORT) || NaN,
    logging: process.env.DB_LOGGING === "true",
  },
  applicationName: process.env.MICROSERVICE_NAME ?? "default-service",
  nodeEnv: process.env.NODE_ENV ?? "development",
  morgan: {
    enabled: process.env.MORGAN_ENABLED === "true",
    format: process.env.MORGAN_FORMAT || ":remote-addr - :method :url :status :response-time",
  },
  saltRounds: process.env.SALT_ROUNDS ? Number(process.env.SALT_ROUNDS) : NaN,
});

// -------
const getNestedValue = (obj: unknown, path: string): unknown => path.split(".").reduce((acc: any, key) => acc?.[key], obj);

const validateRequired = (config: Config, requiredKeys: string[]): void => {
  const missing: string[] = [];

  for (const keyPath of requiredKeys) {
    const value = getNestedValue(config, keyPath);
    if (value === undefined || value === null || value === "" || (typeof value === "number" && Number.isNaN(value))) missing.push(keyPath);
  }

  if (missing.length > 0) {
    console.error("Configuration validation failed. Missing or invalid values:");
    console.error(missing.join("\n"));
    process.exit(1);
  }
};
const deepFreeze = <T extends object>(obj: T): T => {
  Object.freeze(obj);
  for (const value of Object.values(obj)) {
    if (typeof value === "object" && value !== null && !Object.isFrozen(value)) deepFreeze(value);
  }
  return obj;
};
export const config: Readonly<Config> = (() => {
  const cfg = buildConfig();

  validateRequired(cfg, validateRequiredKeys);

  console.log("Configuration validation passed.");
  return deepFreeze(cfg);
})();
