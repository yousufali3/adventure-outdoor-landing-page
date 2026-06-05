import { useState } from "react";
import { Compass, Calendar, Sparkles, Plus, Minus, Check, MapPin, Calculator, Send } from "lucide-react";
import { NATURE_CARDS } from "../data";

export default function BookNow() {
  const [selectedDestination, setSelectedDestination] = useState("card-1");
  const [activeDays, setActiveDays] = useState(5);
  const [guestCount, setGuestCount] = useState(2);
  const [selectedGears, setSelectedGears] = useState([]);
  const [isSubmitted, setIsSubmitted] = useState(false);
  
  // Form input details
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    startDate: "2026-06-12",
    dietary: "standard",
    specialReq: ""
  });

  const gearsList = [
    { id: "gear-1", name: "Heavy-Duty Rucksack Frame (80L)", price: 20 },
    { id: "gear-2", name: "High-Capacity Power Pack + Portable Solar", price: 35 },
    { id: "gear-3", name: "Protected Expedition Tent + Sleeping Mats", price: 55 },
    { id: "gear-4", name: "Military Satellite SOS GPS Tracker", price: 30 }
  ];

  const toggleGear = (gearId) => {
    if (selectedGears.includes(gearId)) {
      setSelectedGears(prev => prev.filter(id => id !== gearId));
    } else {
      setSelectedGears(prev => [...prev, gearId]);
    }
  };

  const getDestinationPricePerDay = (destId) => {
    switch (destId) {
      case "card-1": return 65; // Camel Hill
      case "card-2": return 85; // Havana Street
      case "card-3": return 75; // Ghump Forest
      case "card-4": return 95; // Red Mountain
      default: return 70;
    }
  };

  const getDestinationName = (destId) => {
    const found = NATURE_CARDS.find(d => d.id === destId);
    return found ? found.name : "Custom Route";
  };

  const basePricePerDay = getDestinationPricePerDay(selectedDestination);
  const destinationCost = basePricePerDay * activeDays * guestCount;
  
  const gearAddonsCost = selectedGears.reduce((sum, gearId) => {
    const foundGear = gearsList.find(g => g.id === gearId);
    return sum + (foundGear ? foundGear.price : 0) * guestCount;
  }, 0);

  const ecoTaxes = Math.round((destinationCost + gearAddonsCost) * 0.05);
  const finalTotalAmount = destinationCost + gearAddonsCost + ecoTaxes;

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.fullName || !formData.email) {
      return;
    }
    setIsSubmitted(true);
  };

  return (
    <div className="relative pt-32 pb-24 bg-adv-dark px-6 md:px-12 animate-fade-in" id="book-now-page">
      {/* Background visual light elements */}
      <div className="absolute top-[15%] left-[10%] w-[350px] h-[350px] bg-adv-gold/3 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[15%] right-[10%] w-[400px] h-[400px] bg-adv-gold/4 blur-[130px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Intro Banner headings */}
        <div className="max-w-3xl mb-16 text-left">
          <span className="text-xs font-mono uppercase tracking-[0.3em] text-adv-gold mb-3 block">
            ECO-TRAVERSE REGISTRATION
          </span>
          <h1 className="text-4xl md:text-6xl font-serif font-bold text-white tracking-wide">
            Reserve Your Pure Escape Workspace
          </h1>
          <p className="text-sm text-white/50 mt-4 leading-relaxed font-sans">
            Secure custom-assigned path guides, permit structures, low-carbon gears, and localized lodging easily with real-time price computation.
          </p>
          <div className="w-24 h-[3px] bg-adv-gold rounded-full mt-6" />
        </div>

        {/* Dynamic Success Showcase State */}
        {isSubmitted ? (
          <div className="max-w-2xl mx-auto p-10 md:p-14 rounded-3xl bg-adv-card/40 border-2 border-adv-gold text-center shadow-[0_0_40px_rgba(196,180,117,0.15)] animate-fade-in">
            <div className="w-20 h-20 rounded-full border-2 border-adv-gold bg-adv-gold/10 flex items-center justify-center mx-auto mb-8 animate-pulse">
              <Sparkles className="w-10 h-10 text-adv-gold" />
            </div>

            <h2 className="text-2xl md:text-3xl font-serif font-bold text-white mb-4">
              Your Expedition is Provisionally Booked!
            </h2>
            <p className="text-xs md:text-sm text-white/70 leading-relaxed font-sans max-w-md mx-auto mb-8">
              A private travel counselor will review your equipment add-ons, prepare the native trail permits, and email you a verified itinerary shortly. Welcome to the quiet trails, <strong>{formData.fullName}</strong>.
            </p>

            {/* Receipt Copy for User */}
            <div className="bg-black/35 rounded-2xl border border-white/5 p-6 text-left space-y-3 font-mono text-xs max-w-sm mx-auto mb-8 text-white/80">
              <div className="flex justify-between border-b border-white/5 pb-2 text-adv-gold font-bold">
                <span>ITINERARY LOG</span>
                <span>#TRAV-{Math.floor(100000 + Math.random() * 900000)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/50">DESTINATION:</span>
                <span className="text-white font-medium">{getDestinationName(selectedDestination)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/50">DURESS DAYS:</span>
                <span className="text-white font-medium">{activeDays} Days</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/50">EXPEDITION GUESTS:</span>
                <span className="text-white font-medium">{guestCount} Seekers</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/50">EQUIP CODES:</span>
                <span className="text-white font-medium">({selectedGears.length} Pack Selected)</span>
              </div>
              <div className="flex justify-between border-t border-white/5 pt-2 text-sm text-white font-bold">
                <span>ESTIMATED TOTAL:</span>
                <span className="text-adv-gold">${finalTotalAmount} USD</span>
              </div>
            </div>

            <button
              onClick={() => {
                setIsSubmitted(false);
                setSelectedGears([]);
              }}
              className="px-6 py-3 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-white font-display text-xs tracking-wider uppercase font-semibold transition"
            >
              Reset Booking Form
            </button>
          </div>
        ) : (
          /* Live Booking Portal */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Form Left Container (7 Cols) */}
            <form onSubmit={handleSubmit} className="lg:col-span-7 space-y-8 bg-adv-card/25 border border-white/5 rounded-3xl p-6 md:p-10">
              
              {/* Destination grid choice */}
              <div>
                <label className="text-xs font-mono uppercase tracking-widest text-white/50 mb-4 block">
                  Step 1: Choose Your Trail Destination
                </label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {NATURE_CARDS.map((item) => {
                    const isPicked = selectedDestination === item.id;
                    return (
                      <div
                        key={item.id}
                        onClick={() => setSelectedDestination(item.id)}
                        className={`p-4 rounded-xl border text-center transition-all duration-300 cursor-pointer relative ${
                          isPicked
                            ? "bg-adv-gold/10 border-adv-gold"
                            : "bg-black/20 border-white/5 hover:border-white/10"
                        }`}
                      >
                        <MapPin className={`w-4 h-4 mx-auto mb-2 ${isPicked ? "text-adv-gold" : "text-white/40"}`} />
                        <h4 className={`text-xs font-bold font-display ${isPicked ? "text-adv-gold" : "text-white/70"}`}>
                          {item.name}
                        </h4>
                        <span className="text-[10px] text-white/40 font-mono italic block mt-1">${getDestinationPricePerDay(item.id)}/day</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Day / Guest Counters */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Days controller */}
                <div className="p-5 rounded-2xl bg-black/20 border border-white/5">
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-xs font-mono uppercase tracking-wide text-white/50">Trek Duration (Days)</span>
                    <span className="text-sm font-semibold font-mono text-adv-gold">{activeDays} days</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => setActiveDays(prev => Math.max(2, prev - 1))}
                      className="w-10 h-10 rounded-full border border-white/15 bg-white/5 hover:bg-white/15 flex items-center justify-center text-white cursor-pointer"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="text-2xl font-bold text-white font-mono">{activeDays}</span>
                    <button
                      type="button"
                      onClick={() => setActiveDays(prev => Math.min(30, prev + 1))}
                      className="w-10 h-10 rounded-full border border-white/15 bg-white/5 hover:bg-white/15 flex items-center justify-center text-white cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Seeker guest count controller */}
                <div className="p-5 rounded-2xl bg-black/20 border border-white/5">
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-xs font-mono uppercase tracking-wide text-white/50">Expedition Seekers</span>
                    <span className="text-sm font-semibold font-mono text-adv-gold">{guestCount} persons</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => setGuestCount(prev => Math.max(1, prev - 1))}
                      className="w-10 h-10 rounded-full border border-white/15 bg-white/5 hover:bg-white/15 flex items-center justify-center text-white cursor-pointer"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="text-2xl font-bold text-white font-mono">{guestCount}</span>
                    <button
                      type="button"
                      onClick={() => setGuestCount(prev => Math.min(10, prev + 1))}
                      className="w-10 h-10 rounded-full border border-white/15 bg-white/5 hover:bg-white/15 flex items-center justify-center text-white cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>

              </div>

              {/* Equips Checkboxes list */}
              <div>
                <label className="text-xs font-mono uppercase tracking-widest text-white/50 mb-3 block">
                  Step 2: Reserve Extra Safe Travel Gears
                </label>
                <div className="space-y-2.5">
                  {gearsList.map((gear) => {
                    const isChecked = selectedGears.includes(gear.id);
                    return (
                      <div
                        key={gear.id}
                        onClick={() => toggleGear(gear.id)}
                        className={`p-4 rounded-xl border flex items-center justify-between cursor-pointer transition-all ${
                          isChecked
                            ? "bg-adv-gold/5 border-adv-gold/40"
                            : "bg-black/10 border-white/5 hover:border-white/10"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div className={`w-5 h-5 rounded border flex items-center justify-center ${
                            isChecked ? "bg-adv-gold border-adv-gold text-adv-dark font-extrabold" : "border-white/20 bg-white/5"
                          }`}>
                            {isChecked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                          </div>
                          <span className="text-xs md:text-sm text-white/80 font-sans tracking-wide">{gear.name}</span>
                        </div>
                        <span className="text-xs font-mono text-adv-goldfont-semibold">+${gear.price}/person</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Contact Information Fields Grid */}
              <div className="space-y-4 pt-4 border-t border-white/5">
                <label className="text-xs font-mono uppercase tracking-widest text-white/50 block mb-2">
                  Step 3: Lead Traveler Credentials
                </label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <span className="text-[10px] font-mono uppercase text-white/40">Full Name</span>
                    <input
                      type="text"
                      name="fullName"
                      required
                      placeholder="Jane Doe"
                      value={formData.fullName}
                      onChange={handleInputChange}
                      className="w-full bg-[#17212e] border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white outline-none focus:border-adv-gold/50"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <span className="text-[10px] font-mono uppercase text-white/40">Email Address</span>
                    <input
                      type="email"
                      name="email"
                      required
                      placeholder="jane@example.com"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full bg-[#17212e] border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white outline-none focus:border-adv-gold/50"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <span className="text-[10px] font-mono uppercase text-white/40">Launch Date</span>
                    <input
                      type="date"
                      name="startDate"
                      value={formData.startDate}
                      onChange={handleInputChange}
                      className="w-full bg-[#17212e] border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white outline-none focus:border-adv-gold/50 font-mono"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <span className="text-[10px] font-mono uppercase text-white/40">Nutrition / Dietary Focus</span>
                    <select
                      name="dietary"
                      value={formData.dietary}
                      onChange={handleInputChange}
                      className="w-full bg-[#17212e] border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white outline-none focus:border-adv-gold/50"
                    >
                      <option value="standard">Standard Trek Provisions</option>
                      <option value="vegan">100% Plant-Based Drypacks</option>
                      <option value="organic">Gluten-Free Organic Logsheets</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <span className="text-[10px] font-mono uppercase text-white/40">Special Directives (Optional)</span>
                  <textarea
                    name="specialReq"
                    rows="2"
                    placeholder="E.g., Require heavy-duty camera lenses packing space, physical guide limitations, etc."
                    value={formData.specialReq}
                    onChange={handleInputChange}
                    className="w-full bg-[#17212e] border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white outline-none focus:border-adv-gold/50 resize-none"
                  />
                </div>
              </div>

              {/* submit */}
              <button
                type="submit"
                className="w-full py-4 rounded-xl bg-adv-gold hover:bg-adv-gold-light text-adv-dark font-display font-black text-sm tracking-widest uppercase transition-all duration-300 shadow-[0_4px_20px_rgba(196,180,117,0.3)] hover:shadow-[0_8px_30px_rgba(196,180,117,0.5)] flex items-center justify-center gap-2 cursor-pointer"
              >
                SUBMIT RESERVATION <Send className="w-4 h-4 text-adv-dark" />
              </button>
            </form>

            {/* Calculations Panel Right (5 Cols) */}
            <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-28">
              
              <div className="bg-adv-card/35 border-2 border-white/5 rounded-3xl p-6 md:p-8 space-y-6">
                <div className="flex items-center gap-2 pb-4 border-b border-white/5">
                  <Calculator className="w-5 h-5 text-adv-gold" />
                  <h3 className="text-lg font-bold font-display text-white">Live Cost Summary</h3>
                </div>

                {/* Calculations row details */}
                <div className="space-y-3 font-sans text-sm">
                  <div className="flex justify-between text-white/60">
                    <span>Selected Trail:</span>
                    <span className="text-white font-medium">{getDestinationName(selectedDestination)}</span>
                  </div>
                  <div className="flex justify-between text-white/60">
                    <span>Base Fare Unit:</span>
                    <span className="text-white font-medium font-mono">${basePricePerDay} / day</span>
                  </div>
                  <div className="flex justify-between text-white/60">
                    <span>Trek Duration & Seekers:</span>
                    <span className="text-white font-medium font-mono">{activeDays} days × {guestCount} user(s)</span>
                  </div>
                  <div className="flex justify-between border-b border-white/5 pb-3 font-semibold text-white">
                    <span>Subtotal Base:</span>
                    <span className="font-mono text-adv-gold">${destinationCost}</span>
                  </div>

                  {/* Gear add ons listed */}
                  {selectedGears.length > 0 && (
                    <div className="space-y-2 py-2 border-b border-white/5">
                      <span className="text-[10px] font-mono text-white/40 uppercase block">EXTRA EQUIPMENT SUMMATION:</span>
                      {selectedGears.map((id) => {
                        const gear = gearsList.find(g => g.id === id);
                        return (
                          <div key={id} className="flex justify-between text-xs text-white/70">
                            <span>• {gear?.name}</span>
                            <span className="font-mono">${gear?.price * guestCount}</span>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {/* Eco-taxes & Conservation fees */}
                  <div className="flex justify-between text-white/60 pt-2">
                    <span>Native Forest Conservation Fee (5%):</span>
                    <span className="text-white font-mono">${ecoTaxes}</span>
                  </div>
                </div>

                {/* Final calculated total amount */}
                <div className="pt-6 border-t border-white/5 flex items-baseline justify-between">
                  <span className="text-xs font-mono uppercase tracking-widest text-white/50">Total Reservation Cost:</span>
                  <div className="text-right">
                    <span className="text-3xl font-black font-display text-adv-gold">${finalTotalAmount}</span>
                    <span className="text-[10px] font-mono text-white/40 uppercase block mt-1">all taxes included</span>
                  </div>
                </div>

                {/* Safe commitment badge */}
                <div className="bg-adv-pine/30 border border-[#21352a] rounded-2xl p-4 flex items-start gap-3">
                  <Compass className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5 animate-spin-slow" />
                  <p className="text-xs text-emerald-300 leading-normal font-sans">
                    <strong>Zero-Risk Postponement:</strong> Cancel or shift dates up to 48 hours before launch without penalization. All payments are backed securely under conservation ethics.
                  </p>
                </div>
              </div>
            </div>

          </div>
        )}
      </div>
    </div>
  );
}
