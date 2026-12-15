import "server-only";
import { functionBaseUrl } from "@neon/env";

export interface SlateSummaryResponse {
  ok: boolean;
  source: string;
  branch: string;
  slate: {
    totalProjects: number;
    documentaries: number;
    inDevelopment: number;
    teamMembers: number;
    journalArticles: number;
    totalEnquiries: number;
    newEnquiries: number;
  };
  generatedAt: string;
}

export function getStudioApiUrl(): string {
  return functionBaseUrl("studioapi");
}

export async function fetchStudioSlateSummary(): Promise<SlateSummaryResponse> {
  const baseUrl = getStudioApiUrl();
  const res = await fetch(`${baseUrl}/slate-summary`, {
    cache: "no-store",
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) {
    throw new Error(`Neon Function studioapi returned ${res.status}`);
  }
  return (await res.json()) as SlateSummaryResponse;
}

export async function fetchStudioHealth(): Promise<{
  ok: boolean;
  service: string;
  branch: string;
  dbTime: string | null;
}> {
  const baseUrl = getStudioApiUrl();
  const res = await fetch(`${baseUrl}/health`, {
    cache: "no-store",
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) {
    throw new Error(`Neon Function health returned ${res.status}`);
  }
  return res.json();
}
