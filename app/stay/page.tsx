import Image from "next/image";
import Link from "next/link";
import { Reveal } from "../components/reveal";
import { SiteShell } from "../components/site-shell";
import { stayFeatures, stayGallery } from "../lib/content";

export default function StayPage() {
  return (
    <SiteShell>
      {/* 1. EDITORIAL HEADER */}
      <section className="bg-[#FDFCFB] pb-16 pt-32 lg:pb-24 lg:pt-48 border-b border-stone-200">
        <div className="mx-auto max-w-4xl px-5 text-center">
          <Reveal>
            <span className="mb-6 block text-[10px] font-bold uppercase tracking-[0.2em] text-[#A34D2F] md:text-xs">
              The Camp
            </span>
            <h1 className="mb-6 font-serif text-4xl leading-tight text-stone-900 md:text-6xl lg:text-7xl">
              Canvas luxury rooted in <span className="italic text-[#A34D2F]">stillness.</span>
            </h1>
            <p className="mx-auto max-w-2xl text-base leading-relaxed text-stone-500 lg:text-lg">
              Our accommodation pairs handcrafted comfort with uninterrupted, panoramic views of the dramatic desert landscape.
            </p>
          </Reveal>
        </div>
      </section>

      {/* 2. MAIN FEATURE & AMENITIES */}
      <section className="bg-white py-20 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-0">
            
            {/* Large Image */}
            <div className="relative h-[400px] w-full overflow-hidden lg:col-span-8 lg:h-[600px]">
              <Reveal>
                <Image
                  src="https://images.unsplash.com/photo-1470246973918-29a93221c455?auto=format&fit=crop&w=1900&q=80"
                  alt="Luxury canvas tent exterior"
                  fill
                  className="object-cover transition-transform duration-1000 hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 65vw"
                />
              </Reveal>
            </div>

            {/* Overlapping Amenities Box */}
            <div className="relative z-10 lg:col-span-4 lg:-ml-16">
              <Reveal delayMs={120}>
                <div className="bg-[#F9F7F5] p-8 shadow-xl border border-stone-100 lg:p-12">
                  <h3 className="mb-6 font-serif text-3xl text-stone-900">What to expect</h3>
                  <div className="mb-8 h-[1px] w-12 bg-[#A34D2F]" />
                  <ul className="space-y-4">
                    {stayFeatures.map((feature, index) => (
                      <li key={index} className="flex items-start gap-4">
                        <div className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#A34D2F]" />
                        <span className="text-sm leading-relaxed text-stone-600">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>

          </div>
        </div>
      </section>

      {/* 3. VISUAL GALLERY */}
      <section className="bg-white pb-20 lg:pb-32">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <Reveal>
            <div className="mb-12 md:mb-16">
              <span className="mb-3 block text-[10px] font-bold uppercase tracking-[0.2em] text-[#A34D2F]">
                Gallery
              </span>
              <h2 className="font-serif text-3xl text-stone-900 md:text-4xl lg:text-5xl">
                Spaces designed for immersion
              </h2>
            </div>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2 lg:gap-6">
            {stayGallery.map((image, index) => (
              <Reveal key={index} delayMs={index * 100}>
                <div className="group relative h-64 w-full overflow-hidden bg-stone-100 sm:h-80 lg:h-[400px]">
                  <Image
                    src={image}
                    alt="Camp interior and surroundings"
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, 50vw"
                  />
                  {/* Subtle overlay on hover */}
                  <div className="absolute inset-0 bg-stone-900/0 transition-colors duration-500 group-hover:bg-stone-900/10" />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. PRICING & CTA (High Contrast Block) */}
      <section className="bg-white pb-20 lg:pb-32">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <Reveal delayMs={150}>
            <div className="flex flex-col items-start justify-between gap-8 bg-[#2D2926] p-10 text-white lg:flex-row lg:items-center lg:p-16">
              <div className="max-w-2xl">
                <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.2em] text-[#A34D2F]">
                  Pricing Hint
                </p>
                <h3 className="mb-4 font-serif text-3xl md:text-4xl">
                  Reserve your sanctuary
                </h3>
                <p className="text-sm leading-relaxed text-stone-300 md:text-base">
                  Tailored stays begin from standard seasonal rates per night for two guests. This is inclusive of premium accommodation, curated meals, and key wilderness experiences.
                </p>
              </div>
              <Link 
                href="/contact" 
                className="shrink-0 bg-[#A34D2F] px-8 py-4 text-[11px] font-bold uppercase tracking-widest text-white transition-colors duration-300 hover:bg-white hover:text-stone-900"
              >
                Plan Your Stay
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </SiteShell>
  );
}