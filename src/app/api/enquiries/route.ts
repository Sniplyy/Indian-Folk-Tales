import { NextResponse } from "next/server";
import { desc, eq, sql } from "drizzle-orm";
import { z } from "zod";
import { db } from "@/db";
import { enquiries } from "@/db/schema";
import { auth } from "@/lib/auth/server";

const createEnquirySchema = z.object({
  fullName: z.string().min(2, "Full name is required").max(120),
  organisation: z.string().min(1, "Organisation or company is required").max(160),
  email: z.string().email("Valid email address is required"),
  phone: z.string().min(6, "Phone number is required").max(40),
  category: z.string().min(2, "Enquiry category is required").max(100),
  projectName: z.string().min(2, "Project or campaign name is required").max(200),
  description: z.string().min(10, "Please provide a brief project description").max(4000),
  budgetRange: z.string().max(100).optional().or(z.literal("")),
  timeline: z.string().max(100).optional().or(z.literal("")),
  referenceLink: z.string().max(400).optional().or(z.literal("")),
  website: z.string().max(0).optional(), // honeypot spam field
});

const updateStatusSchema = z.object({
  id: z.number().int().positive(),
  status: z.enum(["New", "Under Review", "Responded", "Archived"]),
});

export async function GET() {
  const { data: session } = await auth.getSession();
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const rows = await db
    .select()
    .from(enquiries)
    .orderBy(desc(enquiries.createdAt))
    .limit(50);

  return NextResponse.json({ enquiries: rows });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = createEnquirySchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Validation failed",
          details: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const d = parsed.data;
    const [inserted] = await db
      .insert(enquiries)
      .values({
        fullName: d.fullName.trim(),
        organisation: d.organisation.trim(),
        email: d.email.trim(),
        phone: d.phone.trim(),
        category: d.category.trim(),
        projectName: d.projectName.trim(),
        description: d.description.trim(),
        budgetRange: d.budgetRange?.trim() || null,
        timeline: d.timeline?.trim() || null,
        referenceLink: d.referenceLink?.trim() || null,
        status: "New",
      })
      .returning({
        id: enquiries.id,
        createdAt: enquiries.createdAt,
        txid: sql<string>`pg_current_xact_id()::text`,
      });

    return NextResponse.json(
      {
        ok: true,
        kind: "committed",
        id: inserted.id,
        txid: inserted.txid,
        message:
          "Your production enquiry has been received by Indian Folk Talkies. Our Mumbai production desk will review and respond shortly.",
      },
      { status: 201 }
    );
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to submit enquiry" },
      { status: 500 }
    );
  }
}

export async function PATCH(request: Request) {
  const { data: session } = await auth.getSession();
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const parsed = updateStatusSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
    }

    const [updated] = await db
      .update(enquiries)
      .set({ status: parsed.data.status })
      .where(eq(enquiries.id, parsed.data.id))
      .returning({
        id: enquiries.id,
        status: enquiries.status,
        txid: sql<string>`pg_current_xact_id()::text`,
      });

    if (!updated) {
      return NextResponse.json({ error: "Enquiry not found" }, { status: 404 });
    }

    return NextResponse.json({ ok: true, ...updated });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Update failed" },
      { status: 500 }
    );
  }
}
