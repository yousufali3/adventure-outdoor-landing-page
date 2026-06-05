import { COLLAGE_IMAGES } from "../data";

export default function VacationPerfect() {
  return (
    <section id="vacation" className="relative py-24 bg-adv-muted px-6 md:px-12 overflow-hidden">
      <div className="absolute top-1/4 right-0 w-[400px] h-[400px] bg-adv-sky/80 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        <div className="lg:col-span-7 grid grid-cols-2 gap-4">
          <div className="space-y-4 flex flex-col justify-start">
            <div className="overflow-hidden rounded-2xl border border-adv-border shadow-lg group relative bg-adv-card">
              <img
                src={COLLAGE_IMAGES[0]}
                alt="Mountain valley scenery"
                className="w-full h-64 md:h-80 object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>

            <div className="overflow-hidden rounded-2xl border border-adv-border shadow-lg group relative bg-adv-card">
              <img
                src={COLLAGE_IMAGES[2]}
                alt="Winding pass road"
                className="w-full h-44 md:h-52 object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
          </div>

          <div className="space-y-4 flex flex-col justify-start lg:translate-y-8">
            <div className="overflow-hidden rounded-2xl border border-adv-border shadow-lg group relative bg-adv-card">
              <img
                src={COLLAGE_IMAGES[1]}
                alt="Pine pathway"
                className="w-full h-56 md:h-64 object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>

            <div className="overflow-hidden rounded-2xl border border-adv-border shadow-lg group relative bg-adv-card">
              <img
                src={COLLAGE_IMAGES[3]}
                alt="Cave waterfall cave"
                className="w-full h-64 md:h-80 object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 flex flex-col justify-center">
          <div className="relative mb-6">
            <h2 className="text-3xl md:text-5xl font-bold font-serif text-adv-ink tracking-wide leading-tight">
              Here’s makes a vacation perfect for you!
            </h2>

            <div className="w-24 h-[3px] bg-adv-gold rounded-full mt-4" />
          </div>

          <p className="text-sm md:text-base text-adv-ink-muted leading-relaxed font-sans mb-8">
            Whether you're planning a family vacation with your pet, a relaxing weekend getaway,
            or an adventurous excursion, vacation rentals are ideal for trips of all types.
            You can find everything from charming mountain cabins and lakeside lodges to breathtaking.
          </p>

          <div>
            <button className="px-8 py-3 rounded-full bg-adv-amber hover:bg-adv-amber-light text-white font-display font-semibold text-sm tracking-widest uppercase transition-all duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer">
              Book Now
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
