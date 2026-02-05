/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable no-console */
import * as dotenv from "dotenv";
dotenv.config();

type Config = {
  db: {
    name: string;
    user: string;
    password: string;
    host: string;
    dialect: string;
    port: number;
    logging: boolean;
  };
  applicationName: string;
  nodeEnv: string;
};

const buildConfig = (): Config => ({
  db: {
    name: process.env.DB_NAME ?? "",
    user: process.env.DB_USER ?? "",
    password: process.env.DB_PASSWORD ?? "",
    host: process.env.DB_HOST ?? "",
    dialect: process.env.DB_DIALECT ?? "postgres",
    port: process.env.DB_PORT ? Number(process.env.DB_PORT) : 5432,
    logging: process.env.DB_LOGGING === "true",
  },
  applicationName: process.env.MICROSERVICE_NAME ?? "default-service",
  nodeEnv: process.env.NODE_ENV ?? "development",
});

const getNestedValue = (obj: unknown, path: string): unknown => path.split(".").reduce((acc: any, key) => acc?.[key], obj);

const validateRequired = (config: Config, requiredKeys: string[]): void => {
  const missing: string[] = [];

  for (const keyPath of requiredKeys) {
    const value = getNestedValue(config, keyPath);

    if (value === undefined || value === null || value === "" || (typeof value === "number" && Number.isNaN(value))) {
      missing.push(keyPath);
    }
  }

  if (missing.length > 0) {
    throw new Error(`Invalid configuration. Missing or invalid values:\n${missing.join("\n")}`);
  }
};
const deepFreeze = <T extends object>(obj: T): T => {
  Object.freeze(obj);

  for (const value of Object.values(obj)) {
    if (typeof value === "object" && value !== null && !Object.isFrozen(value)) {
      deepFreeze(value);
    }
  }

  return obj;
};
export const config: Readonly<Config> = (() => {
  const cfg = buildConfig();

  validateRequired(cfg, ["db.name", "db.user", "db.password", "db.host", "applicationName"]);

  console.log("Configuration validation passed.");
  return deepFreeze(cfg);
})();
