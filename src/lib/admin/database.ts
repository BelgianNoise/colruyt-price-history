import "server-only";
import { requireAdmin } from "@/lib/admin/login";
import { query } from "@/lib/db";

export type DatabaseTable = { name: string; rows: number; size: number };

export async function getDatabaseSize(): Promise<{
  size: number; // in bytes
  tables: DatabaseTable[];
}> {
  await requireAdmin();
  const [[{ size }], tables] = await Promise.all([
    query<{ size: number }>(
      "SELECT pg_database_size(current_database())::float8 AS size",
    ),
    // Both row counts are estimates and can be missing, but counting every price takes too long.
    query<DatabaseTable>(
      `SELECT schemaname || '.' || t.relname AS name,
              greatest(n_live_tup, reltuples)::float8 AS rows,
              pg_total_relation_size(relid)::float8 AS size
       FROM pg_stat_user_tables t
       JOIN pg_class c ON c.oid = relid
       ORDER BY size DESC, name`,
    ),
  ]);
  return { size, tables };
}
