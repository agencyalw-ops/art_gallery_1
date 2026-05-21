import { GALLERY_ITEMS, HERO_SECTION } from "@/lib/content";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  const floatingCards = GALLERY_ITEMS.slice(0, 6);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-cream pt-12">
      {/* Pencil sketch texture overlay */}
      <div className="hero-texture absolute inset-0 z-0" />

      {/* Background SVG hands (subtle) */}
      <div className="absolute inset-0 z-1 pointer-events-none overflow-hidden">
        <svg
          className="absolute left-0 bottom-0 w-96 h-80 opacity-5"
          viewBox="0 0 400 360"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <g stroke="#1C1B19" strokeWidth="0.8" fill="none" opacity="0.9">
            <path d="M80 280 C70 270 60 250 65 230 C70 210 85 205 100 210 C115 215 120 230 115 250 C110 265 100 275 80 280Z" />
            <path d="M65 240 C55 235 45 230 38 220 C32 210 33 200 40 195 C47 190 55 193 62 200 C68 207 70 218 65 240Z" />
          </g>
        </svg>
      </div>

      {/* Floating mockup cards */}
      <div className="absolute inset-0 z-2 pointer-events-none">
        {/* Card 1 - top-left */}
        <div
          className="float-card fc-1 absolute w-56 left-2 top-12"
          style={{ transform: "rotate(-1.5deg)" }}
        >
          <div className="h-36 overflow-hidden">
            <img
              src={floatingCards[0].image}
              alt={floatingCards[0].title}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="p-2 bg-white">
            <div className="font-serif text-xs font-bold text-black mb-1">
              {floatingCards[0].artist}
            </div>
            <span className="inline-block bg-red text-white text-xs font-bold px-1.5 py-0.5 rounded-sm">
              FEATURED
            </span>
          </div>
        </div>

        {/* Card 2 - left middle */}
        <div
          className="float-card fc-2 absolute w-20 left-1 top-1/2"
          style={{ transform: "rotate(0.8deg)" }}
        >
          <img
            src={floatingCards[1].image}
            alt={floatingCards[1].title}
            className="w-full h-20 object-cover"
          />
        </div>

        {/* Card 3 - top-right */}
        <div
          className="float-card fc-3 absolute w-48 right-1/4 top-8 hidden lg:block"
          style={{ transform: "rotate(1.2deg)" }}
        >
          <div className="h-32 overflow-hidden">
            <img
              src={floatingCards[2].image}
              alt={floatingCards[2].title}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Card 4 - bottom-left */}
        <div
          className="float-card fc-4 absolute w-56 left-8 bottom-4 hidden md:block"
          style={{ transform: "rotate(-0.5deg)" }}
        >
          <div className="h-36 overflow-hidden">
            <img
              src={floatingCards[3].image}
              alt={floatingCards[3].title}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Card 5 - right middle */}
        <div
          className="float-card fc-5 absolute w-60 right-0 top-1/3 hidden xl:block"
          style={{ transform: "rotate(1deg)" }}
        >
          <div className="h-40 overflow-hidden">
            <img
              src={floatingCards[4].image}
              alt={floatingCards[4].title}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Card 6 - bottom-right */}
        <div
          className="float-card fc-6 absolute w-48 right-3 bottom-8 hidden lg:block"
          style={{ transform: "rotate(-1.2deg)" }}
        >
          <div className="h-32 overflow-hidden">
            <img
              src={floatingCards[5].image}
              alt={floatingCards[5].title}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Hero Content */}
      <div className="relative z-10 text-center max-w-2xl px-5">
        <div className="eyebrow mb-4">
          {HERO_SECTION.eyebrow}
        </div>

        <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold mb-8 text-black">
          {HERO_SECTION.title}
        </h1>

        <p className="text-base md:text-lg text-muted mb-12">
          {HERO_SECTION.subtitle}
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href={HERO_SECTION.cta.href}
            className="inline-flex items-center gap-2 bg-black text-white px-8 py-3.5 rounded-sm font-medium text-xs uppercase tracking-widest hover:bg-gray-800 transition-all hover:translate-y-px"
          >
            {HERO_SECTION.cta.label}
            <ArrowRight size={16} />
          </a>
          <a
            href={HERO_SECTION.secondaryCta.href}
            className="inline-flex items-center gap-2 border border-black text-black px-8 py-3.5 rounded-sm font-medium text-xs uppercase tracking-widest hover:bg-black hover:text-white transition-all"
          >
            {HERO_SECTION.secondaryCta.label}
          </a>
        </div>
      </div>
    </section>
  );
}