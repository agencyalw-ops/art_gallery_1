import { FEATURES } from "@/lib/content";
import { useEffect, useState } from "react";

export default function Features() {
  const [visibleItems, setVisibleItems] = useState<number[]>([]);

  useEffect(() => {
    // Stagger feature animations
    FEATURES.forEach((_, index) => {
      setTimeout(() => {
        setVisibleItems((prev) => [...prev, index]);
      }, index * 100);
    });
  }, []);

  return (
    <section className="bg-black py-20 md:py-32">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-0">
        {FEATURES.map((feature, index) => (
          <div
            key={index}
            className={`px-6 md:px-8 py-12 border-r border-white/8 last:border-r-0 transition-all duration-600 ${
              visibleItems.includes(index)
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-5"
            }`}
          >
            <div className="font-serif text-xs text-white/30 mb-5 tracking-widest">
              {feature.number}
            </div>
            <h3 className="font-serif text-xl md:text-2xl font-bold text-white mb-3">
              {feature.title}
            </h3>
            <p className="text-sm text-white/45 leading-relaxed">
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
