import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";

export function createDbClient(databaseUrl: string) {
  const sql = postgres(databaseUrl, {
    max: 1,
    prepare: false,
  });

  return drizzle(sql);
}
