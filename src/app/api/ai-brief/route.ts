import { NextResponse } from "next/server";
import { z } from "zod";
import { generateProductionBrief, listGatewayModels } from "@/lib/ai-gateway";

const briefSchema = z.object({
  category: z.string().min(2).max(100),
  idea: z.string().min(8, "Describe your film, documentary, or brand concept in at least a sentence.").max(2000),
  audience: z.string().max(120).optional(),
});

export async function GET() {
  try {
    const { models, enabledModels, recoveryUrl } = await listGatewayModels();
    return NextResponse.json({
      ok: true,
      gatewayConnected: true,
      totalCatalogModels: models.length,
      enabledModelCount: enabledModels.length,
      sampleModels: models.slice(0, 6).map((m) => ({
        id: m.id,
        name: m.name,
        owned_by: m.owned_by,
        enabled: m.enabled,
        unavailable_reason: m.unavailable_reason ?? null,
      })),
      recoveryUrl,
    });
  } catch (err) {
    return NextResponse.json(
      {
        ok: false,
        gatewayConnected: false,
        error: err instanceof Error ? err.message : "AI Gateway check failed",
      },
      { status: 502 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = briefSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Please provide a valid category and concept description." },
        { status: 400 }
      );
    }

    const result = await generateProductionBrief(parsed.data);
    return NextResponse.json({ ok: true, ...result });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "AI Gateway request failed" },
      { status: 500 }
    );
  }
}
