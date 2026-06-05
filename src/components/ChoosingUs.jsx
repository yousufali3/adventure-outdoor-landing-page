import { ShieldCheck, HeartHandshake, Users } from "lucide-react";

export default function ChoosingUs() {
  return (
    <section id="reasons" className="relative py-24 bg-adv-dark px-6 md:px-12">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-adv-gold/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10 text-center">
        {/* Title */}
        <h2 className="text-3xl md:text-5xl font-bold font-serif text-white tracking-wide mb-16">
          Reason For Choosing Us
        </h2>

        {/* 3 Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
          {/* Column 1: Tried and Trusted */}
          <div className="flex flex-col items-center text-center group">
            {/* Centered Outline Circle for Icon */}
            <div className="w-20 h-20 rounded-full border border-adv-gold/40 flex items-center justify-center bg-adv-gold/5 transition-all duration-500 group-hover:scale-110 group-hover:bg-adv-gold/10 group-hover:border-adv-gold shadow-[0_0_15px_rgba(196,180,117,0.1)] group-hover:shadow-[0_0_25px_rgba(196,180,117,0.25)]">
              <ShieldCheck className="w-10 h-10 text-adv-gold stroke-[1.25]" />
            </div>

            <h3 className="text-lg md:text-xl font-semibold text-adv-gold font-display mt-6 tracking-wide group-hover:text-adv-gold-light transition-colors">
              Tried and Trusted
            </h3>
            <p className="text-xs md:text-sm text-white/60 leading-relaxed font-sans mt-3 max-w-xs">
              We're trusted worldwide by 20 million travellers just like you.
            </p>
          </div>

          {/* Column 2: Reliable Support */}
          <div className="flex flex-col items-center text-center group">
            {/* Centered Outline Circle for Icon */}
            <div className="w-20 h-20 rounded-full border border-adv-gold/40 flex items-center justify-center bg-adv-gold/5 transition-all duration-500 group-hover:scale-110 group-hover:bg-adv-gold/10 group-hover:border-adv-gold shadow-[0_0_15px_rgba(196,180,117,0.1)] group-hover:shadow-[0_0_25px_rgba(196,180,117,0.25)]">
              <HeartHandshake className="w-10 h-10 text-adv-gold stroke-[1.25]" />
            </div>

            <h3 className="text-lg md:text-xl font-semibold text-white font-display mt-6 tracking-wide group-hover:text-adv-gold transition-colors">
              Reliable Support
            </h3>
            <p className="text-xs md:text-sm text-white/60 leading-relaxed font-sans mt-3 max-w-xs">
              We're here for you. Reach out to us anytime by phone, email, or chat.
            </p>
          </div>

          {/* Column 3: One-stop Travel Partner */}
          <div className="flex flex-col items-center text-center group">
            {/* Centered Outline Circle for Icon */}
            <div className="w-20 h-20 rounded-full border border-adv-gold/40 flex items-center justify-center bg-adv-gold/5 transition-all duration-500 group-hover:scale-110 group-hover:bg-adv-gold/10 group-hover:border-adv-gold shadow-[0_0_15px_rgba(196,180,117,0.1)] group-hover:shadow-[0_0_25px_rgba(196,180,117,0.25)]">
              <Users className="w-10 h-10 text-adv-gold stroke-[1.25]" />
            </div>

            <h3 className="text-lg md:text-xl font-semibold text-white/90 font-display mt-6 tracking-wide group-hover:text-adv-gold transition-colors">
              One-stop Travel Partner
            </h3>
            <p className="text-xs md:text-sm text-white/60 leading-relaxed font-sans mt-3 max-w-xs">
              Your search ends here. We've got your entire trip covered!
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
