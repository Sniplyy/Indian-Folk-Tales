import Link from "next/link";
import { desc, eq } from "drizzle-orm";
import { Lock, ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import { db } from "@/db";
import { projects } from "@/db/schema";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Projects in Development",
  description:
    "Original film, documentary, and web series projects in development at Indian Folk Talkies — open for producers, investors, co-producers, and OTT platforms.",
};

const STAGES = [
  "Concept Development",
  "Research",
  "Script Development",
  "Pre-Production",
  "Financing",
  "Production",
];

export default async function DevelopmentPage() {
  const devProjects = await db
    .select()
    .from(projects)
    .where(eq(projects.isDevelopment, true))
    .orderBy(desc(projects.createdAt));

  return (
    <div>
      <section className="bg-[#0b0a09] py-24 sm:py-32">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <p className="apple-caption text-[#e05a36]">Original Development Slate</p>
          <h1 className="apple-display mt-3 text-white">Projects in Development</h1>
          <p className="apple-body mt-5 max-w-3xl text-white/65">
            Original feature films, documentaries, and anthology series currently
            in active development. Confidential scripts, budgets, and pitch decks
            are access-protected for accredited producers, investors, and
            commissioning editors.
          </p>

          <div className="mt-8 flex flex-wrap gap-2">
            {STAGES.map((stage, i) => (
              <span
                key={stage}
                className="rounded-full border border-white/[0.1] bg-white/[0.05] px-3.5 py-1.5 text-[12px] font-medium text-white/75"
              >
                0{i + 1}. {stage}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#11100f] py-20 sm:py-24">
        <div className="mx-auto max-w-[1280px] space-y-6 px-5 sm:px-8">
          {devProjects.map((proj) => (
            <div
              key={proj.id}
              className="apple-card-dark grid gap-8 rounded-[28px] p-7 sm:p-10 lg:grid-cols-12"
            >
              <div className="lg:col-span-8">
                <div className="flex flex-wrap items-center gap-2.5 text-[12px] font-medium">
                  <span className="rounded-full bg-[#e05a36] px-3 py-1 text-white">
                    {proj.status}
                  </span>
                  <span className="text-white/50">{proj.slateCode}</span>
                  <span className="text-white/50">· {proj.format}</span>
                  {proj.isPrivate && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-white/[0.08] px-3 py-1 text-white/80">
                      <Lock className="h-3 w-3" /> Protected Pitch Deck
                    </span>
                  )}
                </div>

                <h2 className="apple-headline mt-4 text-white">{proj.title}</h2>
                <p className="mt-1.5 text-[13px] text-white/50">
                  {proj.genre} · {proj.language} · {proj.duration} · Dir. {proj.director}
                </p>
                <p className="mt-4 text-[16px] leading-relaxed text-white/90">
                  {proj.logline}
                </p>
                <p className="mt-3 text-[14px] leading-relaxed text-white/65">
                  {proj.synopsis}
                </p>
              </div>

              <div className="flex flex-col justify-between border-t border-white/[0.08] pt-6 lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
                <div>
                  <p className="apple-caption text-[#e05a36]">
                    Collaboration Requirement
                  </p>
                  <p className="mt-2 text-[14px] leading-relaxed text-white/85">
                    {proj.collaborationNeeds ||
                      "Open for co-production, equity financing, and OTT commissioning discussions."}
                  </p>
                </div>

                <div className="mt-6 flex flex-col gap-2.5">
                  <Link
                    href={`/development/${proj.slug}`}
                    className="pressable inline-flex items-center justify-center gap-1.5 rounded-full bg-white px-5 py-3 text-[14px] font-medium text-[#181614] hover:bg-[#e05a36] hover:text-white"
                  >
                    {proj.isPrivate ? "Open Protected Pitch Page" : "View Project Dossier"}
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/contact?category=Investment%20%2F%20Co-Production"
                    className="pressable inline-flex items-center justify-center rounded-full bg-white/[0.08] px-5 py-3 text-[14px] font-medium text-white hover:bg-white/[0.14]"
                  >
                    Producer / Investor Enquiry
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
