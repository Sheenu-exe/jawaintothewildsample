import Image from "next/image";
import Link from "next/link";
import { Reveal } from "../components/reveal";
import { SiteShell } from "../components/site-shell";
import { experiences } from "../lib/content";

export default function ExperiencesPage() {
  return (
    <SiteShell>
      {/* 1. EDITORIAL HEADER */}
      <section className="bg-[#FDFCFB] pb-16 pt-32 lg:pb-24 lg:pt-48 border-b border-stone-200">
        <div className="mx-auto max-w-4xl px-5 text-center">
          <Reveal>
            <span className="mb-6 block text-[10px] font-bold uppercase tracking-[0.2em] text-[#A34D2F] md:text-xs">
              Experiences
            </span>
            <h1 className="mb-6 font-serif text-4xl leading-tight text-stone-900 md:text-6xl lg:text-7xl">
              Curated days in the <span className="italic text-[#A34D2F]">dunes.</span>
            </h1>
            <p className="mx-auto max-w-2xl text-base leading-relaxed text-stone-500 lg:text-lg">
              Each journey is led by field experts and adapted to your pace, the shifting light, and your specific interests in the desert terrain.
            </p>
          </Reveal>
        </div>
      </section>

      {/* 2. EXPERIENCES GRID */}
      <section className="bg-white py-20 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            {experiences.map((item, index) => (
              <Reveal key={item.title} delayMs={index * 120}>
                <article className="group flex flex-col h-full bg-white">
                  <div className="relative h-[300px] w-full overflow-hidden lg:h-[400px]">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover transition-transform duration-1000 group-hover:scale-105"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                  </div>
                  <div className="flex flex-col flex-grow pt-8">
                    <div className="mb-4 flex items-center gap-4">
                       <div className="h-[1px] w-8 bg-[#A34D2F] transition-all duration-500 group-hover:w-16" />
                       <h3 className="font-serif text-3xl text-stone-900 lg:text-4xl">{item.title}</h3>
                    </div>
                    <p className="text-base leading-relaxed text-stone-600 mb-6 flex-grow">
                      {item.copy}
                    </p>
                    <Link 
                      href="/contact" 
                      className="inline-block w-fit text-[10px] font-bold uppercase tracking-[0.2em] text-[#A34D2F] transition-colors hover:text-stone-900"
                    >
                      Inquire About This →
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. SAMPLE DAY TIMELINE */}
      <section className="bg-[#F9F7F5] py-20 lg:py-32 border-t border-stone-200">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <Reveal>
            <div className="mb-12 text-center lg:mb-20">
              <span className="mb-4 block text-[10px] font-bold uppercase tracking-[0.2em] text-[#A34D2F]">
                The Rhythm
              </span>
              <h2 className="font-serif text-3xl text-stone-900 md:text-5xl lg:text-6xl max-w-3xl mx-auto leading-tight">
                Dawn tracks, slow afternoons, golden-hour drives
              </h2>
            </div>
            
            <div className="grid gap-6 md:grid-cols-3 lg:gap-8">
              {/* Timeline Card 1 */}
              <div className="flex flex-col bg-white p-8 border border-stone-100 shadow-sm lg:p-10">
                <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-[#A34D2F]">05:45 AM</p>
                <div className="mb-4 h-[1px] w-full bg-stone-100" />
                <h4 className="mb-3 font-serif text-xl text-stone-900">First Light Safari</h4>
                <p className="text-sm leading-relaxed text-stone-600">
                  Venture out as the desert wakes. Track fresh prints in the cool morning sand alongside our expert naturalists.
                </p>
              </div>

              {/* Timeline Card 2 */}
              <div className="flex flex-col bg-white p-8 border border-stone-100 shadow-sm lg:p-10 md:mt-8">
                <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-[#A34D2F]">16:30 PM</p>
                <div className="mb-4 h-[1px] w-full bg-stone-100" />
                <h4 className="mb-3 font-serif text-xl text-stone-900">Golden Hour</h4>
                <p className="text-sm leading-relaxed text-stone-600">
                  Late afternoon dune drives perfectly timed for photography, culminating in a hilltop sundowner as the temperature drops.
                </p>
              </div>

              {/* Timeline Card 3 */}
              <div className="flex flex-col bg-white p-8 border border-stone-100 shadow-sm lg:p-10 md:mt-16">
                <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-[#A34D2F]">20:00 PM</p>
                <div className="mb-4 h-[1px] w-full bg-stone-100" />
                <h4 className="mb-3 font-serif text-xl text-stone-900">Under the Stars</h4>
                <p className="text-sm leading-relaxed text-stone-600">
                  Return to a lantern-lit camp. Enjoy a heritage campfire dinner under vast, unpolluted desert skies.
                </p>
              </div>
            </div>

            <div className="mt-16 flex justify-center lg:mt-24">
              <Link 
                href="/contact" 
                className="bg-[#A34D2F] px-8 py-4 text-xs font-bold uppercase tracking-widest text-white transition-colors duration-300 hover:bg-stone-900"
              >
                Plan Your Itinerary
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </SiteShell>
  );
}