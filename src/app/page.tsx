import Link from "next/link";
import { asc, desc, eq } from "drizzle-orm";
import { ArrowUpRight, Film, Compass, Clapperboard, Sparkles } from "lucide-react";
import { db } from "@/db";
import { projects, teamMembers } from "@/db/schema";
import { fetchStudioSlateSummary } from "@/lib/neon-functions";
import { PosterArt } from "@/components/PosterArt";
import { ShowreelSection } from "@/components/ShowreelModal";
import {
  FluidItem,
  FluidReveal,
  FluidStagger,
  SpecularCard,
} from "@/components/FluidReveal";

export const dynamic = "force-dynamic";

const WHAT_WE_DO = [
  { title: "Feature Films", desc: "Original independent cinema grounded in human truth and visual restraint." },
  { title: "Short Films", desc: "Focused narrative works exploring character, theatre, and contemporary India." },
  { title: "Documentary Films", desc: "Observational non-fiction documenting folk culture, artisans, and social realities." },
  { title: "Documentary Series", desc: "Multi-part cultural and human-interest docuseries crafted for OTT and broadcast." },
  { title: "Advertising Films", desc: "Commercial filmmaking pairing Mumbai production discipline with authentic craft." },
  { title: "Branded Content", desc: "Documentary-led brand films, CSR stories, and digital campaign narratives." },
  { title: "Creative Production", desc: "End-to-end development, line production, location logistics, and post-production." },
];

