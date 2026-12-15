import { config } from "dotenv";
import { DataSource } from "typeorm";

config()

export const AppDataSource = new DataSource({
  type: "postgres", // o mysql, sqlite, etc.
  host: process.env.BD_HOST,
  port: Number(process.env.BD_PORT) || 5432,
  username: process.env.BD_USERNAME,
  password: process.env.BD_PASSWORD,
  database: process.env.BD_DATABASE,
  entities: [import.meta.dirname + "/src/**/*.entity{.ts,.js}"],
  migrations: [import.meta.dirname + "/src/database/migrations/*{.ts,.js}"],
  synchronize: false
});