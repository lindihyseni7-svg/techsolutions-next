import { Cursor } from "@/components/layout/Cursor";
import { Header } from "@/components/layout/Header";
import { Contact } from "@/components/sections/contact/Contact";
import { Hero } from "@/components/sections/hero/Hero";
import { Process } from "@/components/sections/process/Process";
import { Services } from "@/components/sections/services/Services";
import { Studio } from "@/components/sections/studio/Studio";
import { Tech } from "@/components/sections/tech/Tech";
import { Work } from "@/components/sections/work/Work";

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Services />
        <Work />
        <Process />
        <Tech />
        <Studio />
        <Contact />
      </main>
      <Cursor />
    </>
  );
}
