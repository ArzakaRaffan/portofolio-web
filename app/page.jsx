import { Nav } from "./_components/Nav";
import { Hero } from "./_components/Hero";
import { Work } from "./_components/Work";
import { Experience } from "./_components/Experience";
import { Highlights } from "./_components/Highlights";
import { Toolkit } from "./_components/Toolkit";
import { Contact } from "./_components/Contact";

export default function Home() {
  return (
    <>
      <Nav />
      <main id="top">
        <Hero />
        <Work />
        <Experience />
        <div className="frame grid gap-16 pb-24 md:grid-cols-2 md:gap-12 md:pb-32">
          <Highlights />
          <Toolkit />
        </div>
      </main>
      <Contact />
    </>
  );
}
