import { Hero } from "@/components/broadsheet/hero"
import { WhatWeDo } from "@/components/broadsheet/what-we-do"
import { ServicesIndex } from "@/components/broadsheet/services-index"
import { Compare } from "@/components/broadsheet/compare"
import { Simplicity } from "@/components/broadsheet/simplicity"
import { Manifesto } from "@/components/broadsheet/manifesto"
import { Process } from "@/components/broadsheet/process"
import { WireTicker } from "@/components/broadsheet/wire-ticker"
import { Faq } from "@/components/broadsheet/faq"
import { Contact } from "@/components/broadsheet/contact"

export default function Home() {
  return (
    <main>
      <Hero />
      <WhatWeDo />
      <ServicesIndex />
      <Compare />
      <Simplicity />
      <Manifesto />
      <Process />
      <WireTicker />
      <Faq />
      <Contact />
    </main>
  )
}
