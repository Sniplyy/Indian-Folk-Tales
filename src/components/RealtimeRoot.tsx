"use client";

import { useState, type ReactNode } from "react";
import { createRealtimeClient } from "@neon/realtime/client";
import { drizzleParsers } from "@neon/realtime-drizzle/client";
import { RealtimeProvider } from "@neon/realtime-react";

export function RealtimeRoot({ children }: { children: ReactNode }) {
  const realtimeUrl = process.env.NEXT_PUBLIC_NEON_REALTIME_URL;

  const [client] = useState(() => {
    if (!realtimeUrl) return null;
    return createRealtimeClient({
      url: realtimeUrl,
      parsers: { ...drizzleParsers },
    });
  });

  if (!client) {
    return <>{children}</>;
  }

  return <RealtimeProvider client={client}>{children}</RealtimeProvider>;
}
