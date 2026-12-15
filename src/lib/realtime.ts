import "server-only";
import { createRealtime } from "@neon/realtime/server";
import { drizzleAdapter } from "@neon/realtime-drizzle";
import { desc } from "drizzle-orm";
import { db } from "@/db";
import { enquiries } from "@/db/schema";

function getDbNameFromUrl(url: string | undefined): string {
  if (!url) return "neondb";
  try {
    const parsed = new URL(url);
    return parsed.pathname.replace(/^\//, "") || "neondb";
  } catch {
    return "neondb";
  }
}

export const realtime = createRealtime({
  secret: process.env.NEON_REALTIME_SECRET!,
  db: getDbNameFromUrl(process.env.DATABASE_URL),
  adapter: drizzleAdapter(),
});

// Each selected key must match its exact Postgres column name for @neon/realtime-drizzle
export function enquiriesLiveQuery() {
  return db
    .select({
      id: enquiries.id,
      full_name: enquiries.fullName,
      organisation: enquiries.organisation,
      email: enquiries.email,
      phone: enquiries.phone,
      category: enquiries.category,
      project_name: enquiries.projectName,
      description: enquiries.description,
      budget_range: enquiries.budgetRange,
      timeline: enquiries.timeline,
      reference_link: enquiries.referenceLink,
      status: enquiries.status,
      created_at: enquiries.createdAt,
    })
    .from(enquiries)
    .orderBy(desc(enquiries.createdAt))
    .limit(50);
}

export type LiveEnquiryRow = Awaited<ReturnType<typeof enquiriesLiveQuery>>[number];
