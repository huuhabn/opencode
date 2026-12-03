import { Resource } from "./src/resource"
import { defineConfig } from "drizzle-kit"

export default defineConfig({
  dialect: "postgresql",
  schema: ["./src/database/schema.ts"],
  // schema: ["./src/**/*.sql.ts"],
  out: "./migrations-postgres/",
  verbose: true,
  dbCredentials: {
    url: Resource.DataDatabase.url,
  },
})
