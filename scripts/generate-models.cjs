const SequelizeAuto = require("sequelize-auto");

const dbName = "test_2";
const dbUser = "postgres";
const dbPassword = "password";
const dbHost = "localhost";
const dbPort = 5432;
const dbDialect = "postgres";
const outputFolder = "./models";
const language = "ts";

const auto = new SequelizeAuto(dbName, dbUser, dbPassword, {
  host: dbHost,
  dialect: dbDialect,
  directory: outputFolder, // where to write files
  port: dbPort,
  caseModel: "c", // convert snake_case column names to camelCase field names: user_id -> userId
  caseFile: "c", // file names created for each model use camelCase.js not snake_case.js
  singularize: false, // convert plural table names to singular model names
  lang: language,
  // tables: [], // only these tables, uncomment to use
  additional: { timestamps: false, paranoid: false },
  logging: false, // <— disables TTY-dependent logs
  noWrite: false, // <— ensures no progress-bar mode
});

auto.run().then((data) => {
  const tables = Object.keys(data.tables);
  console.log("++++++++++++++++++++++++++++++++++++++++++++++++++++");
  console.log("Generated models for tables:");
  tables.forEach((name) => console.log(` - ${name}`));
  console.log("++++++++++++++++++++++++++++++++++++++++++++++++++++");
});
