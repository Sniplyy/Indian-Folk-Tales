import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "The background, vision, mission, creative philosophy, and founder story of Indian Folk Talkies — an independent film and documentary production house in Mumbai.",
};

const MISSION_POINTS = [
  "Develop and produce original feature films, short films and documentaries.",
  "Document India's folk traditions, cultural identities, communities and changing social realities.",
  "Create professional advertising films and branded visual content.",
  "Collaborate with producers, investors, agencies, OTT platforms and creative professionals.",
  "Develop original intellectual properties and projects for national and international audiences.",
  "Build a sustainable production platform for independent filmmakers and storytellers.",
];

const VALUES = [
  {
    num: "01",
    title: "Authenticity Over Spectacle",
    desc: "Every frame begins with honest observation. We never reduce communities or traditions into decorative stereotypes.",
  },
  {
    num: "02",
    title: "Cultural Sensitivity",
    desc: "Our documentaries and narratives are shaped through dialogue, patience, and deep respect for the people we film.",
  },
  {
    num: "03",
    title: "Production Discipline",
    desc: "Artistic ambition only survives when backed by reliable budgeting, scheduling, and on-ground logistical control.",
  },
  {
    num: "04",
    title: "Collaborative Openness",
    desc: "We build long-term partnerships with producers, investors, agencies, broadcasters, and international co-producers.",
  },
];

export default function AboutPage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-[#0b0a09] py-24 sm:py-32">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <p className="apple-caption text-[#e05a36]">About Indian Folk Talkies</p>
          <h1 className="apple-display mt-4 max-w-4xl text-white">
            An independent production house rooted in people, culture &amp; cinema.
          </h1>
          <p className="apple-body mt-6 max-w-3xl text-white/68">
            Based in Mumbai, Maharashtra, Indian Folk Talkies is dedicated to
            developing, creating, and producing meaningful visual stories across
            feature films, short films, documentary films, docuseries,
            advertising films, and branded content.
          </p>
        </div>
      </section>

      {/* Vision & Mission — Light Band */}
      <section className="bg-[#f7f4ee] py-24 text-[#181614] sm:py-32">
        <div className="mx-auto grid max-w-[1280px] gap-12 px-5 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="apple-caption text-[#c24120]">Vision &amp; Philosophy</p>
            <h2 className="apple-headline mt-3 text-[#181614]">
              Stories. People. Culture. Cinema.
            </h2>
            <p className="mt-5 text-[16px] leading-relaxed text-[#424245]">
              Our vision is to build an independent production house that
              develops and produces distinctive films, documentaries, and visual
              content while creating opportunities for meaningful storytelling
              and creative collaboration.
            </p>
            <p className="mt-4 text-[16px] leading-relaxed text-[#424245]">
              We believe every person, community, and culture carries a story
              worth telling. Cinema is not just entertainment—it is a medium to
              document realities, preserve cultural identities, and connect
              authentic stories with audiences worldwide.
            </p>
          </div>

          <div className="lg:col-span-7 lg:pl-8">
            <div className="apple-card-light rounded-[28px] p-7 sm:p-9">
              <p className="apple-caption text-[#c24120]">Our Mission</p>
              <ul className="mt-5 divide-y divide-black/[0.07]">
                {MISSION_POINTS.map((point, idx) => (
                  <li key={point} className="flex gap-4 py-4">
                    <span className="text-[13px] font-semibold text-[#c24120]">
                      0{idx + 1}
                    </span>
                    <span className="text-[15px] leading-relaxed text-[#181614]">
                      {point}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Founder Spotlight */}
      <section className="bg-[#11100f] py-24 sm:py-32">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="glass-surface grid gap-10 rounded-[32px] p-8 sm:p-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="apple-caption text-[#e05a36]">Founder &amp; Creative Lead</p>
              <h2 className="apple-headline mt-3 text-white">Shailesh Yadav</h2>
              <p className="mt-2 text-[14px] font-medium text-white/60">
                Filmmaker · Writer · Director · Actor · Associate Director
              </p>
              <p className="mt-1 text-[13px] text-white/45">Mumbai, Maharashtra, India</p>
            </div>
            <div className="space-y-4 text-[16px] leading-relaxed text-white/78 lg:col-span-7">
              <p>
                Shailesh Yadav is an independent filmmaker, writer, director,
                and actor based in Mumbai. Since 2016, he has collaborated with
                film studios, production houses, theatre groups, and creative
                institutions as an Assistant Director, Associate Director,
                Writer, and Actor.
              </p>
              <p>
                His creative interests centre on human stories, social
                realities, cultural identities, folk traditions, and emotionally
                driven narratives. Alongside cinema, he remains actively engaged
                in theatre as a director, actor, and practitioner.
              </p>
              <Link
                href="/team"
                className="pressable inline-flex items-center gap-1.5 pt-2 text-[15px] font-medium text-[#e05a36] hover:underline"
              >
                Meet The Entire Team <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-[#0b0a09] py-24 sm:py-32">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <p className="apple-caption text-[#e05a36]">Values &amp; Craft</p>
          <h2 className="apple-headline mt-2 text-white">
            Built to be a dependable production partner.
          </h2>
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((v) => (
              <div key={v.num} className="apple-card-dark rounded-[24px] p-7">
                <span className="text-[12px] font-semibold text-[#e05a36]">{v.num}</span>
                <h3 className="apple-title mt-3 text-white">{v.title}</h3>
                <p className="mt-3 text-[14px] leading-relaxed text-white/60">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
