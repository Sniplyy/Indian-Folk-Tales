import { NextResponse } from "next/server";
import { fetchStudioHealth, fetchStudioSlateSummary, getStudioApiUrl } from "@/lib/neon-functions";

export async function GET() {
  try {
    const [health, summary] = await Promise.all([
      fetchStudioHealth(),
      fetchStudioSlateSummary(),
    ]);

    return NextResponse.json({
      ok: true,
      functionUrl: getStudioApiUrl(),
      health,
      summary,
    });
  } catch (err) {
    return NextResponse.json(
      {
        ok: false,
        functionUrl: getStudioApiUrl(),
        error: err instanceof Error ? err.message : "Neon Function unreachable",
      },
      { status: 502 }
    );
  }
}
