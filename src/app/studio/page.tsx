import { redirect } from "next/navigation";
import { auth } from "@/lib/auth/server";
import { enquiriesLiveQuery, realtime } from "@/lib/realtime";
import { fetchStudioSlateSummary } from "@/lib/neon-functions";
import { StudioDeskClient } from "@/components/StudioDeskClient";

export const dynamic = "force-dynamic";

export default async function StudioPage() {
  const { data: session } = await auth.getSession();

  if (!session?.user) {
    redirect("/auth/sign-in");
  }

  const query = enquiriesLiveQuery();
  const [initialEnquiries, sealedQuery, telemetry] = await Promise.all([
    query,
    realtime.seal({ query }),
    fetchStudioSlateSummary().catch(() => null),
  ]);

  return (
    <StudioDeskClient
      key={sealedQuery.queryFingerprint}
      user={{
        id: session.user.id,
        name: session.user.name ?? "Producer",
        email: session.user.email,
      }}
      initialEnquiries={initialEnquiries}
      sealedQuery={sealedQuery}
      telemetry={telemetry}
    />
  );
}
