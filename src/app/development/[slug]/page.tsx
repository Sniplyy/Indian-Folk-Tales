import Link from "next/link";
import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { ArrowLeft } from "lucide-react";
import { db } from "@/db";
import { projects } from "@/db/schema";
import { auth } from "@/lib/auth/server";
import { PosterArt } from "@/components/PosterArt";
import { PrivatePitchGate } from "@/components/PrivatePitchGate";

export const dynamic = "force-dynamic";

export default async function DevelopmentDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [[project], sessionRes] = await Promise.all([
    db.select().from(projects).where(eq(projects.slug, slug)).limit(1),
    auth.getSession().catch(() => ({ data: null })),
  ]);

  if (!project) {
    notFound();
  }

  const isAuthenticated = Boolean(sessionRes?.data?.user);

  return (
    <article className="bg-[#0b0a09] py-16 sm:py-24">
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
        <Link
          href="/development"
          className="pressable inline-flex items-center gap-1.5 rounded-full bg-white/[0.08] px-4 py-2 text-[13px] font-medium text-white/80 hover:bg-white/[0.14] hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Projects in Development
        </Link>

        <div className="mt-8 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <PosterArt
              title={project.title}
              slateCode={project.slateCode}
              category={`Development · ${project.status}`}
              year={project.year}
              tone={project.posterTone}
              aspect="poster"
            />
          </div>
          <div className="lg:col-span-7">
            <p className="apple-caption text-[#e05a36]">
              {project.slateCode} · {project.status}
            </p>
            <h1 className="apple-headline mt-2 text-white">{project.title}</h1>
            <p className="mt-2 text-[14px] text-white/55">
              {project.format} · {project.genre} · {project.language} · {project.duration}
            </p>
            <p className="mt-5 text-[17px] font-medium leading-relaxed text-white">
              {project.logline}
            </p>
            <p className="mt-3 text-[15px] leading-relaxed text-white/70">
              {project.synopsis}
            </p>

            <div className="mt-8">
              <PrivatePitchGate
                slug={project.slug}
                title={project.title}
                isAuthenticated={isAuthenticated}
              />
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
