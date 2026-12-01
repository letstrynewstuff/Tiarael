

import postgres from "postgres";
import { env } from "./env.js";

// Supabase requires SSL. prepare:false keeps this working whether you use the
// session pooler (port 5432) or the transaction pooler (port 6543).
export const sql = postgres(env.DATABASE_URL, {
  ssl: "require",
  prepare: false,
  max: 10,
  idle_timeout: 20,
  connect_timeout: 10,
});