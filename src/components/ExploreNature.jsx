import { useState } from "react";
import { EXPLORE_HOTSPOTS } from "../data";

export default function ExploreNature() {
  const [activeHotspot, setActiveHotspot] = useState("hotspot-1");

  return (
    <section id="explore" className="relative py-24 bg-adv-dark px-6 md:px-12 overflow-hidden">
      {/* Background dark forest overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-t from-adv-dark via-adv-dark/80 to-adv-dark z-10" />
        <img
          src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=2071"
          alt="Forest backdrop"
          className="w-full h-full object-cover opacity-20 filter grayscale contrast-125 select-none"
        />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Title */}
        <div className="mb-16">
          <h2 className="text-3xl md:text-5xl font-bold font-serif text-white tracking-wide">
            Explore The Nature With Us
          </h2>
          <div className="w-44 h-[3px] bg-adv-gold rounded-full mt-3" />
        </div>

        {/* Interactive Interactive Workspace Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center min-h-[500px]">
          {/* Left Side: Captions */}
          <div className="lg:col-span-5 space-y-6">
            {EXPLORE_HOTSPOTS.map((hotspot) => {
              const isActive = activeHotspot === hotspot.id;
              return (
                <div
                  key={hotspot.id}
                  onClick={() => setActiveHotspot(hotspot.id)}
                  className={`p-5 rounded-xl border transition-all duration-500 cursor-pointer text-left relative ${
                    isActive
                      ? "bg-black/60 border-adv-gold/40 shadow-[0_4px_25px_rgba(196,180,117,0.15)] translate-x-2"
                      : "bg-black/35 border-white/5 hover:border-white/10 hover:bg-black/45"
                  }`}
                >
                  <p className="text-sm text-white/90 leading-relaxed font-sans">
                    {hotspot.title}
                  </p>

                  {/* Left slide active indicator glow */}
                  {isActive && (
                    <div className="absolute left-0 top-4 bottom-4 w-[3px] bg-adv-gold rounded-full" />
                  )}
                </div>
              );
            })}
          </div>

          {/* Right Side: Map region with glowing frame & absolute hotspots */}
          <div className="lg:col-span-7 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-lg aspect-[4/3] rounded-2xl overflow-hidden border-2 border-adv-gold/35 shadow-[0_0_40px_rgba(196,180,117,0.15)] group">
              
              {/* Actual framed view of nature */}
              <img
                src="https://images.unsplash.com/photo-1448375240586-882707db888b?q=80&w=1200"
                alt="Framed Jungle"
                className="w-full h-full object-cover transition-transform duration-[2000ms] group-hover:scale-105"
              />

              {/* Tint overlay */}
              <div className="absolute inset-0 bg-adv-pine/20 mix-blend-color-burn" />

              {/* Dynamic Connecting SVG Lines (responsive drawing) */}
              <svg className="absolute inset-0 w-full h-full z-10 pointer-events-none">
                {/* Hotspot 1 connecting line (draws dynamically when active or visible) */}
                <path
                  d="M 0,100 L 150,100 L 220,100"
                  stroke="rgba(196, 180, 117, 0.4)"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                  fill="none"
                  className="transition-all duration-500"
                />
              </svg>

              {/* Hotspots inside the frame container */}
              {EXPLORE_HOTSPOTS.map((hotspot) => {
                const isActive = activeHotspot === hotspot.id;
                return (
                  <button
                    key={hotspot.id}
                    onClick={() => setActiveHotspot(hotspot.id)}
                    className="absolute z-20 group/pin -translate-x-1/2 -translate-y-1/2 transition-transform duration-300 hover:scale-125 cursor-pointer"
                    style={{ left: `${hotspot.x}%`, top: `${hotspot.y}%` }}
                    aria-label={`Hotspot pointer`}
                  >
                    {/* Ring glow */}
                    <span className={`absolute -inset-4 rounded-full transition-all duration-500 ${
                      isActive 
                        ? "bg-adv-gold/20 animate-ping" 
                        : "bg-white/5 opacity-0 group-hover/pin:opacity-100"
                    }`} />

                    {/* Concentric Circle dot styled exactly like image */}
                    <div className={`relative w-4 h-4 rounded-full border-2 transition-all duration-300 ${
                      isActive 
                        ? "bg-white border-adv-gold scale-125 shadow-[0_0_12px_rgba(255,255,255,1)]" 
                        : "bg-white/60 border-white/95"
                    }`} />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
