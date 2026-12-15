import { NextResponse } from "next/server";
import { auth } from "@/lib/auth/server";
import { enquiriesLiveQuery, realtime } from "@/lib/realtime";

export async function POST(request: Request) {
  const { data: session } = await auth.getSession();
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: { userId?: string } = {};
  try {
    body = (await request.json()) as { userId?: string };
  } catch {
    // optional body
  }

  if (body.userId && body.userId !== session.user.id) {
    return NextResponse.json({ error: "Session mismatch" }, { status: 401 });
  }

  const sealedQuery = await realtime.seal({ query: enquiriesLiveQuery() });
  return NextResponse.json(sealedQuery, {
    headers: { "Cache-Control": "no-store" },
  });
}
