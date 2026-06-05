import { useRef } from "react";
import { ArrowRight, Compass, Navigation } from "lucide-react";
import { NATURE_CARDS } from "../data";

export default function WondersOfNature() {
  const containerRef = useRef(null);

  const scrollRight = () => {
    if (containerRef.current) {
      const scrollAmt = containerRef.current.clientWidth / 2;
      containerRef.current.scrollBy({ left: scrollAmt, behavior: "smooth" });
    }
  };

  return (
    <section id="wonders" className="relative py-24 bg-adv-dark px-6 md:px-12 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Header Block with Scroll Accent */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <h2 className="text-3xl md:text-5xl font-bold font-serif text-white tracking-wide leading-tight">
              The Wonders Of Nature
            </h2>
            <p className="text-sm text-white/50 font-normal tracking-wide mt-2">
              We seek to provide the authentic content for traveller around the world
            </p>
          </div>

          {/* Right Action Button with yellow background as in the image */}
          <button 
            onClick={scrollRight}
            className="flex items-center justify-center w-12 h-12 rounded-full bg-adv-gold hover:bg-adv-gold-light text-adv-dark shadow-[0_4px_14px_rgba(196,180,117,0.4)] transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer shrink-0"
            aria-label="Scroll Carousel"
          >
            <ArrowRight className="w-5 h-5 stroke-[2.5]" />
          </button>
        </div>

        {/* Carousel / Cards Track */}
        <div 
          ref={containerRef}
          className="flex gap-6 overflow-x-auto pb-6 scrollbar-none snap-x snap-mandatory"
          style={{ scrollbarWidth: "none" }}
        >
          {NATURE_CARDS.map((card) => (
            <div
              key={card.id}
              className="min-w-[280px] sm:min-w-[320px] md:min-w-[280px] lg:flex-1 snap-start group relative h-[450px] rounded-2xl overflow-hidden border border-white/5 bg-adv-card/30 transition-all duration-500 hover:-translate-y-2 hover:border-adv-gold/30"
            >
              {/* Image with overlay gradient */}
              <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-transparent opacity-80 z-10" />
                <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-transparent to-transparent opacity-50 z-10" />
                <img
                  src={card.imageUrl}
                  alt={card.name}
                  className="w-full h-full object-cover transition-transform duration-[1200ms] group-hover:scale-110 ease-out"
                />
              </div>

              {/* Tag top highlight */}
              <div className="absolute top-4 left-4 z-20 px-3 py-1 bg-black/40 backdrop-blur-md rounded-full border border-white/10 flex items-center gap-1.5">
                <Compass className="w-3.5 h-3.5 text-adv-gold animate-pulse" />
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#f3f4f6]">Destination</span>
              </div>

              {/* Footer text content styled exactly like the screenshot */}
              <div className="absolute bottom-0 left-0 w-full z-20 p-6 flex flex-col justify-end">
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-6 h-6 rounded-full bg-adv-gold/10 border border-adv-gold/30 flex items-center justify-center">
                    <Navigation className="w-3 h-3 text-adv-gold fill-adv-gold/10" />
                  </div>
                  <h3 className="text-lg font-semibold font-display text-white group-hover:text-adv-gold transition-colors duration-300">
                    {card.name}
                  </h3>
                </div>
                
                <p className="text-xs text-white/60 font-sans tracking-wide leading-relaxed mt-1">
                  {card.description}
                </p>

                {/* Micro accent block beneath yellow style line */}
                <div className="w-0 group-hover:w-full h-[2px] bg-adv-gold/40 mt-4 transition-all duration-500 rounded-full" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
