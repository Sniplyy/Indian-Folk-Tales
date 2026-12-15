import Link from "next/link";
import { desc } from "drizzle-orm";
import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import { db } from "@/db";
import { journalArticles } from "@/db/schema";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "News & Journal",
  description:
    "Company updates, film announcements, documentary stories, production diaries, and cultural essays from Indian Folk Talkies.",
};

export default async function JournalPage() {
  const articles = await db
    .select()
    .from(journalArticles)
    .orderBy(desc(journalArticles.publishedAt));

  return (
    <div>
      <section className="bg-[#0b0a09] py-24 sm:py-32">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <p className="apple-caption text-[#e05a36]">Editorial &amp; Dispatches</p>
          <h1 className="apple-display mt-3 text-white">News &amp; Journal</h1>
          <p className="apple-body mt-5 max-w-2xl text-white/65">
            Production diaries, field notes, documentary reflections, and
            company announcements from Indian Folk Talkies.
          </p>
        </div>
      </section>

      <section className="bg-[#f7f4ee] py-20 text-[#181614] sm:py-24">
        <div className="mx-auto max-w-[1280px] space-y-5 px-5 sm:px-8">
          {articles.map((article) => (
            <Link
              key={article.id}
              href={`/journal/${article.slug}`}
              className="pressable apple-card-light group grid gap-6 rounded-[26px] p-7 transition-shadow hover:shadow-md sm:p-9 lg:grid-cols-12 lg:items-center"
            >
              <div className="lg:col-span-3">
                <span className="inline-block rounded-full bg-[#c24120]/10 px-3 py-1 text-[12px] font-semibold text-[#c24120]">
                  {article.category}
                </span>
                <p className="mt-2.5 text-[13px] text-[#6e6e73]">
                  {new Date(article.publishedAt).toLocaleDateString("en-IN", {
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                  })}{" "}
                  · {article.readTime}
                </p>
              </div>
              <div className="lg:col-span-7">
                <h2 className="apple-title text-[#181614] group-hover:text-[#c24120]">
                  {article.title}
                </h2>
                <p className="mt-2.5 text-[15px] leading-relaxed text-[#424245]">
                  {article.excerpt}
                </p>
                <p className="mt-3 text-[13px] font-medium text-[#6e6e73]">
                  By {article.author}
                </p>
              </div>
              <div className="flex lg:col-span-2 lg:justify-end">
                <span className="inline-flex items-center gap-1 rounded-full bg-black/[0.05] px-4 py-2 text-[13px] font-medium text-[#181614] group-hover:bg-[#c24120] group-hover:text-white">
                  Read <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
