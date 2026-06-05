import { useState } from "react";
import { EXPLORE_HOTSPOTS } from "../data";

export default function ExploreNature() {
  const [activeHotspot, setActiveHotspot] = useState("hotspot-1");

  return (
    <section id="explore" className="relative py-24 bg-adv-sky/40 px-6 md:px-12 overflow-hidden">
      <div className="absolute inset-0 z-0 opacity-30">
        <img
          src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=2071"
          alt=""
          className="w-full h-full object-cover"
          aria-hidden
        />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="mb-16">
          <h2 className="text-3xl md:text-5xl font-bold font-serif text-adv-ink tracking-wide">
            Explore The Nature With Us
          </h2>
          <div className="w-44 h-[3px] bg-adv-gold rounded-full mt-3" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center min-h-[500px]">
          <div className="lg:col-span-5 space-y-6">
            {EXPLORE_HOTSPOTS.map((hotspot) => {
              const isActive = activeHotspot === hotspot.id;
              return (
                <div
                  key={hotspot.id}
                  onClick={() => setActiveHotspot(hotspot.id)}
                  className={`p-5 rounded-xl border transition-all duration-500 cursor-pointer text-left relative ${
                    isActive
                      ? "bg-adv-card border-adv-gold/40 shadow-lg translate-x-2"
                      : "bg-white/70 border-adv-border hover:border-adv-gold/30 hover:shadow-md"
                  }`}
                >
                  <p className="text-sm text-adv-ink leading-relaxed font-sans">
                    {hotspot.title}
                  </p>

                  {isActive && (
                    <div className="absolute left-0 top-4 bottom-4 w-[3px] bg-adv-gold rounded-full" />
                  )}
                </div>
              );
            })}
          </div>

          <div className="lg:col-span-7 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-lg aspect-[4/3] rounded-2xl overflow-hidden border-2 border-adv-gold/30 shadow-xl group bg-adv-card">
              <img
                src="https://images.unsplash.com/photo-1448375240586-882707db888b?q=80&w=1200"
                alt="Framed Jungle"
                className="w-full h-full object-cover transition-transform duration-[2000ms] group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-adv-gold/5 mix-blend-multiply" />

              <svg className="absolute inset-0 w-full h-full z-10 pointer-events-none">
                <path
                  d="M 0,100 L 150,100 L 220,100"
                  stroke="rgba(45, 106, 79, 0.5)"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                  fill="none"
                />
              </svg>

              {EXPLORE_HOTSPOTS.map((hotspot) => {
                const isActive = activeHotspot === hotspot.id;
                return (
                  <button
                    key={hotspot.id}
                    onClick={() => setActiveHotspot(hotspot.id)}
                    className="absolute z-20 group/pin -translate-x-1/2 -translate-y-1/2 transition-transform duration-300 hover:scale-125 cursor-pointer"
                    style={{ left: `${hotspot.x}%`, top: `${hotspot.y}%` }}
                    aria-label="Hotspot pointer"
                  >
                    <span
                      className={`absolute -inset-4 rounded-full transition-all duration-500 ${
                        isActive
                          ? "bg-adv-gold/25 animate-ping"
                          : "bg-adv-gold/10 opacity-0 group-hover/pin:opacity-100"
                      }`}
                    />

                    <div
                      className={`relative w-4 h-4 rounded-full border-2 transition-all duration-300 ${
                        isActive
                          ? "bg-white border-adv-gold scale-125 shadow-md"
                          : "bg-white/90 border-adv-gold/60"
                      }`}
                    />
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