export default async function HomePage() {
  const [selectedWorks, devProjects, team, functionTelemetry] = await Promise.all([
    db
      .select()
      .from(projects)
      .where(eq(projects.isDevelopment, false))
      .orderBy(desc(projects.featured), desc(projects.createdAt))
      .limit(4),
    db
      .select()
      .from(projects)
      .where(eq(projects.isDevelopment, true))
      .orderBy(desc(projects.createdAt))
      .limit(3),
    db.select().from(teamMembers).orderBy(asc(teamMembers.orderNum)).limit(5),
    fetchStudioSlateSummary().catch(() => null),
  ]);

  return (
    <div>
      {/* 1. HERO SECTION — Warm Obsidian + Studio Key Light */}
      <section className="relative overflow-hidden bg-[#0b0a09] pb-24 pt-20 sm:pb-32 sm:pt-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-44 left-1/2 h-[580px] w-[960px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(224,90,54,0.22),rgba(212,175,122,0.08)_44%,transparent_70%)] blur-2xl"
        />

        <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8">
          <FluidReveal className="mx-auto max-w-4xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#f6eee0]/[0.14] bg-[#f6eee0]/[0.05] px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[#d4af7a] backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-[#e05a36]" />
              Independent Film &amp; Documentary House · Mumbai
            </span>

            <h1 className="apple-display mt-8 text-[#f7f4ee]">
              Stories. People.
              <br />
              <span className="text-cinema-gold italic font-normal">Culture.</span>{" "}
              Cinema.
            </h1>

            <p className="apple-body mx-auto mt-6 max-w-2xl text-[#f7f4ee]/68">
              Indian Folk Talkies develops and produces feature films,
              documentaries, docuseries, advertising films, and branded visual
              stories rooted in lived human experience.
            </p>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-3.5">
              <Link
                href="/films"
                className="pressable inline-flex items-center gap-2 rounded-full bg-[#e05a36] px-7 py-3.5 text-[15px] font-medium text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.3),0_10px_28px_rgba(224,90,54,0.35)] hover:bg-[#c94b29]"
              >
                Explore Our Work
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link
                href="/contact"
                className="pressable inline-flex items-center gap-2 rounded-full border border-[#f6eee0]/15 bg-[#f6eee0]/[0.07] px-7 py-3.5 text-[15px] font-medium text-[#f7f4ee] backdrop-blur-md hover:bg-[#f6eee0]/[0.14]"
              >
                Work With Us
              </Link>
            </div>
          </FluidReveal>

          {/* Translucent Studio Slate Telemetry Bar */}
          <FluidReveal delay={0.12}>
            <div className="glass-surface mx-auto mt-16 grid max-w-4xl grid-cols-2 divide-y divide-[#f6eee0]/[0.08] rounded-[28px] sm:grid-cols-4 sm:divide-x sm:divide-y-0">
              <div className="p-6 text-center">
                <p className="font-serif text-4xl font-medium tracking-[-0.02em] text-[#f7f4ee]">
                  {functionTelemetry?.slate.totalProjects ?? selectedWorks.length + devProjects.length}
                </p>
                <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.1em] text-[#d4af7a]/80">
                  Active Slate
                </p>
              </div>
              <div className="p-6 text-center">
                <p className="font-serif text-4xl font-medium tracking-[-0.02em] text-[#f7f4ee]">
                  {functionTelemetry?.slate.documentaries ?? 3}
                </p>
                <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.1em] text-[#d4af7a]/80">
                  Documentaries
                </p>
              </div>
              <div className="p-6 text-center">
                <p className="font-serif text-4xl font-medium tracking-[-0.02em] text-[#e05a36]">
                  {functionTelemetry?.slate.inDevelopment ?? devProjects.length}
                </p>
                <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.1em] text-[#d4af7a]/80">
                  In Development
                </p>
              </div>
              <div className="p-6 text-center">
                <p className="font-serif text-4xl font-medium tracking-[-0.02em] text-[#f7f4ee]">
                  {functionTelemetry?.slate.teamMembers ?? team.length}
                </p>
                <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.1em] text-[#d4af7a]/80">
                  Core &amp; Crew
                </p>
              </div>
            </div>
          </FluidReveal>
        </div>
      </section>

      {/* 2. COMPANY INTRODUCTION — Warm Porcelain Contrast Band (#F7F4EE) */}
      <section className="bg-[#f7f4ee] py-24 text-[#181614] sm:py-32">
        <FluidReveal className="mx-auto grid max-w-[1280px] gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <p className="apple-caption text-[#c24120]">About the Production House</p>
            <h2 className="apple-headline mt-3 text-[#181614]">
              Cinema is not merely entertainment. It is a living record.
            </h2>
          </div>
          <div className="space-y-5 text-[17px] leading-[1.62] text-[#4a443e] lg:col-span-7 lg:pl-8">
            <p className="font-medium text-[#181614]">
              Indian Folk Talkies works across feature films, short films,
              documentary films, docuseries, advertising films, and branded
              content—combining authentic storytelling with disciplined Mumbai
              production practices.
            </p>
            <p>
              We collaborate with film producers, investors, advertising
              agencies, brands, OTT platforms, broadcasters, and cultural
              institutions across India and internationally.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/about"
                className="pressable inline-flex items-center gap-1.5 rounded-full bg-[#181614] px-6 py-3 text-[14px] font-medium text-[#f7f4ee] hover:bg-black"
              >
                Read Our Story <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link
                href="/services"
                className="pressable inline-flex items-center gap-1 rounded-full px-5 py-3 text-[14px] font-medium text-[#c24120] hover:bg-black/[0.04]"
              >
                Production Capabilities →
              </Link>
            </div>
          </div>
        </FluidReveal>
      </section>

      {/* 3. SHOWREEL */}
      <ShowreelSection />

      {/* 4. WHAT WE DO — Specular Bento Grid */}
      <section className="bg-[#11100f] py-24 sm:py-32">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <FluidReveal className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="apple-caption text-[#d4af7a]">What We Do</p>
              <h2 className="apple-headline mt-2 text-[#f7f4ee]">
                Full-spectrum independent &amp; commercial production.
              </h2>
            </div>
            <Link
              href="/services"
              className="pressable text-[15px] font-medium text-[#e05a36] hover:underline"
            >
              All Production Services →
            </Link>
          </FluidReveal>

          <FluidStagger className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {WHAT_WE_DO.map((item, idx) => (
              <FluidItem key={item.title}>
                <SpecularCard className="apple-card-dark h-full rounded-[26px] p-6">
                  <span className="font-mono text-[11px] font-medium text-[#d4af7a]">
                    0{idx + 1}
                  </span>
                  <h3 className="apple-title mt-3 text-[#f7f4ee]">{item.title}</h3>
                  <p className="mt-2.5 text-[14px] leading-relaxed text-[#f7f4ee]/60">
                    {item.desc}
                  </p>
                </SpecularCard>
              </FluidItem>
            ))}
            <FluidItem>
              <Link
                href="/contact"
                className="pressable flex h-full flex-col justify-between rounded-[26px] bg-gradient-to-br from-[#e05a36] via-[#c74826] to-[#8c2d15] p-6 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.32),0_16px_40px_rgba(224,90,54,0.28)]"
              >
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-white/80">
                    Start a Brief
                  </span>
                  <h3 className="apple-title mt-3 text-white">
                    Have a film or campaign in mind?
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-relaxed text-white/85">
                    Connect directly with our Mumbai production desk.
                  </p>
                </div>
                <span className="mt-6 inline-flex items-center gap-1 text-[14px] font-semibold">
                  Send an Enquiry <ArrowUpRight className="h-4 w-4" />
                </span>
              </Link>
            </FluidItem>
          </FluidStagger>
        </div>
      </section>

      {/* 5. SELECTED WORKS */}
      <section className="bg-[#0b0a09] py-24 sm:py-32">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <FluidReveal className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="apple-caption text-[#d4af7a]">Selected Works</p>
              <h2 className="apple-headline mt-2 text-[#f7f4ee]">
                Films, documentaries &amp; branded stories.
              </h2>
            </div>
            <Link
              href="/films"
              className="pressable inline-flex items-center gap-1.5 rounded-full border border-[#f6eee0]/15 bg-[#f6eee0]/[0.07] px-5 py-2.5 text-[14px] font-medium text-[#f7f4ee] hover:bg-[#f6eee0]/[0.14]"
            >
              View Full Portfolio <ArrowUpRight className="h-4 w-4" />
            </Link>
          </FluidReveal>

          <FluidStagger className="grid gap-6 md:grid-cols-2">
            {selectedWorks.map((work) => (
              <FluidItem key={work.id}>
                <SpecularCard className="apple-card-dark rounded-[28px] p-3 transition-colors hover:border-[#f6eee0]/25">
                  <Link href={`/films/${work.slug}`} className="pressable block">
                    <PosterArt
                      title={work.title}
                      slateCode={work.slateCode}
                      category={work.category}
                      year={work.year}
                      tone={work.posterTone}
                    />
                    <div className="p-4 sm:p-5">
                      <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.08em] text-[#d4af7a]/75">
                        <span>{work.format}</span>
                        <span>{work.duration}</span>
                      </div>
                      <p className="mt-2.5 text-[15px] leading-relaxed text-[#f7f4ee]/75">
                        {work.logline}
                      </p>
                    </div>
                  </Link>
                </SpecularCard>
              </FluidItem>
            ))}
          </FluidStagger>
        </div>
      </section>

      {/* 6. DOCUMENTARY FILMMAKING SPOTLIGHT */}
      <section className="relative overflow-hidden bg-[#10150e] py-24 sm:py-32">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-40 top-1/2 h-[500px] w-[500px] -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(126,154,98,0.18),transparent_65%)] blur-2xl"
        />
        <FluidReveal className="relative mx-auto grid max-w-[1280px] gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <p className="apple-caption text-[#a5c485]">Documentary Practice</p>
            <h2 className="apple-headline mt-3 text-[#f7f4ee]">
              Preserving India&apos;s living folk traditions &amp; human histories.
            </h2>
            <p className="apple-body mt-5 text-[#f7f4ee]/72">
              From folk musicians and rural handloom artisans to disappearing
              occupations and changing communities, our documentary division
              pairs deep field research with respectful, unhurried
              cinematography.
            </p>
            <div className="mt-7 flex flex-wrap gap-2">
              {[
                "Folk Culture",
                "Traditional Artists",
                "Artisans & Craft",
                "Disappearing Occupations",
                "Rural Communities",
                "Social Realities",
              ].map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-[#a5c485]/30 bg-[#a5c485]/10 px-3.5 py-1.5 text-[12px] font-medium text-[#d5e8c2]"
                >
                  {tag}
                </span>
              ))}
            </div>
            <Link
              href="/documentaries"
              className="pressable mt-8 inline-flex items-center gap-2 rounded-full bg-[#7e9a62] px-6 py-3.5 text-[14px] font-medium text-[#0e120d] hover:bg-[#8fad72]"
            >
              Discover Our Documentaries <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="group lg:col-span-6">
            <PosterArt
              title="Mitti Ke Sur — Field Documentation"
              slateCode="IFT-FIELD-26"
              category="Documentary Division"
              year="2026"
              tone="olive"
            />
          </div>
        </FluidReveal>
      </section>

      {/* 7. PROJECTS IN DEVELOPMENT */}
      <section className="bg-[#0b0a09] py-24 sm:py-32">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <FluidReveal className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="apple-caption text-[#d4af7a]">Projects in Development</p>
              <h2 className="apple-headline mt-2 text-[#f7f4ee]">
                Original slate open for co-production &amp; financing.
              </h2>
            </div>
            <Link
              href="/development"
              className="pressable text-[15px] font-medium text-[#e05a36] hover:underline"
            >
              Explore Development Slate →
            </Link>
          </FluidReveal>

          <FluidStagger className="grid gap-5 lg:grid-cols-3">
            {devProjects.map((proj) => (
              <FluidItem key={proj.id}>
                <SpecularCard className="apple-card-dark h-full rounded-[26px] p-7 transition-colors hover:border-[#f6eee0]/25">
                  <Link
                    href={`/development/${proj.slug}`}
                    className="pressable flex h-full flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between font-mono text-[11px]">
                        <span className="rounded-full bg-[#e05a36]/15 px-3 py-1 text-[#f08c6e]">
                          {proj.status}
                        </span>
                        <span className="text-[#f7f4ee]/45">{proj.slateCode}</span>
                      </div>
                      <h3 className="apple-title mt-5 text-[#f7f4ee] group-hover:text-[#e05a36]">
                        {proj.title}
                      </h3>
                      <p className="mt-1 text-[13px] text-[#f7f4ee]/50">
                        {proj.format} · {proj.language}
                      </p>
                      <p className="mt-4 text-[14px] leading-relaxed text-[#f7f4ee]/70">
                        {proj.logline}
                      </p>
                    </div>
                    <div className="mt-6 border-t border-[#f6eee0]/[0.08] pt-4 text-[13px] font-medium text-[#d4af7a]">
                      {proj.isPrivate ? "Protected Pitch Deck →" : "View Development Brief →"}
                    </div>
                  </Link>
                </SpecularCard>
              </FluidItem>
            ))}
          </FluidStagger>
        </div>
      </section>

      {/* 8. OUR APPROACH — Warm Porcelain Band */}
      <section className="bg-[#f7f4ee] py-24 text-[#181614] sm:py-28">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <FluidReveal>
            <p className="apple-caption text-[#c24120]">Our Approach</p>
            <h2 className="apple-headline mt-2 text-[#181614]">
              From field research to final master.
            </h2>
          </FluidReveal>
          <FluidStagger className="mt-12 grid gap-5 md:grid-cols-4">
            {[
              { icon: Compass, step: "01. Research", text: "Deep field immersion, cultural sensitivity, and lived community dialogue before scripting." },
              { icon: Sparkles, step: "02. Development", text: "Honest screenwriting, visual treatments, and realistic budgeting built for independent cinema." },
              { icon: Clapperboard, step: "03. Production", text: "Disciplined Mumbai and regional unit logistics, cinematography, and on-ground execution." },
              { icon: Film, step: "04. Post & Delivery", text: "Narrative-led editing, sound, colour, and festival, OTT, or broadcast-ready mastering." },
            ].map((phase) => {
              const Icon = phase.icon;
              return (
                <FluidItem key={phase.step}>
                  <div className="apple-card-light h-full rounded-[24px] p-6">
                    <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#c24120]/10 text-[#c24120]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="apple-title mt-5 text-[#181614]">{phase.step}</h3>
                    <p className="mt-2.5 text-[14px] leading-relaxed text-[#5c564f]">
                      {phase.text}
                    </p>
                  </div>
                </FluidItem>
              );
            })}
          </FluidStagger>
        </div>
      </section>

      {/* 9. OUR TEAM PREVIEW */}
      <section className="bg-[#0b0a09] py-24 sm:py-32">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <FluidReveal className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="apple-caption text-[#d4af7a]">The Collective</p>
              <h2 className="apple-headline mt-2 text-[#f7f4ee]">
                Founder, production &amp; creative team.
              </h2>
            </div>
            <Link
              href="/team"
              className="pressable text-[15px] font-medium text-[#e05a36] hover:underline"
            >
              Full Team Profiles →
            </Link>
          </FluidReveal>

          <FluidStagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {team.map((member) => (
              <FluidItem key={member.id}>
                <SpecularCard className="apple-card-dark h-full rounded-[24px] p-5 transition-colors hover:border-[#f6eee0]/25">
                  <Link
                    href={`/team#${member.slug}`}
                    className="pressable flex h-full flex-col justify-between"
                  >
                    <div>
                      <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#f6eee0]/10 bg-[#f6eee0]/[0.07] font-serif text-base font-medium text-[#d4af7a]">
                        {member.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </span>
                      <h3 className="mt-4 font-serif text-[22px] font-medium tracking-[-0.015em] text-[#f7f4ee] group-hover:text-[#e05a36]">
                        {member.name}
                      </h3>
                      <p className="mt-1.5 text-[13px] leading-snug text-[#f7f4ee]/60">
                        {member.roles}
                      </p>
                    </div>
                    <p className="mt-5 border-t border-[#f6eee0]/[0.08] pt-3 font-mono text-[10px] uppercase tracking-[0.08em] text-[#f7f4ee]/45">
                      {member.location}
                    </p>
                  </Link>
                </SpecularCard>
              </FluidItem>
            ))}
          </FluidStagger>
        </div>
      </section>
    </div>
  );
}
