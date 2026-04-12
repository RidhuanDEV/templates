import { Sequelize } from "sequelize";

export const db = new Sequelize(
  process.env.DB_NAME || "database_name",
  process.env.DB_USER || "username",
  process.env.DB_PASSWORD || "password",
  {
    host: process.env.DB_HOST || "localhost",
    dialect: "mysql",
  }
);
