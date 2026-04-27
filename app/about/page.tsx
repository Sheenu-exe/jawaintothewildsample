import Image from "next/image";
import Link from "next/link";
import { Reveal } from "../components/reveal";
import { SiteShell } from "../components/site-shell";

export default function AboutPage() {
  return (
    <SiteShell>
      {/* 1. EDITORIAL HEADER */}
      <section className="bg-[#FDFCFB] pb-20 pt-32 lg:pb-32 lg:pt-48 border-b border-stone-200">
        <div className="mx-auto max-w-4xl px-5 text-center">
          <Reveal>
            <span className="mb-6 block text-[10px] font-bold uppercase tracking-[0.2em] text-[#A34D2F] md:text-xs">
              Our Story
            </span>
            <h1 className="mb-8 font-serif text-5xl leading-tight text-stone-900 md:text-6xl lg:text-7xl">
              Shaped by the dunes, silence, and <span className="italic text-[#A34D2F]">respect for the wild.</span>
            </h1>
            <p className="mx-auto max-w-2xl text-base leading-relaxed text-stone-500 lg:text-lg">
              Wilderness Expeditions was born from one idea: true luxury in the desert should feel honest, intimate, and deeply rooted in its place.
            </p>
          </Reveal>
        </div>
      </section>

      {/* 2. SPLIT NARRATIVE */}
      <section className="bg-white py-20 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <Reveal>
              <div className="relative h-[400px] overflow-hidden rounded-tl-[80px] rounded-br-[80px] lg:h-[650px] lg:rounded-tl-[140px] lg:rounded-br-[140px]">
                <Image
                  src="https://images.unsplash.com/photo-1516939884455-1445c8652f83?auto=format&fit=crop&w=1600&q=80"
                  alt="Vast desert landscape"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </Reveal>

            <Reveal delayMs={120}>
              <div className="lg:pr-10">
                <h2 className="mb-6 font-serif text-4xl text-stone-900 lg:text-5xl">
                  Why our wilderness is different
                </h2>
                <div className="mb-8 h-[1px] w-16 bg-[#A34D2F]" />
                <p className="mb-6 text-base leading-relaxed text-stone-600 lg:text-lg">
                  Few places carry this unusual harmony. Rare wildlife moves freely across the shifting sands, while local communities have lived alongside them with deep cultural acceptance for centuries.
                </p>
                <p className="text-base leading-relaxed text-stone-600 lg:text-lg">
                  This co-existence makes our camp one of the most meaningful destinations for travelers who seek more than just sightings—they seek an understanding of the terrain.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3. PHILOSOPHY CARDS */}
      <section className="bg-[#F9F7F5] py-20 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          
          <div className="mb-16 grid gap-6 md:grid-cols-2 lg:gap-8">
            <Reveal>
              <article className="flex h-full flex-col bg-white p-10 border border-stone-100 shadow-sm transition-shadow hover:shadow-md lg:p-14">
                <span className="mb-4 block text-[10px] font-bold uppercase tracking-[0.2em] text-[#A34D2F]">
                  The Experience
                </span>
                <h3 className="mb-4 font-serif text-3xl text-stone-900">
                  Built for modern explorers
                </h3>
                <p className="text-base leading-relaxed text-stone-600">
                  Designed for couples, wildlife photographers, and global travelers, the camp offers refined comfort without losing the raw spirit of the terrain. Every detail is curated to enhance, not distract from, the natural world.
                </p>
              </article>
            </Reveal>

            <Reveal delayMs={120}>
              <article className="flex h-full flex-col bg-white p-10 border border-stone-100 shadow-sm transition-shadow hover:shadow-md lg:p-14">
                <span className="mb-4 block text-[10px] font-bold uppercase tracking-[0.2em] text-[#A34D2F]">
                  Our Philosophy
                </span>
                <h3 className="mb-4 font-serif text-3xl text-stone-900">
                  Low impact. High authenticity.
                </h3>
                <p className="text-base leading-relaxed text-stone-600">
                  Small groups, thoughtful routes, and deep local partnerships ensure every experience remains respectful to the wildlife and the community that calls this harsh but beautiful landscape home.
                </p>
              </article>
            </Reveal>
          </div>

          {/* 4. CALL TO ACTION BLOCK */}
          <Reveal delayMs={200}>
            <div className="flex flex-col items-center bg-[#2D2926] p-12 text-center text-white lg:p-20">
              <h3 className="mb-6 font-serif text-3xl md:text-4xl lg:text-5xl">
                Seeking an offbeat journey?
              </h3>
              <p className="mb-10 max-w-2xl text-base leading-relaxed text-stone-300 lg:text-lg">
                Curated with warmth and strict intention, we host only a limited number of guests each week to preserve the silence of the dunes.
              </p>
              <Link 
                href="/contact" 
                className="bg-[#A34D2F] px-8 py-4 text-xs font-bold uppercase tracking-widest text-white transition-colors duration-300 hover:bg-white hover:text-stone-900"
              >
                Reserve Your Dates
              </Link>
            </div>
          </Reveal>

        </div>
      </section>
    </SiteShell>
  );
}