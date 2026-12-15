import Link from "next/link";
import { desc, eq } from "drizzle-orm";
import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import { db } from "@/db";
import { projects } from "@/db/schema";
import { PosterArt } from "@/components/PosterArt";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Documentary Films",
  description:
    "Indian Folk Talkies documentary filmmaking — folk culture, traditional artists, artisans, disappearing occupations, rural communities, and social realities.",
};

const FOCUS_AREAS = [
  "Indian folk culture and traditions",
  "Traditional artists and performers",
  "Artisans and craftspeople",
  "Disappearing occupations",
  "Rural communities",
  "Local histories and cultural identities",
  "Social realities",
  "Folk music and performing arts",
  "Community-based stories",
  "Human-interest documentaries",
  "Cultural heritage and preservation",
];

export default async function DocumentariesPage() {
  const docs = await db
    .select()
    .from(projects)
    .where(eq(projects.isDocumentary, true))
    .orderBy(desc(projects.createdAt));

  return (
    <div>
      <section className="bg-[#0e120d] py-24 sm:py-32">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <p className="apple-caption text-[#9db57d]">Documentary Division</p>
          <h1 className="apple-display mt-4 max-w-4xl text-white">
            Witnessing India&apos;s living culture with patience and honesty.
          </h1>
          <p className="apple-body mt-6 max-w-3xl text-white/70">
            Our documentary practice documents folk traditions, traditional
            performers, artisans, disappearing occupations, rural histories, and
            contemporary social realities for OTT platforms, broadcasters, and
            cultural institutions.
          </p>
        </div>
      </section>

      <section className="bg-[#f7f4ee] py-24 text-[#181614] sm:py-28">
        <div className="mx-auto grid max-w-[1280px] gap-12 px-5 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="apple-caption text-[#6a8450]">Focus Areas</p>
            <h2 className="apple-headline mt-3 text-[#181614]">
              Eleven territories of non-fiction inquiry.
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-[#6e6e73]">
              Every documentary begins with thorough field research, ethical
              community consent, and lean location production units capable of
              working sensitively across India&apos;s diverse regions.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
            {FOCUS_AREAS.map((area, i) => (
              <div
                key={area}
                className="apple-card-light flex items-baseline gap-3.5 rounded-2xl p-4"
              >
                <span className="text-[12px] font-semibold text-[#6a8450]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-[14px] font-medium text-[#181614]">{area}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#0b0a09] py-24 sm:py-32">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="apple-caption text-[#9db57d]">Documentary Slate</p>
              <h2 className="apple-headline mt-2 text-white">
                Completed &amp; developing non-fiction.
              </h2>
            </div>
            <Link
              href="/contact?category=Documentary%20Production"
              className="pressable inline-flex items-center gap-2 rounded-full bg-[#7e9a62] px-6 py-3 text-[14px] font-medium text-white hover:bg-[#6a8450]"
            >
              Commission a Documentary <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {docs.map((doc) => (
              <Link
                key={doc.id}
                href={doc.isDevelopment ? `/development/${doc.slug}` : `/films/${doc.slug}`}
                className="pressable apple-card-dark group block overflow-hidden rounded-[28px] p-3 hover:border-[#9db57d]/40"
              >
                <PosterArt
                  title={doc.title}
                  slateCode={doc.slateCode}
                  category={`${doc.category} · ${doc.status}`}
                  year={doc.year}
                  tone={doc.posterTone}
                />
                <div className="p-4 sm:p-5">
                  <p className="text-[15px] leading-relaxed text-white/75">{doc.logline}</p>
                  <p className="mt-3 text-[13px] font-medium text-[#9db57d]">
                    {doc.language} · {doc.duration} →
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
