import {defineConfig} from "drizzle-kit";
import "dotenv/config";
console.log(process.env.DATABASE_URL, "HII");
export default defineConfig({
  dialect: "postgresql",
  out: "./drizzle",
  schema: "./models/index.js",
  dbCredentials: {
    url: process.env.DATABASE_URL,
  },
});
