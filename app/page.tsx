import Image from "next/image";
import Link from "next/link";
import { Reveal } from "./components/reveal";
import { SectionTitle } from "./components/section-title";
import { SiteShell } from "./components/site-shell";
import { heroImage } from "./lib/content";

const quickCategories = [
  { label: "Safari", href: "/experiences", image: "https://images.pexels.com/photos/2255564/pexels-photo-2255564.jpeg" },
  { label: "Desert Camp", href: "/stay", image: "https://images.pexels.com/photos/2781754/pexels-photo-2781754.jpeg" },
  { label: "Sightseeing", href: "/experiences", image: "https://images.pexels.com/photos/1619317/pexels-photo-1619317.jpeg" },
  { label: "Adventure", href: "/experiences", image: "https://images.pexels.com/photos/167074/pexels-photo-167074.jpeg" },
  { label: "Exotic Tours", href: "/experiences", image: "https://images.pexels.com/photos/1302991/pexels-photo-1302991.jpeg" },
  { label: "Events", href: "/contact", image: "https://images.pexels.com/photos/145939/pexels-photo-145939.jpeg" },
];

const featuredExperiences = [
  {
    title: "Royal Desert Safari",
    copy: "Golden-hour dune drives, private sundowners, and lantern-lit return routes.",
    image: "https://images.pexels.com/photos/247376/pexels-photo-247376.jpeg",
    large: true,
  },
  {
    title: "Overnight Safari",
    copy: "Sleep in canvas luxury and wake to desert birdsong and soft amber light.",
    image: "https://images.pexels.com/photos/2781754/pexels-photo-2781754.jpeg",
    large: true,
  },
  {
    title: "Half-Day Safari",
    copy: "A refined short-format adventure for travelers with limited time.",
    image: "https://images.pexels.com/photos/2255564/pexels-photo-2255564.jpeg",
    large: false,
  },
  {
    title: "Custom Experience",
    copy: "Tailor-made itineraries for photographers, couples, and private groups.",
    image: "https://images.pexels.com/photos/1619317/pexels-photo-1619317.jpeg",
    large: false,
  },
];

const highlightCards = [
  {
    title: "Festivals & Events",
    copy: "Celebrate desert culture with curated access to seasonal gatherings and local rituals.",
    image: "https://images.pexels.com/photos/1302991/pexels-photo-1302991.jpeg",
  },
  {
    title: "Exclusive Tours",
    copy: "Private departures with dedicated hosts, gourmet pauses, and slow, immersive pacing.",
    image: "https://images.pexels.com/photos/4577792/pexels-photo-4577792.jpeg",
  },
];

const activityCards = [
  {
    title: "Adventure Activities",
    image: "https://images.pexels.com/photos/167074/pexels-photo-167074.jpeg",
  },
  {
    title: "Desert Camp",
    image: "https://images.pexels.com/photos/3889987/pexels-photo-3889987.jpeg",
  },
  {
    title: "Local Sightseeing",
    image: "https://images.pexels.com/photos/1268855/pexels-photo-1268855.jpeg",
  },
];

const galleryStrip = [
  "https://images.pexels.com/photos/145939/pexels-photo-145939.jpeg",
  "https://images.pexels.com/photos/247376/pexels-photo-247376.jpeg",
  "https://images.pexels.com/photos/66898/elephant-cub-tsavo-kenya-66898.jpeg",
  "https://images.pexels.com/photos/2255564/pexels-photo-2255564.jpeg",
  "https://images.pexels.com/photos/210243/pexels-photo-210243.jpeg",
  "https://images.pexels.com/photos/1619317/pexels-photo-1619317.jpeg",
];

const trustLogos = ["Travel + Leisure", "Condé Nast Traveller", "Lonely Planet", "National Geographic"];

