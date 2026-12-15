import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="border-t border-[#f6eee0]/[0.08] bg-[#0e0d0c] text-[#f7f4ee]">
      <div className="mx-auto max-w-[1280px] px-5 pt-20 sm:px-8">
        <div className="glass-surface relative overflow-hidden rounded-[32px] p-8 sm:p-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(224,90,54,0.22),transparent_65%)] blur-2xl"
          />
          <div className="relative z-10 flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="apple-caption text-[#d4af7a]">Mumbai Production Desk</p>
              <h2 className="apple-headline mt-2 text-[#f7f4ee]">
                Have a film, documentary, or brand story worth telling?
              </h2>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="pressable inline-flex items-center gap-2 rounded-full bg-[#e05a36] px-6 py-3.5 text-[15px] font-medium text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_8px_24px_rgba(224,90,54,0.3)] hover:bg-[#c94b29]"
              >
                Discuss a Project
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link
                href="/collaborate"
                className="pressable inline-flex items-center gap-2 rounded-full bg-[#f6eee0]/[0.1] px-6 py-3.5 text-[15px] font-medium text-[#f7f4ee] hover:bg-[#f6eee0]/[0.16]"
              >
                Partner With Us
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto grid max-w-[1280px] gap-10 px-5 py-16 sm:px-8 md:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="font-serif text-2xl font-medium tracking-[-0.015em] text-[#f7f4ee]">
            Indian Folk Talkies
          </p>
          <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.12em] text-[#d4af7a]">
            Stories. People. Culture. Cinema.
          </p>
          <p className="mt-4 max-w-sm text-[14px] leading-relaxed text-[#f7f4ee]/60">
            Independent film and documentary production house based in Mumbai,
            Maharashtra, India. Feature films, documentaries, docuseries,
            advertising films, and branded visual content.
          </p>
        </div>

        <div className="lg:col-span-3">
          <h3 className="apple-caption text-[#f7f4ee]/85">Production House</h3>
          <ul className="mt-4 space-y-2.5 text-[14px] text-[#f7f4ee]/60">
            <li><Link href="/about" className="hover:text-[#f7f4ee]">About Us</Link></li>
            <li><Link href="/films" className="hover:text-[#f7f4ee]">Films &amp; Projects</Link></li>
            <li><Link href="/documentaries" className="hover:text-[#f7f4ee]">Documentary Films</Link></li>
            <li><Link href="/services" className="hover:text-[#f7f4ee]">Production Services</Link></li>
            <li><Link href="/development" className="hover:text-[#f7f4ee]">Projects in Development</Link></li>
          </ul>
        </div>

        <div className="lg:col-span-2">
          <h3 className="apple-caption text-[#f7f4ee]/85">Studio</h3>
          <ul className="mt-4 space-y-2.5 text-[14px] text-[#f7f4ee]/60">
            <li><Link href="/collaborate" className="hover:text-[#f7f4ee]">Collaborate</Link></li>
            <li><Link href="/team" className="hover:text-[#f7f4ee]">Our Team</Link></li>
            <li><Link href="/journal" className="hover:text-[#f7f4ee]">News &amp; Journal</Link></li>
            <li><Link href="/contact" className="hover:text-[#f7f4ee]">Contact</Link></li>
            <li><Link href="/studio" className="hover:text-[#f7f4ee]">Studio Desk (CMS)</Link></li>
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h3 className="apple-caption text-[#f7f4ee]/85">Mumbai Desk</h3>
          <div className="mt-4 space-y-2.5 text-[14px] text-[#f7f4ee]/60">
            <p>Mumbai, Maharashtra, India</p>
            <p>
              <a
                href="mailto:connect@indianfolktalkies.com"
                className="text-[#f7f4ee] hover:text-[#e05a36]"
              >
                connect@indianfolktalkies.com
              </a>
            </p>
            <div className="flex flex-wrap gap-4 pt-2 text-[13px]">
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-[#f7f4ee]">
                Instagram
              </a>
              <a href="https://youtube.com" target="_blank" rel="noreferrer" className="hover:text-[#f7f4ee]">
                YouTube
              </a>
              <a href="https://vimeo.com" target="_blank" rel="noreferrer" className="hover:text-[#f7f4ee]">
                Vimeo
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-[#f6eee0]/[0.08]">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-2 px-5 py-6 text-[12px] text-[#f7f4ee]/45 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>© {new Date().getFullYear()} Indian Folk Talkies. All rights reserved.</p>
          <p>Lakebase Postgres · Neon Auth · Functions · Realtime · AI Gateway</p>
        </div>
      </div>
    </footer>
  );
}
