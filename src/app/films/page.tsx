import { desc } from "drizzle-orm";
import type { Metadata } from "next";
import { db } from "@/db";
import { projects } from "@/db/schema";
import { FilmsFilterGrid } from "@/components/FilmsFilterGrid";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Films & Projects",
  description:
    "Explore feature films, short films, documentary films, docuseries, web series, advertising films, and branded content by Indian Folk Talkies.",
};

export default async function FilmsPage() {
  const allProjects = await db
    .select()
    .from(projects)
    .orderBy(desc(projects.featured), desc(projects.createdAt));

  return (
    <section className="bg-[#0b0a09] py-24 sm:py-32">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <p className="apple-caption text-[#e05a36]">Filmography &amp; Portfolio</p>
        <h1 className="apple-display mt-3 text-white">Films &amp; Projects</h1>
        <p className="apple-body mt-5 max-w-2xl text-white/65">
          Completed works, documentary productions, commercial films, and active
          studio titles synced live from our Lakebase Postgres archive.
        </p>

        <div className="mt-12">
          <FilmsFilterGrid projects={allProjects} />
        </div>
      </div>
    </section>
  );
}
