import Link from "next/link";
import { asc } from "drizzle-orm";
import { MapPin, ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import { db } from "@/db";
import { teamMembers } from "@/db/schema";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Our Team",
  description:
    "Meet the founder, production team, cinematography team, and creative collaborators behind Indian Folk Talkies.",
};

export default async function TeamPage() {
  const members = await db
    .select()
    .from(teamMembers)
    .orderBy(asc(teamMembers.orderNum));

  return (
    <div>
      <section className="bg-[#0b0a09] py-24 sm:py-32">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <p className="apple-caption text-[#e05a36]">People &amp; Credits</p>
          <h1 className="apple-display mt-3 text-white">Our Team</h1>
          <p className="apple-body mt-5 max-w-3xl text-white/65">
            Indian Folk Talkies operates through a dedicated core leadership and
            production unit in Mumbai, supported by specialist freelance and
            project-based creative collaborators across India.
          </p>
        </div>
      </section>

      <section className="bg-[#11100f] py-20 sm:py-24">
        <div className="mx-auto max-w-[1280px] space-y-6 px-5 sm:px-8">
          {members.map((member) => (
            <div
              key={member.id}
              id={member.slug}
              className="apple-card-dark grid gap-8 rounded-[28px] p-7 sm:p-10 lg:grid-cols-12"
            >
              <div className="lg:col-span-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[12px] font-semibold text-[#e05a36]">
                    0{member.orderNum} · {member.teamGroup}
                  </span>
                  <span className="rounded-full bg-white/[0.08] px-3 py-1 text-[11px] font-medium text-white/75">
                    {member.isCore ? "Core Unit" : "Project Collaborator"}
                  </span>
                </div>

                <div className="mt-5 flex aspect-[4/3] flex-col justify-between rounded-[20px] border border-white/[0.08] bg-gradient-to-br from-[#1d1d21] to-[#0f0f11] p-6">
                  <span className="text-[11px] font-medium text-white/45">
                    IFT · Profile 0{member.orderNum}
                  </span>
                  <span className="font-serif text-7xl text-white/20">
                    {member.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </span>
                  <div className="flex items-center gap-1.5 text-[12px] font-medium text-white/70">
                    <MapPin className="h-3.5 w-3.5 text-[#e05a36]" />
                    <span>{member.location}</span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-8 lg:pl-4">
                <h2 className="apple-headline text-white">{member.name}</h2>
                <p className="mt-1.5 text-[14px] font-medium text-[#e05a36]">
                  {member.roles}
                </p>

                <div className="mt-5 space-y-3.5 text-[15px] leading-relaxed text-white/78">
                  {member.bio.split("\n\n").map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                </div>

                {member.highlights && member.highlights.length > 0 && (
                  <div className="mt-6 border-t border-white/[0.08] pt-5">
                    <p className="apple-caption text-white/45">
                      Key Experience &amp; Focus
                    </p>
                    <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                      {member.highlights.map((h) => (
                        <li
                          key={h}
                          className="flex items-start gap-2.5 text-[14px] text-white/85"
                        >
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#e05a36]" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          ))}

          <div className="glass-surface flex flex-col justify-between gap-6 rounded-[28px] p-8 sm:flex-row sm:items-center">
            <div>
              <p className="apple-caption text-[#e05a36]">Project-Based Network</p>
              <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-white/75">
                In addition to our core team, Indian Folk Talkies partners with
                experienced freelance writers, researchers, sound recordists,
                colourists, and post-production specialists tailored to each
                production.
              </p>
            </div>
            <Link
              href="/contact?category=Other"
              className="pressable inline-flex shrink-0 items-center gap-1.5 rounded-full bg-white px-6 py-3 text-[14px] font-medium text-[#181614] hover:bg-[#e05a36] hover:text-white"
            >
              Collaborate With Us <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
