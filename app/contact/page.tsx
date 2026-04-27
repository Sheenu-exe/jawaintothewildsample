import Link from "next/link";
import { Reveal } from "../components/reveal";
import { SiteShell } from "../components/site-shell";

export default function ContactPage() {
  return (
    <SiteShell>
      {/* 1. EDITORIAL HEADER */}
      <section className="bg-[#FDFCFB] pb-16 pt-32 lg:pb-20 lg:pt-48 border-b border-stone-200">
        <div className="mx-auto max-w-4xl px-5 text-center">
          <Reveal>
            <span className="mb-6 block text-[10px] font-bold uppercase tracking-[0.2em] text-[#A34D2F] md:text-xs">
              Contact & Booking
            </span>
            <h1 className="mb-6 font-serif text-4xl leading-tight text-stone-900 md:text-6xl lg:text-7xl">
              Begin your <span className="italic text-[#A34D2F]">expedition.</span>
            </h1>
            <p className="mx-auto max-w-2xl text-base leading-relaxed text-stone-500 lg:text-lg">
              Share your preferred dates and we will craft a private, bespoke itinerary for your time in the desert.
            </p>
          </Reveal>
        </div>
      </section>

      {/* 2. CONTACT CONTENT */}
      <section className="bg-white py-20 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
            
            {/* Left Column: Form */}
            <Reveal>
              <div className="bg-[#F9F7F5] p-8 lg:p-12 border border-stone-100 shadow-sm">
                <h3 className="mb-8 font-serif text-2xl text-stone-900 lg:text-3xl">Inquiry Form</h3>
                <form className="space-y-8">
                  
                  {/* Name Input */}
                  <div className="flex flex-col">
                    <label className="mb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-stone-500" htmlFor="name">
                      Full Name
                    </label>
                    <input 
                      id="name" 
                      name="name" 
                      required 
                      className="w-full border-b border-stone-300 bg-transparent py-2 text-base text-stone-900 transition-colors placeholder:text-stone-300 focus:border-[#A34D2F] focus:outline-none" 
                      placeholder="Jane Doe"
                    />
                  </div>

                  {/* Contact Inputs */}
                  <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                    <div className="flex flex-col">
                      <label className="mb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-stone-500" htmlFor="phone">
                        Phone Number
                      </label>
                      <input 
                        id="phone" 
                        name="phone" 
                        type="tel"
                        required 
                        className="w-full border-b border-stone-300 bg-transparent py-2 text-base text-stone-900 transition-colors placeholder:text-stone-300 focus:border-[#A34D2F] focus:outline-none" 
                        placeholder="+1 (555) 000-0000"
                      />
                    </div>
                    <div className="flex flex-col">
                      <label className="mb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-stone-500" htmlFor="email">
                        Email Address
                      </label>
                      <input 
                        id="email" 
                        name="email" 
                        type="email"
                        required 
                        className="w-full border-b border-stone-300 bg-transparent py-2 text-base text-stone-900 transition-colors placeholder:text-stone-300 focus:border-[#A34D2F] focus:outline-none" 
                        placeholder="jane@example.com"
                      />
                    </div>
                  </div>

                  {/* Travel Details */}
                  <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                    <div className="flex flex-col">
                      <label className="mb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-stone-500" htmlFor="dates">
                        Preferred Dates
                      </label>
                      <input 
                        id="dates" 
                        name="dates" 
                        required 
                        className="w-full border-b border-stone-300 bg-transparent py-2 text-base text-stone-900 transition-colors placeholder:text-stone-300 focus:border-[#A34D2F] focus:outline-none" 
                        placeholder="e.g. 12 Nov - 15 Nov" 
                      />
                    </div>
                    <div className="flex flex-col">
                      <label className="mb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-stone-500" htmlFor="guests">
                        Guests
                      </label>
                      <input 
                        id="guests" 
                        name="guests" 
                        required 
                        className="w-full border-b border-stone-300 bg-transparent py-2 text-base text-stone-900 transition-colors placeholder:text-stone-300 focus:border-[#A34D2F] focus:outline-none" 
                        placeholder="2 Adults" 
                      />
                    </div>
                  </div>

                  <button 
                    type="submit" 
                    className="mt-8 w-full bg-[#A34D2F] px-8 py-4 text-[11px] font-bold uppercase tracking-widest text-white transition-colors hover:bg-stone-900"
                  >
                    Send Inquiry
                  </button>
                </form>
              </div>
            </Reveal>

            {/* Right Column: Info & Map */}
            <Reveal delayMs={120}>
              <div className="flex h-full flex-col space-y-8">
                
                {/* Quick Connect */}
                <div className="border border-stone-100 bg-white p-8 shadow-sm">
                  <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#A34D2F]">Direct Connect</p>
                  <p className="mb-6 text-sm leading-relaxed text-stone-600">
                    For immediate availability and bespoke pricing, our expedition coordinators are available on WhatsApp.
                  </p>
                  <Link
                    href="https://wa.me/919876543210?text=Hi%2C%20I%20would%20like%20to%20check%20availability%20for%20a%20desert%20expedition."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block border border-stone-200 bg-stone-50 px-6 py-3 text-[10px] font-bold uppercase tracking-[0.2em] text-stone-900 transition-colors hover:border-[#A34D2F] hover:text-[#A34D2F]"
                  >
                    Chat on WhatsApp
                  </Link>
                </div>

                {/* Map */}
                <div className="relative h-64 w-full overflow-hidden border border-stone-100 shadow-sm lg:h-72">
                  <iframe
                    title="Camp Location"
                    src="https://maps.google.com/maps?q=Jaisalmer,Rajasthan&t=&z=9&ie=UTF8&iwloc=&output=embed"
                    className="absolute left-0 top-0 h-full w-full border-0"
                    loading="lazy"
                    allowFullScreen
                  />
                </div>

                {/* Trust Signals */}
                <div className="border border-stone-100 bg-[#2D2926] p-8 text-white shadow-sm">
                  <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.2em] text-[#A34D2F]">Our Promise</p>
                  <ul className="space-y-3 text-sm leading-relaxed text-stone-300">
                    <li className="flex items-start gap-3">
                      <div className="mt-1.5 h-1 w-1 rounded-full bg-[#A34D2F]" />
                      Expert naturalists and guides from local communities.
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="mt-1.5 h-1 w-1 rounded-full bg-[#A34D2F]" />
                      Strictly limited tents to preserve profound silence and privacy.
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="mt-1.5 h-1 w-1 rounded-full bg-[#A34D2F]" />
                      Seamless transport logistics from your point of arrival.
                    </li>
                  </ul>
                </div>

              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}