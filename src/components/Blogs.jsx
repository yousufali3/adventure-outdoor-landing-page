import { useState } from "react";
import { BookOpen, Calendar, User, Clock, Tag, X, Compass, CheckCircle } from "lucide-react";

export default function Blogs() {
  const [selectedPost, setSelectedPost] = useState(null);
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = ["All", "Summit Logs", "Wilderness", "Survival Gears", "Eco Living"];

  const posts = [
    {
      id: "post-1",
      category: "Summit Logs",
      title: "Solitude on Red Mountain Peaks",
      sub: "Breathtaking heights during the midnight solstice trail.",
      excerpt: "The wind stopped howling around 3 AM. Standing alone at 4,000 feet, surrounded by nothing but ancient slate and frozen peaks, you realize what real quietness feels like...",
      content: `The wind stopped howling around 3 AM. Standing alone at 4,000 feet, surrounded by nothing but ancient slate and frozen peaks, you realize what real quietness feels like.

Our ascent began at 7:00 PM under the amber glow of the midnight solstice. Most mountaineers warn against late climbing, but the weather window was too narrow to pass. Anchoring our carbon-fiber poles into loose shale, we reached the ridge line as the clouds parted to reveal a pristine twilight.

**Key Landmarks Observed:**
* The Gilded Archway (mile 4.2)
* Frozen Valley Crevice (mile 5.6)
* The Obsidian Peak Crown (summit)

We stayed at the peak for exactly twenty minutes, drinking black ginger tea and logging the local barometric air measurements. For anyone preparing for the Red Mountain ascent, we recommend carrying reinforced micro-spikes and double-insulated windbreakers. Always protect the fragile moss clusters along the stone flats. Leave nothing but soft boot prints.`,
      date: "May 24, 2026",
      author: "Diana Vance",
      readTime: "6 min read",
      image: "https://images.unsplash.com/photo-1549880338-65ddcdfd017b?q=80&w=800",
      gears: ["Polar Spikes", "Solid Fuel Kettle", "Thermal Beacon"],
      difficulty: "Advanced"
    },
    {
      id: "post-2",
      category: "Wilderness",
      title: "Into the Heart of Ghump Canopy Forest",
      sub: "Documenting rare pine ferns and high orchids.",
      excerpt: "Dense canopies block out the noon sun completely, creating an eye-safe environment rich with unique species. Finding deep waterfalls was our first surprise...",
      content: `Dense canopies block out the noon sun completely, creating an eye-safe environment rich with unique species. Entering Ghump Forest feels like walking under a living gothic vault.

Our primary goal was monitoring the vegetative recovery after last season's high meltwaters. What we found was an organic explosion: over fifteen rare moss varieties thriving on centuries-old pine bark.

**Trekking Guidelines:**
* Stick to the raised wooden planks to protect saplings.
* Do not harvest wild flora or disturb bird nests.
* Carry ultrasonic insect deterrents.

Near the southern fork of the forest stream, we logged three majestic waterfalls hidden behind heavy moss-veils. The air there is incredibly rich with moisture and negative ions—a natural medicine for tired lungs.`,
      date: "April 18, 2026",
      author: "Marcus Finch",
      readTime: "8 min read",
      image: "https://images.unsplash.com/photo-1448375240586-882707db888b?q=80&w=800",
      gears: ["Raised Gaiters", "Forestry Fieldbooks", "Solar Charger"],
      difficulty: "Moderate"
    },
    {
      id: "post-3",
      category: "Survival Gears",
      title: "Packing Pure: The High-Altitude Checklist",
      sub: "Optimizing pack weight without sacrificing safety.",
      excerpt: "Your backpack shouldn't feel like a punishment. We breakdown modern carbon-frame items that decrease carriage volume significantly...",
      content: `Your backpack shouldn't feel like a punishment. We breakdown modern carbon-frame items that decrease carriage volume significantly.

A heavier pack increases fatigue tenfold on steep gradients. By switching to double-walled titanium camp cookware and ultralight silnylon tarp shelters, you can comfortably drop your base weight down to just 9 pounds.

**The Golden Trio of Packing:**
1. **The Core Shelter:** Avoid heavy fiberglass poles. Prefer structural carbon trekking poles that double as tent support.
2. **Thermal Focus:** Down bags with premium hydrophobic coating are worth every ounce. Keep them inside compressed dry-sacks.
3. **Emergency Navigation:** Never trust battery-powered devices solely. Always secure a dry-boxed analog military compass.`,
      date: "March 10, 2026",
      author: "Marcus Finch",
      readTime: "4 min read",
      image: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=800",
      gears: ["Titanium Stove Set", "Silnylon Shelter", "Suunto Compass"],
      difficulty: "All Levels"
    },
    {
      id: "post-4",
      category: "Eco Living",
      title: "The Quiet Paths: Zero-Trace Travel Manual",
      sub: "Essential ethos for preserving fragile environments.",
      excerpt: "How to prepare foods, manage compost, and select camp locations that respect natural wildlife flows. A complete manual...",
      content: `Eco-conservation is not a set of boring rules; it is a profound silent conversation between the wanderer and the raw earth.

As wilderness travel surges, popular passes are enduring severe topsoil erosion. By adopting simple shifts in our camp setup, we can reverse human footprint impacts dramatically.

**Primary Commitments:**
* Set up temporary stoves on rock benches or barren areas rather than grass.
* Use only ecological bio-soaps for cleaning, dumping gray water at least 200 feet away from lakes.
* Minimize campfires entirely—rely instead on small, light-contained gas burners.

When we preserve the soil, we allow the wildlife routes to remain active and uninterrupted. Let's make every journey a restorative act instead of a consuming one.`,
      date: "Feb 15, 2026",
      author: "Aris Thorne",
      readTime: "5 min read",
      image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=800",
      gears: ["Bio-Safe Soap", "Wastewater Filter Bag", "Pocket Cooker"],
      difficulty: "All Levels"
    }
  ];

  const filteredPosts = activeCategory === "All" 
    ? posts 
    : posts.filter(p => p.category === activeCategory);

  return (
    <div className="relative pt-32 pb-24 bg-adv-muted px-6 md:px-12 animate-fade-in" id="blogs-page">
      {/* Background Soft Glows */}
      <div className="absolute top-[20%] right-[5%] w-[400px] h-[400px] bg-adv-sky/50 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[10%] left-[5%] w-[350px] h-[350px] bg-adv-pine/50 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Intro Block */}
        <div className="max-w-3xl mb-16 text-left">
          <span className="text-xs font-mono uppercase tracking-[0.3em] text-adv-gold mb-3 block">
            THE ADV CHRONICLES
          </span>
          <h1 className="text-4xl md:text-6xl font-serif font-bold text-adv-ink tracking-wide">
            Travel Journals & Field Logbooks
          </h1>
          <p className="text-sm text-adv-ink-muted mt-4 leading-relaxed font-sans">
            Real diary drafts, scientific logs, and packing guidelines written in the field by our active trail stewards.
          </p>
          <div className="w-24 h-[3px] bg-adv-gold rounded-full mt-6" />
        </div>

        {/* Categories Navbar Slider Layout */}
        <div className="flex gap-2 border-b border-adv-border pb-4 mb-12 overflow-x-auto">
          {categories.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 rounded-full text-xs font-medium tracking-wider uppercase transition-all duration-300 shrink-0 pointer-events-auto cursor-pointer ${
                  isActive
                    ? "bg-adv-gold text-white font-bold shadow-md"
                    : "text-adv-ink-muted hover:text-adv-ink bg-adv-muted border border-adv-border"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Travelogues list and cards layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredPosts.map((post) => (
            <div
              key={post.id}
              onClick={() => setSelectedPost(post)}
              className="group bg-adv-card border border-adv-border rounded-2xl overflow-hidden cursor-pointer transition-all duration-500 hover:border-adv-gold/40 hover:-translate-y-1.5 hover:shadow-lg flex flex-col justify-between shadow-sm"
            >
              {/* Card visual wrapper */}
              <div className="relative aspect-[16/10] overflow-hidden">
                {/* Category Pin */}
                <div className="absolute top-4 left-4 z-20 px-3 py-1 rounded-full bg-white/95 backdrop-blur-md border border-adv-border text-[9px] font-mono uppercase tracking-widest text-adv-gold shadow-sm">
                  {post.category}
                </div>
                
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
                />
                
                {/* Visual black shade overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-80" />
              </div>

              {/* Text info block */}
              <div className="p-6 md:p-8 flex-1 flex flex-col justify-between">
                <div>
                  {/* Author, Date Meta */}
                  <div className="flex items-center gap-4 text-[11px] text-adv-ink-muted font-mono mb-3">
                    <span className="flex items-center gap-1">
                      <User className="w-3 h-3 text-adv-gold" /> {post.author}
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" /> {post.date}
                    </span>
                  </div>

                  <h3 className="text-xl md:text-2xl font-bold font-display text-adv-ink group-hover:text-adv-gold transition-colors duration-300">
                    {post.title}
                  </h3>
                  <p className="text-xs font-mono text-adv-gold/80 mt-1 uppercase tracking-wider">{post.sub}</p>
                  
                  <p className="text-xs md:text-sm text-adv-ink-muted mt-4 leading-relaxed font-sans line-clamp-3">
                    {post.excerpt}
                  </p>
                </div>

                <div className="flex items-center justify-between text-xs font-mono mt-6 pt-4 border-t border-adv-border text-adv-ink-muted/70">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" /> {post.readTime}
                  </span>
                  <span className="text-adv-gold group-hover:translate-x-1 transition-transform duration-300 inline-flex items-center gap-1">
                    READ LOG <BookOpen className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty state when post filter has no reports */}
        {filteredPosts.length === 0 && (
          <div className="text-center py-20 bg-adv-muted rounded-2xl border border-adv-border">
            <Compass className="w-12 h-12 text-adv-ink-muted/40 mx-auto animate-spin-slow mb-4" />
            <p className="text-sm font-sans text-adv-ink-muted">
              No fieldlogs currently checked in this category. We are drafting them.
            </p>
          </div>
        )}
      </div>

      {/* EXPANDED FULL READER DIAL MODAL */}
      {selectedPost && (
        <div 
          onClick={() => setSelectedPost(null)}
          className="fixed inset-0 z-[100] bg-adv-ink/40 backdrop-blur-xl animate-fade-in overflow-y-auto p-4 md:p-8 flex justify-center items-start cursor-pointer"
        >
          <div 
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl bg-adv-card border border-adv-border rounded-3xl overflow-hidden shadow-2xl my-4 md:my-8 cursor-default"
          >
            
            {/* Header image cover with close switch button */}
            <div className="relative h-[256px] md:h-[320px] w-full">
              <img
                src={selectedPost.image}
                alt={selectedPost.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-adv-card via-transparent to-black/20" />

              {/* Float category */}
              <span className="absolute top-6 left-6 px-4 py-1.5 rounded-full bg-adv-gold text-white font-mono text-[10px] font-extrabold uppercase tracking-widest">
                {selectedPost.category}
              </span>

              {/* Floating Close Button */}
              <button
                onClick={() => setSelectedPost(null)}
                className="absolute top-6 right-6 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-adv-ink flex items-center justify-center border border-adv-border shadow-md transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer z-20"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Read block content */}
            <div className="p-6 md:p-10">
              {/* Meta information row */}
              <div className="flex flex-wrap items-center gap-6 text-[11px] text-adv-ink-muted font-mono mb-4 border-b border-adv-border pb-4">
                <span className="flex items-center gap-1.5"><User className="w-3.5 h-3.5 text-adv-gold" /> Written by {selectedPost.author}</span>
                <span>•</span>
                <span className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5" /> {selectedPost.date}</span>
                <span>•</span>
                <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" /> {selectedPost.readTime}</span>
              </div>

              {/* Title headings */}
              <h1 className="text-2xl md:text-4xl font-serif font-bold text-adv-ink tracking-wide leading-tight mb-2">
                {selectedPost.title}
              </h1>
              <span className="text-xs font-mono text-adv-gold uppercase tracking-widest block mb-6">
                🌍 EXPEDITION DIFFICULTY: <b className="text-adv-gold bg-adv-gold/10 px-2 py-0.5 rounded ml-1">{selectedPost.difficulty}</b>
              </span>

              {/* Prose markdown-like paragraph text */}
              <div className="prose text-adv-ink/80 text-sm md:text-base leading-relaxed font-sans space-y-6 max-h-[350px] overflow-y-auto pr-2 scrollbar-none">
                {selectedPost.content.split("\n\n").map((para, i) => {
                  // check if it is lines or normal paragraph
                  if (para.startsWith("**") || para.startsWith("*")) {
                    return (
                      <div key={i} className="bg-adv-muted p-5 rounded-xl border border-adv-border my-4">
                        {para.split("\n").map((line, li) => {
                          const cleanLine = line.replace(/\*/g, "").trim();
                          return (
                            <p key={li} className="flex items-start gap-2 text-xs md:text-sm font-sans text-adv-ink-muted py-0.5">
                              <CheckCircle className="w-4 h-4 text-adv-gold shrink-0 mt-0.5" />
                              {cleanLine}
                            </p>
                          );
                        })}
                      </div>
                    );
                  }
                  return <p key={i}>{para}</p>;
                })}
              </div>

              {/* Recommended Gear Pack row */}
              <div className="mt-8 pt-6 border-t border-adv-border">
                <span className="text-[10px] font-mono text-adv-ink-muted/70 uppercase tracking-widest block mb-3">RECOMMENDED FIELD PACK</span>
                <div className="flex flex-wrap gap-2">
                  {selectedPost.gears.map((g, idx) => (
                    <span 
                      key={idx} 
                      className="px-3 py-1 rounded bg-adv-muted border border-adv-border text-xs text-adv-ink font-mono flex items-center gap-1.5"
                    >
                      <Tag className="w-3 h-3 text-adv-gold" /> {g}
                    </span>
                  ))}
                </div>
              </div>

              {/* Close Button at bottom of modal */}
              <div className="mt-8 pt-6 border-t border-adv-border flex justify-end">
                <button
                  onClick={() => setSelectedPost(null)}
                  className="px-6 py-2.5 rounded-full bg-adv-muted hover:bg-adv-pine border border-adv-border text-adv-ink font-mono text-xs tracking-wider uppercase transition cursor-pointer flex items-center gap-2"
                >
                  <X className="w-4 h-4" /> Close Journal Log
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
