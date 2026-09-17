import type { Metadata } from "next"
import { SectionHead, TickerBar, MicroRow } from "@/components/broadsheet/furniture"
import { Reveal } from "@/components/broadsheet/motion"
import { ArtHalftone } from "@/components/broadsheet/art"

export const metadata: Metadata = {
  title: "About — Draft & Wire",
  description:
    "Draft & Wire is a boutique communications studio for technology companies and online businesses.",
  alternates: { canonical: "/about/" },
}

const blocks = [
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
]

const principles = [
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
]

export default function AboutPage() {
  return (
    <main className="pt-14">
      <div className="px-5 lg:px-8 pt-16 lg:pt-24 pb-10">
        <h1 className="bs-display text-[clamp(2.6rem,8vw,7rem)]">
          A studio built
          <br />
          <span className="opacity-40">for serious work.</span>
        </h1>
      </div>
      <MicroRow left="About" right="Est. 2026" />

      <div className="grid lg:grid-cols-2 border-b border-[var(--rule-strong)]">
        <div className="px-5 lg:px-8 py-12 space-y-6 lg:border-r border-[var(--rule-strong)]">
          <p className="text-xl leading-relaxed">
            Draft &amp; Wire is a boutique communications studio for technology
            companies and online businesses that want to be taken seriously.
          </p>
          <p className="text-base leading-relaxed text-[var(--ink-soft)]">
            We write press releases, content, and research — and distribute it
            through the channels where it will actually be read. Everything we
            produce must pass one test: would a competent editor publish this
            without embarrassment?
          </p>
          <p className="text-base leading-relaxed text-[var(--ink-soft)]">
            We are not a growth-hacking agency. We are not an AI content mill. We
            are not a spam distributor. We are a small, focused team that does
            precise, high-quality work for a limited number of clients.
          </p>
        </div>

        <div>
          <Reveal className="border-b border-[var(--rule)] p-10 flex justify-center bg-[var(--paper-2)]">
            {/* Asset slot 1:1 — swap for a studio image anytime */}
            <ArtHalftone className="w-full max-w-72 text-[var(--ink)]" />
          </Reveal>
          {blocks.map((block) => (
            <div key={block.label} className="px-5 lg:px-8 py-8 border-b border-[var(--rule)] last:border-b-0">
              <p className="bs-micro mb-4">{block.label}</p>
              <ul className="space-y-2">
                {block.items.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-base text-[var(--ink-soft)]">
                    <span aria-hidden="true">—</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <SectionHead title="Our principles" number="A.1" />
      <div className="grid md:grid-cols-3 border-b border-[var(--rule-strong)]">
        {principles.map((p, i) => (
          <Reveal
            key={p.title}
            delay={i * 80}
            className={`px-5 lg:px-8 py-10 ${
              i < principles.length - 1 ? "border-b md:border-b-0 md:border-r" : ""
            } border-[var(--rule-strong)]`}
          >
            <p className="bs-micro mb-3">{String(i + 1).padStart(2, "0")}</p>
            <h3 className="bs-display text-2xl mb-4">{p.title}</h3>
            <p className="text-base leading-relaxed text-[var(--ink-soft)]">{p.body}</p>
          </Reveal>
        ))}
      </div>

      <TickerBar text="Work with us. No calls required." arrow="→" href="/#contact" />
    </main>
  )
}
