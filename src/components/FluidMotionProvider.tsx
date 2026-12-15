"use client";

import type { ReactNode } from "react";
import { MotionConfig } from "motion/react";

export function FluidMotionProvider({ children }: { children: ReactNode }) {
  return (
    <MotionConfig
      reducedMotion="user"
      transition={{ type: "spring", bounce: 0, duration: 0.4 }}
    >
      {children}
    </MotionConfig>
  );
}
