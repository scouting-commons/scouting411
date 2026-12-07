import { DATABASE_URL } from "astro:env/server";
import { drizzle } from "drizzle-orm/neon-http";

import * as schema from "@/infra/db/schema";

export const db = drizzle(DATABASE_URL, { schema, casing: "snake_case" });
