import "server-only";
import { neon } from "@neon/ai-sdk-provider";
import { generateText } from "ai";

export interface GatewayModel {
  id: string;
  name: string;
  owned_by: string;
  enabled: boolean;
  unavailable_reason?: string;
  recovery_url?: string;
}

export async function listGatewayModels(): Promise<{
  models: GatewayModel[];
  enabledModels: GatewayModel[];
  recoveryUrl: string | null;
}> {
  const baseUrl = process.env.NEON_AI_GATEWAY_BASE_URL;
  const token = process.env.NEON_AI_GATEWAY_TOKEN;

  if (!baseUrl || !token) {
    throw new Error("NEON_AI_GATEWAY_BASE_URL or NEON_AI_GATEWAY_TOKEN is not configured");
  }

  const res = await fetch(`${baseUrl}/v1/models`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
    cache: "no-store",
    signal: AbortSignal.timeout(10000),
  });

  if (!res.ok) {
    throw new Error(`AI Gateway /v1/models returned HTTP ${res.status}`);
  }

  const json = (await res.json()) as { data?: GatewayModel[] };
  const models = json.data ?? [];
  const enabledModels = models.filter((m) => m.enabled);
  const recoveryUrl = models.find((m) => m.recovery_url)?.recovery_url ?? null;

  return { models, enabledModels, recoveryUrl };
}

export async function generateProductionBrief(input: {
  category: string;
  idea: string;
  audience?: string;
}): Promise<{
  mode: "live-ai-gateway" | "credits-required";
  modelUsed?: string;
  brief: string;
  recoveryUrl?: string | null;
  availableCatalogCount: number;
}> {
  const { models, enabledModels, recoveryUrl } = await listGatewayModels();

  const preferredOrder = [
    "claude-haiku-4-5",
    "gpt-5-mini",
    "gemini-3-flash",
    "claude-sonnet-4-6",
  ];
  const selected =
    preferredOrder
      .map((id) => enabledModels.find((m) => m.id === id))
      .find(Boolean) ?? enabledModels[0];

  if (!selected) {
    return {
      mode: "credits-required",
      availableCatalogCount: models.length,
      recoveryUrl,
      brief: [
        `PRODUCTION TREATMENT OUTLINE — ${input.category.toUpperCase()}`,
        `Working Concept: ${input.idea}`,
        ``,
        `Note: Neon AI Gateway is connected and discovered ${models.length} catalog models on this branch, but this Neon organization has no prepaid AI Gateway credits yet.`,
        recoveryUrl ? `Add credits to unlock live model inference: ${recoveryUrl}` : "",
      ]
        .filter(Boolean)
        .join("\n"),
    };
  }

  const { text } = await generateText({
    model: neon(selected.id),
    system:
      "You are a senior creative producer at Indian Folk Talkies, an independent film and documentary production house in Mumbai. Draft concise, grounded, authentic film/documentary/brand production briefs without marketing buzzwords. Include: Working Title, Logline, Visual & Research Approach, and Suggested Production Scope.",
    prompt: `Category: ${input.category}\nTarget Audience / Partner: ${input.audience || "Producers / Broadcasters"}\nCore Idea: ${input.idea}`,
  });

  return {
    mode: "live-ai-gateway",
    modelUsed: selected.id,
    availableCatalogCount: models.length,
    brief: text,
  };
}
