import { useState, useEffect } from "react";
import { MapPin } from "lucide-react";
import { HERO_SLIDES } from "../data";

export default function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);

  // Auto-play slides every 8 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 8000);
    return () => clearInterval(timer);
  }, []);

  const currentSlide = HERO_SLIDES[activeIndex];

  return (
    <section id="hero" className="relative min-h-screen flex flex-col justify-between pt-24 pb-8 overflow-hidden bg-adv-dark">
      {/* Background Image Container */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-adv-dark/40 via-transparent to-adv-dark z-10" />
        <div className="absolute inset-0 bg-gradient-to-r from-adv-dark/50 via-transparent to-adv-dark/50 z-10" />
        <img
          src={currentSlide.bgImage}
          alt="Adventure Background"
          className="w-full h-full object-cover transition-all duration-[1500ms] ease-out transform scale-105 select-none"
        />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 flex-1 flex flex-col justify-center">
        <div className="grid grid-cols-12 items-center gap-4 w-full">
          {/* Vertical Index Indicators on Left */}
          <div className="col-span-1 flex flex-col items-center gap-4 py-8">
            <span className="text-xs font-mono tracking-widest text-white/40 uppercase mb-2">01</span>
            
            {/* The Vertical Line with Slider Accent */}
            <div className="relative h-44 w-[2px] bg-white/10 rounded-full flex flex-col justify-between items-center py-2">
              <div 
                className="absolute w-[4px] h-10 bg-adv-gold rounded-full transition-all duration-700 ease-in-out" 
                style={{ top: `${(activeIndex / (HERO_SLIDES.length - 1)) * 80}%` }}
              />
              {HERO_SLIDES.map((slide, index) => (
                <button
                  key={slide.id}
                  onClick={() => setActiveIndex(index)}
                  className={`relative w-2 h-2 rounded-full transition-all duration-300 ${
                    activeIndex === index ? "bg-adv-gold scale-125" : "bg-white/30 hover:bg-white"
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>

            <span className="text-xs font-mono tracking-widest text-white/40 uppercase mt-2">04</span>
          </div>

          {/* Centered Massive Visual Copy */}
          <div className="col-span-11 flex flex-col items-center justify-center text-center w-full px-4 sm:px-6 md:px-8 overflow-hidden">
            {/* Slide title */}
            <div className="relative w-full py-2 flex items-center justify-center max-w-full">
              <h1 
                className="text-5xl sm:text-7xl md:text-[9.5vw] lg:text-[10vw] xl:text-[11rem] font-bold font-display tracking-[0.03em] md:tracking-[0.05em] leading-none select-none text-transparent bg-clip-text bg-gradient-to-b from-white via-white to-white/30 transition-all duration-1000 ease-out transform translate-z-0 text-center w-full max-w-full px-4"
                style={{ textShadow: "0 8px 32px rgba(0,0,0,0.6)" }}
              >
                {currentSlide.title}
              </h1>
            </div>

            {/* Subtitle */}
            <p className="mt-4 md:mt-6 text-sm md:text-lg text-white/90 font-medium tracking-widest uppercase py-1 px-4 rounded-full border border-white/10 bg-black/10 backdrop-blur-sm max-w-xl transition-all duration-700 delay-300">
              {currentSlide.tagline}
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Highlights Row */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 mt-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pb-4">
          {currentSlide.metrics.map((metric, index) => {
            const isHighlight = index === 0;
            return (
              <div
                key={index}
                className={`relative flex items-start gap-3 p-5 rounded-xl transition-all duration-500 bg-black/30 backdrop-blur-md border ${
                  isHighlight 
                    ? "border-adv-gold/30 ring-1 ring-adv-gold/10" 
                    : "border-white/5"
                }`}
              >
                {/* Visual marker pin */}
                <div className={`p-2 rounded-full border ${isHighlight ? "border-adv-gold bg-adv-gold/10" : "border-white/15 bg-white/5"}`}>
                  <MapPin className={`w-4 h-4 ${isHighlight ? "text-adv-gold" : "text-white/60"}`} />
                </div>

                <div className="flex-1">
                  <h4 className={`text-sm font-semibold transition-colors duration-300 ${isHighlight ? "text-adv-gold" : "text-white/90"}`}>
                    {metric.label}
                  </h4>
                  <p className="text-xs text-white/50 tracking-wider mt-0.5">
                    {metric.description}
                  </p>
                </div>

                {/* Highlight indicators */}
                {isHighlight && (
                  <span className="absolute bottom-0 left-10 right-10 h-[2px] bg-adv-gold shadow-[0_0_8px_rgba(196,180,117,0.8)]" />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
