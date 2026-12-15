import { Hono } from "hono";
import { Pool } from "pg";
import { attachDatabasePool } from "@neon/functions";

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  max: 5,
});
attachDatabasePool(pool);

const app = new Hono();

app.get("/", (c) => {
  return c.json({
    service: "Indian Folk Talkies — Neon Function Studio API",
    branch: process.env.NEON_BRANCH ?? "unknown",
    branchId: process.env.NEON_BRANCH_ID ?? "unknown",
    runtime: "Neon Functions (Node.js 24)",
  });
});

app.get("/health", async (c) => {
  try {
    const { rows } = await pool.query<{ now: string }>("SELECT now()::text AS now");
    return c.json({
      ok: true,
      service: "studioapi",
      branch: process.env.NEON_BRANCH ?? "production",
      dbTime: rows[0]?.now ?? null,
    });
  } catch (err) {
    return c.json(
      { ok: false, error: err instanceof Error ? err.message : "Database error" },
      500
    );
  }
});

app.get("/slate-summary", async (c) => {
  try {
    const [projRes, teamRes, journalRes, enqRes] = await Promise.all([
      pool.query<{
        total: string;
        documentaries: string;
        development: string;
      }>(
        `SELECT
          COUNT(*)::text AS total,
          COUNT(*) FILTER (WHERE is_documentary = true)::text AS documentaries,
          COUNT(*) FILTER (WHERE is_development = true)::text AS development
        FROM ift_projects`
      ),
      pool.query<{ total: string }>(`SELECT COUNT(*)::text AS total FROM ift_team_members`),
      pool.query<{ total: string }>(`SELECT COUNT(*)::text AS total FROM ift_journal_articles`),
      pool.query<{ total: string; new_count: string }>(
        `SELECT
          COUNT(*)::text AS total,
          COUNT(*) FILTER (WHERE status = 'New')::text AS new_count
        FROM ift_enquiries`
      ),
    ]);

    return c.json({
      ok: true,
      source: "neon-function:studioapi",
      branch: process.env.NEON_BRANCH ?? "production",
      slate: {
        totalProjects: Number(projRes.rows[0]?.total ?? 0),
        documentaries: Number(projRes.rows[0]?.documentaries ?? 0),
        inDevelopment: Number(projRes.rows[0]?.development ?? 0),
        teamMembers: Number(teamRes.rows[0]?.total ?? 0),
        journalArticles: Number(journalRes.rows[0]?.total ?? 0),
        totalEnquiries: Number(enqRes.rows[0]?.total ?? 0),
        newEnquiries: Number(enqRes.rows[0]?.new_count ?? 0),
      },
      generatedAt: new Date().toISOString(),
    });
  } catch (err) {
    return c.json(
      { ok: false, error: err instanceof Error ? err.message : "Query failed" },
      500
    );
  }
});

export default app;
