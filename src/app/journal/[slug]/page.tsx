import Link from "next/link";
import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { ArrowLeft } from "lucide-react";
import { db } from "@/db";
import { journalArticles } from "@/db/schema";

export const dynamic = "force-dynamic";

export default async function JournalArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [article] = await db
    .select()
    .from(journalArticles)
    .where(eq(journalArticles.slug, slug))
    .limit(1);

  if (!article) {
    notFound();
  }

  return (
    <article className="bg-[#f7f4ee] py-16 text-[#181614] sm:py-24">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <Link
          href="/journal"
          className="pressable inline-flex items-center gap-1.5 rounded-full bg-black/[0.06] px-4 py-2 text-[13px] font-medium text-[#424245] hover:bg-black/[0.1] hover:text-[#181614]"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> News &amp; Journal
        </Link>

        <p className="apple-caption mt-8 text-[#c24120]">
          {article.category} · {article.readTime}
        </p>
        <h1 className="apple-headline mt-3 text-[#181614]">{article.title}</h1>

        <div className="mt-6 flex items-center justify-between border-y border-black/[0.08] py-4 text-[13px] font-medium text-[#6e6e73]">
          <span>By {article.author}</span>
          <span>
            {new Date(article.publishedAt).toLocaleDateString("en-IN", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </span>
        </div>

        <div className="mt-10 space-y-6 text-[18px] leading-[1.68] text-[#2c2c2e]">
          {article.content.split("\n\n").map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </div>
      </div>
    </article>
  );
}
