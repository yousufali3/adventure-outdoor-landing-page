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

  const inputClass =
    "w-full bg-adv-card border border-adv-border rounded-xl px-4 py-3 text-sm text-adv-ink outline-none focus:border-adv-gold/50 focus:ring-2 focus:ring-adv-gold/15 placeholder-adv-ink-muted/50 transition-all font-sans";

  return (
    <section id="contact" className="relative py-24 bg-adv-muted px-6 md:px-12 border-t border-adv-border overflow-hidden">
      <div className="absolute top-[30%] right-[-10%] w-[350px] h-[350px] bg-adv-pine/50 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[10%] left-[-10%] w-[400px] h-[400px] bg-adv-sky/50 blur-[130px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          <div className="lg:col-span-5 space-y-8">
            <div>
              <span className="text-xs font-mono uppercase tracking-[0.3em] text-adv-gold mb-3 block">
                CONNECT TO THE WILDERNESS
              </span>
              <h2 className="text-3xl md:text-5xl font-serif font-bold text-adv-ink tracking-wide">
                Have questions before your trek?
              </h2>
              <div className="w-16 h-[3px] bg-adv-gold rounded-full mt-6" />
            </div>

            <p className="text-sm text-adv-ink-muted leading-relaxed font-sans max-w-md">
              Our registered Alpine Pathfinders and Forest Keepers are online daily to verify equipment specs, terrain status, active weather windows, and safety limits.
            </p>

            <div className="space-y-6 pt-6">
              {[
                { icon: Mail, title: "steward@adventure.dev", sub: "Average response: Under 2 hours" },
                { icon: Phone, title: "+1 (800) 555-TRAIL", sub: "Alpine hotline available 24/7" },
                { icon: MapPin, title: "Basestation Coordinate 47.9° N", sub: "Suite 12, Pine Summit Pass Ridge" },
              ].map((item) => (
                <div key={item.title} className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-adv-gold/10 border border-adv-gold/30 flex items-center justify-center shrink-0">
                    <item.icon className="w-5 h-5 text-adv-gold" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold font-display text-adv-ink uppercase tracking-wider">{item.title}</h4>
                    <p className="text-xs text-adv-ink-muted mt-0.5">{item.sub}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-5 rounded-2xl bg-adv-card border border-adv-border shadow-sm flex items-start gap-3.5 max-w-md">
              <Clock className="w-5 h-5 text-adv-gold shrink-0 mt-0.5" />
              <div>
                <h5 className="text-xs font-bold font-display text-adv-ink uppercase tracking-wide">Weather Window Reports</h5>
                <p className="text-xs text-adv-ink-muted leading-normal font-sans mt-1">
                  Active mountain advisories are refreshed every 4 hours. Connect with Diana Vance or Marcus Finch for direct snow-level confirmations.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-adv-card border border-adv-border rounded-3xl p-6 md:p-10 shadow-md relative">
            {isSubmitted ? (
              <div className="text-center py-12 animate-fade-in space-y-6">
                <div className="w-16 h-16 rounded-full bg-adv-gold/10 border border-adv-gold/30 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-8 h-8 text-adv-gold" />
                </div>
                <h3 className="text-2xl font-serif font-bold text-adv-ink">Message Safely Dispatched!</h3>
                <p className="text-xs md:text-sm text-adv-ink-muted max-w-md mx-auto leading-relaxed">
                  Thank you, <strong className="text-adv-ink">{formData.name}</strong>. Your inquiry has been routed to our active trail stewards. We will get back to you at <strong className="text-adv-ink">{formData.email}</strong> right away.
                </p>
                <button
                  onClick={() => {
                    setIsSubmitted(false);
                    setFormData({ name: "", email: "", subject: "trail-support", message: "" });
                  }}
                  className="px-6 py-2.5 rounded-full bg-adv-muted hover:bg-adv-pine border border-adv-border text-adv-ink font-mono text-xs tracking-wider uppercase transition cursor-pointer"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-6">
                <div className="border-b border-adv-border pb-4">
                  <h3 className="text-lg font-bold font-display text-adv-ink flex items-center gap-2">
                    <HelpCircle className="w-5 h-5 text-adv-gold" /> Write to a Steward
                  </h3>
                  <p className="text-xs text-adv-ink-muted mt-1">Submit your specific gear, lodging, or path inquiry details below.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-1.5">
                    <span className="text-[10px] font-mono uppercase text-adv-ink-muted">Your Name</span>
                    <input type="text" name="name" required placeholder="Diana Prince" value={formData.name} onChange={handleInputChange} className={inputClass} />
                  </div>
                  <div className="space-y-1.5">
                    <span className="text-[10px] font-mono uppercase text-adv-ink-muted">Email Address</span>
                    <input type="email" name="email" required placeholder="diana@example.com" value={formData.email} onChange={handleInputChange} className={inputClass} />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <span className="text-[10px] font-mono uppercase text-adv-ink-muted">Inquiry Directory</span>
                  <select name="subject" value={formData.subject} onChange={handleInputChange} className={inputClass}>
                    <option value="trail-support">General Trail Logistics & Permits</option>
                    <option value="equipment">Special low-carbon Gear Allocations</option>
                    <option value="fellowship">Scientific Research & Steward Fellowships</option>
                    <option value="custom">Brand Partnerships & Custom Excursions</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <span className="text-[10px] font-mono uppercase text-adv-ink-muted">Inquiry Message / Notes</span>
                  <textarea name="message" required rows="4" placeholder="Describe your queries, group size limit requirements, or special gear needs here..." value={formData.message} onChange={handleInputChange} className={`${inputClass} resize-none`} />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-adv-amber hover:bg-adv-amber-light text-white font-display font-bold text-xs tracking-widest uppercase transition-all duration-300 shadow-md hover:shadow-lg flex items-center justify-center gap-2 cursor-pointer"
                >
                  DISPATCH TO STEWARDS <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
