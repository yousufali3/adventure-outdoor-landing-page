import { useState } from "react";
import { Mail, Phone, MapPin, Send, HelpCircle, CheckCircle, Clock } from "lucide-react";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "trail-support",
    message: ""
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      return;
    }
    setIsSubmitted(true);
  };

  return (
    <section id="contact" className="relative py-24 bg-adv-dark px-6 md:px-12 border-t border-white/5 overflow-hidden">
      {/* Background Orbs */}
      <div className="absolute top-[30%] right-[-10%] w-[350px] h-[350px] bg-adv-gold/3 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[10%] left-[-10%] w-[400px] h-[400px] bg-adv-gold/4 blur-[130px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Left Column: Direct Stewards Contact Info */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <span className="text-xs font-mono uppercase tracking-[0.3em] text-adv-gold mb-3 block">
                CONNECT TO THE WILDERNESS
              </span>
              <h2 className="text-3xl md:text-5xl font-serif font-bold text-white tracking-wide">
                Have questions before your trek?
              </h2>
              <div className="w-16 h-[3px] bg-adv-gold rounded-full mt-6" />
            </div>

            <p className="text-sm text-white/50 leading-relaxed font-sans max-w-md">
              Our registered Alpine Pathfinders and Forest Keepers are online daily to verify equipment specs, terrain status, active weather windows, and safety limits.
            </p>

            <div className="space-y-6 pt-6">
              {/* Info Item 1 */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-adv-gold/10 border border-adv-gold/30 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 text-adv-gold" />
                </div>
                <div>
                  <h4 className="text-sm font-bold font-display text-white uppercase tracking-wider">steward@adventure.dev</h4>
                  <p className="text-xs text-white/40 mt-0.5">Average response: Under 2 hours</p>
                </div>
              </div>

              {/* Info Item 2 */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-adv-gold/10 border border-adv-gold/30 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-adv-gold" />
                </div>
                <div>
                  <h4 className="text-sm font-bold font-display text-white uppercase tracking-wider">+1 (800) 555-TRAIL</h4>
                  <p className="text-xs text-white/40 mt-0.5">Alpine hotline available 24/7</p>
                </div>
              </div>

              {/* Info Item 3 */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-adv-gold/10 border border-adv-gold/30 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-adv-gold" />
                </div>
                <div>
                  <h4 className="text-sm font-bold font-display text-white uppercase tracking-wider">Basestation Coordinate 47.9° N</h4>
                  <p className="text-xs text-white/40 mt-0.5">Suite 12, Pine Summit Pass Ridge</p>
                </div>
              </div>
            </div>

            {/* Stewards Availability Alert */}
            <div className="p-5 rounded-2xl bg-adv-card/30 border border-white/5 flex items-start gap-3.5 max-w-md">
              <Clock className="w-5 h-5 text-adv-gold shrink-0 mt-0.5 animate-pulse" />
              <div>
                <h5 className="text-xs font-bold font-display text-white uppercase tracking-wide">Billet Weather Window Reports</h5>
                <p className="text-xs text-white/60 leading-normal font-sans mt-1">
                  Active mountain advisories are refreshed every 4 hours. Connect with Diana Vance or Marcus Finch for direct snow-level confirmations.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Interaction Form */}
          <div className="lg:col-span-7 bg-adv-card/25 border border-white/5 rounded-3xl p-6 md:p-10 relative">
            {isSubmitted ? (
              <div className="text-center py-12 animate-fade-in space-y-6">
                <div className="w-16 h-16 rounded-full bg-adv-gold/10 border border-adv-gold/30 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-8 h-8 text-adv-gold" />
                </div>
                <h3 className="text-2xl font-serif font-bold text-white">Message Safely Dispatched!</h3>
                <p className="text-xs md:text-sm text-white/70 max-w-md mx-auto leading-relaxed">
                  Thank you, <strong>{formData.name}</strong>. Your inquiry has been routed to our active trail stewards. We will get back to you at <strong>{formData.email}</strong> right away.
                </p>
                <button
                  onClick={() => {
                    setIsSubmitted(false);
                    setFormData({ name: "", email: "", subject: "trail-support", message: "" });
                  }}
                  className="px-6 py-2.5 rounded-full bg-white/10 hover:bg-white/15 border border-white/10 text-white font-mono text-xs tracking-wider uppercase transition cursor-pointer"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-6">
                <div className="border-b border-white/5 pb-4">
                  <h3 className="text-lg font-bold font-display text-white flex items-center gap-2">
                    <HelpCircle className="w-5 h-5 text-adv-gold" /> Write to a Steward
                  </h3>
                  <p className="text-xs text-white/40 mt-1">Submit your specific gear, lodging, or path inquiry details below.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Name field */}
                  <div className="space-y-1.5">
                    <span className="text-[10px] font-mono uppercase text-white/50">Your Name</span>
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="Diana Prince"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full bg-[#141b24] border border-white/10 rounded-xl px-4 py-3 text-sm text-white outline-none focus:border-adv-gold/50 placeholder-white/20 transition-all font-sans"
                    />
                  </div>

                  {/* Email address */}
                  <div className="space-y-1.5">
                    <span className="text-[10px] font-mono uppercase text-white/50">Email Address</span>
                    <input
                      type="email"
                      name="email"
                      required
                      placeholder="diana@example.com"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full bg-[#141b24] border border-white/10 rounded-xl px-4 py-3 text-sm text-white outline-none focus:border-adv-gold/50 placeholder-white/20 transition-all font-sans"
                    />
                  </div>
                </div>

                {/* Subject type select */}
                <div className="space-y-1.5">
                  <span className="text-[10px] font-mono uppercase text-white/50">Inquiry Directory</span>
                  <select
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    className="w-full bg-[#141b24] border border-white/10 rounded-xl px-4 py-3 text-sm text-white outline-none focus:border-adv-gold/50 transition-all"
                  >
                    <option value="trail-support">General Trail Logistics & Permits</option>
                    <option value="equipment">Special low-carbon Gear Allocations</option>
                    <option value="fellowship">Scientific Research & Steward Fellowships</option>
                    <option value="custom">Brand Partnerships & Custom Excursions</option>
                  </select>
                </div>

                {/* Message block */}
                <div className="space-y-1.5">
                  <span className="text-[10px] font-mono uppercase text-white/50">Inquiry Message / Notes</span>
                  <textarea
                    name="message"
                    required
                    rows="4"
                    placeholder="Describe your queries, group size limit requirements, or special gear needs here..."
                    value={formData.message}
                    onChange={handleInputChange}
                    className="w-full bg-[#141b24] border border-white/10 rounded-xl px-4 py-3 text-sm text-white outline-none focus:border-adv-gold/50 placeholder-white/20 transition-all resize-none font-sans"
                  />
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-adv-gold hover:bg-adv-gold-light text-adv-dark font-display font-black text-xs tracking-widest uppercase transition-all duration-300 shadow-[0_4px_15px_rgba(196,180,117,0.2)] hover:shadow-[0_8px_25px_rgba(196,180,117,0.4)] flex items-center justify-center gap-2 cursor-pointer"
                >
                  DISPATCH TO STEWARDS <Send className="w-3.5 h-3.5 text-adv-dark" />
                </button>
              </form>
            )}
          </div>

        </div>
      </div>
    </section>
  );
}
