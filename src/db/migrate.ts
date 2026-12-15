import "dotenv/config";
import { Pool } from "pg";

const pool = new Pool({
  connectionString: process.env.DATABASE_URL_UNPOOLED || process.env.DATABASE_URL,
});

async function migrate() {
  console.log("Applying idempotent schema to Lakebase Postgres...");
  await pool.query(`
    CREATE TABLE IF NOT EXISTS ift_projects (
      id SERIAL PRIMARY KEY,
      slug TEXT NOT NULL UNIQUE,
      title TEXT NOT NULL,
      category TEXT NOT NULL,
      format TEXT NOT NULL,
      genre TEXT NOT NULL,
      language TEXT NOT NULL,
      duration TEXT NOT NULL,
      year TEXT NOT NULL,
      logline TEXT NOT NULL,
      synopsis TEXT NOT NULL,
      director TEXT NOT NULL,
      credits JSONB NOT NULL DEFAULT '[]'::jsonb,
      status TEXT NOT NULL,
      is_documentary BOOLEAN NOT NULL DEFAULT false,
      is_development BOOLEAN NOT NULL DEFAULT false,
      is_private BOOLEAN NOT NULL DEFAULT false,
      access_code TEXT,
      collaboration_needs TEXT,
      poster_tone TEXT NOT NULL DEFAULT 'terracotta',
      slate_code TEXT NOT NULL DEFAULT 'IFT-01',
      featured BOOLEAN NOT NULL DEFAULT false,
      trailer_url TEXT,
      created_at TIMESTAMPTZ NOT NULL DEFAULT now()
    );

    CREATE TABLE IF NOT EXISTS ift_team_members (
      id SERIAL PRIMARY KEY,
      slug TEXT NOT NULL UNIQUE,
      order_num INTEGER NOT NULL,
      name TEXT NOT NULL,
      roles TEXT NOT NULL,
      team_group TEXT NOT NULL,
      location TEXT NOT NULL,
      bio TEXT NOT NULL,
      highlights JSONB NOT NULL DEFAULT '[]'::jsonb,
      is_core BOOLEAN NOT NULL DEFAULT true,
      created_at TIMESTAMPTZ NOT NULL DEFAULT now()
    );

    CREATE TABLE IF NOT EXISTS ift_journal_articles (
      id SERIAL PRIMARY KEY,
      slug TEXT NOT NULL UNIQUE,
      title TEXT NOT NULL,
      category TEXT NOT NULL,
      excerpt TEXT NOT NULL,
      content TEXT NOT NULL,
      author TEXT NOT NULL DEFAULT 'Indian Folk Talkies Editorial',
      read_time TEXT NOT NULL DEFAULT '4 min read',
      featured BOOLEAN NOT NULL DEFAULT false,
      published_at TIMESTAMPTZ NOT NULL DEFAULT now()
    );

    CREATE TABLE IF NOT EXISTS ift_enquiries (
      id SERIAL PRIMARY KEY,
      full_name TEXT NOT NULL,
      organisation TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT NOT NULL,
      category TEXT NOT NULL,
      project_name TEXT NOT NULL,
      description TEXT NOT NULL,
      budget_range TEXT,
      timeline TEXT,
      reference_link TEXT,
      status TEXT NOT NULL DEFAULT 'New',
      created_at TIMESTAMPTZ NOT NULL DEFAULT now()
    );
  `);
  console.log("Schema applied cleanly.");
  await pool.end();
}

migrate().catch((err) => {
  console.error("Migration failed:", err);
  process.exit(1);
});
