import Head from "next/head";
import { Hero } from "../components/hero"
import { About } from "../components/about"
import { Services } from "../components/services"
// import { Portfolio } from "../pages/components/portfolio"
import { Contact } from "../components/contact"
import { Navigation } from "../components/navigation"

export default function Home() {
  return (
    <>
          <Head>
            <title>VeloNepa</title>
            <meta name="description" content="Excel file split and export" />
          </Head>
    <div className="min-h-screen bg-slate-900 text-white flex justify-center items-center">
      <Navigation />
      <Hero />
      <About />
      <Services />
      {/* <Portfolio /> */}
      <Contact />
    </div>
    </>
  )
}
