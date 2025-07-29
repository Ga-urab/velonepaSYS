import React from "react"
import { Hero } from "../pages/components/hero"
import { About } from "../pages/components/about"
import { Services } from "../pages/components/services"
// import { Portfolio } from "../pages/components/portfolio"
import { Contact } from "../pages/components/contact"
import { Navigation } from "../pages/components/navigation"

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-900 text-white flex justify-center items-center">
            {/* <h1 className="text-4xl animate-bounce">Tailwind is working!</h1> */}

      <Navigation />
      <Hero />
      <About />
      <Services />
      {/* <Portfolio /> */}
      <Contact />
    </div>
  )
}
