import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-stone-200 bg-[#FDFCFB] pb-8 pt-16 lg:pb-12 lg:pt-24">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-4 lg:gap-8 lg:px-8">
        
        {/* Brand Description (Takes up 2 columns on desktop for balance) */}
        <div className="lg:col-span-2">
          <Link href="/">
            <p className="font-serif text-2xl tracking-[0.08em] text-stone-900">
              WILDERNESS
              <span className="mt-1 block text-[8px] font-sans font-bold uppercase tracking-[0.3em] text-[#A34D2F]">
                Desert Expeditions
              </span>
            </p>
          </Link>
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-stone-500">
            Intimate desert safaris, raw wilderness, and soulful luxury stays amidst the golden dunes of Rajasthan.
          </p>
        </div>

        {/* Explore Links */}
        <div>
          <p className="mb-6 text-[10px] font-bold uppercase tracking-[0.2em] text-stone-900">
            Explore
          </p>
          <div className="flex flex-col gap-4 text-sm font-medium text-stone-500">
            <Link href="/about" className="w-fit transition-colors hover:text-[#A34D2F]">Our Story</Link>
            <Link href="/experiences" className="w-fit transition-colors hover:text-[#A34D2F]">Experiences</Link>
            <Link href="/stay" className="w-fit transition-colors hover:text-[#A34D2F]">The Camp</Link>
            <Link href="/gallery" className="w-fit transition-colors hover:text-[#A34D2F]">Gallery</Link>
            <Link href="/contact" className="w-fit transition-colors hover:text-[#A34D2F]">Inquire</Link>
          </div>
        </div>

        {/* Contact & Socials */}
        <div>
          <p className="mb-6 text-[10px] font-bold uppercase tracking-[0.2em] text-stone-900">
            Reach Us
          </p>
          <div className="flex flex-col gap-4 text-sm text-stone-500">
            <p className="leading-relaxed">The Great Desert, <br />Rajasthan, India</p>
            <a href="tel:+919876543210" className="w-fit transition-colors hover:text-[#A34D2F]">+91 98765 43210</a>
            <a href="mailto:hello@wilderness.com" className="w-fit transition-colors hover:text-[#A34D2F]">hello@wilderness.com</a>
            
            <div className="mt-4 flex gap-5">
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[10px] font-bold uppercase tracking-[0.16em] text-stone-900 transition-colors hover:text-[#A34D2F]"
              >
                Instagram
              </a>
              <a
                href="https://www.youtube.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[10px] font-bold uppercase tracking-[0.16em] text-stone-900 transition-colors hover:text-[#A34D2F]"
              >
                YouTube
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar: Copyright & Legal */}
      <div className="mx-auto mt-16 flex max-w-7xl flex-col items-center justify-between gap-6 border-t border-stone-200 px-5 pt-8 md:flex-row lg:px-8">
        <div className="text-[10px] font-bold uppercase tracking-[0.16em] text-stone-400">
          © {new Date().getFullYear()} Wilderness Expeditions. All rights reserved.
        </div>
        <div className="flex gap-6 text-[10px] font-bold uppercase tracking-[0.16em] text-stone-400">
          <Link href="/privacy" className="transition-colors hover:text-stone-900">Privacy Policy</Link>
          <Link href="/terms" className="transition-colors hover:text-stone-900">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
}