import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { projects } from "@/db/schema";
import { auth } from "@/lib/auth/server";

export async function POST(request: Request) {
  try {
    const { slug, code } = (await request.json()) as { slug?: string; code?: string };
    if (!slug) {
      return NextResponse.json({ error: "Missing project slug" }, { status: 400 });
    }

    const [project] = await db
      .select()
      .from(projects)
      .where(eq(projects.slug, slug))
      .limit(1);

    if (!project) {
      return NextResponse.json({ error: "Project not found" }, { status: 404 });
    }

    const { data: session } = await auth.getSession();
    const validCode =
      project.accessCode &&
      code &&
      code.trim().toUpperCase() === project.accessCode.trim().toUpperCase();

    if (!session?.user && !validCode) {
      return NextResponse.json(
        { error: "Invalid access code. Producers may also sign in via the Studio Portal." },
        { status: 403 }
      );
    }

    return NextResponse.json({
      unlocked: true,
      dossier: {
        slateCode: project.slateCode,
        productionNotes:
          "Confidential Director's Treatment, Financing Plan, and Estimated Schedule prepared for accredited Producers, Investors, and OTT Commissioning Teams.",
        collaborationNeeds: project.collaborationNeeds,
        contactDesk: "producers@indianfolktalkies.com",
        locationPlan: "Mumbai & Regional Field Units (Maharashtra / Central India)",
        deliverables: "4K Master, International Subtitled Festival Cut, OTT Streaming Deliverables",
      },
    });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Unlock failed" },
      { status: 500 }
    );
  }
}
