import type { Metadata } from "next";
import { Mail, MapPin, MessageSquare } from "lucide-react";
import { EnquiryForm } from "@/components/EnquiryForm";

export const metadata: Metadata = {
  title: "Contact & Business Enquiry",
  description:
    "Contact Indian Folk Talkies in Mumbai for film production, documentary production, advertising & brand films, co-productions, and institutional collaborations.",
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;

  return (
    <div>
      <section className="bg-[#0b0a09] py-24 sm:py-32">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <p className="apple-caption text-[#e05a36]">Business Enquiry Desk</p>
          <h1 className="apple-display mt-3 max-w-4xl text-white">
            Let&apos;s build something enduring.
          </h1>
          <p className="apple-body mt-5 max-w-2xl text-white/65">
            Submit your film, documentary, commercial, investment, or
            collaboration brief below. Every enquiry is logged directly into our
            Mumbai production desk.
          </p>
        </div>
      </section>

      <section className="bg-[#11100f] py-16 sm:py-24">
        <div className="mx-auto grid max-w-[1280px] gap-8 px-5 sm:px-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-4">
            <div className="apple-card-dark rounded-[28px] p-7">
              <p className="apple-caption text-[#e05a36]">Direct Channels</p>
              <div className="mt-6 space-y-5 text-[14px]">
                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 text-[#e05a36]" />
                  <div>
                    <p className="text-[12px] font-medium text-white/45">
                      Official Business Email
                    </p>
                    <a
                      href="mailto:connect@indianfolktalkies.com"
                      className="mt-0.5 block font-medium text-white hover:text-[#e05a36]"
                    >
                      connect@indianfolktalkies.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 text-[#e05a36]" />
                  <div>
                    <p className="text-[12px] font-medium text-white/45">Location</p>
                    <p className="mt-0.5 font-medium text-white">
                      Mumbai, Maharashtra, India
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MessageSquare className="mt-0.5 h-4 w-4 text-[#e05a36]" />
                  <div>
                    <p className="text-[12px] font-medium text-white/45">
                      WhatsApp &amp; Social
                    </p>
                    <div className="mt-1.5 flex flex-wrap gap-3 text-[13px] font-medium text-white/75">
                      <a href="https://wa.me/919820000000" target="_blank" rel="noreferrer" className="hover:text-[#e05a36]">
                        WhatsApp
                      </a>
                      <span>·</span>
                      <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-[#e05a36]">
                        Instagram
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="glass-surface rounded-[28px] p-7">
              <p className="apple-caption text-white/55">Response Standard</p>
              <p className="mt-3 text-[14px] leading-relaxed text-white/75">
                All genuine production, co-production, investment, OTT, and
                brand film enquiries are reviewed directly by the core
                production team in Mumbai.
              </p>
            </div>
          </div>

          <div className="apple-card-dark rounded-[32px] p-7 sm:p-10 lg:col-span-8">
            <h2 className="apple-title text-white">Business Enquiry Form</h2>
            <p className="mt-1.5 text-[14px] text-white/55">
              Fields marked with * are required so our producers can evaluate your brief.
            </p>
            <div className="mt-7">
              <EnquiryForm defaultCategory={category} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
