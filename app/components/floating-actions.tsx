import Link from "next/link";

export function FloatingActions() {
  return (
    <div className="pointer-events-none fixed bottom-5 right-5 z-50 flex flex-col gap-3">
      <Link
        href="https://wa.me/919876543210?text=Hi%2C%20I%20want%20to%20plan%20a%20Jawai%20stay"
        target="_blank"
        rel="noopener noreferrer"
        className="pointer-events-auto inline-flex items-center justify-center rounded-full bg-olive-500 px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-sand-50 shadow-soft transition-transform duration-300 hover:-translate-y-0.5"
      >
        WhatsApp Inquiry
      </Link>
      <Link
        href="/contact"
        className="pointer-events-auto inline-flex items-center justify-center rounded-full border border-gold-300/60 bg-noir-950/90 px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-200 transition-colors duration-300 hover:bg-noir-900"
      >
        Book Safari
      </Link>
    </div>
  );
}
