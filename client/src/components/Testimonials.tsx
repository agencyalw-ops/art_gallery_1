import { TESTIMONIALS } from "@/lib/content";
import { useEffect, useState } from "react";

export default function Testimonials() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="py-20 md:py-32 bg-cream">
      <div className="container">
        <div className="max-w-4xl mx-auto">
          {/* Background text */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
            <div className="font-serif text-8xl md:text-9xl font-italic text-black/4 whitespace-nowrap">
              Testimonials
            </div>
          </div>

          {/* Content */}
          <div className="relative z-10 text-center">
            <div
              className={`transition-opacity duration-700 ${
                isVisible ? "opacity-100" : "opacity-0"
              }`}
            >
              <div className="font-serif text-6xl md:text-7xl text-black mb-8 leading-tight">
                "
              </div>
            </div>

            {/* Testimonials Carousel */}
            <div className="space-y-12">
              {TESTIMONIALS.map((testimonial, index) => (
                <div
                  key={index}
                  className={`transition-all duration-700 ${
                    isVisible
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-8"
                  }`}
                  style={{ transitionDelay: `${(index + 1) * 100}ms` }}
                >
                  <blockquote className="font-serif text-2xl md:text-3xl italic text-black mb-6 leading-relaxed">
                    {testimonial.quote}
                  </blockquote>

                  <div>
                    <p className="font-serif font-bold text-lg mb-1">
                      {testimonial.author}
                    </p>
                    <p className="text-sm text-muted uppercase tracking-widest">
                      {testimonial.title}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
