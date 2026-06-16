import Link from "next/link"

export function Footer() {
  return (
    <footer className="py-10 px-6 md:px-12 lg:px-20 border-t border-black/[0.06]">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        {/* Brand */}
        <div>
          <span className="font-sans font-medium text-sm tracking-tight">Draft &amp; Wire</span>
          <p className="text-xs text-black/45 tracking-widest mt-1 uppercase">Research. Write. Distribute.</p>
        </div>

        {/* Nav */}
        <nav className="flex flex-wrap gap-x-8 gap-y-3">
          {["Services", "About", "Contact"].map((l) => (
            <Link
              key={l}
              href={`/${l.toLowerCase()}`}
              className="text-xs text-black/50 hover:text-black transition-colors tracking-widest uppercase"
            >
              {l}
            </Link>
          ))}
        </nav>

        {/* Contact */}
        <div className="flex items-center gap-6">
          <span className="text-xs text-black/50">hello@draftandwire.com</span>
        </div>
      </div>

      <div className="max-w-6xl mx-auto mt-8 pt-6 border-t border-black/[0.04]">
        <span className="text-xs text-black/40">© 2026 Draft &amp; Wire. All rights reserved.</span>
      </div>
    </footer>
  )
}
