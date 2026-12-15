"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import type { Project } from "@/db/schema";
import { PosterArt } from "./PosterArt";
import { SpecularCard } from "./FluidReveal";
import { SPRING_DEFAULT, SPRING_SNAPPY } from "@/lib/fluid-physics";

const ALL_CATEGORIES = [
  "All",
  "Feature Films",
  "Short Films",
  "Documentary Films",
  "Documentary Series",
  "Web Series",
  "Advertising Films",
  "Brand Films",
  "Music Videos",
  "Other Creative Projects",
];

export function FilmsFilterGrid({ projects }: { projects: Project[] }) {
  const [selected, setSelected] = useState("All");

  const filtered =
    selected === "All"
      ? projects
      : projects.filter((p) => p.category === selected);

  return (
    <div>
      {/* Fluid Interruptible Segmented Control */}
      <div
        role="tablist"
        aria-label="Filter projects by category"
        className="mb-12 flex flex-wrap gap-1.5 rounded-3xl border border-[#f6eee0]/[0.08] bg-[#f6eee0]/[0.04] p-1.5"
      >
        {ALL_CATEGORIES.map((cat) => {
          const active = selected === cat;
          const count =
            cat === "All"
              ? projects.length
              : projects.filter((p) => p.category === cat).length;
          return (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelected(cat)}
              className={`pressable relative rounded-full px-4 py-2 text-[13px] font-medium transition-colors ${
                active ? "text-white" : "text-[#f7f4ee]/65 hover:text-[#f7f4ee]"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="activeFilmSegment"
                  transition={SPRING_SNAPPY}
                  className="absolute inset-0 -z-10 rounded-full bg-[#e05a36] shadow-[inset_0_1px_0_rgba(255,255,255,0.3),0_4px_14px_rgba(224,90,54,0.3)]"
                />
              )}
              <span>{cat}</span>
              <span className="ml-1.5 text-[11px] opacity-70">{count}</span>
            </button>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <div className="apple-card-dark rounded-[28px] p-12 text-center">
          <p className="apple-title text-[#f7f4ee]">
            No published titles in &ldquo;{selected}&rdquo; yet.
          </p>
          <p className="mx-auto mt-2 max-w-md text-[15px] text-[#f7f4ee]/60">
            Indian Folk Talkies actively develops and produces across this
            category. Commission a project or publish via the Studio Desk.
          </p>
          <Link
            href="/contact"
            className="pressable mt-6 inline-flex items-center gap-1.5 rounded-full bg-[#e05a36] px-6 py-3 text-[14px] font-medium text-white"
          >
            Commission a Project
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      ) : (
        <div className="grid gap-8 md:grid-cols-2">
          {filtered.map((project) => (
            <motion.div key={project.id} layout transition={SPRING_DEFAULT}>
              <SpecularCard className="apple-card-dark rounded-[28px] p-3 transition-colors hover:border-[#f6eee0]/25">
                <Link href={`/films/${project.slug}`} className="pressable block">
                  <PosterArt
                    title={project.title}
                    slateCode={project.slateCode}
                    category={project.category}
                    year={project.year}
                    tone={project.posterTone}
                  />
                  <div className="p-4 sm:p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.08em] text-[#d4af7a]/75">
                      <span>{project.format}</span>
                      <span>
                        {project.duration} · {project.status}
                      </span>
                    </div>
                    <p className="mt-3 text-[15px] leading-relaxed text-[#f7f4ee]/78">
                      {project.logline}
                    </p>
                    <div className="mt-5 flex items-center justify-between border-t border-[#f6eee0]/[0.08] pt-4 text-[13px] font-medium">
                      <span className="text-[#f7f4ee]/55">Dir. {project.director}</span>
                      <span className="inline-flex items-center gap-1 text-[#e05a36]">
                        View Dossier <ArrowUpRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </div>
                </Link>
              </SpecularCard>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
