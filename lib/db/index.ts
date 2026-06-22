import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "./schema";


// Ensures we throw an error at runtime if the variable is missing
if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL is not set in the environment variables.");
}

const sql = neon(process.env.DATABASE_URL);
export const db = drizzle(sql, { schema });