function CategoryIcon({ label }: { label: string }) {
  const shared = "h-5 w-5 text-[#c57647]";

  if (label === "Safari") {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={shared} aria-hidden="true">
        <path d="M4 17h16M6 17V9l6-3 6 3v8" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      </svg>
    );
  }

  if (label === "Desert Camp") {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={shared} aria-hidden="true">
        <path d="M4 18h16L12 6 4 18Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
      </svg>
    );
  }

  if (label === "Sightseeing") {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={shared} aria-hidden="true">
        <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.7" />
        <path d="M4 12h3m10 0h3M12 4v3m0 10v3" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      </svg>
    );
  }

  if (label === "Adventure") {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={shared} aria-hidden="true">
        <path d="m5 16 4-8 3 5 2-3 5 6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  if (label === "Exotic Tours") {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={shared} aria-hidden="true">
        <path d="M12 4v16M4 12h16" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        <circle cx="12" cy="12" r="7" stroke="currentColor" strokeWidth="1.7" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" fill="none" className={shared} aria-hidden="true">
      <rect x="5" y="6" width="14" height="12" rx="2" stroke="currentColor" strokeWidth="1.7" />
      <path d="M8 9h8M8 12h8M8 15h5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}



const galleryImages = [
  "https://images.pexels.com/photos/33101754/pexels-photo-33101754.jpeg",
  "https://images.pexels.com/photos/210243/pexels-photo-210243.jpeg",
  "https://images.pexels.com/photos/167074/pexels-photo-167074.jpeg",
  "https://images.pexels.com/photos/1268855/pexels-photo-1268855.jpeg"
];

export default function HomePage() {
  return (
    <SiteShell>
      {/* 1. HERO: Immersive yet breathable */}
      <section className="relative min-h-screen lg:min-h-[90vh] flex items-center bg-[#FDFCFB] pt-28 lg:pt-0 pb-12 lg:pb-0 border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-5 w-full grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          <div className="z-10 lg:col-span-5 order-2 lg:order-1 text-center lg:text-left mt-8 lg:mt-0">
            <span className="text-[#A34D2F] font-sans font-bold tracking-[0.3em] uppercase text-[10px] md:text-xs">
              Welcome to the Wilderness
            </span>
            <h1 className="mt-6 font-serif text-5xl md:text-7xl lg:text-[5.5rem] text-stone-900 leading-[1.05] lg:leading-[0.95]">
              The Art of <br className="hidden lg:block" /> 
              <span className="italic text-[#A34D2F]">Desert</span> Living.
            </h1>
            <p className="mt-8 text-stone-600 max-w-md mx-auto lg:mx-0 text-base md:text-lg leading-relaxed px-4 lg:px-0">
              Move beyond the tourist trail. Experience curated silence, ancient dunes, and the raw soul of the untamed desert landscape.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row justify-center lg:justify-start gap-4 px-6 lg:px-0">
              <Link href="/experiences" className="bg-[#A34D2F] text-white px-8 py-4 text-xs md:text-sm font-bold uppercase tracking-widest hover:bg-stone-900 transition-colors duration-300 w-full sm:w-auto text-center">
                Explore Itineraries
              </Link>
            </div>
          </div>

          <div className="relative h-[50vh] lg:h-[80vh] w-full lg:col-span-7 order-1 lg:order-2">
            <Image
              src="https://images.pexels.com/photos/33101754/pexels-photo-33101754.jpeg"
              alt="Golden Desert Landscape"
              fill
              sizes="100vw"
              priority
              className="object-cover rounded-t-full lg:rounded-t-none lg:rounded-tl-[120px] shadow-sm"
            />
          </div>
        </div>
      </section>

      {/* 2. ETHOS / INTRODUCTION: Adding depth and pacing */}
      <section className="py-20 lg:py-32 bg-white text-center">
        <div className="max-w-4xl mx-auto px-5">
          <p className="font-serif text-2xl md:text-4xl lg:text-5xl text-stone-800 leading-snug md:leading-tight">
            "We believe true luxury isn't found in excess, but in <span className="italic text-[#A34D2F]">uninterrupted access</span> to nature's quietest moments."
          </p>
          <div className="mt-12 flex items-center justify-center gap-4">
             <div className="h-[1px] w-12 bg-[#A34D2F]/40" />
             <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-stone-400">Our Philosophy</span>
             <div className="h-[1px] w-12 bg-[#A34D2F]/40" />
          </div>
        </div>
      </section>

      {/* 3. CATEGORIES: Clean grid with hover reveals */}
      <section className="py-16 lg:py-32 bg-[#F9F7F5]">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center md:items-end mb-12 lg:mb-20 text-center md:text-left gap-6">
            <div>
               <span className="text-[#A34D2F] text-[10px] font-bold uppercase tracking-widest block mb-3">Offerings</span>
               <h2 className="font-serif text-4xl lg:text-6xl text-stone-900">Curated Rhythms</h2>
            </div>
            <p className="text-stone-500 max-w-sm text-sm lg:text-base leading-relaxed hidden md:block">
              Select an experience that suits your pace. From high-adrenaline dune drives to slow, meditative cultural evenings under the stars.
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            {quickCategories.map((item) => (
              <Link key={item.label} href={item.href} className="group relative h-64 md:h-80 lg:h-[450px] overflow-hidden bg-stone-200">
                {item.image ? (
                  <Image src={item.image} fill sizes="100vw" className="object-cover group-hover:scale-105 transition duration-1000 ease-in-out" alt={item.label} />
                ) : null}
                <div className="absolute inset-0 bg-gradient-to-t from-stone-900/80 via-stone-900/20 to-transparent opacity-80 group-hover:opacity-100 transition duration-500" />
                <div className="absolute inset-x-0 bottom-0 p-6 md:p-8 transform translate-y-2 group-hover:translate-y-0 transition duration-500">
                  <span className="text-white text-lg md:text-xl font-serif tracking-wide">
                    {item.label}
                  </span>
                  <div className="w-0 h-[1px] bg-[#A34D2F] mt-3 group-hover:w-12 transition-all duration-700 ease-out" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. SIGNATURE FEATURE: The signature overlapping card layout */}
      <section className="py-16 lg:py-32 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
            
            <div className="lg:col-span-8 relative h-[400px] lg:h-[600px] z-0 overflow-hidden">
              <Image 
                src="https://images.pexels.com/photos/2781754/pexels-photo-2781754.jpeg" 
                fill 
                sizes="100vw"
                className="object-cover grayscale hover:grayscale-0 transition-all duration-1000" 
                alt="Overnight Camp" 
              />
            </div>
            
            <div className="lg:col-span-5 relative z-10 bg-[#2D2926] p-8 md:p-14 lg:p-16 text-white shadow-2xl mx-4 -mt-20 lg:mt-0 lg:mx-0 lg:-ml-32">
              <span className="text-[#A34D2F] text-[10px] font-bold uppercase tracking-widest block mb-4">Signature Journey</span>
              <h2 className="font-serif text-3xl md:text-5xl mb-6 lg:mb-8 leading-tight">The Overnight <br /> Escapade</h2>
              <p className="text-stone-300 text-sm md:text-base mb-10 leading-loose">
                Sleep in canvas luxury and wake to desert birdsong and soft amber light. This is not just a stay; it is an immersion into the ancient rhythms of the dunes, complete with private dining and guided astronomical observation.
              </p>
              <Link href="/stay" className="inline-flex items-center text-xs text-[#A34D2F] font-bold tracking-[0.2em] uppercase group">
                Discover The Camp
                <svg className="w-4 h-4 ml-3 group-hover:translate-x-2 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. VISUAL GALLERY: Adding imagery without heavy text */}
      <section className="py-16 lg:py-24 bg-[#F9F7F5]">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl md:text-4xl text-stone-900">Moments in the Wild</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2 lg:gap-4">
            {galleryImages.map((src, idx) => (
              <div key={idx} className={`relative overflow-hidden ${idx === 0 || idx === 3 ? 'h-48 md:h-80' : 'h-64 md:h-96 -mt-0 md:-mt-8'}`}>
                <Image src={src} fill sizes="100vw" className="object-cover hover:scale-110 transition duration-700" alt="Gallery Image" />
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link href="/gallery" className="text-xs text-stone-500 hover:text-[#A34D2F] font-bold tracking-[0.2em] uppercase transition-colors">
              View Full Gallery
            </Link>
          </div>
        </div>
      </section>

      {/* 6. CONTACT / CTA: Split layout */}
      <section className="bg-white border-t border-stone-100">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          
          <div className="bg-[#A34D2F] p-12 md:p-20 lg:p-32 text-white order-2 lg:order-1 flex flex-col justify-center text-center lg:text-left">
            <h2 className="font-serif text-4xl lg:text-6xl mb-6">Plan Your Arrival</h2>
            <p className="text-white/85 mb-12 text-base lg:text-lg max-w-md mx-auto lg:mx-0 leading-relaxed">
              Our local experts are ready to assist you in crafting a bespoke itinerary, arranging premium transport, and securing your accommodations.
            </p>
            
            <div className="space-y-6 max-w-sm mx-auto lg:mx-0 text-left">
              <div className="flex flex-col lg:flex-row lg:items-center gap-2 lg:gap-6 border-b border-white/20 pb-4">
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/60 lg:w-24">Inquiries</span>
                <a href="mailto:hello@intothewild.com" className="text-lg lg:text-xl tracking-wide hover:opacity-75 transition">hello@intothewild.com</a>
              </div>
              <div className="flex flex-col lg:flex-row lg:items-center gap-2 lg:gap-6 border-b border-white/20 pb-4">
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/60 lg:w-24">Direct Line</span>
                <a href="tel:+919876543210" className="text-lg lg:text-xl tracking-wide hover:opacity-75 transition">+91 98765 43210</a>
              </div>
            </div>
            
            <div className="mt-12">
               <Link href="/contact" className="inline-block bg-white text-[#A34D2F] px-10 py-4 text-xs font-bold uppercase tracking-widest hover:bg-stone-900 hover:text-white transition-colors duration-300">
                 Send a Message
               </Link>
            </div>
          </div>

          <div className="relative h-[400px] lg:h-auto order-1 lg:order-2">
             <Image src="https://images.pexels.com/photos/1619317/pexels-photo-1619317.jpeg" fill sizes="100vw" className="object-cover" alt="Transport and Logistics" />
          </div>
        </div>
      </section>
    </SiteShell>
  );
}