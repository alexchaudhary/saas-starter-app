import "dotenv/config";
import { defineConfig, env } from "prisma/config";

export default defineConfig({
  // Main entry schema directory path
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  // Prisma 7 configuration management gateway connection strings map
  datasource: {
    url: env("DATABASE_URL"),
  },
});
