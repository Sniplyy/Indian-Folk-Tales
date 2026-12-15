import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Production Services",
  description:
    "Film production, documentary production, advertising & branded content, creative development, line production support, and post-production services in Mumbai, India.",
};

const SERVICE_CATEGORIES = [
  {
    code: "01",
    title: "Film Production",
    enquiryCategory: "Film Production",
    summary:
      "End-to-end production for independent feature films and short films, pairing creative stewardship with disciplined Mumbai production management.",
    capabilities: [
      "Feature-film production",
      "Independent film production",
      "Short-film production",
      "Creative development",
      "Pre-production planning",
      "Production coordination",
      "On-ground production support",
    ],
  },
  {
    code: "02",
    title: "Documentary Production",
    enquiryCategory: "Documentary Production",
    summary:
      "Research-driven documentary films and docuseries crafted for OTT platforms, broadcasters, and cultural institutions across India.",
    capabilities: [
      "Documentary film production",
      "Documentary series and docuseries",
      "Research and development",
      "Field research and documentation",
      "Location-based production",
      "Interviews and community documentation",
      "Cultural and social-impact films",
    ],
  },
  {
    code: "03",
    title: "Advertising & Branded Content",
    enquiryCategory: "Advertising / Brand Films",
    summary:
      "Commercial films, brand narratives, and CSR impact films rooted in genuine craft and human storytelling rather than stock clichés.",
    capabilities: [
      "Advertising films",
      "Brand films & product videos",
      "Corporate films",
      "Digital campaign films",
      "Social media video content",
      "CSR and impact films",
      "Promotional films",
    ],
  },
  {
    code: "04",
    title: "Creative Development",
    enquiryCategory: "Film Production",
    summary:
      "Original IP creation, narrative research, screenwriting, and director's visual treatments to take concepts from seed to shoot-ready.",
    capabilities: [
      "Concept development",
      "Story development",
      "Screenwriting & scriptwriting",
      "Creative direction",
      "Visual treatment & lookbooks",
      "Research and storytelling",
    ],
  },
  {
    code: "05",
    title: "Production Support",
    enquiryCategory: "Producer / Production Partnership",
    summary:
      "Dependable line production, budgeting, crew coordination, and location logistics for domestic and international production houses filming in India.",
    capabilities: [
      "Line production",
      "Production management & control",
      "Production coordination",
      "Location scouting",
      "Crew coordination",
      "Shoot planning and logistics",
    ],
  },
  {
    code: "06",
    title: "Post-Production",
    enquiryCategory: "Other",
    summary:
      "Narrative-led editing and post-production coordination across documentary assemblies, short films, commercial spots, and digital edits.",
    capabilities: [
      "Video editing & cinematic editing",
      "Documentary editing",
      "Short-film editing",
      "Social media & campaign edits",
      "Post-production coordination",
    ],
  },
];

export default function ServicesPage() {
  return (
    <div>
      <section className="bg-[#0b0a09] py-24 sm:py-32">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <p className="apple-caption text-[#e05a36]">Production Capabilities</p>
          <h1 className="apple-display mt-3 text-white">Production Services</h1>
          <p className="apple-body mt-5 max-w-3xl text-white/65">
            Delivered through Indian Folk Talkies&apos; core team and trusted
            project-based collaborators in Mumbai and across India.
          </p>
        </div>
      </section>

      <section className="bg-[#11100f] py-20 sm:py-24">
        <div className="mx-auto max-w-[1280px] space-y-6 px-5 sm:px-8">
          {SERVICE_CATEGORIES.map((svc) => (
            <div
              key={svc.code}
              className="apple-card-dark grid gap-8 rounded-[28px] p-7 sm:p-10 lg:grid-cols-12"
            >
              <div className="lg:col-span-5">
                <span className="text-[12px] font-semibold text-[#e05a36]">
                  Division {svc.code}
                </span>
                <h2 className="apple-headline mt-2 text-white">{svc.title}</h2>
                <p className="mt-3 text-[15px] leading-relaxed text-white/65">
                  {svc.summary}
                </p>
                <Link
                  href={`/contact?category=${encodeURIComponent(svc.enquiryCategory)}`}
                  className="pressable mt-6 inline-flex items-center gap-1.5 rounded-full bg-white/[0.1] px-5 py-2.5 text-[14px] font-medium text-white hover:bg-[#e05a36]"
                >
                  Enquire About {svc.title} <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
              <div className="border-t border-white/[0.08] pt-6 lg:col-span-7 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
                <p className="apple-caption text-white/45">Key Capabilities</p>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                  {svc.capabilities.map((cap) => (
                    <li
                      key={cap}
                      className="flex items-center gap-2.5 rounded-xl bg-white/[0.04] px-3.5 py-2.5 text-[14px] text-white/90"
                    >
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#e05a36]" />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
