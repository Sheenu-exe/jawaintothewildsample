import Image from "next/image";
import { Reveal } from "../components/reveal";
import { SiteShell } from "../components/site-shell";
import { storytellingGallery } from "../lib/content";

export default function GalleryPage() {
  return (
    <SiteShell>
      {/* 1. EDITORIAL HEADER */}
      <section className="bg-[#FDFCFB] pb-16 pt-32 lg:pb-24 lg:pt-48 border-b border-stone-200">
        <div className="mx-auto max-w-4xl px-5 text-center">
          <Reveal>
            <span className="mb-6 block text-[10px] font-bold uppercase tracking-[0.2em] text-[#A34D2F] md:text-xs">
              Visual Journal
            </span>
            <h1 className="mb-6 font-serif text-4xl leading-tight text-stone-900 md:text-6xl lg:text-7xl">
              Frames from the <span className="italic text-[#A34D2F]">wild.</span>
            </h1>
            <p className="mx-auto max-w-2xl text-base leading-relaxed text-stone-500 lg:text-lg">
              A curated collection of desert silhouettes, shifting dunes, endless horizons, and our daily camp-life rituals.
            </p>
          </Reveal>
        </div>
      </section>

      {/* 2. MASONRY GALLERY */}
      <section className="bg-white py-16 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="columns-1 gap-4 sm:columns-2 lg:columns-3 lg:gap-6">
            {storytellingGallery.map((image, index) => (
              <Reveal 
                key={index} 
                delayMs={(index % 3) * 100} // Staggered reveal based on column
                className="mb-4 break-inside-avoid lg:mb-6"
              >
                <div className="group relative overflow-hidden bg-stone-100 shadow-sm transition-shadow duration-500 hover:shadow-md">
                  <Image
                    src={image}
                    alt="Expedition and landscape gallery"
                    width={900}
                    height={1200}
                    className="h-auto w-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  {/* Subtle hover overlay for depth */}
                  <div className="absolute inset-0 bg-stone-900/0 transition-colors duration-500 group-hover:bg-stone-900/10 pointer-events-none" />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </SiteShell>
  );
}