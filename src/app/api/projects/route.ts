import { NextResponse } from "next/server";
import { desc } from "drizzle-orm";
import { z } from "zod";
import { db } from "@/db";
import { projects } from "@/db/schema";
import { auth } from "@/lib/auth/server";

const createProjectSchema = z.object({
  title: z.string().min(2).max(160),
  category: z.string().min(2).max(80),
  format: z.string().min(2).max(80),
  genre: z.string().min(2).max(80),
  language: z.string().min(2).max(80),
  duration: z.string().min(1).max(40),
  year: z.string().min(4).max(12),
  logline: z.string().min(10).max(500),
  synopsis: z.string().min(20).max(4000),
  director: z.string().min(2).max(120),
  status: z.string().min(2).max(60),
  isDocumentary: z.boolean().default(false),
  isDevelopment: z.boolean().default(false),
  isPrivate: z.boolean().default(false),
  accessCode: z.string().max(40).optional().nullable(),
  collaborationNeeds: z.string().max(500).optional().nullable(),
  posterTone: z.enum(["terracotta", "charcoal", "olive", "ochre"]).default("terracotta"),
});

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
    .slice(0, 80);
}

export async function GET() {
  const rows = await db.select().from(projects).orderBy(desc(projects.createdAt));
  return NextResponse.json({ projects: rows });
}

export async function POST(request: Request) {
  const { data: session } = await auth.getSession();
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const parsed = createProjectSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", details: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const d = parsed.data;
    const slug = `${slugify(d.title)}-${Date.now().toString(36).slice(-4)}`;
    const slateCode = `IFT-${d.isDevelopment ? "DEV" : d.isDocumentary ? "DOC" : "FLM"}-${Math.floor(10 + Math.random() * 89)}`;

    const [created] = await db
      .insert(projects)
      .values({
        slug,
        title: d.title,
        category: d.category,
        format: d.format,
        genre: d.genre,
        language: d.language,
        duration: d.duration,
        year: d.year,
        logline: d.logline,
        synopsis: d.synopsis,
        director: d.director,
        credits: [{ role: "Direction", name: d.director }],
        status: d.status,
        isDocumentary: d.isDocumentary,
        isDevelopment: d.isDevelopment,
        isPrivate: d.isPrivate,
        accessCode: d.accessCode || null,
        collaborationNeeds: d.collaborationNeeds || null,
        posterTone: d.posterTone,
        slateCode,
        featured: false,
      })
      .returning();

    return NextResponse.json({ ok: true, project: created }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to create project" },
      { status: 500 }
    );
  }
}
