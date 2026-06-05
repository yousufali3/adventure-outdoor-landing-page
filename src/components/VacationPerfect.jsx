import { COLLAGE_IMAGES } from "../data";

export default function VacationPerfect() {
  return (
    <section id="vacation" className="relative py-24 bg-adv-dark px-6 md:px-12 overflow-hidden">
      {/* Background soft ambient glows */}
      <div className="absolute top-1/4 right-0 w-[400px] h-[400px] bg-adv-gold/3 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left Side: Editorial Image Collage Grid */}
        <div className="lg:col-span-7 grid grid-cols-2 gap-4">
          {/* Column 1 of grid */}
          <div className="space-y-4 flex flex-col justify-start">
            {/* Top Left mountain view */}
            <div className="overflow-hidden rounded-2xl border border-white/5 shadow-2xl group relative">
              <img
                src={COLLAGE_IMAGES[0]}
                alt="Mountain valley scenery"
                className="w-full h-64 md:h-80 object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
            </div>

            {/* Bottom Left winding road */}
            <div className="overflow-hidden rounded-2xl border border-white/5 shadow-2xl group relative">
              <img
                src={COLLAGE_IMAGES[2]}
                alt="Winding pass road"
                className="w-full h-44 md:h-52 object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
            </div>
          </div>

          {/* Column 2 of grid (staggered slightly downwards for high-fashion editorial rhythm) */}
          <div className="space-y-4 flex flex-col justify-start lg:translate-y-8">
            {/* Top Right pine tall forest canyon */}
            <div className="overflow-hidden rounded-2xl border border-white/5 shadow-2xl group relative">
              <img
                src={COLLAGE_IMAGES[1]}
                alt="Pine pathway"
                className="w-full h-56 md:h-64 object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
            </div>

            {/* Bottom Right cave hiker with light beam */}
            <div className="overflow-hidden rounded-2xl border border-white/5 shadow-2xl group relative">
              <img
                src={COLLAGE_IMAGES[3]}
                alt="Cave waterfall cave"
                className="w-full h-64 md:h-80 object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Right Side: Copy block & Button styled exactly like the screenshot */}
        <div className="lg:col-span-5 flex flex-col justify-center">
          <div className="relative mb-6">
            <h2 className="text-3xl md:text-5xl font-bold font-serif text-white tracking-wide leading-tight">
              Here’s makes a vacation perfect for you!
            </h2>
            
            {/* Sleek yellow horizontal line element from card */}
            <div className="w-24 h-[3px] bg-adv-gold rounded-full mt-4" />
          </div>

          <p className="text-sm md:text-base text-white/70 leading-relaxed font-sans mb-8">
            Whether you're planning a family vacation with your pet, a relaxing weekend getaway, 
            or an adventurous excursion, vacation rentals are ideal for trips of all types. 
            You can find everything from charming mountain cabins and lakeside lodges to breathtaking.
          </p>

          <div>
            <button className="px-8 py-3 rounded-full bg-adv-gold hover:bg-adv-gold-light text-adv-dark font-display font-semibold text-sm tracking-widest uppercase transition-all duration-300 shadow-[0_4px_20px_rgba(196,180,117,0.3)] hover:shadow-[0_8px_30px_rgba(196,180,117,0.5)] transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer">
              Book Now
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
