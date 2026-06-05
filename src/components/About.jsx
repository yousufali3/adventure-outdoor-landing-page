import { useState } from "react";
import { Trees, Leaf, Heart, Eye } from "lucide-react";

export default function About() {
  const [activeYear, setActiveYear] = useState("2026");

  const milestones = [
    {
      year: "2012",
      title: "The Vision Ignite",
      description: "Founded by mountain guides. We embarked on paths less traveled to find pristine places with a commitment to zero trace.",
      image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=600"
    },
    {
      year: "2017",
      title: "Ecological Stewardship",
      description: "Partnered with local forestry associations to plant our first 10,000 pine and cedar saplings across devastated ridge soils.",
      image: "https://images.unsplash.com/photo-1448375240586-882707db888b?q=80&w=600"
    },
    {
      year: "2021",
      title: "Zero-Carbon Expeditions",
      description: "Fully modernized our equipment logs. Every trek, shelter, and cooking stove became completely powered by carbon-neutral fuel and solar energy.",
      image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=600"
    },
    {
      year: "2026",
      title: "Eco-Traverse Frontiers",
      description: "Evolved to launch digital orientation hubs and global scientific micro-fellowships, enabling visitors to study species while enjoying quiet hills.",
      image: "https://images.unsplash.com/photo-1533105079780-92b9be482077?q=80&w=600"
    }
  ];

  const valueCards = [
    {
      icon: Trees,
      title: "100% Native Restoration",
      desc: "Every trail path is curated to prevent topsoil displacement and preserve delicate forest roots."
    },
    {
      icon: Leaf,
      title: "Zero-Waste Philosophy",
      desc: "We bring out more than we carry in. Our reusable packaging systems are completely biodegradable."
    },
    {
      icon: Heart,
      title: "Stewardship Fellowship",
      desc: "70% of resources are directed straight into compensating and supporting native land protective tribes."
    }
  ];

  const currentMilestone = milestones.find((m) => m.year === activeYear) || milestones[3];

  return (
    <div className="relative pt-32 pb-24 bg-adv-dark px-6 md:px-12 animate-fade-in" id="about-page">
      {/* Absolute Ambient Background Lights */}
      <div className="absolute top-[10%] left-[5%] w-[350px] h-[350px] bg-adv-gold/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[20%] right-[10%] w-[450px] h-[450px] bg-adv-gold/3 blur-[140px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* About Intro Header block */}
        <div className="max-w-3xl mb-20 text-left">
          <span className="text-xs font-mono uppercase tracking-[0.3em] text-adv-gold mb-3 block">
            OUR STORY & LEGACY
          </span>
          <h1 className="text-4xl md:text-6xl font-serif font-bold text-white tracking-wide leading-tight">
            Preserving pristine places for generation of seekers.
          </h1>
          <div className="w-24 h-[3px] bg-adv-gold rounded-full mt-6" />
        </div>

        {/* Value Cards Group */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
          {valueCards.map((val, idx) => {
            const IconComponent = val.icon;
            return (
              <div 
                key={idx} 
                className="bg-adv-card/40 border border-white/5 p-8 rounded-2xl relative transition-all duration-500 hover:border-adv-gold/30 hover:-translate-y-1"
              >
                <div className="w-12 h-12 rounded-xl bg-adv-gold/10 border border-adv-gold/30 flex items-center justify-center mb-6">
                  <IconComponent className="w-6 h-6 text-adv-gold" />
                </div>
                <h3 className="text-lg font-bold font-display text-white mb-2">{val.title}</h3>
                <p className="text-xs md:text-sm text-white/60 leading-relaxed font-sans">{val.desc}</p>
                {idx === 0 && (
                  <span className="absolute bottom-0 left-6 right-6 h-[2px] bg-adv-gold/40 rounded-full" />
                )}
              </div>
            );
          })}
        </div>

        {/* Interactive Timeline Layout */}
        <div className="p-8 md:p-12 rounded-3xl bg-adv-card/30 border border-white/5 relative mb-24 overflow-hidden">
          <div className="absolute top-0 right-0 p-8 text-[120px] font-bold font-display text-white/5 select-none leading-none pointer-events-none">
            {activeYear}
          </div>

          <h2 className="text-2xl md:text-4xl font-serif font-bold text-white mb-8 tracking-wide">
            Our Evolutionary Landmarks
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Selection Rails */}
            <div className="lg:col-span-3 flex flex-row lg:flex-col gap-3 lg:border-l border-white/10 pl-0 lg:pl-6 overflow-x-auto pb-4 lg:pb-0">
              {milestones.map((item) => {
                const isActive = activeYear === item.year;
                return (
                  <button
                    key={item.year}
                    onClick={() => setActiveYear(item.year)}
                    className={`px-5 py-3 rounded-xl font-display text-left font-bold text-sm tracking-widest uppercase transition-all duration-300 pointer-events-auto cursor-pointer shrink-0 ${
                      isActive
                        ? "text-adv-gold bg-adv-gold/10 border border-adv-gold/30"
                        : "text-white/40 border border-transparent hover:text-white/70"
                    }`}
                  >
                    🚀 {item.year}
                  </button>
                );
              })}
            </div>

            {/* Middle and Right: Featured Milepost description and visual preview */}
            <div className="lg:col-span-4 flex flex-col justify-center">
              <span className="text-xs font-mono uppercase tracking-widest text-adv-gold mb-1">
                Evolving Landmark
              </span>
              <h3 className="text-xl md:text-2xl font-bold font-display text-white mb-4">
                {currentMilestone.title}
              </h3>
              <p className="text-xs md:text-sm text-white/70 leading-relaxed font-sans">
                {currentMilestone.description}
              </p>
            </div>

            <div className="lg:col-span-5 h-[300px] overflow-hidden rounded-2xl border border-white/10 relative group">
              <img
                src={currentMilestone.image}
                alt={currentMilestone.title}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-80" />
            </div>
          </div>
        </div>

        {/* Guides / Stewards section */}
        <div className="text-center">
          <span className="text-xs font-mono uppercase tracking-[0.3em] text-adv-gold mb-2 block">
            COMPASS STEWARDS
          </span>
          <h2 className="text-3xl md:text-5xl font-bold font-serif text-white tracking-wide mb-12">
            Meet Our Wilderness Guides
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="group relative rounded-2xl overflow-hidden border border-white/5 bg-adv-card/30">
              <div className="aspect-[4/5] overflow-hidden relative">
                <img 
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=600" 
                  alt="Diana Vance" 
                  className="w-full h-full object-cover filter brightness-90 transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-adv-dark via-transparent to-transparent opacity-90" />
              </div>
              <div className="p-6 text-left absolute bottom-0 left-0 w-full">
                <span className="text-[10px] font-mono uppercase tracking-wider text-adv-gold">Alpine Pathfinder</span>
                <h4 className="text-lg font-bold font-display text-white mt-1">Diana Vance</h4>
                <p className="text-xs text-white/60 font-sans mt-2 italic">“The mountains speak when you cease your noise.”</p>
              </div>
            </div>

            <div className="group relative rounded-2xl overflow-hidden border border-white/5 bg-adv-card/30">
              <div className="aspect-[4/5] overflow-hidden relative">
                <img 
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=600" 
                  alt="Marcus Finch" 
                  className="w-full h-full object-cover filter brightness-90 transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-adv-dark via-transparent to-transparent opacity-90" />
              </div>
              <div className="p-6 text-left absolute bottom-0 left-0 w-full">
                <span className="text-[10px] font-mono uppercase tracking-wider text-adv-gold">Flora Analyst & Forest Keeper</span>
                <h4 className="text-lg font-bold font-display text-white mt-1">Marcus Finch</h4>
                <p className="text-xs text-white/60 font-sans mt-2 italic">“We must respect the moss bed as deeply as the rock summits.”</p>
              </div>
            </div>

            <div className="group relative rounded-2xl overflow-hidden border border-white/5 bg-adv-card/30">
              <div className="aspect-[4/5] overflow-hidden relative">
                <img 
                  src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=600" 
                  alt="Aris Thorne" 
                  className="w-full h-full object-cover filter brightness-90 transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-adv-dark via-transparent to-transparent opacity-90" />
              </div>
              <div className="p-6 text-left absolute bottom-0 left-0 w-full">
                <span className="text-[10px] font-mono uppercase tracking-wider text-adv-gold">Canyoneering Pioneer</span>
                <h4 className="text-lg font-bold font-display text-white mt-1">Aris Thorne</h4>
                <p className="text-xs text-white/60 font-sans mt-2 italic">“Within deep chasms resides the cleanest water and quietest sleep.”</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
