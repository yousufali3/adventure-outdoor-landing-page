import { useState, useEffect } from "react";
import { MapPin } from "lucide-react";
import { HERO_SLIDES } from "../data";

export default function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const currentSlide = HERO_SLIDES[activeIndex];

  return (
    <section id="hero" className="relative min-h-[92vh] flex flex-col justify-between pt-24 pb-8 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/10 to-adv-bg z-10" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/20 via-transparent to-black/20 z-10" />
        <img
          src={currentSlide.bgImage}
          alt="Adventure Background"
          className="w-full h-full object-cover transition-all duration-[1500ms] ease-out transform scale-105 select-none"
        />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 flex-1 flex flex-col justify-center">
        <div className="grid grid-cols-12 items-center gap-4 w-full">
          <div className="col-span-1 flex flex-col items-center gap-4 py-8">
            <span className="text-xs font-mono tracking-widest text-white/60 uppercase mb-2">01</span>

            <div className="relative h-44 w-[2px] bg-white/20 rounded-full flex flex-col justify-between items-center py-2">
              <div
                className="absolute w-[4px] h-10 bg-adv-gold-light rounded-full transition-all duration-700 ease-in-out"
                style={{ top: `${(activeIndex / (HERO_SLIDES.length - 1)) * 80}%` }}
              />
              {HERO_SLIDES.map((slide, index) => (
                <button
                  key={slide.id}
                  onClick={() => setActiveIndex(index)}
                  className={`relative w-2 h-2 rounded-full transition-all duration-300 ${
                    activeIndex === index ? "bg-adv-gold-light scale-125" : "bg-white/40 hover:bg-white"
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>

            <span className="text-xs font-mono tracking-widest text-white/60 uppercase mt-2">04</span>
          </div>

          <div className="col-span-11 flex flex-col items-center justify-center text-center w-full px-4 sm:px-6 md:px-8 overflow-hidden">
            <div className="relative w-full py-2 flex items-center justify-center max-w-full">
              <h1
                className="text-5xl sm:text-7xl md:text-[9.5vw] lg:text-[10vw] xl:text-[11rem] font-bold font-display tracking-[0.03em] md:tracking-[0.05em] leading-none select-none text-white transition-all duration-1000 ease-out text-center w-full max-w-full px-4 drop-shadow-lg"
              >
                {currentSlide.title}
              </h1>
            </div>

            <p className="mt-4 md:mt-6 text-sm md:text-lg text-white/95 font-medium tracking-widest uppercase py-2 px-5 rounded-full border border-white/25 bg-white/15 backdrop-blur-md max-w-xl transition-all duration-700 delay-300">
              {currentSlide.tagline}
            </p>
          </div>
        </div>
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 mt-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pb-4">
          {currentSlide.metrics.map((metric, index) => {
            const isHighlight = index === 0;
            return (
              <div
                key={index}
                className={`relative flex items-start gap-3 p-5 rounded-2xl transition-all duration-500 bg-white/95 backdrop-blur-md border shadow-lg ${
                  isHighlight
                    ? "border-adv-gold/40 ring-2 ring-adv-gold/10"
                    : "border-adv-border"
                }`}
              >
                <div className={`p-2 rounded-full border ${isHighlight ? "border-adv-gold bg-adv-gold/10" : "border-adv-border bg-adv-pine"}`}>
                  <MapPin className={`w-4 h-4 ${isHighlight ? "text-adv-gold" : "text-adv-ink-muted"}`} />
                </div>

                <div className="flex-1">
                  <h4 className={`text-sm font-semibold transition-colors duration-300 ${isHighlight ? "text-adv-gold" : "text-adv-ink"}`}>
                    {metric.label}
                  </h4>
                  <p className="text-xs text-adv-ink-muted tracking-wider mt-0.5">
                    {metric.description}
                  </p>
                </div>

                {isHighlight && (
                  <span className="absolute bottom-0 left-10 right-10 h-[2px] bg-adv-gold rounded-full" />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
