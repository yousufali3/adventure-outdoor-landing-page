import { useState } from "react";
import { Trees, Leaf, Heart } from "lucide-react";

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
      <div className="absolute top-[10%] left-[5%] w-[350px] h-[350px] bg-adv-pine blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[20%] right-[10%] w-[450px] h-[450px] bg-adv-sky/60 blur-[140px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        <div className="max-w-3xl mb-20 text-left">
          <span className="text-xs font-mono uppercase tracking-[0.3em] text-adv-gold mb-3 block">
            OUR STORY & LEGACY
          </span>
          <h1 className="text-4xl md:text-6xl font-serif font-bold text-adv-ink tracking-wide leading-tight">
            Preserving pristine places for generation of seekers.
          </h1>
          <div className="w-24 h-[3px] bg-adv-gold rounded-full mt-6" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
          {valueCards.map((val, idx) => {
            const IconComponent = val.icon;
            return (
              <div
                key={idx}
                className="bg-adv-card border border-adv-border p-8 rounded-2xl shadow-sm relative transition-all duration-500 hover:border-adv-gold/40 hover:-translate-y-1 hover:shadow-md"
              >
                <div className="w-12 h-12 rounded-xl bg-adv-gold/10 border border-adv-gold/30 flex items-center justify-center mb-6">
                  <IconComponent className="w-6 h-6 text-adv-gold" />
                </div>
                <h3 className="text-lg font-bold font-display text-adv-ink mb-2">{val.title}</h3>
                <p className="text-xs md:text-sm text-adv-ink-muted leading-relaxed font-sans">{val.desc}</p>
                {idx === 0 && (
                  <span className="absolute bottom-0 left-6 right-6 h-[2px] bg-adv-gold/40 rounded-full" />
                )}
              </div>
            );
          })}
        </div>

        <div className="p-8 md:p-12 rounded-3xl bg-adv-card border border-adv-border shadow-sm relative mb-24 overflow-hidden">
          <div className="absolute top-0 right-0 p-8 text-[120px] font-bold font-display text-adv-ink/5 select-none leading-none pointer-events-none">
            {activeYear}
          </div>

          <h2 className="text-2xl md:text-4xl font-serif font-bold text-adv-ink mb-8 tracking-wide">
            Our Evolutionary Landmarks
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-3 flex flex-row lg:flex-col gap-3 lg:border-l border-adv-border pl-0 lg:pl-6 overflow-x-auto pb-4 lg:pb-0">
              {milestones.map((item) => {
                const isActive = activeYear === item.year;
                return (
                  <button
                    key={item.year}
                    onClick={() => setActiveYear(item.year)}
                    className={`px-5 py-3 rounded-xl font-display text-left font-bold text-sm tracking-widest uppercase transition-all duration-300 cursor-pointer shrink-0 ${
                      isActive
                        ? "text-adv-gold bg-adv-gold/10 border border-adv-gold/30"
                        : "text-adv-ink-muted border border-transparent hover:text-adv-ink hover:bg-adv-muted"
                    }`}
                  >
                    {item.year}
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-4 flex flex-col justify-center">
              <span className="text-xs font-mono uppercase tracking-widest text-adv-gold mb-1">
                Evolving Landmark
              </span>
              <h3 className="text-xl md:text-2xl font-bold font-display text-adv-ink mb-4">
                {currentMilestone.title}
              </h3>
              <p className="text-xs md:text-sm text-adv-ink-muted leading-relaxed font-sans">
                {currentMilestone.description}
              </p>
            </div>

            <div className="lg:col-span-5 h-[300px] overflow-hidden rounded-2xl border border-adv-border relative group shadow-md">
              <img
                src={currentMilestone.image}
                alt={currentMilestone.title}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-adv-ink/40 via-transparent to-transparent" />
            </div>
          </div>
        </div>

        <div className="text-center">
          <span className="text-xs font-mono uppercase tracking-[0.3em] text-adv-gold mb-2 block">
            COMPASS STEWARDS
          </span>
          <h2 className="text-3xl md:text-5xl font-bold font-serif text-adv-ink tracking-wide mb-12">
            Meet Our Wilderness Guides
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "Diana Vance", role: "Alpine Pathfinder", quote: "The mountains speak when you cease your noise.", img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=600" },
              { name: "Marcus Finch", role: "Flora Analyst & Forest Keeper", quote: "We must respect the moss bed as deeply as the rock summits.", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=600" },
              { name: "Aris Thorne", role: "Canyoneering Pioneer", quote: "Within deep chasms resides the cleanest water and quietest sleep.", img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=600" },
            ].map((guide) => (
              <div key={guide.name} className="group relative rounded-2xl overflow-hidden border border-adv-border bg-adv-card shadow-md">
                <div className="aspect-[4/5] overflow-hidden relative">
                  <img
                    src={guide.img}
                    alt={guide.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-adv-ink/85 via-adv-ink/20 to-transparent" />
                </div>
                <div className="p-6 text-left absolute bottom-0 left-0 w-full">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-adv-amber-light">{guide.role}</span>
                  <h4 className="text-lg font-bold font-display text-white mt-1">{guide.name}</h4>
                  <p className="text-xs text-white/75 font-sans mt-2 italic">"{guide.quote}"</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
