"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/about", label: "Our Story" },
  { href: "/experiences", label: "Experiences" },
  { href: "/stay", label: "The Camp" },
  { href: "/gallery", label: "Gallery" },
];

export function SiteNav() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const closeMenu = () => setIsOpen(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [isOpen]);

  // Glassmorphism logic: More opaque & shadowed when scrolled or open
  const glassStyle = isScrolled || isOpen
    ? "bg-white/75 backdrop-blur-xl border-white/60 shadow-[0_8px_30px_rgb(0,0,0,0.08)]"
    : "bg-white/30 backdrop-blur-md border-white/20 shadow-sm";

  return (
    <>
      {/* FLOATING HEADER 
        Detached from edges (top-4, left-4, right-4) and centered on desktop 
      */}
      <header
        className={`fixed left-4 right-4 top-4 z-50 mx-auto max-w-6xl rounded-2xl lg:rounded-full border transition-all duration-500 ${glassStyle}`}
      >
        <div className="flex items-center justify-between px-5 py-3 lg:px-8 lg:py-4">
          {/* LOGO */}
          <Link href="/" className="group relative z-50" onClick={closeMenu}>
            <p className="font-serif text-xl lg:text-2xl tracking-[0.08em] text-stone-900">
              WILDERNESS
              <span className="block text-[7px] lg:text-[8px] font-sans font-bold tracking-[0.3em] text-[#A34D2F] uppercase mt-0.5">
                Desert Expeditions
              </span>
            </p>
          </Link>

          {/* MOBILE TOGGLE BUTTON */}
          <button
            type="button"
            className="relative z-50 inline-flex items-center justify-center rounded-full bg-white/50 border border-stone-200/50 px-4 py-2 text-[10px] font-bold tracking-[0.2em] uppercase text-stone-900 backdrop-blur-md transition-colors hover:bg-white lg:hidden"
            onClick={() => setIsOpen((open) => !open)}
            aria-expanded={isOpen}
          >
            {isOpen ? "CLOSE" : "MENU"}
          </button>

          {/* DESKTOP NAVIGATION */}
          <nav className="hidden items-center gap-7 lg:flex">
            {navItems.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`group relative text-[11px] font-bold uppercase tracking-[0.15em] transition-all duration-300 ${
                    active ? "text-[#A34D2F]" : "text-stone-800 hover:text-[#A34D2F]"
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute -bottom-1.5 left-0 h-[1px] bg-[#A34D2F] transition-all duration-300 ${
                      active ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </Link>
              );
            })}

            <Link
              href="/contact"
              className="ml-2 rounded-full bg-[#A34D2F] px-6 py-2.5 text-[10px] font-bold uppercase tracking-[0.2em] text-white transition-all duration-300 hover:bg-stone-900 hover:shadow-lg hover:shadow-stone-900/20"
            >
              Inquire
            </Link>
          </nav>
        </div>
      </header>

      {/* MOBILE FULL-SCREEN MENU 
        Sits underneath the floating header (z-40) 
      */}
      <div
        className={`fixed inset-0 z-40 bg-[#F9F7F5] transition-transform duration-500 ease-in-out lg:hidden ${
          isOpen ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        <div className="flex h-full flex-col justify-center px-8 pb-20 pt-24">
          <nav className="flex flex-col gap-6 text-center">
            {navItems.map((item, index) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={closeMenu}
                  className={`font-serif text-4xl tracking-wide transition-colors ${
                    active ? "italic text-[#A34D2F]" : "text-stone-800 hover:text-[#A34D2F]"
                  }`}
                  style={{ transitionDelay: `${isOpen ? index * 50 : 0}ms` }}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="mt-12 flex flex-col items-center border-t border-stone-200/60 pt-8 text-center">
            <Link
              href="/contact"
              className="w-full max-w-xs rounded-full bg-[#A34D2F] py-4 text-[11px] font-bold uppercase tracking-widest text-white transition-colors hover:bg-stone-900"
              onClick={closeMenu}
            >
              Plan Your Arrival
            </Link>

            <div className="mt-8 flex flex-col gap-3 text-[10px] font-bold uppercase tracking-[0.2em] text-stone-500">
              <a href="mailto:hello@wilderness.com" className="hover:text-[#A34D2F]">
                hello@wilderness.com
              </a>
              <a href="tel:+919876543210" className="hover:text-[#A34D2F]">
                +91 98765 43210
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}