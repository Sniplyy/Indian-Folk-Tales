import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Collaborate With Us",
  description:
    "Partnership pathways for film producers, investors, advertising agencies, brands, OTT platforms, cultural institutions, international co-producers, and creative professionals.",
};

const PATHWAYS = [
  {
    num: "01",
    title: "Producers & Production Houses",
    category: "Producer / Production Partnership",
    desc: "Feature films, documentaries, co-productions, line production, and structured production partnerships in Mumbai and across India.",
  },
  {
    num: "02",
    title: "Investors & Executive Producers",
    category: "Investment / Co-Production",
    desc: "Original film projects, documentary financing, feature-film development, and transparent co-production discussions.",
  },
  {
    num: "03",
    title: "Advertising Agencies & Brands",
    category: "Advertising / Brand Films",
    desc: "Advertising films, brand films, product films, digital campaigns, corporate narratives, and CSR impact storytelling.",
  },
  {
    num: "04",
    title: "OTT Platforms & Broadcasters",
    category: "OTT / Distribution",
    desc: "Documentary films, multi-part docuseries, independent feature films, original series concepts, and acquisition discussions.",
  },
  {
    num: "05",
    title: "Cultural Institutions & Organisations",
    category: "Institutional Collaboration",
    desc: "Folk culture documentation, traditional art and craft preservation, community stories, and social-impact cinema.",
  },
  {
    num: "06",
    title: "International Production Partners",
    category: "Producer / Production Partnership",
    desc: "Cross-border documentary collaborations, international co-productions, and on-ground field production support in India.",
  },
  {
    num: "07",
    title: "Creative Professionals",
    category: "Other",
    desc: "Project-based collaboration with independent filmmakers, writers, documentary researchers, cinematographers, and editors.",
  },
];

export default function CollaboratePage() {
  return (
    <div>
      <section className="bg-[#0b0a09] py-24 sm:py-32">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <p className="apple-caption text-[#e05a36]">Partnerships &amp; Co-Productions</p>
          <h1 className="apple-display mt-3 text-white">Collaborate With Us</h1>
          <p className="apple-body mt-5 max-w-3xl text-white/65">
            Select the pathway that best matches your organisation or project.
            Every pathway routes directly to our Mumbai production desk with the
            relevant enquiry brief pre-selected.
          </p>
        </div>
      </section>

      <section className="bg-[#11100f] py-20 sm:py-24">
        <div className="mx-auto grid max-w-[1280px] gap-5 px-5 sm:px-8 md:grid-cols-2 lg:grid-cols-3">
          {PATHWAYS.map((p) => (
            <Link
              key={p.num}
              href={`/contact?category=${encodeURIComponent(p.category)}`}
              className="pressable apple-card-dark group flex flex-col justify-between rounded-[26px] p-7 transition-colors hover:border-white/25"
            >
              <div>
                <span className="text-[12px] font-semibold text-[#e05a36]">
                  {p.num} · Pathway
                </span>
                <h2 className="apple-title mt-3 text-white group-hover:text-[#e05a36]">
                  {p.title}
                </h2>
                <p className="mt-3 text-[14px] leading-relaxed text-white/65">
                  {p.desc}
                </p>
              </div>
              <div className="mt-7 flex items-center justify-between border-t border-white/[0.08] pt-4 text-[13px] font-medium text-white">
                <span>Start Enquiry</span>
                <ArrowUpRight className="h-4 w-4 text-[#e05a36]" />
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
