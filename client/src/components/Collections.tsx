import { COLLECTIONS } from "@/lib/content";
import { ArrowRight } from "lucide-react";

export default function Collections() {
  return (
    <section id="collections" className="py-20 md:py-32 bg-cream">
      <div className="container">
        {/* Section Header */}
        <div className="mb-16">
          <div className="eyebrow mb-4">Our Collections</div>
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6">
            Browse Curated Collections
          </h2>
          <div className="w-full h-px bg-black mb-8" />
        </div>

        {/* Collections Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {COLLECTIONS.map((collection) => (
            <a
              key={collection.id}
              href={collection.href}
              className="group p-8 border border-black/10 rounded-sm hover:border-black hover:shadow-lg transition-all duration-300"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="font-serif text-2xl font-bold mb-2">
                    {collection.name}
                  </h3>
                  <p className="text-muted text-sm">{collection.description}</p>
                </div>
                <ArrowRight
                  size={24}
                  className="text-black/30 group-hover:text-black group-hover:translate-x-1 transition-all"
                />
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-black/10">
                <span className="text-xs uppercase tracking-widest text-muted">
                  Artworks
                </span>
                <span className="font-serif font-bold text-lg">
                  {collection.count}
                </span>
              </div>
            </a>
          ))}
        </div>

        {/* Explore All */}
        <div className="mt-16 text-center">
          <a
            href="https://alwgen.com"
            className="inline-flex items-center gap-2 bg-black text-white px-8 py-3.5 rounded-sm font-medium text-xs uppercase tracking-widest hover:bg-gray-800 transition-all hover:translate-y-px"
          >
            Explore All Collections
            <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
