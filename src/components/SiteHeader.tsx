"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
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
  SPRING_SNAPPY,
  VelocityTracker,
  project,
  rubberband,
} from "@/lib/fluid-physics";
import { ScrollProgressHairline } from "./FluidReveal";

const NAV_LINKS = [
  { href: "/about", label: "About" },
  { href: "/films", label: "Films" },
  { href: "/documentaries", label: "Documentaries" },
  { href: "/services", label: "Services" },
  { href: "/development", label: "Development" },
  { href: "/collaborate", label: "Collaborate" },
  { href: "/team", label: "Team" },
  { href: "/journal", label: "Journal" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const sheetY = useMotionValue(0);
  const scrimOpacity = useTransform(sheetY, [0, 420], [1, 0]);
  const trackerRef = useRef(new VelocityTracker());
  const grabStartYRef = useRef(0);
  const startSheetYRef = useRef(0);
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

  function onSheetPointerDown(e: React.PointerEvent<HTMLDivElement>) {
    activeAnimRef.current?.stop();
    e.currentTarget.setPointerCapture(e.pointerId);
    grabStartYRef.current = e.clientY;
    startSheetYRef.current = sheetY.get();
    trackerRef.current.reset();
    trackerRef.current.add(e.clientY);
  }

  function onSheetPointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
    const rawY = startSheetYRef.current + (e.clientY - grabStartYRef.current);
    const nextY = rawY < 0 ? rubberband(rawY, 320, 0.55) : rawY;
    sheetY.set(nextY);
    trackerRef.current.add(e.clientY);
  }

  function onSheetPointerUp(e: React.PointerEvent<HTMLDivElement>) {
    if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
    e.currentTarget.releasePointerCapture(e.pointerId);
    const velocity = trackerRef.current.getVelocity();
    const current = sheetY.get();
    const projected = current + project(velocity, 0.994);

    if (projected > 140 && velocity >= -120) {
      activeAnimRef.current = animate(sheetY, 520, {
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
    <>
      <header className="glass-chrome sticky top-0 z-50">
        <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between px-5 sm:px-8">
          <Link
            href="/"
            className="pressable flex items-center gap-3 rounded-full py-1 pr-2"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-[#e05a36] to-[#a93b1c] font-serif text-sm font-semibold text-[#f7f4ee] shadow-[inset_0_1px_0_rgba(255,255,255,0.35)]">
              IFT
            </span>
            <span className="font-serif text-[19px] font-medium tracking-[-0.015em] text-[#f7f4ee]">
              Indian Folk Talkies
            </span>
          </Link>

          <nav
            className="hidden items-center gap-0.5 rounded-full border border-[#f6eee0]/[0.07] bg-[#f6eee0]/[0.04] p-1 xl:flex"
            aria-label="Primary"
          >
            {NAV_LINKS.map((link) => {
              const active =
                pathname === link.href || pathname.startsWith(`${link.href}/`);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`pressable relative rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors ${
                    active
                      ? "text-[#f7f4ee]"
                      : "text-[#f7f4ee]/65 hover:text-[#f7f4ee]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="navActivePill"
                      transition={SPRING_SNAPPY}
                      className="absolute inset-0 -z-10 rounded-full bg-[#f6eee0]/[0.13] shadow-[inset_0_1px_0_rgba(255,248,236,0.22)]"
                    />
                  )}
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden items-center gap-2.5 xl:flex">
            <Link
              href="/studio"
              className="pressable rounded-full px-3.5 py-1.5 text-[13px] font-medium text-[#f7f4ee]/75 hover:bg-[#f6eee0]/[0.08] hover:text-[#f7f4ee]"
            >
              Studio Desk
            </Link>
            <Link
              href="/contact"
              className="pressable rounded-full bg-[#e05a36] px-4 py-1.5 text-[13px] font-medium text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.3),0_4px_16px_rgba(224,90,54,0.32)] hover:bg-[#c94b29]"
            >
              Enquire
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            className="pressable flex h-9 items-center gap-1.5 rounded-full bg-[#f6eee0]/[0.09] px-3.5 text-[13px] font-medium text-[#f7f4ee] xl:hidden"
            aria-label="Open navigation menu"
            aria-expanded={open}
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            <span>Menu</span>
          </button>
        </div>
        <ScrollProgressHairline />
      </header>

      <AnimatePresence>
        {open && (
          <div className="fixed inset-0 z-[90] flex items-end justify-center xl:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.24 }}
              style={{ opacity: scrimOpacity }}
              onClick={() => setOpen(false)}
              className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            />

            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Navigation"
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={SPRING_DEFAULT}
              style={{ y: sheetY }}
              className="glass-sheet relative z-10 w-full max-w-lg rounded-t-[30px] px-6 pb-8 pt-3"
            >
              <div
                onPointerDown={onSheetPointerDown}
                onPointerMove={onSheetPointerMove}
                onPointerUp={onSheetPointerUp}
                onPointerCancel={onSheetPointerUp}
                className="flex cursor-grab touch-none flex-col items-center pb-4 pt-1 active:cursor-grabbing"
              >
                <div className="h-1.5 w-10 rounded-full bg-[#f6eee0]/30" />
              </div>

              <div className="flex items-center justify-between pb-3">
                <span className="apple-caption text-[#d4af7a]">
                  Indian Folk Talkies
                </span>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="pressable flex h-8 w-8 items-center justify-center rounded-full bg-[#f6eee0]/10 text-[#f7f4ee]"
                  aria-label="Close navigation"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <nav className="grid grid-cols-2 gap-2 py-2">
                <Link
                  href="/"
                  onClick={() => setOpen(false)}
                  className="pressable rounded-2xl bg-[#f6eee0]/[0.06] px-4 py-3 text-[15px] font-medium text-[#f7f4ee] hover:bg-[#f6eee0]/[0.12]"
                >
                  Home
                </Link>
                {NAV_LINKS.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="pressable rounded-2xl bg-[#f6eee0]/[0.06] px-4 py-3 text-[15px] font-medium text-[#f7f4ee] hover:bg-[#f6eee0]/[0.12]"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>

              <div className="mt-4 flex gap-2.5 pt-2">
                <Link
                  href="/contact"
                  onClick={() => setOpen(false)}
                  className="pressable flex-1 rounded-full bg-[#e05a36] py-3 text-center text-[15px] font-medium text-white"
                >
                  Send Enquiry
                </Link>
                <Link
                  href="/studio"
                  onClick={() => setOpen(false)}
                  className="pressable flex-1 rounded-full bg-[#f6eee0]/[0.12] py-3 text-center text-[15px] font-medium text-[#f7f4ee]"
                >
                  Studio Desk
                </Link>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
