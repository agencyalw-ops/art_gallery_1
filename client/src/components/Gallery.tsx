import { GALLERY_ITEMS } from "@/lib/content";
import { useEffect, useState } from "react";

export default function Gallery() {
  const [visibleCards, setVisibleCards] = useState<number[]>([]);

  useEffect(() => {
    // Stagger card animations
    GALLERY_ITEMS.forEach((_, index) => {
      setTimeout(() => {
        setVisibleCards((prev) => [...prev, index]);
      }, index * 80);
    });
  }, []);

  return (
    <section id="gallery" className="py-20 md:py-32 bg-cream">
      <div className="container">
        {/* Section Header */}
        <div className="mb-16">
          <div className="eyebrow mb-4">Featured Collection</div>
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6">
            Discover Exceptional Artworks
          </h2>
          <div className="w-full h-px bg-black mb-8" />
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {GALLERY_ITEMS.map((item, index) => (
            <div
              key={item.id}
              className={`group cursor-pointer transition-all duration-600 ${
                visibleCards.includes(index)
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
            >
              {/* Image Container */}
              <div className="relative overflow-hidden rounded-sm aspect-4/5 bg-gray-200 mb-4 shadow-md">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />

                {/* Featured Badge */}
                {item.featured && (
                  <div className="absolute top-0 right-0 w-20 h-20 overflow-hidden">
                    <div
                      className="absolute top-3 right-0 bg-red text-white text-xs font-bold px-6 py-1 transform rotate-45 origin-top-right"
                      style={{
                        width: "80px",
                        textAlign: "center",
                        transform: "rotate(45deg) translateX(6px) translateY(-14px)",
                      }}
                    >
                      FEATURED
                    </div>
                  </div>
                )}
              </div>

              {/* Card Content */}
              <div>
                <h3 className="font-serif text-lg font-bold mb-1">
                  {item.title}
                </h3>
                <p className="text-sm text-muted mb-3">{item.artist}</p>

                <div className="flex items-center justify-between">
                  <span className="text-xs uppercase tracking-widest text-muted">
                    {item.category}
                  </span>
                  <span className="font-serif font-bold text-black">
                    {item.price}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All CTA */}
        <div className="mt-16 text-center">
          <a
            href="https://alwgen.com"
            className="inline-flex items-center gap-2 bg-black text-white px-8 py-3.5 rounded-sm font-medium text-xs uppercase tracking-widest hover:bg-gray-800 transition-all hover:translate-y-px"
          >
            View Complete Collection
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
