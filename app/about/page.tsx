import type { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import { ArrowRight } from "lucide-react"
import { RevealText } from "@/components/reveal-text"

export const metadata: Metadata = {
  title: "About — Draft & Wire",
  description:
    "Draft & Wire is a boutique communications studio for technology companies and online businesses.",
}

export default function AboutPage() {
  return (
    <main className="pt-32">
      {/* Header */}
      <div className="px-6 md:px-12 lg:px-20 pb-24">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-flex items-center gap-3 text-sm font-mono text-black/50 mb-6">
                <span className="w-8 h-px bg-black/30" />
                ABOUT
              </span>
              <h1 className="text-5xl md:text-7xl font-light tracking-tight leading-[0.95]">
                <RevealText as="span" className="block">A studio built</RevealText>
                <RevealText as="span" className="block text-black/40" delay={180}>
                  for serious work.
                </RevealText>
              </h1>
            </div>
            <div className="hidden lg:flex justify-end">
              <Image
                src="/logo-transparent.png"
                alt="Draft & Wire"
                width={400}
                height={188}
                className="object-contain opacity-80"
                priority
              />
            </div>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="px-6 md:px-12 lg:px-20 border-t border-black/[0.06]">
        <div className="max-w-6xl mx-auto py-24">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
            <div className="space-y-8">
              <p className="text-xl text-black/60 leading-relaxed">
                Draft & Wire is a boutique communications studio for technology companies
                and online businesses that want to be taken seriously.
              </p>
              <p className="text-base text-black/50 leading-relaxed">
                We write press releases, content, and research — and distribute it through
                the channels where it will actually be read. Everything we produce must pass
                one test: would a competent editor publish this without embarrassment?
              </p>
              <p className="text-base text-black/50 leading-relaxed">
                We are not a growth-hacking agency. We are not an AI content mill. We are
                not a spam distributor. We are a small, focused team that does precise,
                high-quality work for a limited number of clients.
              </p>
            </div>

            <div className="space-y-12">
              {[
                {
                  label: "What we are",
                  items: [
                    "A premium editorial communications studio",
                    "Research-driven and strategy-led",
                    "Focused on visibility, authority, and credibility",
                  ],
                },
                {
                  label: "How we work",
                  items: [
                    "Email-first — no discovery calls required",
                    "One revision included on every deliverable",
                    "Google Docs delivery, formatted and ready to use",
                  ],
                },
              ].map((block) => (
                <div key={block.label}>
                  <div className="text-[11px] tracking-widest text-black/40 uppercase mb-4">
                    {block.label}
                  </div>
                  <ul className="space-y-2">
                    {block.items.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-sm text-black/55">
                        <span className="text-black/35 mt-1">—</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Principles */}
      <div className="px-6 md:px-12 lg:px-20 border-t border-black/[0.06]">
        <div className="max-w-6xl mx-auto py-24">
          <div className="mb-12">
            <span className="inline-flex items-center gap-3 text-sm font-mono text-black/50 mb-4">
              <span className="w-8 h-px bg-black/30" />
              WHAT WE BELIEVE
            </span>
            <h2 className="text-3xl md:text-4xl font-light tracking-tight">
              Our principles.
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-12">
            {[
              {
                title: "Quality over volume",
                body: "Two well-placed articles outperform twenty mediocre ones. We produce less, better.",
              },
              {
                title: "Earn the placement",
                body: "Press coverage and search rankings are earned by genuine quality, not manufactured by tricks.",
              },
              {
                title: "Respect the reader",
                body: "Every piece of content we write must give the reader something worth their time.",
              },
            ].map((p) => (
              <div key={p.title}>
                <h3 className="text-lg font-light mb-3">{p.title}</h3>
                <p className="text-sm text-black/45 leading-relaxed">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="px-6 md:px-12 lg:px-20 border-t border-black/[0.06] py-24">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-8">
          <div>
            <h2 className="text-3xl md:text-4xl font-light tracking-tight mb-3">
              Work with us.
            </h2>
            <p className="text-black/50">No calls required. Just tell us what you need.</p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center bg-[#111] text-white rounded-full px-8 h-14 text-base hover:bg-[#333] transition-colors group shrink-0"
          >
            Get a Quote
            <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </main>
  )
}
