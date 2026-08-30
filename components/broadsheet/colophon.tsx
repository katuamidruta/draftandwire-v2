import { RulesStack, MicroRow } from "./furniture"

export function Colophon() {
  return (
    <footer>
      <div className="py-3">
        <RulesStack />
      </div>
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 px-5 lg:px-8 py-10">
        <div>
          <p className="bs-display text-4xl lg:text-6xl">Draft &amp; Wire</p>
          <p className="text-base text-[var(--ink-soft)] mt-2">
            Write better. Reach further.
          </p>
        </div>
        <nav className="flex flex-wrap gap-x-7 gap-y-2">
          {[
            ["Services", "/#services"],
            ["Process", "/#process"],
            ["FAQ", "/#faq"],
            ["Contact", "/#contact"],
          ].map(([label, href]) => (
            <a key={href} href={href} className="bs-micro hover:opacity-50 transition-opacity">
              {label}
            </a>
          ))}
          <a
            href="mailto:hello@draftandwire.com"
            className="bs-micro underline underline-offset-4 hover:opacity-50 transition-opacity"
          >
            hello@draftandwire.com
          </a>
        </nav>
      </div>
      <MicroRow left="© 2026 Draft & Wire" right="Email-only studio" />
    </footer>
  )
}
