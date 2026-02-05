import * as os from "os";
import * as sequelize from "sequelize";
import { config } from "../config/index.js";
import * as models from "./models/init-models.js";

const logger = (query: string, timing?: number) => {
  // eslint-disable-next-line no-console
  console.log(`Executing query: ${query}`);
  if (timing !== undefined) {
    // eslint-disable-next-line no-console
    console.log(`Query execution time: ${timing} ms`);
  }
};

const sq = new sequelize.Sequelize(config.db.name, config.db.user, config.db.password, {
  host: config.db.host,
  dialect: config.db.dialect as sequelize.Dialect,
  port: config.db.port,
  logging: config.db.logging ? logger : false,
  benchmark: true,
  pool: {
    min: 2,
    max: 20,
    acquire: 90000,
    idle: 10000, // Idle time : 10 seconds
  },
  dialectOptions: {
    // Adding application_name for better identification in DB logs and monitoring tools
    // Format: ms-<applicationName>-env-<nodeEnv>-host-<hostname>
    // example: ms-myApp-env-production-host-server1
    application_name: `ms-${config.applicationName}-env-${config.nodeEnv}-host-${os.hostname()}`,
  },
});

const db = models.initModels(sq);

sq.authenticate()
  .then(() => {
    // eslint-disable-next-line no-console
    console.log("Connection has been established successfully.");
  })
  .catch((error: unknown) => {
    // eslint-disable-next-line no-console
    console.error("Unable to connect to the database:", error);
    process.exit(1);
  });

export { db, models, sq };
