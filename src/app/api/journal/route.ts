import { NextResponse } from "next/server";
import { desc } from "drizzle-orm";
import { z } from "zod";
import { db } from "@/db";
import { journalArticles } from "@/db/schema";
import { auth } from "@/lib/auth/server";

const createArticleSchema = z.object({
  title: z.string().min(4).max(200),
  category: z.string().min(2).max(80),
  excerpt: z.string().min(10).max(500),
  content: z.string().min(20).max(12000),
  author: z.string().min(2).max(100).default("Indian Folk Talkies Editorial"),
  readTime: z.string().min(2).max(30).default("4 min read"),
});

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
    .slice(0, 80);
}

export async function GET() {
  const rows = await db
    .select()
    .from(journalArticles)
    .orderBy(desc(journalArticles.publishedAt));
  return NextResponse.json({ articles: rows });
}

export async function POST(request: Request) {
  const { data: session } = await auth.getSession();
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const parsed = createArticleSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", details: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const d = parsed.data;
    const slug = `${slugify(d.title)}-${Date.now().toString(36).slice(-4)}`;

    const [created] = await db
      .insert(journalArticles)
      .values({
        slug,
        title: d.title,
        category: d.category,
        excerpt: d.excerpt,
        content: d.content,
        author: d.author,
        readTime: d.readTime,
        featured: false,
      })
      .returning();

    return NextResponse.json({ ok: true, article: created }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to publish article" },
      { status: 500 }
    );
  }
}
