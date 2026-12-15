import Link from "next/link";
import { notFound } from "next/navigation";
import { eq, ne } from "drizzle-orm";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { db } from "@/db";
import { projects } from "@/db/schema";
import { PosterArt } from "@/components/PosterArt";

export const dynamic = "force-dynamic";

export default async function FilmDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [project] = await db
    .select()
    .from(projects)
    .where(eq(projects.slug, slug))
    .limit(1);

  if (!project) {
    notFound();
  }

  const related = await db
    .select()
    .from(projects)
    .where(ne(projects.id, project.id))
    .limit(3);

  return (
    <article className="bg-[#0b0a09] py-16 sm:py-24">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <Link
          href="/films"
          className="pressable inline-flex items-center gap-1.5 rounded-full bg-white/[0.08] px-4 py-2 text-[13px] font-medium text-white/80 hover:bg-white/[0.14] hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Films &amp; Projects
        </Link>

        <div className="mt-8 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <PosterArt
              title={project.title}
              slateCode={project.slateCode}
              category={project.category}
              year={project.year}
              tone={project.posterTone}
            />

            {project.trailerUrl && (
              <div className="apple-card-dark mt-8 overflow-hidden rounded-[24px]">
                <div className="border-b border-white/[0.08] px-5 py-3 text-[13px] font-medium text-white/75">
                  Preview Screener
                </div>
                <div className="aspect-video w-full">
                  <iframe
                    src={project.trailerUrl}
                    title={`${project.title} Preview`}
                    className="h-full w-full"
                    allowFullScreen
                  />
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-5">
            <p className="apple-caption text-[#e05a36]">
              {project.slateCode} · {project.category}
            </p>
            <h1 className="apple-headline mt-3 text-white">{project.title}</h1>
            <p className="mt-4 text-[17px] font-medium leading-relaxed text-white/90">
              {project.logline}
            </p>
            <p className="mt-4 text-[15px] leading-relaxed text-white/65">
              {project.synopsis}
            </p>

            {/* Technical Specs Card */}
            <dl className="apple-card-dark mt-8 grid grid-cols-2 gap-4 rounded-[24px] p-6">
              <div>
                <dt className="text-[12px] font-medium text-white/45">Format</dt>
                <dd className="mt-1 text-[14px] text-white">{project.format}</dd>
              </div>
              <div>
                <dt className="text-[12px] font-medium text-white/45">Genre</dt>
                <dd className="mt-1 text-[14px] text-white">{project.genre}</dd>
              </div>
              <div>
                <dt className="text-[12px] font-medium text-white/45">Language</dt>
                <dd className="mt-1 text-[14px] text-white">{project.language}</dd>
              </div>
              <div>
                <dt className="text-[12px] font-medium text-white/45">Duration &amp; Year</dt>
                <dd className="mt-1 text-[14px] text-white">
                  {project.duration} · {project.year}
                </dd>
              </div>
              <div>
                <dt className="text-[12px] font-medium text-white/45">Director</dt>
                <dd className="mt-1 text-[14px] text-white">{project.director}</dd>
              </div>
              <div>
                <dt className="text-[12px] font-medium text-white/45">Status</dt>
                <dd className="mt-1 text-[14px] font-medium text-[#e05a36]">
                  {project.status}
                </dd>
              </div>
            </dl>

            {project.credits && project.credits.length > 0 && (
              <div className="mt-7">
                <h2 className="apple-caption text-white/50">Production Credits</h2>
                <ul className="mt-3 divide-y divide-white/[0.08]">
                  {project.credits.map((c) => (
                    <li
                      key={`${c.role}-${c.name}`}
                      className="flex items-center justify-between py-2.5 text-[14px]"
                    >
                      <span className="text-white/55">{c.role}</span>
                      <span className="font-medium text-white">{c.name}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="mt-8">
              <Link
                href={`/contact?category=${encodeURIComponent(
                  project.isDocumentary ? "Documentary Production" : "Film Production"
                )}`}
                className="pressable inline-flex items-center gap-2 rounded-full bg-[#e05a36] px-6 py-3.5 text-[14px] font-medium text-white hover:bg-[#c94b29]"
              >
                Enquire About This Project <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>

        {related.length > 0 && (
          <div className="mt-24 border-t border-white/[0.08] pt-14">
            <h2 className="apple-title text-white">Related Slate</h2>
            <div className="mt-6 grid gap-5 md:grid-cols-3">
              {related.map((r) => (
                <Link
                  key={r.id}
                  href={`/films/${r.slug}`}
                  className="pressable apple-card-dark group rounded-[24px] p-6 transition-colors hover:border-white/25"
                >
                  <p className="text-[12px] font-medium text-[#e05a36]">
                    {r.category} · {r.year}
                  </p>
                  <h3 className="apple-title mt-2 text-white group-hover:text-[#e05a36]">
                    {r.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-white/60">
                    {r.logline}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
