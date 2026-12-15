"use client";

import { useEffect, useRef, useState } from "react";
import { Play, X, Maximize2 } from "lucide-react";
import {
  AnimatePresence,
  animate,
  motion,
  useMotionValue,
  useTransform,
} from "motion/react";
import {
  SPRING_DEFAULT,
  SPRING_MOMENTUM,
  VelocityTracker,
  project,
  rubberband,
} from "@/lib/fluid-physics";
import { FluidReveal } from "./FluidReveal";

export function ShowreelSection() {
  const [open, setOpen] = useState(false);

  const sheetY = useMotionValue(0);
  const backdropOpacity = useTransform(sheetY, [0, 380], [1, 0]);
  const sheetScale = useTransform(sheetY, [0, 380], [1, 0.94]);
  const trackerRef = useRef(new VelocityTracker());
  const grabStartYRef = useRef(0);
  const startYRef = useRef(0);
  const activeAnimRef = useRef<ReturnType<typeof animate> | null>(null);

  useEffect(() => {
    if (!open) return;
    sheetY.set(0);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, sheetY]);

  function onHandlePointerDown(e: React.PointerEvent<HTMLDivElement>) {
    activeAnimRef.current?.stop();
    e.currentTarget.setPointerCapture(e.pointerId);
    grabStartYRef.current = e.clientY;
    startYRef.current = sheetY.get();
    trackerRef.current.reset();
    trackerRef.current.add(e.clientY);
  }

  function onHandlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
    const raw = startYRef.current + (e.clientY - grabStartYRef.current);
    const next = raw < 0 ? rubberband(raw, 280, 0.55) : raw;
    sheetY.set(next);
    trackerRef.current.add(e.clientY);
  }

  function onHandlePointerUp(e: React.PointerEvent<HTMLDivElement>) {
    if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
    e.currentTarget.releasePointerCapture(e.pointerId);
    const velocity = trackerRef.current.getVelocity();
    const current = sheetY.get();
    const projected = current + project(velocity, 0.994);

    if (projected > 160 && velocity >= -120) {
      activeAnimRef.current = animate(sheetY, 640, {
        ...SPRING_MOMENTUM,
        velocity,
        onComplete: () => setOpen(false),
      });
    } else {
      activeAnimRef.current = animate(sheetY, 0, {
        ...SPRING_MOMENTUM,
        velocity,
      });
    }
  }

  return (
    <section className="bg-[#0b0a09] py-24 sm:py-32">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <FluidReveal>
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="apple-caption text-[#d4af7a]">Company Showreel</p>
              <h2 className="apple-headline mt-2 text-[#f7f4ee]">
                Cinema rooted in lived reality.
              </h2>
            </div>
            <p className="max-w-md text-[15px] leading-relaxed text-[#f7f4ee]/65">
              Selected frames from our narrative cinema, field documentaries, and
              commercial productions across Mumbai and regional India.
            </p>
          </div>
        </FluidReveal>

        <FluidReveal delay={0.08}>
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="pressable group relative block aspect-[16/9] w-full overflow-hidden rounded-[30px] border border-[#f6eee0]/[0.14] bg-[#131210] text-left shadow-[0_32px_90px_rgba(0,0,0,0.6)] sm:aspect-[21/9]"
          >
            {/* Warm Tungsten Optical Key Light */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgba(224,90,54,0.28),rgba(212,175,122,0.1)_35%,rgba(14,13,12,0.94)_70%)] transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            />

            <div className="relative z-10 flex h-full flex-col items-center justify-center p-6 text-center">
              <span className="glass-surface flex h-20 w-20 items-center justify-center rounded-full text-[#f7f4ee] transition-transform duration-300 group-hover:scale-110">
                <Play className="ml-1 h-7 w-7 fill-current" />
              </span>
              <p className="mt-6 font-serif text-3xl font-medium tracking-[-0.02em] text-[#f7f4ee] sm:text-4xl">
                Watch Official Showreel
              </p>
              <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#d4af7a]/85">
                02:18 · 4K Master · Mumbai &amp; Regional India
              </p>
            </div>

            <div className="absolute bottom-5 right-6 z-10 hidden items-center gap-1.5 rounded-full border border-[#f6eee0]/15 bg-black/45 px-3.5 py-1.5 text-[12px] font-medium text-[#f7f4ee]/85 backdrop-blur-md sm:flex">
              <Maximize2 className="h-3.5 w-3.5" />
              <span>Screening Room</span>
            </div>
          </button>
        </FluidReveal>
      </div>

      <AnimatePresence>
        {open && (
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label="Indian Folk Talkies Showreel"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              style={{ opacity: backdropOpacity }}
              onClick={() => setOpen(false)}
              className="absolute inset-0 bg-black/78 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 24 }}
              transition={SPRING_DEFAULT}
              style={{ y: sheetY, scale: sheetScale }}
              className="glass-sheet relative z-10 w-full max-w-5xl overflow-hidden rounded-[28px]"
            >
              <div
                onPointerDown={onHandlePointerDown}
                onPointerMove={onHandlePointerMove}
                onPointerUp={onHandlePointerUp}
                onPointerCancel={onHandlePointerUp}
                className="flex cursor-grab touch-none items-center justify-between border-b border-[#f6eee0]/[0.1] px-5 py-3.5 active:cursor-grabbing"
              >
                <div className="flex items-center gap-3">
                  <div className="h-1.5 w-8 rounded-full bg-[#f6eee0]/30" />
                  <span className="text-[13px] font-medium text-[#f7f4ee]/80">
                    Indian Folk Talkies — Official Showreel (Drag down to close)
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="pressable flex h-8 w-8 items-center justify-center rounded-full bg-[#f6eee0]/[0.12] text-[#f7f4ee] hover:bg-[#f6eee0]/[0.2]"
                  aria-label="Close showreel"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="aspect-video w-full bg-black">
                <iframe
                  src="https://www.youtube.com/embed/ScMzIvxBSi4?autoplay=1&rel=0"
                  title="Indian Folk Talkies Showreel"
                  className="h-full w-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
